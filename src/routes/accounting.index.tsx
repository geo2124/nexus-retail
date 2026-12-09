import { createFileRoute, Link } from "@tanstack/react-router";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { Package, Briefcase, Layers, Radio, PenLine, Check, ArrowRight } from "lucide-react";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Stat } from "@/components/app/kit";
import { useStore, monthly, type CompanyType, type AccountingMode } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/accounting/")({
  head: () => meta("Finance Dashboard", "Company setup, accounting mode and live financial position."),
  component: AcctHome,
});

const types: { v: CompanyType; t: string; d: string; icon: typeof Package }[] = [
  { v: "product", t: "Product-based", d: "Inventory, COGS, stock valuation and landed cost.", icon: Package },
  { v: "service", t: "Service-based", d: "Time, projects, retainers and deferred revenue.", icon: Briefcase },
  { v: "hybrid", t: "Hybrid", d: "Both product and service ledgers with split margins.", icon: Layers },
];
const modes: { v: AccountingMode; t: string; d: string; icon: typeof Radio }[] = [
  { v: "realtime", t: "Real-time", d: "Integrated with Nexus ERP. Numbers update live, no accountant intervention.", icon: Radio },
  { v: "posting", t: "Posting", d: "Every inbound and outbound transaction is reviewed, edited and posted by the accountant.", icon: PenLine },
];

function Choice({ active, onClick, icon: I, t, d }: { active: boolean; onClick: () => void; icon: typeof Radio; t: string; d: string }) {
  return (
    <button onClick={onClick} className={cn("relative rounded-xl border p-5 text-left transition", active ? "border-primary bg-accent/60 ring-3 ring-primary/15" : "bg-card hover:border-primary/40")}>
      {active && <span className="absolute right-4 top-4 grid h-5 w-5 place-items-center rounded-full bg-primary text-primary-foreground"><Check className="h-3 w-3" /></span>}
      <I className="h-5 w-5 text-primary" /><div className="mt-3 font-semibold">{t}</div><div className="mt-1 text-sm text-muted-foreground">{d}</div>
    </button>
  );
}

function AcctHome() {
  const s = useStore();
  const pending = s.tx.filter((t) => t.status !== "posted").length;
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus Ledger" title="Finance dashboard" description={`${s.companyName} · FY 2026 · Consolidated (3 branches)`} />
      <Panel title="Company setup" subtitle="Defines the chart of accounts template and how transactions reach the books">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Business model</div>
        <div className="grid grid-cols-3 gap-4">{types.map((x) => <Choice key={x.v} active={s.companyType === x.v} onClick={() => s.setCompanyType(x.v)} icon={x.icon} t={x.t} d={x.d} />)}</div>
        <div className="mb-2 mt-6 text-xs font-semibold uppercase tracking-wider text-muted-foreground">Accounting type</div>
        <div className="grid grid-cols-2 gap-4">{modes.map((x) => <Choice key={x.v} active={s.mode === x.v} onClick={() => s.setMode(x.v)} icon={x.icon} t={x.t} d={x.d} />)}</div>
      </Panel>
      <div className="mt-6 grid grid-cols-4 gap-5">
        <Stat label="Revenue" value="$1,680,500" delta="+12.4%" />
        <Stat label="Net profit" value="$210,200" delta="+6.1%" hint="12.5% margin" />
        <Stat label="Receivables" value="$196,450" hint="DSO 38 days" />
        <Stat label="Payables" value="$148,900" hint="DPO 41 days" />
      </div>
      <div className="mt-6 grid grid-cols-3 gap-5">
        <Panel title="Monthly P&L" subtitle="Thousands USD" className="col-span-2">
          <div className="h-72"><ResponsiveContainer><BarChart data={monthly}><CartesianGrid vertical={false} stroke="var(--border)" /><XAxis dataKey="m" tickLine={false} axisLine={false} fontSize={12} /><YAxis tickLine={false} axisLine={false} fontSize={12} width={36} /><Tooltip /><Bar dataKey="revenue" fill="var(--chart-1)" radius={[4, 4, 0, 0]} /><Bar dataKey="expenses" fill="var(--chart-2)" radius={[4, 4, 0, 0]} /></BarChart></ResponsiveContainer></div>
        </Panel>
        <Panel title={s.mode === "posting" ? "Posting queue" : "Live sync"}>
          {s.mode === "posting" ? (
            <><div className="num font-display text-5xl font-bold">{pending}</div><p className="mt-2 text-sm text-muted-foreground">transactions waiting for review and posting.</p>
              <Link to="/accounting/transactions" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary">Open posting queue <ArrowRight className="h-4 w-4" /></Link></>
          ) : (
            <><div className="flex items-center gap-2 text-sm font-semibold text-success"><span className="h-2.5 w-2.5 animate-pulse rounded-full bg-success" />Connected to Nexus ERP</div><p className="mt-3 text-sm text-muted-foreground">Sales, purchasing and payroll documents post the moment they are confirmed.</p>
              <div className="mt-6 space-y-3 text-sm">{["Sales", "Purchasing", "HR & Payroll", "Inventory"].map((m) => <div key={m} className="flex justify-between border-b pb-2"><span>{m}</span><span className="text-success font-medium">Synced</span></div>)}</div></>
          )}
        </Panel>
      </div>
    </div>
  );
}
