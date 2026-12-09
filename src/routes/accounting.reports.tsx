import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BookOpen, ListTree, Scale, TrendingUp, Landmark, Receipt, Waves, Building } from "lucide-react";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Table, ExportButtons } from "@/components/app/kit";
import { coa, useStore, branches, departments } from "@/lib/store";
import { money, type Row } from "@/lib/export";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/accounting/reports")({
  head: () => meta("Financial Reports", "Chart of accounts, ledgers, P&L, balance sheet and tax reports with CSV and PDF export."),
  component: Reports,
});

const list = [
  { id: "coa", t: "Chart of Accounts", icon: ListTree },
  { id: "gl", t: "General Ledger", icon: BookOpen },
  { id: "tb", t: "Trial Balance", icon: Scale },
  { id: "pl", t: "Profit & Loss", icon: TrendingUp },
  { id: "bs", t: "Balance Sheet", icon: Landmark },
  { id: "cf", t: "Cash Flow", icon: Waves },
  { id: "tax", t: "Tax Summary", icon: Receipt },
  { id: "branch", t: "P&L by Branch", icon: Building },
] as const;
type Id = (typeof list)[number]["id"];

function Reports() {
  const [id, setId] = useState<Id>("pl");
  const [branch, setBranch] = useState("All branches");
  const [dept, setDept] = useState("All departments");
  const { tx } = useStore();
  const factor = (branch === "All branches" ? 1 : branch === "Dubai HQ" ? 0.44 : branch === "Riyadh" ? 0.31 : 0.25) * (dept === "All departments" ? 1 : 0.35);
  const sum = (t: string) => coa.filter((a) => a.type === t).reduce((s, a) => s + a.balance, 0) * factor;

  const rows: Row[] = useMemo(() => {
    const f = (n: number) => +(n * factor).toFixed(2);
    switch (id) {
      case "coa": return coa.map((a) => ({ Code: a.code, Account: a.name, Type: a.type, Group: a.group, Balance: f(a.balance) }));
      case "gl": return tx.map((t) => ({ Date: t.date, Ref: t.id, Account: t.debit, Description: `${t.type} · ${t.party}`, Debit: t.amount, Credit: 0, Status: t.status })).concat(tx.map((t) => ({ Date: t.date, Ref: t.id, Account: t.credit, Description: `${t.type} · ${t.party}`, Debit: 0, Credit: t.amount, Status: t.status })));
      case "tb": return coa.map((a) => { const dr = a.type === "Asset" || a.type === "Expense"; return { Code: a.code, Account: a.name, Debit: dr ? f(a.balance) : 0, Credit: dr ? 0 : f(a.balance) }; });
      case "pl": { const rev = sum("Revenue"); const cogs = coa[13]!.balance * factor; const opex = sum("Expense") - cogs;
        return [...coa.filter((a) => a.type === "Revenue").map((a) => ({ Section: "Revenue", Line: a.name, Amount: f(a.balance) })), { Section: "Revenue", Line: "Total revenue", Amount: +rev.toFixed(2) }, { Section: "Cost of sales", Line: "Cost of Goods Sold", Amount: +cogs.toFixed(2) }, { Section: "Gross profit", Line: "Gross profit", Amount: +(rev - cogs).toFixed(2) }, ...coa.filter((a) => a.group === "Operating Expenses").map((a) => ({ Section: "Operating expenses", Line: a.name, Amount: f(a.balance) })), { Section: "Net", Line: "Net profit", Amount: +(rev - cogs - opex).toFixed(2) }]; }
      case "bs": return [...coa.filter((a) => ["Asset", "Liability", "Equity"].includes(a.type)).map((a) => ({ Section: a.type, Group: a.group, Account: a.name, Amount: f(a.balance) })), { Section: "Total", Group: "", Account: "Total assets", Amount: +sum("Asset").toFixed(2) }];
      case "cf": return [{ Activity: "Operating", Line: "Net profit", Amount: f(210200) }, { Activity: "Operating", Line: "Depreciation", Amount: f(42000) }, { Activity: "Operating", Line: "Change in receivables", Amount: f(-38200) }, { Activity: "Operating", Line: "Change in inventory", Amount: f(-51400) }, { Activity: "Investing", Line: "Equipment purchases", Amount: f(-120000) }, { Activity: "Financing", Line: "Loan repayment", Amount: f(-50000) }, { Activity: "Net", Line: "Net change in cash", Amount: f(-7400) }];
      case "tax": return [{ Tax: "VAT Standard 5%", "Output tax": f(64200), "Input tax": f(28100), Net: f(36100) }, { Tax: "VAT KSA 15%", "Output tax": f(41900), "Input tax": f(17600), Net: f(24300) }, { Tax: "WHT Services 7.5%", "Output tax": 0, "Input tax": f(4800), Net: f(-4800) }];
      case "branch": return branches.map((b, i) => { const r = [742000, 518000, 420500][i] ?? 0; const e = [548000, 401000, 325300][i] ?? 0; return { Branch: b, Revenue: r, Expenses: e, "Net profit": r - e, Margin: `${(((r - e) / r) * 100).toFixed(1)}%` }; });
    }
  }, [id, factor, tx]);

  const cur = list.find((l) => l.id === id)!;
  const headers = Object.keys(rows[0] ?? {});
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus Ledger" title="Financial reports" description="Filter by branch and department, then download any report as CSV or PDF." />
      <div className="grid grid-cols-[260px_minmax(0,1fr)] gap-6">
        <div className="space-y-1 rounded-xl border bg-card p-3 shadow-soft h-fit">
          {list.map((l) => (
            <button key={l.id} onClick={() => setId(l.id)} className={cn("flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm", id === l.id ? "bg-accent font-semibold text-accent-foreground" : "hover:bg-muted")}>
              <l.icon className="h-4 w-4" />{l.t}
            </button>
          ))}
        </div>
        <Panel pad={false} title={cur.t} subtitle={`${branch} · ${dept} · 01 Jan – 31 Dec 2026`}
          actions={<div className="flex items-center gap-2">
            <select value={branch} onChange={(e) => setBranch(e.target.value)} className="h-10 rounded-lg border bg-card px-3 text-sm"><option>All branches</option>{branches.map((b) => <option key={b}>{b}</option>)}</select>
            <select value={dept} onChange={(e) => setDept(e.target.value)} className="h-10 rounded-lg border bg-card px-3 text-sm"><option>All departments</option>{departments.map((b) => <option key={b}>{b}</option>)}</select>
            <ExportButtons name={id} title={cur.t} rows={rows} /></div>}>
          <Table head={headers}>
            {rows.map((r, i) => {
              const strong = Object.values(r).some((v) => typeof v === "string" && /^(Total|Net|Gross)/.test(v));
              return <tr key={i} className={strong ? "bg-muted/60 font-semibold" : ""}>{headers.map((h) => <td key={h} className={typeof r[h] === "number" ? "num text-right" : ""}>{typeof r[h] === "number" ? money(r[h] as number) : r[h]}</td>)}</tr>;
            })}
          </Table>
        </Panel>
      </div>
    </div>
  );
}
