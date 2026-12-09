import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Badge, Stat, Table, Segmented, ExportButtons } from "@/components/app/kit";
import { money } from "@/lib/export";

export const Route = createFileRoute("/erp/inventory")({
  head: () => meta("Inventory", "Stock levels, warehouses and valuation across branches."),
  component: Inventory,
});

const items = [
  { sku: "HW-1001", name: "Telematics Unit T4", wh: "Dubai WH1", qty: 420, min: 100, cost: 86 },
  { sku: "HW-1002", name: "Temperature Sensor S2", wh: "Riyadh WH2", qty: 64, min: 80, cost: 24 },
  { sku: "HW-1007", name: "Gateway Router G9", wh: "Beirut WH3", qty: 0, min: 20, cost: 210 },
  { sku: "RM-2210", name: "Steel Bracket 40mm", wh: "Beirut WH3", qty: 3800, min: 500, cost: 1.8 },
  { sku: "RM-2214", name: "Polymer Housing", wh: "Dubai WH1", qty: 260, min: 300, cost: 4.2 },
  { sku: "HW-1010", name: "POS Terminal P1", wh: "Riyadh WH2", qty: 112, min: 40, cost: 340 },
];
const status = (q: number, m: number) => (q === 0 ? "Out" : q < m ? "Low" : "In stock");

function Inventory() {
  const [wh, setWh] = useState("all");
  const rows = items.filter((i) => wh === "all" || i.wh === wh);
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus ERP · Module" title="Inventory" description="Real-time stock positions with reorder alerts per warehouse."
        actions={<ExportButtons name="inventory" title="Inventory Valuation" rows={rows.map((i) => ({ SKU: i.sku, Item: i.name, Warehouse: i.wh, Qty: i.qty, "Unit cost": i.cost, Value: +(i.qty * i.cost).toFixed(2) }))} />} />
      <div className="grid grid-cols-4 gap-5">
        <Stat label="Stock value" value={money(items.reduce((a, i) => a + i.qty * i.cost, 0))} />
        <Stat label="SKUs tracked" value="1,842" />
        <Stat label="Low stock" value="12" delta="+3" />
        <Stat label="Out of stock" value="2" delta="-1" />
      </div>
      <Panel className="mt-6" title="Stock on hand" pad={false}
        actions={<Segmented value={wh} onChange={setWh} options={[{ value: "all", label: "All" }, { value: "Dubai WH1", label: "Dubai" }, { value: "Riyadh WH2", label: "Riyadh" }, { value: "Beirut WH3", label: "Beirut" }]} />}>
        <Table head={["SKU", "Item", "Warehouse", "On hand", "Reorder at", "Value", "Status"]}>
          {rows.map((i) => (
            <tr key={i.sku}><td className="font-mono text-xs">{i.sku}</td><td className="font-medium">{i.name}</td><td>{i.wh}</td><td className="num">{i.qty.toLocaleString()}</td><td className="num text-muted-foreground">{i.min}</td><td className="num">{money(i.qty * i.cost)}</td><td><Badge>{status(i.qty, i.min)}</Badge></td></tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
