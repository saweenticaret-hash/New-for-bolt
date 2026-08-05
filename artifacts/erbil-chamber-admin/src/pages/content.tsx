import { useState } from "react";
import { AppLayout } from "@/components/layout/app-layout";
import { useContent, useUpdateContent, useAddContent } from "@/lib/hooks";
import { Plus, Newspaper, Calendar, Megaphone, Edit3 } from "lucide-react";
import { ContentItem } from "@/lib/mock-api";

export default function Content() {
  const { data: content, isLoading } = useContent();
  const updateContent = useUpdateContent();
  const addContent = useAddContent();
  const [filter, setFilter] = useState("all");
  const [isAdding, setIsAdding] = useState(false);
  const [newPost, setNewPost] = useState<{ title: string; type: ContentItem["type"] }>({ title: "", type: "news" });

  const filtered = content?.filter(c => filter === "all" || c.type === filter);

  const toggleStatus = (item: ContentItem) => {
    const newStatus = item.status === "published" ? "draft" : "published";
    const update = { status: newStatus, published: newStatus === "published" ? new Date().toISOString() : undefined };
    updateContent.mutate({ id: item.id, data: update as Partial<ContentItem> });
  };

  const getIcon = (type: string) => {
    if (type === "news") return <Newspaper className="h-5 w-5 text-blue-600" />;
    if (type === "event") return <Calendar className="h-5 w-5 text-green-600" />;
    return <Megaphone className="h-5 w-5 text-amber-600" />;
  };

  const handleAdd = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newPost.title.trim()) return;
    addContent.mutate(
      { title: newPost.title.trim(), type: newPost.type, status: "draft" },
      {
        onSuccess: () => {
          setNewPost({ title: "", type: "news" });
          setIsAdding(false);
        },
      },
    );
  };

  return (
    <AppLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 items-start sm:items-center">
          <div className="flex gap-2">
            {["all", "news", "event", "announcement"].map((t) => (
              <button
                key={t}
                onClick={() => setFilter(t)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-colors ${
                  filter === t ? "bg-primary text-primary-foreground shadow-sm" : "bg-card border text-muted-foreground hover:bg-muted"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          <button
            onClick={() => setIsAdding((open) => !open)}
            className="flex items-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors shadow-sm"
          >
            <Plus className="h-4 w-4" />
            {isAdding ? "Close Form" : "Create Post"}
          </button>
        </div>

        {isAdding && (
          <form onSubmit={handleAdd} className="rounded-xl border border-primary/20 bg-primary/5 p-5 shadow-sm">
            <div className="mb-4">
              <h3 className="font-semibold">Create content</h3>
              <p className="text-sm text-muted-foreground">New content is saved as a draft. Publish it when it is ready for members.</p>
            </div>
            <div className="flex flex-col gap-3 md:flex-row">
              <input
                required
                value={newPost.title}
                onChange={(e) => setNewPost({ ...newPost, title: e.target.value })}
                placeholder="Headline or announcement title"
                className="h-10 flex-1 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <select
                value={newPost.type}
                onChange={(e) => setNewPost({ ...newPost, type: e.target.value as ContentItem["type"] })}
                className="h-10 rounded-md border border-input bg-card px-3 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              >
                <option value="news">News</option>
                <option value="event">Event</option>
                <option value="announcement">Announcement</option>
              </select>
              <button
                type="submit"
                disabled={addContent.isPending}
                className="h-10 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
              >
                {addContent.isPending ? "Saving..." : "Save Draft"}
              </button>
            </div>
          </form>
        )}

        <div className="rounded-xl border bg-card shadow-sm overflow-hidden">
          {isLoading ? (
            <div className="p-8 text-center text-muted-foreground">Loading content...</div>
          ) : (
            <table className="w-full text-sm">
              <tbody className="divide-y">
                {filtered?.map((c) => (
                  <tr key={c.id} className="hover:bg-muted/10 transition-colors group">
                    <td className="px-6 py-4 w-12 text-center">
                      <div className="p-2 bg-muted/50 rounded-lg inline-flex">
                        {getIcon(c.type)}
                      </div>
                    </td>
                    <td className="px-2 py-4">
                      <div className="font-medium text-base mb-1">{c.title}</div>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="capitalize font-medium">{c.type}</span>
                        {c.published && (
                          <span>&middot; Published {new Date(c.published).toLocaleDateString()}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button 
                          onClick={() => toggleStatus(c)}
                          className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                            c.status === "published" 
                              ? "bg-green-50 text-green-700 hover:bg-green-100"
                              : c.status === "draft"
                              ? "bg-gray-100 text-gray-700 hover:bg-gray-200"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          {c.status === "published" ? "Unpublish" : "Publish"}
                        </button>
                        <button className="p-2 text-muted-foreground hover:text-primary bg-transparent hover:bg-muted rounded-md transition-colors opacity-0 group-hover:opacity-100">
                          <Edit3 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
                {filtered?.length === 0 && (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-muted-foreground">
                      No content items found.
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
