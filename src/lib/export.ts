export type Row = Record<string, string | number>;

export function downloadCSV(filename: string, rows: Row[]) {
  if (rows.length === 0) return;
  const first = rows[0] ?? {};
  const headers = Object.keys(first);
  const esc = (v: unknown) => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const csv = [headers.map(esc).join(","), ...rows.map((r) => headers.map((h) => esc(r[h])).join(","))].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  trigger(blob, `${filename}.csv`);
}

export async function downloadPDF(title: string, subtitle: string, rows: Row[]) {
  const { jsPDF } = await import("jspdf");
  const autoTable = (await import("jspdf-autotable")).default;
  const doc = new jsPDF({ orientation: "landscape", unit: "pt", format: "a4" });
  doc.setFillColor(20, 26, 31);
  doc.rect(0, 0, doc.internal.pageSize.getWidth(), 64, "F");
  doc.setTextColor(20, 168, 160);
  doc.setFontSize(11);
  doc.text("VESCIO NEXUS", 40, 28);
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(16);
  doc.text(title, 40, 48);
  doc.setTextColor(110, 110, 110);
  doc.setFontSize(9);
  doc.text(subtitle, 40, 84);
  const first = rows[0] ?? {};
  const headers = Object.keys(first);
  autoTable(doc, {
    startY: 96,
    head: [headers],
    body: rows.map((r) => headers.map((h) => String(r[h] ?? ""))),
    styles: { fontSize: 8.5, cellPadding: 6 },
    headStyles: { fillColor: [20, 168, 160], textColor: 255 },
    alternateRowStyles: { fillColor: [246, 248, 249] },
  });
  doc.save(`${title.replace(/\s+/g, "_")}.pdf`);
}

function trigger(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export const money = (n: number) =>
  (n < 0 ? "-" : "") + "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
