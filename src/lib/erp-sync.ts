import type { Tx, AccountingMode } from "./store";
let n = 10422;
export function erpTx(mode: AccountingMode, t: Omit<Tx, "id" | "date" | "status" | "source">): Tx {
  n += 1;
  return { ...t, id: `JV-${n}`, date: "2026-12-09", status: mode === "realtime" ? "posted" : "draft", source: "ERP" };
}
