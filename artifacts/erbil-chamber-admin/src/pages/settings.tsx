import { useState, useEffect } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useSettings, useUpdateSettings } from "@/lib/hooks";
import { Save } from "lucide-react";

export default function Settings() {
  const { data: settings, isLoading } = useSettings();
  const updateSettings = useUpdateSettings();

  const [form, setForm] = useState({
    chamberName: "",
    contactEmail: "",
    contactPhone: "",
    address: "",
    allowNewRegistrations: false,
    requireApproval: true,
  });

  useEffect(() => {
    if (settings) {
      setForm(settings);
    }
  }, [settings]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings.mutate(form);
  };

  if (isLoading) {
    return (
      <AppLayout>
        <div className="flex items-center justify-center h-64 text-muted-foreground">
          Loading settings...
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-2xl">
        <h2 className="text-xl font-bold mb-6">Chamber Configuration</h2>
        
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="rounded-xl border bg-card p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">Public Profile</h3>
              <p className="text-sm text-muted-foreground mb-4">Information displayed in the Hub app.</p>
              
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Chamber Name</label>
                  <input 
                    type="text" 
                    value={form.chamberName}
                    onChange={e => setForm({...form, chamberName: e.target.value})}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:ring-1 focus:ring-ring"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Email</label>
                    <input 
                      type="email" 
                      value={form.contactEmail}
                      onChange={e => setForm({...form, contactEmail: e.target.value})}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:ring-1 focus:ring-ring"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Contact Phone</label>
                    <input 
                      type="text" 
                      value={form.contactPhone}
                      onChange={e => setForm({...form, contactPhone: e.target.value})}
                      className="w-full h-10 rounded-md border border-input bg-background px-3 text-sm focus:ring-1 focus:ring-ring"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">Office Address</label>
                  <textarea 
                    value={form.address}
                    onChange={e => setForm({...form, address: e.target.value})}
                    rows={3}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus:ring-1 focus:ring-ring resize-none"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-card p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-1">Registration Rules</h3>
              <p className="text-sm text-muted-foreground mb-4">Control how new businesses join the ecosystem.</p>
              
              <div className="space-y-4">
                <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={form.allowNewRegistrations}
                    onChange={e => setForm({...form, allowNewRegistrations: e.target.checked})}
                    className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
                  />
                  <div>
                    <div className="font-medium text-sm">Allow new mobile registrations</div>
                    <div className="text-xs text-muted-foreground">Open the portal for businesses to self-register via the app.</div>
                  </div>
                </label>
                
                <label className="flex items-center gap-3 p-3 border rounded-lg hover:bg-muted/50 transition-colors cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={form.requireApproval}
                    onChange={e => setForm({...form, requireApproval: e.target.checked})}
                    className="w-4 h-4 rounded border-input text-primary focus:ring-primary"
                  />
                  <div>
                    <div className="font-medium text-sm">Require admin approval</div>
                    <div className="text-xs text-muted-foreground">New accounts must be verified by staff before they become active.</div>
                  </div>
                </label>
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <button 
              type="submit"
              disabled={updateSettings.isPending}
              className="flex items-center gap-2 rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50"
            >
              {updateSettings.isPending ? "Saving..." : (
                <>
                  <Save className="h-4 w-4" />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
