import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Pencil, Send, Lock, X } from "lucide-react";
import { toast } from "sonner";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Badge, Btn, Table, Segmented, ExportButtons } from "@/components/app/kit";
import { useStore, branches, departments, categories, type Tx } from "@/lib/store";
import { money } from "@/lib/export";

export const Route = createFileRoute("/accounting/transactions")({
  head: () => meta("Transactions", "Review, edit and post invoices, expenses, payments and bills."),
  component: Transactions,
});

function Transactions() {
  const { tx, setTx, mode } = useStore();
  const [filter, setFilter] = useState<"all" | "draft" | "review" | "posted">("all");
  const [branch, setBranch] = useState("All");
  const [sel, setSel] = useState<string[]>([]);
  const [edit, setEdit] = useState<Tx | null>(null);
  const locked = mode === "realtime";
  const rows = tx.filter((t) => (filter === "all" || t.status === filter) && (branch === "All" || t.branch === branch));
  const post = (ids: string[]) => { setTx((a) => a.map((t) => (ids.includes(t.id) ? { ...t, status: "posted" } : t))); setSel([]); toast.success(`${ids.length} transaction(s) posted to the general ledger`); };
  const field = "h-10 w-full rounded-lg border bg-background px-3 text-sm";
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus Ledger" title="Transactions" description={locked ? "Real-time mode: entries are posted automatically from Nexus ERP." : "Inbound and outbound transactions awaiting accountant review, edit and posting."}
        actions={<><ExportButtons name="transactions" title="Transaction Register" rows={rows.map((t) => ({ Ref: t.id, Date: t.date, Type: t.type, Party: t.party, Branch: t.branch, Department: t.department, Debit: t.debit, Credit: t.credit, Amount: t.amount, Tax: t.tax, Status: t.status }))} />
          {!locked && <Btn disabled={sel.length === 0} onClick={() => post(sel)}><Send className="h-4 w-4" />Post selected ({sel.length})</Btn>}</>} />
      {locked && <div className="mb-6 flex items-center gap-3 rounded-xl border border-primary/30 bg-accent/60 px-5 py-4 text-sm"><Lock className="h-4 w-4 text-primary" />Editing is locked in real-time mode. Switch to Posting mode in the Finance dashboard to review entries manually.</div>}
      <Panel pad={false} title="Journal register" actions={<div className="flex gap-3">
        <select value={branch} onChange={(e) => setBranch(e.target.value)} className="h-9 rounded-lg border bg-card px-3 text-sm"><option>All</option>{branches.map((b) => <option key={b}>{b}</option>)}</select>
        <Segmented value={filter} onChange={setFilter} options={[{ value: "all", label: "All" }, { value: "draft", label: "Draft" }, { value: "review", label: "In review" }, { value: "posted", label: "Posted" }]} /></div>}>
        <Table head={["", "Ref", "Date", "Type", "Party", "Branch / Dept", "Dr / Cr", "Amount", "Source", "Status", ""]}>
          {rows.map((t) => (
            <tr key={t.id}>
              <td><input type="checkbox" disabled={locked || t.status === "posted"} checked={sel.includes(t.id)} onChange={(e) => setSel((s) => (e.target.checked ? [...s, t.id] : s.filter((x) => x !== t.id)))} className="accent-primary" /></td>
              <td className="font-mono text-xs">{t.id}</td><td className="whitespace-nowrap">{t.date}</td><td>{t.type}</td><td className="font-medium">{t.party}</td>
              <td className="text-xs"><div>{t.branch}</div><div className="text-muted-foreground">{t.department} · {t.category}</div></td>
              <td className="text-xs"><div>Dr {t.debit}</div><div className="text-muted-foreground">Cr {t.credit}</div></td>
              <td className="num font-semibold whitespace-nowrap">{money(t.amount)}</td><td className="text-xs">{t.source}</td><td><Badge>{t.status}</Badge></td>
              <td className="whitespace-nowrap text-right">{!locked && t.status !== "posted" && <div className="flex justify-end gap-1"><Btn variant="ghost" className="h-8 px-2" onClick={() => setEdit(t)} aria-label="Edit"><Pencil className="h-3.5 w-3.5" /></Btn><Btn variant="outline" className="h-8" onClick={() => post([t.id])}>Post</Btn></div>}</td>
            </tr>
          ))}
        </Table>
      </Panel>
      {edit && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-6 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-2xl border bg-card shadow-soft">
            <div className="flex items-center justify-between border-b px-7 py-5"><div><h3 className="text-lg font-bold">Edit {edit.id}</h3><p className="text-xs text-muted-foreground">{edit.type} · {edit.party}</p></div><button onClick={() => setEdit(null)} aria-label="Close"><X className="h-5 w-5" /></button></div>
            <div className="grid grid-cols-2 gap-5 p-7">
              <label className="text-sm">Amount<input type="number" className={field + " mt-1.5"} value={edit.amount} onChange={(e) => setEdit({ ...edit, amount: +e.target.value })} /></label>
              <label className="text-sm">Tax<input type="number" className={field + " mt-1.5"} value={edit.tax} onChange={(e) => setEdit({ ...edit, tax: +e.target.value })} /></label>
              <label className="text-sm">Branch<select className={field + " mt-1.5"} value={edit.branch} onChange={(e) => setEdit({ ...edit, branch: e.target.value })}>{branches.map((b) => <option key={b}>{b}</option>)}</select></label>
              <label className="text-sm">Department<select className={field + " mt-1.5"} value={edit.department} onChange={(e) => setEdit({ ...edit, department: e.target.value })}>{departments.map((b) => <option key={b}>{b}</option>)}</select></label>
              <label className="text-sm">Category<select className={field + " mt-1.5"} value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })}>{categories.map((b) => <option key={b}>{b}</option>)}</select></label>
              <label className="text-sm">Debit account<input className={field + " mt-1.5"} value={edit.debit} onChange={(e) => setEdit({ ...edit, debit: e.target.value })} /></label>
            </div>
            <div className="flex justify-end gap-2 border-t px-7 py-5">
              <Btn variant="outline" onClick={() => { setTx((a) => a.map((t) => (t.id === edit.id ? { ...edit, status: "review" } : t))); setEdit(null); toast("Saved for review"); }}>Save for review</Btn>
              <Btn onClick={() => { setTx((a) => a.map((t) => (t.id === edit.id ? { ...edit, status: "posted" } : t))); setEdit(null); toast.success(`${edit.id} posted`); }}>Save & post</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
