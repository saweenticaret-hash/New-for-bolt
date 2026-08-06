import { useState, type Dispatch, type SetStateAction } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useBusinesses, useUpdateBusiness, useDeleteBusiness, useAddBusiness } from "@/lib/hooks";
import { Search, Plus, CheckCircle2, ShieldAlert, Pencil, X } from "lucide-react";
import { Business } from "@/lib/mock-api";

const BUSINESS_SECTORS = [
  "Agriculture",
  "Construction",
  "Education",
  "Energy",
  "Finance & Banking",
  "Food & Beverage",
  "Healthcare",
  "Import & Export",
  "Manufacturing",
  "Real Estate",
  "Retail",
  "Technology",
  "Tourism & Hospitality",
  "Transport & Logistics",
  "Professional Services",
];

const emptyNewBusiness = {
  name: "",
  nameAr: "",
  nameKu: "",
  category: "",
  city: "",
  owner: "",
  description: "",
  address: "",
  phone: "",
  whatsapp: "",
  email: "",
  website: "",
  workingHours: "",
  employees: "",
  yearsExperience: "",
};

type BusinessFormState = typeof emptyNewBusiness;

const businessToForm = (business: Business): BusinessFormState => ({
  name: business.name,
  nameAr: business.nameAr ?? "",
  nameKu: business.nameKu ?? "",
  category: business.category,
  city: business.city,
  owner: business.owner ?? "",
  description: business.description ?? "",
  address: business.address ?? "",
  phone: business.phone ?? "",
  whatsapp: business.whatsapp ?? "",
  email: business.email ?? "",
  website: business.website ?? "",
  workingHours: business.workingHours ?? "",
  employees: business.employees?.toString() ?? "",
  yearsExperience: business.yearsExperience?.toString() ?? "",
});

const businessFormPayload = (form: BusinessFormState) => ({
  ...form,
  employees: form.employees ? Number(form.employees) : 0,
  yearsExperience: form.yearsExperience ? Number(form.yearsExperience) : 0,
  website: form.website.trim() || null,
});

function BusinessFormFields({
  value,
  onChange,
}: {
  value: BusinessFormState;
  onChange: Dispatch<SetStateAction<BusinessFormState>>;
}) {
  const setField = (field: keyof BusinessFormState, fieldValue: string) => {
    onChange((current) => ({ ...current, [field]: fieldValue }));
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        <input
          required
          value={value.name}
          onChange={(e) => setField("name", e.target.value)}
          placeholder="Business name"
          className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        />
        <fieldset className="rounded-md border border-input bg-card p-3 md:col-span-1">
          <legend className="px-1 text-sm font-medium">Sector or category</legend>
          <p className="mb-2 text-xs text-muted-foreground">Select one sector from the list.</p>
          <div className="grid max-h-40 grid-cols-1 gap-2 overflow-y-auto pr-1 sm:grid-cols-2 md:grid-cols-1">
            {BUSINESS_SECTORS.map((sector) => (
              <label key={sector} className="flex cursor-pointer items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={value.category === sector}
                  onChange={() => setField("category", value.category === sector ? "" : sector)}
                  className="h-4 w-4 rounded border-input accent-primary"
                />
                <span>{sector}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <input
          required
          value={value.city}
          onChange={(e) => setField("city", e.target.value)}
          placeholder="City"
          className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
        />
      </div>
      <div className="mt-4 border-t border-primary/10 pt-4">
        <p className="mb-3 text-sm font-medium">Business information</p>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <input value={value.owner} onChange={(e) => setField("owner", e.target.value)} placeholder="Owner or managing director" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
          <input value={value.workingHours} onChange={(e) => setField("workingHours", e.target.value)} placeholder="Working hours (e.g. Sat–Thu: 08:00–17:00)" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
          <input value={value.address} onChange={(e) => setField("address", e.target.value)} placeholder="Full business address" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
          <input value={value.phone} onChange={(e) => setField("phone", e.target.value)} placeholder="Phone number" type="tel" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
          <input value={value.whatsapp} onChange={(e) => setField("whatsapp", e.target.value)} placeholder="WhatsApp number" type="tel" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
          <input value={value.email} onChange={(e) => setField("email", e.target.value)} placeholder="Business email" type="email" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
          <input value={value.website} onChange={(e) => setField("website", e.target.value)} placeholder="Website" type="url" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
          <div className="grid grid-cols-2 gap-3">
            <input value={value.employees} onChange={(e) => setField("employees", e.target.value)} placeholder="Employees" type="number" min="0" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
            <input value={value.yearsExperience} onChange={(e) => setField("yearsExperience", e.target.value)} placeholder="Years active" type="number" min="0" className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
          </div>
          <textarea value={value.description} onChange={(e) => setField("description", e.target.value)} placeholder="Short business description" rows={3} className="rounded-md border border-input bg-card px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-ring md:col-span-2" />
        </div>
      </div>
    </>
  );
}

export default function Businesses() {
  const { data: businesses, isLoading } = useBusinesses();
  const updateBusiness = useUpdateBusiness();
  const deleteBusiness = useDeleteBusiness();
  const addBusiness = useAddBusiness();
  
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [isAdding, setIsAdding] = useState(false);
  const [newBusiness, setNewBusiness] = useState(emptyNewBusiness);
  const [editingBusiness, setEditingBusiness] = useState<Business | null>(null);
  const [editBusiness, setEditBusiness] = useState(emptyNewBusiness);
  
  const filtered = businesses?.filter(b => {
    if (search && !b.name.toLowerCase().includes(search.toLowerCase())) return false;
    if (filter !== "all" && b.status !== filter) return false;
    return true;
  });

  const toggleVerify = (business: Business) => {
    updateBusiness.mutate({ id: business.id, data: { verified: !business.verified } });
  };

  const changeStatus = (business: Business, newStatus: Business["status"]) => {
    updateBusiness.mutate({ id: business.id, data: { status: newStatus } });
  };

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newBusiness.name.trim() || !newBusiness.category.trim() || !newBusiness.city.trim()) return;
    addBusiness.mutate(
      {
        ...businessFormPayload(newBusiness),
        status: "pending",
        verified: false,
        rating: 0,
      },
      {
        onSuccess: () => {
          setNewBusiness(emptyNewBusiness);
          setIsAdding(false);
        },
      },
    );
  };

  const startEditing = (business: Business) => {
    setEditingBusiness(business);
    setEditBusiness(businessToForm(business));
    setIsAdding(false);
  };

  const handleEdit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!editingBusiness || !editBusiness.name.trim() || !editBusiness.category.trim() || !editBusiness.city.trim()) return;
    updateBusiness.mutate(
      { id: editingBusiness.id, data: businessFormPayload(editBusiness) },
      { onSuccess: () => setEditingBusiness(null) },
    );
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          <div className="flex gap-2 w-full sm:w-auto">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input 
                value={search}
                onChange={e => setSearch(e.target.value)}
                type="text" 
                placeholder="Search businesses..." 
                className="h-9 w-full rounded-md border border-input bg-card pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <select 
              value={filter}
              onChange={e => setFilter(e.target.value)}
              className="h-9 rounded-md border border-input bg-card px-3 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
          <button
            onClick={() => setIsAdding((open) => !open)}
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
          >
            <Plus className="h-4 w-4" />
            {isAdding ? "Close Form" : "Add Business"}
          </button>
        </div>

        {isAdding && (
          <form onSubmit={handleAdd} className="rounded-xl border border-primary/20 bg-primary/5 p-5 shadow-sm">
            <div className="mb-4">
              <h3 className="font-semibold">Register a business</h3>
              <p className="text-sm text-muted-foreground">New entries start as pending until staff verify them.</p>
            </div>
            <BusinessFormFields value={newBusiness} onChange={setNewBusiness} />
            <div className="mt-4 flex justify-end">
              <button
                type="submit"
                disabled={addBusiness.isPending}
                className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
              >
                {addBusiness.isPending ? "Saving..." : "Save Business"}
              </button>
            </div>
          </form>
        )}

        {editingBusiness && (
          <form onSubmit={handleEdit} className="rounded-xl border border-primary/20 bg-primary/5 p-5 shadow-sm">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h3 className="font-semibold">Edit business: {editingBusiness.name}</h3>
                <p className="text-sm text-muted-foreground">Update the saved profile information, then save your changes.</p>
              </div>
              <button type="button" onClick={() => setEditingBusiness(null)} className="rounded-md p-1 text-muted-foreground hover:bg-muted" aria-label="Close edit form">
                <X className="h-4 w-4" />
              </button>
            </div>
            <BusinessFormFields value={editBusiness} onChange={setEditBusiness} />
            <div className="mt-4 flex justify-end gap-2">
              <button type="button" onClick={() => setEditingBusiness(null)} className="rounded-md border border-input bg-card px-4 py-2 text-sm font-medium hover:bg-muted">
                Cancel
              </button>
              <button type="submit" disabled={updateBusiness.isPending} className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60">
                {updateBusiness.isPending ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        )}

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading businesses...</div>
          ) : (
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/20 text-left text-muted-foreground">
                  <th className="px-6 py-3 font-medium">Business Name</th>
                  <th className="px-6 py-3 font-medium">Category</th>
                  <th className="px-6 py-3 font-medium">Location</th>
                  <th className="px-6 py-3 font-medium">Verification</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {filtered?.map((b) => (
                  <tr key={b.id} className="hover:bg-muted/10 transition-colors group">
                    <td className="px-6 py-4 font-medium">{b.name}</td>
                    <td className="px-6 py-4 text-muted-foreground">{b.category}</td>
                    <td className="px-6 py-4 text-muted-foreground">{b.city}</td>
                    <td className="px-6 py-4">
                      <button 
                        onClick={() => toggleVerify(b)}
                        className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full transition-colors ${
                          b.verified ? "bg-blue-50 text-blue-700 hover:bg-blue-100" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {b.verified ? <CheckCircle2 className="h-3.5 w-3.5" /> : <ShieldAlert className="h-3.5 w-3.5" />}
                        {b.verified ? "Verified" : "Unverified"}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={b.status}
                        onChange={(e) => changeStatus(b, e.target.value as any)}
                        className={`text-xs font-medium rounded-full px-2 py-1 border-0 focus:ring-2 focus:ring-ring cursor-pointer ${
                          b.status === "active" ? "bg-green-50 text-green-700" : 
                          b.status === "pending" ? "bg-amber-50 text-amber-700" : 
                          "bg-red-50 text-red-700"
                        }`}
                      >
                        <option value="active">Active</option>
                        <option value="pending">Pending</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-3">
                        <button onClick={() => startEditing(b)} className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline">
                          <Pencil className="h-3.5 w-3.5" />
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Delete ${b.name}?`)) deleteBusiness.mutate(b.id);
                          }}
                          className="text-xs font-medium text-destructive hover:underline"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered?.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-muted-foreground">
                      No businesses found matching your criteria.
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
