import { eq } from "drizzle-orm";
import { db, marketPricesTable } from "@workspace/db";
import { logger } from "../lib/logger";

const AURUM_URL = "https://aurumrates.com/api/v1/spot?metals=gold,silver,crude-wti,crude-brent,copper";
const EXCHANGE_RATE_URL = "https://open.er-api.com/v6/latest/USD";
const DEFAULT_INTERVAL_MS = 30 * 60 * 1000;
const REQUEST_TIMEOUT_MS = 15_000;

type AurumCommodity = {
  price: number;
  change_pct?: number;
  change_abs?: number | null;
  timestamp?: number;
};

type AurumResponse = {
  status: string;
  data?: Record<string, AurumCommodity>;
  ts?: number;
};

type ExchangeRateResponse = {
  result: string;
  time_last_update_utc?: string;
  rates?: Record<string, number>;
};

const asNumber = (value: unknown): number | null => {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : null;
};

const percentChange = (current: number, previous: number): number => {
  if (!previous) return 0;
  return Number((((current - previous) / previous) * 100).toFixed(2));
};

async function fetchJson<T>(url: string): Promise<T> {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    headers: { Accept: "application/json" },
  });
  if (!response.ok) {
    throw new Error(`Market provider returned HTTP ${response.status}`);
  }
  return response.json() as Promise<T>;
}

async function updateMarketRow(
  name: string,
  price: number,
  changePercent: number,
  updatedLabel: string,
) {
  const [current] = await db
    .select({ id: marketPricesTable.id, price: marketPricesTable.price })
    .from(marketPricesTable)
    .where(eq(marketPricesTable.name, name));

  if (!current) return false;

  const change = Number.isFinite(changePercent)
    ? Number(changePercent.toFixed(2))
    : percentChange(price, Number(current.price));

  await db
    .update(marketPricesTable)
    .set({
      price: String(price),
      change: String(change),
      changePercent: String(change),
      updatedAtLabel: updatedLabel,
    })
    .where(eq(marketPricesTable.id, current.id));

  return true;
}

export async function refreshMarketPrices(): Promise<{
  updated: number;
  providers: string[];
  refreshedAt: string;
}> {
  const [aurum, exchangeRates] = await Promise.all([
    fetchJson<AurumResponse>(AURUM_URL),
    fetchJson<ExchangeRateResponse>(EXCHANGE_RATE_URL),
  ]);

  if (aurum.status !== "ok" || !aurum.data) {
    throw new Error("Gold and commodity provider returned an invalid response");
  }
  if (exchangeRates.result !== "success" || !exchangeRates.rates) {
    throw new Error("Currency provider returned an invalid response");
  }

  const refreshedAt = new Date().toISOString();
  const providerTime = exchangeRates.time_last_update_utc ?? refreshedAt;
  let updated = 0;

  const gold = asNumber(aurum.data.gold?.price);
  if (gold !== null) {
    const karats = [
      ["24K Gold", 24 / 24],
      ["22K Gold", 22 / 24],
      ["21K Gold", 21 / 24],
      ["18K Gold", 18 / 24],
    ] as const;
    for (const [name, factor] of karats) {
      if (await updateMarketRow(name, Number((gold * factor).toFixed(2)), aurum.data.gold.change_pct ?? 0, `Live • AURUM • ${refreshedAt}`)) {
        updated += 1;
      }
    }
  }

  const usdToIqd = asNumber(exchangeRates.rates.IQD);
  const eurPerUsd = asNumber(exchangeRates.rates.EUR);
  const gbpPerUsd = asNumber(exchangeRates.rates.GBP);
  const tryPerUsd = asNumber(exchangeRates.rates.TRY);
  const currencyRates = [
    ["USD / IQD", usdToIqd],
    ["EUR / IQD", usdToIqd !== null && eurPerUsd ? usdToIqd / eurPerUsd : null],
    ["GBP / IQD", usdToIqd !== null && gbpPerUsd ? usdToIqd / gbpPerUsd : null],
    ["TRY / IQD", usdToIqd !== null && tryPerUsd ? usdToIqd / tryPerUsd : null],
  ] as const;
  for (const [name, price] of currencyRates) {
    if (price !== null && await updateMarketRow(name, Number(price.toFixed(4)), Number.NaN, `Live • ExchangeRate-API • ${providerTime}`)) {
      updated += 1;
    }
  }

  const commodities = [
    ["Brent Crude", aurum.data["crude-brent"]],
    ["WTI Crude", aurum.data["crude-wti"]],
    ["Copper", aurum.data.copper],
  ] as const;
  for (const [name, commodity] of commodities) {
    const price = asNumber(commodity?.price);
    if (price !== null && await updateMarketRow(name, price, commodity?.change_pct ?? Number.NaN, `Live • AURUM • ${refreshedAt}`)) {
      updated += 1;
    }
  }

  return {
    updated,
    providers: ["AURUM", "ExchangeRate-API"],
    refreshedAt,
  };
}

export function startMarketPriceSync() {
  const intervalMs = Math.max(
    5 * 60 * 1000,
    Number(process.env.MARKET_SYNC_INTERVAL_MS ?? DEFAULT_INTERVAL_MS),
  );

  void refreshMarketPrices()
    .then((result) => logger.info(result, "Market prices refreshed"))
    .catch((error) => logger.warn({ err: error }, "Initial market price refresh failed; database values remain available"));

  const timer = setInterval(() => {
    void refreshMarketPrices()
      .then((result) => logger.info(result, "Market prices refreshed"))
      .catch((error) => logger.warn({ err: error }, "Scheduled market price refresh failed; database values remain available"));
  }, intervalMs);
  timer.unref();
}