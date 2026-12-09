import { createFileRoute, Link } from "@tanstack/react-router";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { ShoppingCart, Boxes, Truck, Users, ArrowRight } from "lucide-react";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Stat, Badge, Table } from "@/components/app/kit";
import { monthly } from "@/lib/store";

export const Route = createFileRoute("/erp/")({
  head: () => meta("ERP Overview", "Operational overview across sales, inventory, purchasing and HR."),
  component: ErpHome,
});

const mods = [
  { to: "/erp/sales", name: "Sales & CRM", icon: ShoppingCart, kpi: "148 open orders" },
  { to: "/erp/inventory", name: "Inventory", icon: Boxes, kpi: "12 items low stock" },
  { to: "/erp/purchasing", name: "Purchasing", icon: Truck, kpi: "9 POs awaiting receipt" },
  { to: "/erp/hr", name: "HR & Payroll", icon: Users, kpi: "212 employees" },
] as const;

const byBranch = [{ b: "Dubai HQ", v: 742 }, { b: "Riyadh", v: 518 }, { b: "Beirut", v: 421 }];

function ErpHome() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus ERP" title="Operations overview" description="Live operational activity across all branches. Every confirmed document syncs to Nexus Ledger automatically." />
      <div className="grid grid-cols-4 gap-5">
        {mods.map((m) => (
          <Link key={m.name} to={m.to} className="group flex items-center gap-4 rounded-xl border bg-card p-5 shadow-soft hover:border-primary/50">
            <div className="grid h-11 w-11 place-items-center rounded-lg bg-accent text-accent-foreground"><m.icon className="h-5 w-5" /></div>
            <div className="min-w-0"><div className="font-semibold">{m.name}</div><div className="text-xs text-muted-foreground">{m.kpi}</div></div>
            <ArrowRight className="ml-auto h-4 w-4 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-primary" />
          </Link>
        ))}
      </div>
      <div className="mt-6 grid grid-cols-4 gap-5">
        <Stat label="Orders this month" value="1,284" delta="+8.2%" />
        <Stat label="Avg. fulfilment" value="2.4 days" delta="-0.3d" hint="faster" />
        <Stat label="Inventory value" value="$312.8K" delta="+4.0%" />
        <Stat label="Headcount" value="212" delta="+6" hint="this quarter" />
      </div>
      <div className="mt-6 grid grid-cols-3 gap-5">
        <Panel title="Revenue vs. operating cost" subtitle="Thousands USD · 2026" className="col-span-2">
          <div className="h-72"><ResponsiveContainer><AreaChart data={monthly}>
            <defs><linearGradient id="r" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--chart-1)" stopOpacity={0.35} /><stop offset="1" stopColor="var(--chart-1)" stopOpacity={0} /></linearGradient></defs>
            <CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} width={36} />
            <Tooltip /><Area dataKey="revenue" stroke="var(--chart-1)" strokeWidth={2.5} fill="url(#r)" /><Area dataKey="expenses" stroke="var(--chart-2)" strokeWidth={2} fill="transparent" />
          </AreaChart></ResponsiveContainer></div>
        </Panel>
        <Panel title="Sales by branch" subtitle="Thousands USD · YTD">
          <div className="h-72"><ResponsiveContainer><BarChart data={byBranch} layout="vertical">
            <XAxis type="number" hide /><YAxis dataKey="b" type="category" tickLine={false} axisLine={false} fontSize={12} width={80} />
            <Tooltip /><Bar dataKey="v" fill="var(--chart-1)" radius={[0, 6, 6, 0]} barSize={26} />
          </BarChart></ResponsiveContainer></div>
        </Panel>
      </div>
      <Panel title="Recent activity" className="mt-6" pad={false}>
        <Table head={["Document", "Module", "Branch", "Owner", "Status"]}>
          {[["SO-2291 · Halden Logistics", "Sales", "Dubai HQ", "Nadine K.", "Posted"], ["PO-0813 · Kobe Steel", "Purchasing", "Beirut", "Fadi M.", "Pending"], ["MV-5521 · Transfer WH1→WH3", "Inventory", "Riyadh", "Sami T.", "Posted"], ["PR-12 · December payroll", "HR", "All", "Hiba R.", "Review"]].map((r) => (
            <tr key={r[0]}><td className="font-medium">{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td><td><Badge>{r[4] ?? ""}</Badge></td></tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
