import type { ReactNode } from "react";
import { FileDown, FileSpreadsheet } from "lucide-react";
import { cn } from "@/lib/utils";
import { downloadCSV, downloadPDF, type Row } from "@/lib/export";
import { toast } from "sonner";

export function PageHeader({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: ReactNode }) {
  return (
    <div className="mb-9 flex flex-wrap items-end justify-between gap-6">
      <div className="min-w-0">
        {eyebrow && <div className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary">{eyebrow}</div>}
        <h1 className="text-[30px] font-bold leading-tight">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-[15px] text-muted-foreground">{description}</p>}
      </div>
      {actions && <div className="flex items-center gap-2">{actions}</div>}
    </div>
  );
}

export function Panel({ title, subtitle, actions, children, className, pad = true }: { title?: string; subtitle?: string; actions?: ReactNode; children: ReactNode; className?: string; pad?: boolean }) {
  return (
    <section className={cn("rounded-xl border bg-card shadow-soft", className)}>
      {title && (
        <div className="flex items-center justify-between gap-4 border-b px-6 py-4">
          <div><h3 className="text-[15px] font-semibold">{title}</h3>{subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}</div>
          {actions}
        </div>
      )}
      <div className={pad ? "p-6" : ""}>{children}</div>
    </section>
  );
}

export function Stat({ label, value, delta, hint, icon }: { label: string; value: string; delta?: string; hint?: string; icon?: ReactNode }) {
  const neg = delta?.startsWith("-");
  return (
    <div className="rounded-xl border bg-card p-6 shadow-soft">
      <div className="flex items-center justify-between text-sm text-muted-foreground">{label}{icon && <span className="text-primary">{icon}</span>}</div>
      <div className="num mt-3 font-display text-[28px] font-bold tracking-tight">{value}</div>
      <div className="mt-1 flex items-center gap-2 text-xs">
        {delta && <span className={cn("rounded-md px-1.5 py-0.5 font-semibold", neg ? "bg-destructive/10 text-destructive" : "bg-success/12 text-success")}>{delta}</span>}
        {hint && <span className="text-muted-foreground">{hint}</span>}
      </div>
    </div>
  );
}

const tones: Record<string, string> = {
  active: "bg-success/12 text-success", posted: "bg-success/12 text-success", paid: "bg-success/12 text-success", "in stock": "bg-success/12 text-success",
  draft: "bg-muted text-muted-foreground", trial: "bg-primary/12 text-primary", review: "bg-warning/18 text-foreground", pending: "bg-warning/18 text-foreground", low: "bg-warning/18 text-foreground",
  suspended: "bg-destructive/10 text-destructive", expired: "bg-destructive/10 text-destructive", overdue: "bg-destructive/10 text-destructive", out: "bg-destructive/10 text-destructive",
};
export function Badge({ children }: { children: string }) {
  return <span className={cn("inline-flex items-center rounded-md px-2 py-0.5 text-[11.5px] font-semibold capitalize", tones[children.toLowerCase()] ?? "bg-muted text-muted-foreground")}>{children}</span>;
}

export function Btn({ children, variant = "primary", className, ...p }: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "outline" | "ghost" | "dark" }) {
  const v = { primary: "bg-primary text-primary-foreground hover:bg-primary/90", outline: "border bg-card hover:bg-muted", ghost: "hover:bg-muted", dark: "bg-ink text-ink-foreground hover:bg-ink/90" }[variant];
  return <button {...p} className={cn("inline-flex h-10 items-center gap-2 rounded-lg px-4 text-sm font-medium transition-colors disabled:opacity-50", v, className)}>{children}</button>;
}

export function ExportButtons({ name, title, rows }: { name: string; title: string; rows: Row[] }) {
  return (
    <>
      <Btn variant="outline" onClick={() => { downloadCSV(name, rows); toast.success(`${title} exported as CSV`); }}><FileSpreadsheet className="h-4 w-4" />CSV</Btn>
      <Btn variant="dark" onClick={async () => { await downloadPDF(title, `Generated ${new Date().toLocaleString()} · Vescio Nexus`, rows); toast.success(`${title} exported as PDF`); }}><FileDown className="h-4 w-4" />PDF</Btn>
    </>
  );
}

export function Table({ head, children }: { head: ReactNode[]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead><tr className="border-b bg-muted/50 text-left text-[11.5px] uppercase tracking-wider text-muted-foreground">
          {head.map((h, i) => <th key={i} className="px-6 py-3 font-semibold whitespace-nowrap">{h}</th>)}
        </tr></thead>
        <tbody className="[&>tr]:border-b [&>tr:last-child]:border-0 [&>tr:hover]:bg-muted/40 [&_td]:px-6 [&_td]:py-3.5">{children}</tbody>
      </table>
    </div>
  );
}

export function Segmented<T extends string>({ value, onChange, options }: { value: T; onChange: (v: T) => void; options: { value: T; label: string }[] }) {
  return (
    <div className="inline-flex rounded-lg border bg-muted p-1">
      {options.map((o) => (
        <button key={o.value} onClick={() => onChange(o.value)} className={cn("rounded-md px-3.5 py-1.5 text-sm font-medium transition", value === o.value ? "bg-card shadow-soft text-foreground" : "text-muted-foreground hover:text-foreground")}>{o.label}</button>
      ))}
    </div>
  );
}
