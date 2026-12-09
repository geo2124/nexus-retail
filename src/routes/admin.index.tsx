import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Power, Database, X } from "lucide-react";
import { toast } from "sonner";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Badge, Btn, Stat, Table, ExportButtons } from "@/components/app/kit";
import { useStore, type Tenant } from "@/lib/store";

export const Route = createFileRoute("/admin/")({
  head: () => meta("Tenants", "Create tenant accounts, activate them, set expiry and seed demo data."),
  component: Tenants,
});

function Tenants() {
  const { tenants, setTenants, plans } = useStore();
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ company: "", owner: "", email: "", plan: "Growth", expiry: "2027-12-31", erp: true, acc: true });
  const upd = (id: string, p: Partial<Tenant>) => setTenants((a) => a.map((t) => (t.id === id ? { ...t, ...p } : t)));
  const inp = "h-10 w-full rounded-lg border bg-background px-3 text-sm mt-1.5";
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Platform Admin" title="Tenant accounts" description="Every company subscribed to Vescio Nexus."
        actions={<><ExportButtons name="tenants" title="Tenant Accounts" rows={tenants.map((t) => ({ ID: t.id, Company: t.company, Owner: t.owner, Plan: t.plan, Status: t.status, Expiry: t.expiry, Users: t.users }))} /><Btn onClick={() => setOpen(true)}><Plus className="h-4 w-4" />New tenant</Btn></>} />
      <div className="grid grid-cols-4 gap-5">
        <Stat label="Active tenants" value={String(tenants.filter((t) => t.status === "active").length)} />
        <Stat label="Trials" value={String(tenants.filter((t) => t.status === "trial").length)} />
        <Stat label="MRR" value="$2,407" delta="+14%" />
        <Stat label="Seats in use" value={String(tenants.reduce((a, t) => a + t.users, 0))} />
      </div>
      <Panel className="mt-6" pad={false} title="All tenants">
        <Table head={["Company", "Owner", "Products", "Package", "Expiry", "Status", "Actions"]}>
          {tenants.map((t) => (
            <tr key={t.id}>
              <td><div className="font-semibold">{t.company}</div><div className="font-mono text-xs text-muted-foreground">{t.id}</div></td>
              <td><div>{t.owner}</div><div className="text-xs text-muted-foreground">{t.email}</div></td>
              <td className="text-xs">{t.products.join(" + ")}</td>
              <td><select value={t.plan} onChange={(e) => upd(t.id, { plan: e.target.value })} className="h-8 rounded-md border bg-card px-2 text-sm">{plans.map((p) => <option key={p.id}>{p.name}</option>)}</select></td>
              <td><input type="date" value={t.expiry} onChange={(e) => { upd(t.id, { expiry: e.target.value }); toast(`Expiry for ${t.company} set to ${e.target.value}`); }} className="h-8 rounded-md border bg-card px-2 text-sm" /></td>
              <td><Badge>{t.status}</Badge></td>
              <td><div className="flex gap-2">
                <Btn variant="outline" className="h-8" onClick={() => { const s = t.status === "active" ? "suspended" : "active"; upd(t.id, { status: s }); toast.success(`${t.company} ${s === "active" ? "activated" : "suspended"}`); }}><Power className="h-3.5 w-3.5" />{t.status === "active" ? "Suspend" : "Activate"}</Btn>
                <Btn variant="outline" className="h-8" disabled={t.seeded} onClick={() => { upd(t.id, { seeded: true }); toast.success(`Demo data seeded for ${t.company}`, { description: "Chart of accounts, 3 branches, 120 transactions, 40 products" }); }}><Database className="h-3.5 w-3.5" />{t.seeded ? "Seeded" : "Seed demo"}</Btn>
              </div></td>
            </tr>
          ))}
        </Table>
      </Panel>
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-6 backdrop-blur-sm">
          <div className="w-full max-w-xl rounded-2xl border bg-card shadow-soft">
            <div className="flex items-center justify-between border-b px-7 py-5"><h3 className="text-lg font-bold">Create tenant</h3><button onClick={() => setOpen(false)} aria-label="Close"><X className="h-5 w-5" /></button></div>
            <div className="grid grid-cols-2 gap-4 p-7">
              <label className="col-span-2 text-sm">Company name<input className={inp} value={f.company} onChange={(e) => setF({ ...f, company: e.target.value })} /></label>
              <label className="text-sm">Owner<input className={inp} value={f.owner} onChange={(e) => setF({ ...f, owner: e.target.value })} /></label>
              <label className="text-sm">Email<input className={inp} value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></label>
              <label className="text-sm">Package<select className={inp} value={f.plan} onChange={(e) => setF({ ...f, plan: e.target.value })}>{plans.map((p) => <option key={p.id}>{p.name}</option>)}</select></label>
              <label className="text-sm">Expiry<input type="date" className={inp} value={f.expiry} onChange={(e) => setF({ ...f, expiry: e.target.value })} /></label>
              <div className="col-span-2 flex gap-6 text-sm"><label className="flex items-center gap-2"><input type="checkbox" className="accent-primary" checked={f.erp} onChange={(e) => setF({ ...f, erp: e.target.checked })} />Nexus ERP</label><label className="flex items-center gap-2"><input type="checkbox" className="accent-primary" checked={f.acc} onChange={(e) => setF({ ...f, acc: e.target.checked })} />Nexus Ledger</label></div>
            </div>
            <div className="flex justify-end gap-2 border-t px-7 py-5">
              <Btn variant="outline" onClick={() => setOpen(false)}>Cancel</Btn>
              <Btn disabled={!f.company} onClick={() => {
                const products: Tenant["products"] = [...(f.erp ? (["ERP"] as const) : []), ...(f.acc ? (["Accounting"] as const) : [])];
                setTenants((a) => [{ id: `TN-${String(a.length + 1).padStart(3, "0")}`, company: f.company, owner: f.owner, email: f.email, plan: f.plan, status: "trial", expiry: f.expiry, users: 1, seeded: false, products }, ...a]);
                setOpen(false); toast.success(`${f.company} created as a trial account`);
              }}>Create tenant</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
