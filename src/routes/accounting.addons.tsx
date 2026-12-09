import { createFileRoute } from "@tanstack/react-router";
import { Wrench, HardDrive, FolderKanban, CreditCard, PiggyBank, Banknote } from "lucide-react";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Badge, Table } from "@/components/app/kit";
import { Switch } from "@/components/ui/switch";
import { useStore } from "@/lib/store";

export const Route = createFileRoute("/accounting/addons")({
  head: () => meta("Add-ons & Widgets", "Plug-in modules such as maintenance, fixed assets, projects and budgeting."),
  component: Addons,
});

const catalog = [
  { k: "maintenance", t: "Maintenance", d: "Work orders, service contracts and technician costing posted to the ledger.", icon: Wrench },
  { k: "assets", t: "Fixed Assets", d: "Asset register with automated depreciation schedules.", icon: HardDrive },
  { k: "projects", t: "Projects & Timesheets", d: "Project profitability and billable hours.", icon: FolderKanban },
  { k: "pos", t: "Point of Sale", d: "Retail checkout with daily Z-report posting.", icon: CreditCard },
  { k: "budgeting", t: "Budgeting", d: "Budgets vs. actuals per department and branch.", icon: PiggyBank },
  { k: "payroll", t: "Payroll Bridge", d: "Import payroll journals from Nexus HR or third parties.", icon: Banknote },
];

function Addons() {
  const { addons, toggleAddon } = useStore();
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus Ledger" title="Add-ons & widgets" description="Extend the ledger with modules that post straight into the books." />
      <div className="grid grid-cols-3 gap-5">
        {catalog.map((a) => (
          <div key={a.k} className="rounded-xl border bg-card p-6 shadow-soft">
            <div className="flex items-start justify-between"><div className="grid h-11 w-11 place-items-center rounded-lg bg-accent text-accent-foreground"><a.icon className="h-5 w-5" /></div><Switch checked={!!addons[a.k]} onCheckedChange={() => toggleAddon(a.k)} /></div>
            <div className="mt-4 font-semibold">{a.t}</div><p className="mt-1 text-sm text-muted-foreground">{a.d}</p>
            <div className="mt-4"><Badge>{addons[a.k] ? "Active" : "Draft"}</Badge></div>
          </div>
        ))}
      </div>
      {addons["maintenance"] && (
        <Panel className="mt-8" title="Maintenance widget" subtitle="Open work orders · cost posted to 6500 Maintenance Expense" pad={false}>
          <Table head={["Work order", "Asset", "Branch", "Technician", "Cost", "Status"]}>
            {[["WO-311", "Forklift FL-02", "Riyadh", "Ali S.", "$640.00", "Pending"], ["WO-310", "HVAC Unit 3", "Dubai HQ", "Marc D.", "$1,280.00", "Review"], ["WO-309", "Server rack A", "Beirut", "Joe K.", "$420.00", "Posted"]].map((r) => (
              <tr key={r[0]}>{r.slice(0, 5).map((c, i) => <td key={i} className={i === 0 ? "font-medium" : ""}>{c}</td>)}<td><Badge>{r[5] ?? ""}</Badge></td></tr>
            ))}
          </Table>
        </Panel>
      )}
    </div>
  );
}
