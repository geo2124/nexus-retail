import { Link, useRouterState } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  LayoutGrid, ShoppingCart, Boxes, Truck, Users, Gauge, FileStack, FileBarChart, Percent, Network, Puzzle,
  Building2, Package, Search, Bell, PanelLeftClose, PanelLeftOpen, Radio, PenLine,
} from "lucide-react";
import { NexusLogo, NexusMark } from "./logo";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const nav = [
  { label: "Workspace", items: [{ to: "/", title: "Home", icon: LayoutGrid }] },
  { label: "Nexus ERP", items: [
    { to: "/erp", title: "ERP Overview", icon: Gauge },
    { to: "/erp/sales", title: "Sales & CRM", icon: ShoppingCart },
    { to: "/erp/inventory", title: "Inventory", icon: Boxes },
    { to: "/erp/purchasing", title: "Purchasing", icon: Truck },
    { to: "/erp/hr", title: "HR & Payroll", icon: Users },
  ] },
  { label: "Nexus Ledger", items: [
    { to: "/accounting", title: "Finance Dashboard", icon: Gauge },
    { to: "/accounting/transactions", title: "Transactions", icon: FileStack },
    { to: "/accounting/reports", title: "Reports", icon: FileBarChart },
    { to: "/accounting/tax", title: "Tax Engine", icon: Percent },
    { to: "/accounting/structure", title: "Company Structure", icon: Network },
    { to: "/accounting/addons", title: "Add-ons & Widgets", icon: Puzzle },
  ] },
  { label: "Platform Admin", items: [
    { to: "/admin", title: "Tenants", icon: Building2 },
    { to: "/admin/packages", title: "Packages", icon: Package },
  ] },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const path = useRouterState({ select: (r) => r.location.pathname });
  const { companyName, mode } = useStore();
  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className={cn("sticky top-0 flex h-screen shrink-0 flex-col bg-sidebar text-sidebar-foreground transition-all", collapsed ? "w-[72px]" : "w-[264px]")}>
        <div className="flex h-16 items-center px-5 border-b border-sidebar-border">
          {collapsed ? <NexusMark className="h-6 w-10" /> : <NexusLogo />}
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          {nav.map((g) => (
            <div key={g.label}>
              {!collapsed && <div className="px-3 pb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-sidebar-foreground/45">{g.label}</div>}
              <ul className="space-y-0.5">
                {g.items.map((i) => {
                  const active = path === i.to;
                  return (
                    <li key={i.to}>
                      <Link to={i.to} title={i.title}
                        className={cn("group flex items-center gap-3 rounded-lg px-3 py-2 text-[13.5px] transition-colors",
                          active ? "bg-sidebar-accent text-sidebar-accent-foreground" : "hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
                          collapsed && "justify-center px-0")}>
                        <i.icon className={cn("h-[17px] w-[17px] shrink-0", active ? "text-sidebar-primary" : "opacity-70")} />
                        {!collapsed && <span className="truncate">{i.title}</span>}
                        {!collapsed && active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-sidebar-primary" />}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>
        <button onClick={() => setCollapsed((c) => !c)} className="flex h-12 items-center gap-3 border-t border-sidebar-border px-6 text-xs hover:text-sidebar-accent-foreground">
          {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <><PanelLeftClose className="h-4 w-4" /> Collapse</>}
        </button>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b bg-card/85 px-8 backdrop-blur">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input placeholder="Search records, accounts, reports…" className="h-10 w-full rounded-lg border bg-background pl-9 pr-16 text-sm outline-hidden focus:border-primary" />
            <kbd className="absolute right-3 top-1/2 -translate-y-1/2 rounded border bg-muted px-1.5 text-[10px] text-muted-foreground">⌘K</kbd>
          </div>
          <div className="ml-auto flex items-center gap-3">
            <Link to="/accounting" className="flex items-center gap-2 rounded-full border bg-background px-3 py-1.5 text-xs font-medium">
              {mode === "realtime" ? <Radio className="h-3.5 w-3.5 text-success" /> : <PenLine className="h-3.5 w-3.5 text-warning" />}
              {mode === "realtime" ? "Real-time ledger" : "Posting ledger"}
            </Link>
            <button className="relative grid h-10 w-10 place-items-center rounded-lg border bg-background" aria-label="Notifications">
              <Bell className="h-4 w-4" /><span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-primary" />
            </button>
            <div className="flex items-center gap-3 border-l pl-4">
              <div className="grid h-9 w-9 place-items-center rounded-lg bg-ink text-xs font-bold text-ink-foreground">KA</div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">{companyName}</div>
                <div className="text-xs text-muted-foreground">Khaled A. · Owner</div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 px-10 py-9">{children}</main>
      </div>
    </div>
  );
}
