import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useMarketPrices, useRefreshMarketPrices, useUpdateMarketPrice, useAddMarketPrice } from "@/lib/hooks";
import { Plus, TrendingUp, TrendingDown, RefreshCcw } from "lucide-react";
import { MarketPrice } from "@/lib/mock-api";

function formatUpdated(value: string): string {
  const isoTimestamp = value.match(/\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z/)?.[0];
  const timestamp = Date.parse(isoTimestamp ?? value);
  if (Number.isNaN(timestamp)) return value;
  return new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function MarketPrices() {
  const { data: prices, isLoading } = useMarketPrices();
  const refreshPrices = useRefreshMarketPrices();
  const updatePrice = useUpdateMarketPrice();
  const addPrice = useAddMarketPrice();
  
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState<number>(0);
  
  const [isAdding, setIsAdding] = useState(false);
  const [newLabel, setNewLabel] = useState("");
  const [newValue, setNewValue] = useState(0);
  const [newUnit, setNewUnit] = useState("");

  const handleSave = (id: string, oldValue: number) => {
    if (editValue !== oldValue) {
      // Calculate fake change based on old value
      const change = ((editValue - oldValue) / oldValue) * 100;
      updatePrice.mutate({ id, data: { value: editValue, change: Number(change.toFixed(2)) } });
    }
    setEditingId(null);
  };

  const handleAdd = () => {
    if (newLabel && newValue > 0 && newUnit) {
      addPrice.mutate({ label: newLabel, value: newValue, unit: newUnit, change: 0 });
      setIsAdding(false);
      setNewLabel("");
      setNewValue(0);
      setNewUnit("");
    }
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold">Market Watch Editor</h2>
            <p className="text-sm text-muted-foreground">Update the live rates shown on the mobile app.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => refreshPrices.mutate()}
              disabled={refreshPrices.isPending}
              className="flex items-center gap-2 rounded-md border border-input bg-card px-4 py-2 text-sm font-medium hover:bg-muted disabled:opacity-60"
            >
              <RefreshCcw className={`h-4 w-4 ${refreshPrices.isPending ? "animate-spin" : ""}`} />
              {refreshPrices.isPending ? "Syncing..." : "Sync Live Prices"}
            </button>
            <button
              onClick={() => setIsAdding(true)}
              className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
            >
              <Plus className="h-4 w-4" />
              Add Ticker
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-full py-12 text-center text-muted-foreground">Loading prices...</div>
          ) : (
            prices?.map(p => {
              const percentageChange = p.changePercent ?? p.change;
              return (
                <div key={p.id} className="rounded-xl border bg-card p-6 shadow-sm flex flex-col relative group">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="font-semibold text-foreground">{p.label}</h3>
                    <div className={`flex items-center text-xs font-bold px-2 py-1 rounded ${
                      percentageChange > 0 ? "text-green-700 bg-green-50" :
                      percentageChange < 0 ? "text-red-700 bg-red-50" :
                      "text-muted-foreground bg-muted"
                    }`}>
                      {percentageChange > 0 ? <TrendingUp className="w-3 h-3 mr-1" /> :
                       percentageChange < 0 ? <TrendingDown className="w-3 h-3 mr-1" /> :
                       <span className="w-3 h-3 mr-1 inline-block text-center leading-none">-</span>}
                      {Math.abs(percentageChange).toFixed(2)}%
                    </div>
                  </div>

                  {editingId === p.id ? (
                    <div className="flex items-center gap-2 mt-auto">
                      <input
                        type="number"
                        value={editValue}
                        onChange={e => setEditValue(Number(e.target.value))}
                        className="w-full h-9 rounded-md border border-input px-3 text-sm focus:ring-1 focus:ring-ring"
                        autoFocus
                      />
                      <button
                        onClick={() => handleSave(p.id, p.value)}
                        className="h-9 px-3 bg-primary text-primary-foreground text-sm rounded-md font-medium"
                      >
                        Save
                      </button>
                    </div>
                  ) : (
                    <div className="mt-auto flex justify-between items-end">
                      <div>
                        <div className="text-3xl font-bold font-mono tracking-tight text-foreground">
                          {p.value.toLocaleString()}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {p.unit} &middot; Updated {formatUpdated(p.updated)}
                        </div>
                      </div>
                      <button
                        onClick={() => { setEditingId(p.id); setEditValue(p.value); }}
                        className="p-2 text-muted-foreground hover:text-primary bg-muted/50 hover:bg-muted rounded-md transition-colors opacity-0 group-hover:opacity-100"
                      >
                        <RefreshCcw className="h-4 w-4" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })
          )}

          {isAdding && (
             <div className="rounded-xl border-2 border-dashed border-primary/40 bg-primary/5 p-6 flex flex-col gap-3">
              <input 
                type="text" 
                placeholder="Label (e.g. Silver)"
                value={newLabel}
                onChange={e => setNewLabel(e.target.value)}
                className="h-9 rounded-md border border-input bg-card px-3 text-sm w-full focus:ring-1 focus:ring-ring"
              />
              <div className="flex gap-2">
                <input 
                  type="number" 
                  placeholder="Value"
                  value={newValue || ""}
                  onChange={e => setNewValue(Number(e.target.value))}
                  className="h-9 rounded-md border border-input bg-card px-3 text-sm w-full focus:ring-1 focus:ring-ring"
                />
                <input 
                  type="text" 
                  placeholder="Unit"
                  value={newUnit}
                  onChange={e => setNewUnit(e.target.value)}
                  className="h-9 rounded-md border border-input bg-card px-3 text-sm w-full focus:ring-1 focus:ring-ring"
                />
              </div>
              <div className="flex gap-2 justify-end mt-2">
                <button 
                  onClick={() => setIsAdding(false)}
                  className="h-8 px-3 text-sm text-muted-foreground hover:bg-muted rounded"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleAdd}
                  className="h-8 px-3 text-sm bg-primary text-primary-foreground rounded font-medium"
                >
                  Save Ticker
                </button>
              </div>
             </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
