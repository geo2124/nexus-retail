import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PackageCheck } from "lucide-react";
import { toast } from "sonner";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Badge, Btn, Stat, Table } from "@/components/app/kit";
import { useStore } from "@/lib/store";
import { erpTx } from "@/lib/erp-sync";
import { money } from "@/lib/export";

export const Route = createFileRoute("/erp/purchasing")({
  head: () => meta("Purchasing", "Purchase orders, vendor bills and goods receipts."),
  component: Purchasing,
});

const init = [
  { id: "PO-0816", v: "Kobe Steel Supply", b: "Beirut", amt: 18400, st: "Pending" },
  { id: "PO-0815", v: "Shenzhen Microtech", b: "Dubai HQ", amt: 52600, st: "Pending" },
  { id: "PO-0814", v: "Gulf Packaging Co.", b: "Riyadh", amt: 6300, st: "Pending" },
  { id: "PO-0813", v: "Kobe Steel Supply", b: "Beirut", amt: 41200, st: "Posted" },
];

function Purchasing() {
  const [pos, setPos] = useState(init);
  const { mode, setTx } = useStore();
  const receive = (id: string) => {
    const p = pos.find((x) => x.id === id); if (!p) return;
    setPos((a) => a.map((x) => (x.id === id ? { ...x, st: "Posted" } : x)));
    setTx((t) => [erpTx(mode, { type: "Vendor Bill", party: p.v, branch: p.b, department: "Operations", category: "Raw Materials", amount: p.amt, tax: p.amt * 0.05, debit: "1300 Inventory", credit: "2000 Accounts Payable" }), ...t]);
    toast.success(`${id} received — vendor bill sent to the ledger`);
  };
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus ERP · Module" title="Purchasing" description="Receive goods to generate vendor bills automatically." />
      <div className="grid grid-cols-3 gap-5"><Stat label="Open PO value" value="$77.3K" /><Stat label="Vendors" value="64" /><Stat label="On-time delivery" value="94.2%" delta="+1.8%" /></div>
      <Panel className="mt-6" title="Purchase orders" pad={false}>
        <Table head={["PO", "Vendor", "Branch", "Amount", "Status", ""]}>
          {pos.map((p) => (
            <tr key={p.id}><td className="font-medium">{p.id}</td><td>{p.v}</td><td>{p.b}</td><td className="num">{money(p.amt)}</td><td><Badge>{p.st === "Posted" ? "Posted" : "Pending"}</Badge></td>
              <td className="text-right">{p.st === "Pending" && <Btn variant="outline" className="h-8" onClick={() => receive(p.id)}><PackageCheck className="h-3.5 w-3.5" />Receive goods</Btn>}</td></tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
