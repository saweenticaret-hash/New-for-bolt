import { AppLayout } from "@/components/layout/app-layout";
import { 
  Building2, 
  Users, 
  FileText, 
  AlertCircle,
  Activity,
  CheckCircle2,
  Clock
} from "lucide-react";
import { useBusinesses, useMembers, useRequests } from "@/lib/hooks";
import { Link } from "wouter";

export default function Dashboard() {
  const { data: businesses, isLoading: bLoading } = useBusinesses();
  const { data: members, isLoading: mLoading } = useMembers();
  const { data: requests, isLoading: rLoading } = useRequests();

  const isLoading = bLoading || mLoading || rLoading;

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          Loading dashboard data...
        </div>
      </AppLayout>
    );
  }

  const activeBusinesses = businesses?.filter(b => b.status === "active").length || 0;
  const pendingMembers = members?.filter(m => m.status === "pending").length || 0;
  const pendingRequests = requests?.filter(r => r.status === "new" || r.status === "reviewing").length || 0;

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-lg">
                <Building2 className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active Businesses</p>
                <h3 className="text-3xl font-bold font-mono tracking-tight">{activeBusinesses}</h3>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-green-600 font-medium">
              <Activity className="mr-1 h-4 w-4" />
              <span>+12% this month</span>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-amber-50 text-amber-600 rounded-lg">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Members</p>
                <h3 className="text-3xl font-bold font-mono tracking-tight">{pendingMembers}</h3>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-amber-600 font-medium">
              <Clock className="mr-1 h-4 w-4" />
              <span>Requires attention</span>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-red-50 text-destructive rounded-lg">
                <FileText className="h-6 w-6" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">Open Requests</p>
                <h3 className="text-3xl font-bold font-mono tracking-tight">{pendingRequests}</h3>
              </div>
            </div>
            <div className="mt-4 flex items-center text-sm text-muted-foreground">
              <AlertCircle className="mr-1 h-4 w-4" />
              <span>From businesses</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b bg-muted/20">
              <h3 className="font-semibold">Recent Business Registrations</h3>
            </div>
            <div className="p-0">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-muted/10 text-left text-muted-foreground">
                    <th className="px-6 py-3 font-medium">Company</th>
                    <th className="px-6 py-3 font-medium">City</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {businesses?.slice(0,4).map(b => (
                    <tr key={b.id} className="hover:bg-muted/10">
                      <td className="px-6 py-3 font-medium">{b.name}</td>
                      <td className="px-6 py-3 text-muted-foreground">{b.city}</td>
                      <td className="px-6 py-3">
                        <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                          b.status === "active" ? "bg-green-50 text-green-700 ring-green-600/20" : 
                          b.status === "pending" ? "bg-amber-50 text-amber-700 ring-amber-600/20" : 
                          "bg-red-50 text-red-700 ring-red-600/20"
                        }`}>
                          {b.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
            <div className="px-6 py-4 border-b bg-muted/20">
              <h3 className="font-semibold">Action Required: Requests</h3>
            </div>
            <div className="p-0 divide-y">
              {requests?.filter(r => r.status === "new" || r.status === "reviewing").map(r => (
                <div key={r.id} className="flex items-center justify-between px-6 py-4 hover:bg-muted/10 transition-colors">
                  <div>
                    <p className="font-medium">{r.title}</p>
                    <p className="text-xs text-muted-foreground mt-1">Sector: {r.sector}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ring-1 ring-inset ${
                      r.urgency === "high" ? "bg-red-50 text-red-700 ring-red-600/20" :
                      r.urgency === "medium" ? "bg-amber-50 text-amber-700 ring-amber-600/20" :
                      "bg-blue-50 text-blue-700 ring-blue-600/20"
                    }`}>
                      {r.urgency} urgency
                    </span>
                    <Link href="/requests" className="text-sm font-medium text-primary hover:underline">
                      Review
                    </Link>
                  </div>
                </div>
              ))}
              {requests?.filter(r => r.status === "new" || r.status === "reviewing").length === 0 && (
                <div className="px-6 py-8 text-center text-muted-foreground flex flex-col items-center">
                  <CheckCircle2 className="h-8 w-8 text-green-500 mb-2 opacity-50" />
                  <p>All requests reviewed.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
