import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Badge, Btn, Table, ExportButtons } from "@/components/app/kit";
import { Switch } from "@/components/ui/switch";
import { useStore } from "@/lib/store";
import { money } from "@/lib/export";

export const Route = createFileRoute("/accounting/tax")({
  head: () => meta("Tax Engine", "Configure VAT, withholding and excise rules by region and category."),
  component: Tax,
});

function Tax() {
  const { taxRules, setTaxRules } = useStore();
  const [form, setForm] = useState({ name: "", rate: 5, scope: "UAE", appliesTo: "Sales & Purchases", account: "2200 VAT Payable" });
  const [base, setBase] = useState(10000);
  const [ruleId, setRuleId] = useState("TX-1");
  const [inclusive, setInclusive] = useState(false);
  const rule = taxRules.find((r) => r.id === ruleId);
  const rate = (rule?.rate ?? 0) / 100;
  const net = inclusive ? base / (1 + rate) : base;
  const taxAmt = net * rate;
  const f = "h-10 w-full rounded-lg border bg-background px-3 text-sm mt-1.5";
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus Ledger" title="Tax engine" description="Rule-based taxation applied automatically to every invoice, bill and expense."
        actions={<ExportButtons name="tax_rules" title="Tax Rules" rows={taxRules.map((r) => ({ Rule: r.name, Rate: `${r.rate}%`, Jurisdiction: r.scope, "Applies to": r.appliesTo, Account: r.account, Active: r.active ? "Yes" : "No" }))} />} />
      <div className="grid grid-cols-3 gap-6">
        <Panel title="Tax rules" pad={false} className="col-span-2">
          <Table head={["Rule", "Rate", "Jurisdiction", "Applies to", "GL account", "Status", "Active"]}>
            {taxRules.map((r) => (
              <tr key={r.id}><td className="font-medium">{r.name}</td><td className="num font-semibold">{r.rate}%</td><td>{r.scope}</td><td>{r.appliesTo}</td><td className="text-xs">{r.account}</td><td><Badge>{r.active ? "Active" : "Draft"}</Badge></td>
                <td><Switch checked={r.active} onCheckedChange={() => setTaxRules((a) => a.map((x) => (x.id === r.id ? { ...x, active: !x.active } : x)))} /></td></tr>
            ))}
          </Table>
        </Panel>
        <div className="space-y-6">
          <Panel title="Tax calculator">
            <label className="block text-sm">Rule<select className={f} value={ruleId} onChange={(e) => setRuleId(e.target.value)}>{taxRules.map((r) => <option key={r.id} value={r.id}>{r.name} ({r.rate}%)</option>)}</select></label>
            <label className="mt-4 block text-sm">Amount<input type="number" className={f} value={base} onChange={(e) => setBase(+e.target.value)} /></label>
            <label className="mt-4 flex items-center gap-3 text-sm"><Switch checked={inclusive} onCheckedChange={setInclusive} />Amount is tax-inclusive</label>
            <div className="mt-5 space-y-2 rounded-lg bg-muted p-4 text-sm">
              <div className="flex justify-between"><span>Net</span><span className="num">{money(net)}</span></div>
              <div className="flex justify-between"><span>Tax</span><span className="num">{money(taxAmt)}</span></div>
              <div className="flex justify-between border-t pt-2 font-semibold"><span>Gross</span><span className="num">{money(net + taxAmt)}</span></div>
            </div>
          </Panel>
          <Panel title="New rule">
            <label className="block text-sm">Name<input className={f} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Corporate tax 9%" /></label>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="text-sm">Rate %<input type="number" className={f} value={form.rate} onChange={(e) => setForm({ ...form, rate: +e.target.value })} /></label>
              <label className="text-sm">Jurisdiction<input className={f} value={form.scope} onChange={(e) => setForm({ ...form, scope: e.target.value })} /></label>
            </div>
            <Btn className="mt-5 w-full justify-center" disabled={!form.name} onClick={() => { setTaxRules((a) => [...a, { ...form, id: `TX-${a.length + 1}`, active: true }]); setForm({ ...form, name: "" }); toast.success("Tax rule created"); }}><Plus className="h-4 w-4" />Add rule</Btn>
          </Panel>
        </div>
      </div>
    </div>
  );
}
