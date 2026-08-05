import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useMembers, useUpdateMember } from "@/lib/hooks";
import { Search, Mail } from "lucide-react";
import { Member } from "@/lib/mock-api";

export default function Members() {
  const { data: members, isLoading } = useMembers();
  const updateMember = useUpdateMember();
  const [search, setSearch] = useState("");

  const filtered = members?.filter(m => {
    if (search && !m.name.toLowerCase().includes(search.toLowerCase()) && !m.company.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const changeStatus = (member: Member, newStatus: Member["status"]) => {
    updateMember.mutate({ id: member.id, data: { status: newStatus } });
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input 
              value={search}
              onChange={e => setSearch(e.target.value)}
              type="text" 
              placeholder="Search members or companies..." 
              className="h-9 w-full rounded-md border border-input bg-card pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            />
          </div>
        </div>

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading members...</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/20 text-left text-muted-foreground">
                  <th className="px-6 py-3 font-medium">Member Name</th>
                  <th className="px-6 py-3 font-medium">Company</th>
                  <th className="px-6 py-3 font-medium">Plan</th>
                  <th className="px-6 py-3 font-medium">Joined</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered?.map((m) => (
                  <tr key={m.id} className="hover:bg-muted/10 transition-colors">
                    <td className="px-6 py-4 font-medium flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                        {m.name.charAt(0)}
                      </div>
                      {m.name}
                    </td>
                    <td className="px-6 py-4 text-muted-foreground">{m.company}</td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center rounded bg-secondary px-2 py-1 text-xs font-medium text-secondary-foreground">
                        {m.plan}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted-foreground font-mono text-xs">
                      {new Date(m.joined).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={m.status}
                        onChange={(e) => changeStatus(m, e.target.value as any)}
                        className={`text-xs font-medium rounded-full px-2 py-1 border-0 focus:ring-2 focus:ring-ring cursor-pointer ${
                          m.status === "active" ? "bg-green-50 text-green-700" : 
                          m.status === "pending" ? "bg-amber-50 text-amber-700" : 
                          "bg-red-50 text-red-700"
                        }`}
                      >
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="expired">Expired</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="text-muted-foreground hover:text-primary transition-colors p-1.5 rounded-md hover:bg-muted/50 inline-flex" title="Email Member">
                        <Mail className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
                {filtered?.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                      No members found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
