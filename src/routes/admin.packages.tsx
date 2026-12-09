import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Check, Plus } from "lucide-react";
import { toast } from "sonner";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Btn } from "@/components/app/kit";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/admin/packages")({
  head: () => meta("Packages", "Subscription packages bundling products, modules and seats."),
  component: Packages,
});

function Packages() {
  const { plans, setPlans, tenants } = useStore();
  const [f, setF] = useState({ name: "", price: 99, users: 10, products: "Accounting", modules: "Posting accounting, Tax engine" });
  const inp = "h-10 w-full rounded-lg border bg-background px-3 text-sm mt-1.5";
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Platform Admin" title="Packages" description="Define what each subscription includes." />
      <div className="grid grid-cols-3 gap-6">
        {plans.map((p) => (
          <div key={p.id} className={cn("rounded-2xl border bg-card p-8 shadow-soft", p.highlight && "border-primary ring-3 ring-primary/15")}>
            <div className="flex items-center justify-between"><h3 className="text-lg font-bold">{p.name}</h3>{p.highlight && <span className="rounded-full bg-primary px-2.5 py-0.5 text-xs font-semibold text-primary-foreground">Popular</span>}</div>
            <div className="mt-4"><span className="num font-display text-4xl font-extrabold">${p.price}</span><span className="text-muted-foreground"> / month</span></div>
            <div className="mt-1 text-sm text-muted-foreground">{p.products} · up to {p.users} users</div>
            <ul className="mt-6 space-y-2.5 text-sm">{p.modules.map((m) => <li key={m} className="flex items-center gap-2.5"><Check className="h-4 w-4 text-primary" />{m}</li>)}</ul>
            <div className="mt-6 border-t pt-4 text-xs text-muted-foreground">{tenants.filter((t) => t.plan === p.name).length} tenants subscribed</div>
          </div>
        ))}
      </div>
      <Panel className="mt-8" title="Create package">
        <div className="grid grid-cols-5 gap-4">
          <label className="text-sm">Name<input className={inp} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} /></label>
          <label className="text-sm">Price / month<input type="number" className={inp} value={f.price} onChange={(e) => setF({ ...f, price: +e.target.value })} /></label>
          <label className="text-sm">Max users<input type="number" className={inp} value={f.users} onChange={(e) => setF({ ...f, users: +e.target.value })} /></label>
          <label className="text-sm">Products<select className={inp} value={f.products} onChange={(e) => setF({ ...f, products: e.target.value })}><option>Accounting</option><option>ERP</option><option>ERP + Accounting</option></select></label>
          <label className="text-sm">Modules (comma separated)<input className={inp} value={f.modules} onChange={(e) => setF({ ...f, modules: e.target.value })} /></label>
        </div>
        <Btn className="mt-5" disabled={!f.name} onClick={() => { setPlans((a) => [...a, { id: `PL-${a.length + 1}`, name: f.name, price: f.price, users: f.users, products: f.products, modules: f.modules.split(",").map((m) => m.trim()).filter(Boolean) }]); setF({ ...f, name: "" }); toast.success("Package created"); }}><Plus className="h-4 w-4" />Create package</Btn>
      </Panel>
    </div>
  );
}
