---
name: Live market data
description: Market prices are refreshed server-side from public AURUM and ExchangeRate-API endpoints and cached in PostgreSQL.
---

Use the API server as the only market-data fetcher: AURUM supplies gold, oil, and copper; ExchangeRate-API supplies currency rates; PostgreSQL remains the shared cache for Admin and mobile.

**Why:** Keeping provider calls server-side protects the clients from provider changes and keeps Admin/mobile values consistent. AURUM's no-key tier allows about 50 requests per day, so the default 30-minute schedule is near the limit.

**How to apply:** Keep automatic refresh at or above 30 minutes unless a paid provider plan is configured. Use the Admin manual sync sparingly; fuel and non-provider commodity rows remain manual until a suitable source is added.