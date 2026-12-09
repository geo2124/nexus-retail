import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Building, Network, Tags, Plus } from "lucide-react";
import { meta } from "@/lib/head";
import { PageHeader, Panel, Btn } from "@/components/app/kit";
import { branches as b0, departments as d0, categories as c0 } from "@/lib/store";

export const Route = createFileRoute("/accounting/structure")({
  head: () => meta("Company Structure", "Branches, departments and categories used as accounting dimensions."),
  component: Structure,
});

function Column({ title, icon: I, initial, sub }: { title: string; icon: typeof Building; initial: string[]; sub: string }) {
  const [items, setItems] = useState(initial);
  const [v, setV] = useState("");
  return (
    <Panel title={title} subtitle={sub}>
      <ul className="space-y-2">
        {items.map((x, i) => (
          <li key={x} className="flex items-center gap-3 rounded-lg border px-4 py-3">
            <I className="h-4 w-4 text-primary" /><span className="text-sm font-medium">{x}</span>
            <span className="ml-auto font-mono text-xs text-muted-foreground">{title.slice(0, 2).toUpperCase()}-{String(i + 1).padStart(2, "0")}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex gap-2">
        <input value={v} onChange={(e) => setV(e.target.value)} placeholder={`Add ${title.toLowerCase().replace(/s$/, "")}`} className="h-10 flex-1 rounded-lg border bg-background px-3 text-sm" />
        <Btn variant="outline" disabled={!v} onClick={() => { setItems([...items, v]); setV(""); }} aria-label="Add"><Plus className="h-4 w-4" /></Btn>
      </div>
    </Panel>
  );
}

function Structure() {
  return (
    <div className="mx-auto max-w-[1440px]">
      <PageHeader eyebrow="Nexus Ledger" title="Company structure" description="Every transaction is tagged with a branch, department and category, so any report can be sliced by them." />
      <div className="grid grid-cols-3 gap-6">
        <Column title="Branches" icon={Building} initial={b0} sub="Legal or operating locations" />
        <Column title="Departments" icon={Network} initial={d0} sub="Cost & profit centers" />
        <Column title="Categories" icon={Tags} initial={c0} sub="Product & expense groupings" />
      </div>
    </div>
  );
}
