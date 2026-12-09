import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Check } from "lucide-react";
import { toast } from "sonner";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Badge, Btn, Table, Segmented } from "@/components/app/kit";
import { useStore } from "@/lib/store";
import { erpTx } from "@/lib/erp-sync";
import { money } from "@/lib/export";

export const Route = createFileRoute("/erp/sales")({
  head: () => meta("Sales & CRM", "Pipeline, quotations and sales orders that sync invoices to the ledger."),
  component: Sales,
});

const stages = ["New", "Qualified", "Proposal", "Won"] as const;
const initialDeals = [
  { id: 1, name: "Fleet telematics rollout", co: "Halden Logistics", v: 48000, s: "New" },
  { id: 2, name: "Annual maintenance", co: "Northwind Retail", v: 12500, s: "Qualified" },
  { id: 3, name: "Cold-chain sensors", co: "Cedar Foods", v: 31200, s: "Proposal" },
  { id: 4, name: "ERP onboarding", co: "Atlas Pharma", v: 22300, s: "Won" },
  { id: 5, name: "Warehouse racking", co: "Ostra Marine", v: 67400, s: "Qualified" },
  { id: 6, name: "Retail POS bundle", co: "Marlow & Finch", v: 9400, s: "New" },
];
const initialOrders = [
  { id: "SO-2294", c: "Vela Clinics", b: "Dubai HQ", amt: 14200, st: "Draft" },
  { id: "SO-2293", c: "Northwind Retail", b: "Riyadh", amt: 8900, st: "Draft" },
  { id: "SO-2292", c: "Brightline Studio", b: "Beirut", amt: 3600, st: "Draft" },
  { id: "SO-2291", c: "Halden Logistics", b: "Dubai HQ", amt: 18450, st: "Posted" },
];

function Sales() {
  const [view, setView] = useState<"pipeline" | "orders">("pipeline");
  const [orders, setOrders] = useState(initialOrders);
  const { mode, setTx } = useStore();
  const confirm = (id: string) => {
    const o = orders.find((x) => x.id === id); if (!o) return;
    setOrders((os) => os.map((x) => (x.id === id ? { ...x, st: "Posted" } : x)));
    setTx((t) => [erpTx(mode, { type: "Invoice", party: o.c, branch: o.b, department: "Sales", category: "Hardware", amount: o.amt, tax: o.amt * 0.05, debit: "1200 Accounts Receivable", credit: "4000 Sales Revenue" }), ...t]);
    toast.success(mode === "realtime" ? `${id} invoiced — posted live to the ledger` : `${id} invoiced — queued for accountant review`);
  };
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus ERP · Module" title="Sales & CRM" description="Track opportunities from first contact to invoice."
        actions={<><Segmented value={view} onChange={setView} options={[{ value: "pipeline", label: "Pipeline" }, { value: "orders", label: "Sales orders" }]} /><Btn><Plus className="h-4 w-4" />New</Btn></>} />
      {view === "pipeline" ? (
        <div className="grid grid-cols-4 gap-5">
          {stages.map((s) => {
            const d = initialDeals.filter((x) => x.s === s);
            return (
              <div key={s} className="rounded-xl bg-muted/70 p-3">
                <div className="flex items-center justify-between px-2 py-2"><span className="text-sm font-semibold">{s}</span><span className="num text-xs text-muted-foreground">{money(d.reduce((a, x) => a + x.v, 0))}</span></div>
                <div className="mt-1 space-y-3">
                  {d.map((x) => (
                    <div key={x.id} className="rounded-lg border bg-card p-4 shadow-soft">
                      <div className="text-sm font-semibold">{x.name}</div>
                      <div className="text-xs text-muted-foreground">{x.co}</div>
                      <div className="mt-3 flex items-center justify-between"><span className="num text-sm font-semibold">{money(x.v)}</span><span className="h-1.5 w-12 rounded-full bg-primary/30"><span className="block h-full w-2/3 rounded-full bg-primary" /></span></div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <Panel title="Sales orders" subtitle="Confirming an order creates an invoice in Nexus Ledger" pad={false}>
          <Table head={["Order", "Customer", "Branch", "Amount", "Status", ""]}>
            {orders.map((o) => (
              <tr key={o.id}><td className="font-medium">{o.id}</td><td>{o.c}</td><td>{o.b}</td><td className="num">{money(o.amt)}</td><td><Badge>{o.st}</Badge></td>
                <td className="text-right">{o.st === "Draft" && <Btn variant="outline" className="h-8" onClick={() => confirm(o.id)}><Check className="h-3.5 w-3.5" />Confirm & invoice</Btn>}</td></tr>
            ))}
          </Table>
        </Panel>
      )}
    </div>
  );
}
