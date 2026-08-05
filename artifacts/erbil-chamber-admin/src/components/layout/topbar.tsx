import { Bell, Search } from "lucide-react";
import { useLocation } from "wouter";

const routeTitles: Record<string, string> = {
  "/": "Overview",
  "/businesses": "Business Directory",
  "/members": "Member Management",
  "/market": "Market Prices",
  "/content": "News & Events",
  "/requests": "Requests & Investments",
  "/settings": "Chamber Settings",
};

export function Topbar() {
  const [location] = useLocation();
  const title = routeTitles[location] || "Dashboard";

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b bg-card px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <h1 className="text-xl font-bold tracking-tight text-foreground">
          {title}
        </h1>
      </div>
      
      <div className="flex items-center gap-4">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input 
            type="text" 
            placeholder="Search hub..." 
            className="h-9 w-64 rounded-md border border-input bg-transparent pl-9 pr-4 text-sm focus:outline-none focus:ring-1 focus:ring-ring"
          />
        </div>
        <button className="relative p-2 rounded-full hover:bg-accent text-muted-foreground hover:text-foreground transition-colors">
          <Bell className="h-5 w-5" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-destructive border-2 border-card"></span>
        </button>
        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground font-medium text-sm">
          A
        </div>
      </div>
    </header>
  );
}
