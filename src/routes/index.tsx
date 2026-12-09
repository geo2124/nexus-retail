import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight, ShoppingCart, Boxes, Truck, Users, FileBarChart, Percent, Network, Wrench, Building2, Package, Lock } from "lucide-react";
import { meta } from "@/lib/head";
import { NexusMark } from "@/components/app/logo";
import { Stat } from "@/components/app/kit";

export const Route = createFileRoute("/")({
  head: () => meta("Workspace", "Launch Nexus ERP modules, Nexus Ledger accounting and platform administration."),
  component: Home,
});

const apps = [
  { to: "/erp/sales", name: "Sales & CRM", desc: "Pipeline, quotes, orders", icon: ShoppingCart, suite: "ERP" },
  { to: "/erp/inventory", name: "Inventory", desc: "Stock, warehouses, moves", icon: Boxes, suite: "ERP" },
  { to: "/erp/purchasing", name: "Purchasing", desc: "RFQs, POs, vendors", icon: Truck, suite: "ERP" },
  { to: "/erp/hr", name: "HR & Payroll", desc: "Employees, leave, payroll", icon: Users, suite: "ERP" },
  { to: "/accounting/reports", name: "Financial Reports", desc: "COA, ledgers, P&L, BS", icon: FileBarChart, suite: "Ledger" },
  { to: "/accounting/tax", name: "Tax Engine", desc: "VAT, WHT, excise rules", icon: Percent, suite: "Ledger" },
  { to: "/accounting/structure", name: "Structure", desc: "Branches, departments", icon: Network, suite: "Ledger" },
  { to: "/accounting/addons", name: "Maintenance", desc: "Work orders & contracts", icon: Wrench, suite: "Add-on" },
] as const;

function Home() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <div className="relative overflow-hidden rounded-2xl bg-ink px-12 py-12 text-ink-foreground">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border-[28px] border-primary/15" />
        <div className="absolute right-40 -bottom-32 h-72 w-72 rounded-full border-[28px] border-primary/10" />
        <div className="relative flex items-center gap-10">
          <div className="max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Good evening, Khaled</div>
            <h1 className="mt-3 text-[40px] font-extrabold leading-[1.1]">One connected core for operations and finance.</h1>
            <p className="mt-4 text-[15px] text-ink-foreground/65">Every sale, receipt and payroll run flows from Nexus ERP into Nexus Ledger — live, or queued for your accountant to review and post.</p>
            <div className="mt-7 flex gap-3">
              <Link to="/erp" className="inline-flex h-11 items-center gap-2 rounded-lg bg-primary px-5 text-sm font-semibold text-primary-foreground">Open Nexus ERP <ArrowUpRight className="h-4 w-4" /></Link>
              <Link to="/accounting" className="inline-flex h-11 items-center gap-2 rounded-lg border border-ink-foreground/20 px-5 text-sm font-semibold">Open Nexus Ledger</Link>
            </div>
          </div>
          <NexusMark className="ml-auto hidden h-40 w-64 shrink-0 xl:block" />
        </div>
      </div>

      <div className="mt-8 grid grid-cols-4 gap-5">
        <Stat label="Revenue (YTD)" value="$1.68M" delta="+12.4%" hint="vs last year" />
        <Stat label="Open sales orders" value="148" delta="+9" hint="this week" />
        <Stat label="Awaiting posting" value="5" hint="journal entries" />
        <Stat label="Cash position" value="$485.5K" delta="+3.1%" hint="all branches" />
      </div>

      <div className="mt-12 flex items-end justify-between">
        <div><h2 className="text-xl font-bold">Applications</h2><p className="text-sm text-muted-foreground">Modules installed for Halden Group</p></div>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-5">
        {apps.map((a) => (
          <Link key={a.name} to={a.to} className="group rounded-xl border bg-card p-6 shadow-soft transition hover:-translate-y-0.5 hover:border-primary/50">
            <div className="flex items-start justify-between">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent text-accent-foreground"><a.icon className="h-5 w-5" /></div>
              <span className="text-[10.5px] font-semibold uppercase tracking-wider text-muted-foreground">{a.suite}</span>
            </div>
            <div className="mt-5 font-semibold">{a.name}</div>
            <div className="text-sm text-muted-foreground">{a.desc}</div>
          </Link>
        ))}
      </div>

      <div className="mt-12 grid grid-cols-3 gap-5">
        <Link to="/admin" className="rounded-xl border bg-card p-6 shadow-soft hover:border-primary/50"><Building2 className="h-5 w-5 text-primary" /><div className="mt-4 font-semibold">Tenant accounts</div><div className="text-sm text-muted-foreground">Create, activate, set expiry, seed demo data.</div></Link>
        <Link to="/admin/packages" className="rounded-xl border bg-card p-6 shadow-soft hover:border-primary/50"><Package className="h-5 w-5 text-primary" /><div className="mt-4 font-semibold">Packages & pricing</div><div className="text-sm text-muted-foreground">Bundle products, modules and user seats.</div></Link>
        <div className="rounded-xl border border-dashed p-6 text-muted-foreground"><Lock className="h-5 w-5" /><div className="mt-4 font-semibold text-foreground">More modules</div><div className="text-sm">Manufacturing, Projects, POS — available in Enterprise.</div></div>
      </div>
    </div>
  );
}
