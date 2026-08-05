import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useRequests, useUpdateRequest } from "@/lib/hooks";
import { Filter, Check, X, Clock, FileText } from "lucide-react";
import { BusinessRequest } from "@/lib/mock-api";

export default function Requests() {
  const { data: requests, isLoading } = useRequests();
  const updateRequest = useUpdateRequest();
  const [filter, setFilter] = useState("all");

  const filtered = requests?.filter(r => {
    if (filter === "all") return true;
    if (filter === "open") return r.status === "new" || r.status === "reviewing";
    if (filter === "resolved") return r.status === "approved" || r.status === "rejected";
    return true;
  });

  const changeStatus = (request: BusinessRequest, newStatus: BusinessRequest["status"]) => {
    updateRequest.mutate({ id: request.id, data: { status: newStatus } });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          <div className="flex gap-2">
             <button
                onClick={() => setFilter("all")}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  filter === "all" ? "bg-primary text-primary-foreground shadow-sm" : "bg-card border text-muted-foreground hover:bg-muted"
                }`}
              >
                All Requests
              </button>
              <button
                onClick={() => setFilter("open")}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  filter === "open" ? "bg-amber-100 text-amber-800 shadow-sm border border-amber-200" : "bg-card border text-muted-foreground hover:bg-muted"
                }`}
              >
                Needs Review
              </button>
              <button
                onClick={() => setFilter("resolved")}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-colors ${
                  filter === "resolved" ? "bg-green-100 text-green-800 shadow-sm border border-green-200" : "bg-card border text-muted-foreground hover:bg-muted"
                }`}
              >
                Resolved
              </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading ? (
            <div className="col-span-full py-12 text-center text-muted-foreground">Loading requests...</div>
          ) : (
            filtered?.map((r) => (
              <div key={r.id} className="rounded-xl border bg-card overflow-hidden shadow-sm flex flex-col">
                <div className="p-5 flex-1">
                  <div className="flex justify-between items-start mb-3">
                    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      r.urgency === "high" ? "bg-red-100 text-red-800" :
                      r.urgency === "medium" ? "bg-amber-100 text-amber-800" :
                      "bg-blue-100 text-blue-800"
                    }`}>
                      {r.urgency} Priority
                    </span>
                    <span className={`text-xs font-medium ${
                      r.status === "new" ? "text-blue-600" : 
                      r.status === "reviewing" ? "text-amber-600" : 
                      r.status === "approved" ? "text-green-600" : 
                      "text-red-600"
                    }`}>
                      {r.status === "reviewing" ? "Under Review" : r.status.charAt(0).toUpperCase() + r.status.slice(1)}
                    </span>
                  </div>
                  <h3 className="font-semibold text-lg mb-1 leading-tight">{r.title}</h3>
                  <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                    <FileText className="h-3.5 w-3.5" />
                    Sector: {r.sector}
                  </p>
                </div>
                
                <div className="bg-muted/30 border-t p-3 grid grid-cols-3 gap-2">
                  <button 
                    onClick={() => changeStatus(r, "reviewing")}
                    disabled={r.status === "reviewing" || r.status === "approved" || r.status === "rejected"}
                    className={`flex items-center justify-center gap-1.5 rounded p-2 text-xs font-medium transition-colors ${
                      r.status === "new" ? "bg-amber-50 text-amber-700 hover:bg-amber-100" : "opacity-50 grayscale cursor-not-allowed bg-card border"
                    }`}
                  >
                    <Clock className="h-3.5 w-3.5" /> Review
                  </button>
                  <button 
                    onClick={() => changeStatus(r, "approved")}
                    disabled={r.status === "approved"}
                    className={`flex items-center justify-center gap-1.5 rounded p-2 text-xs font-medium transition-colors ${
                      r.status !== "approved" && r.status !== "rejected" ? "bg-green-50 text-green-700 hover:bg-green-100" : "opacity-50 grayscale cursor-not-allowed bg-card border"
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" /> Approve
                  </button>
                  <button 
                    onClick={() => changeStatus(r, "rejected")}
                    disabled={r.status === "rejected"}
                    className={`flex items-center justify-center gap-1.5 rounded p-2 text-xs font-medium transition-colors ${
                      r.status !== "approved" && r.status !== "rejected" ? "bg-red-50 text-red-700 hover:bg-red-100" : "opacity-50 grayscale cursor-not-allowed bg-card border"
                    }`}
                  >
                    <X className="h-3.5 w-3.5" /> Reject
                  </button>
                </div>
              </div>
            ))
          )}
          
          {filtered?.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground">
              No requests found.
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
