import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Banknote } from "lucide-react";
import { toast } from "sonner";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Badge, Btn, Stat, Table } from "@/components/app/kit";
import { useStore } from "@/lib/store";
import { erpTx } from "@/lib/erp-sync";
import { money } from "@/lib/export";

export const Route = createFileRoute("/erp/hr")({
  head: () => meta("HR & Payroll", "Employees, departments, leave and payroll runs."),
  component: HR,
});

const people = [
  { n: "Nadine Khoury", r: "Sales Manager", d: "Sales", b: "Dubai HQ", s: 9800, st: "Active" },
  { n: "Fadi Mansour", r: "Procurement Lead", d: "Operations", b: "Beirut", s: 6400, st: "Active" },
  { n: "Hiba Rahal", r: "HR Business Partner", d: "HR", b: "Dubai HQ", s: 7200, st: "Active" },
  { n: "Sami Tannous", r: "Warehouse Supervisor", d: "Operations", b: "Riyadh", s: 5100, st: "Pending" },
  { n: "Yara Haddad", r: "Senior Accountant", d: "Finance", b: "Dubai HQ", s: 8600, st: "Active" },
];

function HR() {
  const [ran, setRan] = useState(false);
  const { mode, setTx } = useStore();
  const run = () => {
    setRan(true);
    setTx((t) => [erpTx(mode, { type: "Payroll", party: "January Payroll", branch: "All Branches", department: "HR", category: "Salaries", amount: 128900, tax: 0, debit: "6000 Salaries Expense", credit: "1010 Bank – Main" }), ...t]);
    toast.success("Payroll run complete — journal sent to the ledger");
  };
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus ERP · Module" title="HR & Payroll" description="People across all branches and departments."
        actions={<Btn onClick={run} disabled={ran}><Banknote className="h-4 w-4" />{ran ? "January payroll processed" : "Run January payroll"}</Btn>} />
      <div className="grid grid-cols-4 gap-5"><Stat label="Employees" value="212" /><Stat label="Monthly payroll" value="$128.9K" /><Stat label="On leave today" value="7" /><Stat label="Open positions" value="5" /></div>
      <Panel className="mt-6" title="Directory" pad={false}>
        <Table head={["Employee", "Role", "Department", "Branch", "Salary", "Status"]}>
          {people.map((p) => (
            <tr key={p.n}><td><div className="flex items-center gap-3"><div className="grid h-8 w-8 place-items-center rounded-full bg-accent text-xs font-bold text-accent-foreground">{p.n.split(" ").map((x) => x[0]).join("")}</div><span className="font-medium">{p.n}</span></div></td>
              <td>{p.r}</td><td>{p.d}</td><td>{p.b}</td><td className="num">{money(p.s)}</td><td><Badge>{p.st}</Badge></td></tr>
          ))}
        </Table>
      </Panel>
    </div>
  );
}
