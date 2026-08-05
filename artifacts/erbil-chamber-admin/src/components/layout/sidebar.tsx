import { Link, useLocation } from "wouter";
import { 
  Building2, 
  Users, 
  TrendingUp, 
  Newspaper, 
  FileText, 
  Settings, 
  LayoutDashboard,
  LogOut
} from "lucide-react";
import { cn } from "@/lib/utils";
import logoUrl from "@assets/LOGO_1785950465782.png";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/businesses", label: "Businesses", icon: Building2 },
  { href: "/members", label: "Members", icon: Users },
  { href: "/market", label: "Market Prices", icon: TrendingUp },
  { href: "/content", label: "Content", icon: Newspaper },
  { href: "/requests", label: "Requests", icon: FileText },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="flex h-full w-64 flex-col bg-sidebar border-r border-sidebar-border shadow-sm">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border bg-sidebar shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-md bg-white p-1 flex items-center justify-center">
            <img src={logoUrl} alt="Erbil Chamber Logo" className="h-full w-full object-contain" />
          </div>
          <span className="font-bold text-sidebar-foreground text-sm leading-tight">
            Erbil Chamber<br />Admin
          </span>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto py-6 px-4">
        <div className="space-y-1">
          {navItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Link key={item.href} href={item.href}>
                <div
                  className={cn(
                    "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-accent-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="p-4 border-t border-sidebar-border">
        <button className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground transition-colors">
          <LogOut className="h-4 w-4" />
          Sign Out
        </button>
      </div>
    </div>
  );
}
