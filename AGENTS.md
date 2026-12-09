# Vescio Nexus — agent notes
- Frontend-only demo: no database or backend; all state lives in React context in src/lib/store.tsx (resets on reload) — user wants a pure visual frontend to push to GitHub.
- ERP actions create ledger entries via src/lib/erp-sync.ts: posted instantly in real-time mode, draft in posting mode — keeps the two accounting types consistent.
- Report exports go through src/lib/export.ts (CSV blob, jsPDF loaded dynamically) — keeps jsPDF out of SSR.
- Shared UI primitives (PageHeader, Panel, Stat, Badge, Btn, Table, ExportButtons) live in src/components/app/kit.tsx; the app shell is in __root via AppShell.
