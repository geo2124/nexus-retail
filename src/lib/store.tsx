import { createContext, useContext, useState, type ReactNode } from "react";

export type CompanyType = "product" | "service" | "hybrid";
export type AccountingMode = "realtime" | "posting";
export type TxStatus = "draft" | "review" | "posted";

export interface Tx {
  id: string; date: string; type: "Invoice" | "Expense" | "Client Payment" | "Vendor Bill" | "Payroll";
  party: string; branch: string; department: string; category: string; amount: number; tax: number;
  debit: string; credit: string; status: TxStatus; source: "ERP" | "Manual";
}
export interface Tenant {
  id: string; company: string; owner: string; email: string; plan: string; status: "active" | "suspended" | "trial" | "expired";
  expiry: string; users: number; seeded: boolean; products: ("ERP" | "Accounting")[];
}
export interface Plan { id: string; name: string; price: number; users: number; products: string; modules: string[]; highlight?: boolean }
export interface TaxRule { id: string; name: string; rate: number; scope: string; appliesTo: string; account: string; active: boolean }

const seedTx: Tx[] = [
  { id: "JV-10421", date: "2026-12-08", type: "Invoice", party: "Halden Logistics", branch: "Dubai HQ", department: "Sales", category: "Hardware", amount: 18450, tax: 922.5, debit: "1200 Accounts Receivable", credit: "4000 Sales Revenue", status: "draft", source: "ERP" },
  { id: "JV-10420", date: "2026-12-08", type: "Expense", party: "Etisalat Business", branch: "Dubai HQ", department: "IT", category: "Utilities", amount: 2140, tax: 107, debit: "6200 Utilities", credit: "1010 Bank – Main", status: "review", source: "Manual" },
  { id: "JV-10419", date: "2026-12-07", type: "Client Payment", party: "Marlow & Finch", branch: "Riyadh", department: "Sales", category: "Services", amount: 32000, tax: 0, debit: "1010 Bank – Main", credit: "1200 Accounts Receivable", status: "draft", source: "ERP" },
  { id: "JV-10418", date: "2026-12-07", type: "Vendor Bill", party: "Kobe Steel Supply", branch: "Beirut", department: "Operations", category: "Raw Materials", amount: 41200, tax: 2060, debit: "1300 Inventory", credit: "2000 Accounts Payable", status: "posted", source: "ERP" },
  { id: "JV-10417", date: "2026-12-06", type: "Payroll", party: "December Payroll", branch: "All Branches", department: "HR", category: "Salaries", amount: 126500, tax: 0, debit: "6000 Salaries Expense", credit: "1010 Bank – Main", status: "review", source: "ERP" },
  { id: "JV-10416", date: "2026-12-05", type: "Invoice", party: "Northwind Retail", branch: "Riyadh", department: "Sales", category: "Maintenance", amount: 7800, tax: 390, debit: "1200 Accounts Receivable", credit: "4100 Service Revenue", status: "posted", source: "Manual" },
  { id: "JV-10415", date: "2026-12-04", type: "Expense", party: "WeWork Riyadh", branch: "Riyadh", department: "Admin", category: "Rent", amount: 9600, tax: 480, debit: "6100 Rent Expense", credit: "1010 Bank – Main", status: "posted", source: "Manual" },
  { id: "JV-10414", date: "2026-12-03", type: "Invoice", party: "Atlas Pharma", branch: "Beirut", department: "Sales", category: "Hardware", amount: 22300, tax: 1115, debit: "1200 Accounts Receivable", credit: "4000 Sales Revenue", status: "draft", source: "ERP" },
];

const seedTenants: Tenant[] = [
  { id: "TN-001", company: "Halden Group", owner: "Rami Haddad", email: "rami@halden.co", plan: "Enterprise", status: "active", expiry: "2027-11-30", users: 84, seeded: false, products: ["ERP", "Accounting"] },
  { id: "TN-002", company: "Cedar Foods", owner: "Lina Aoun", email: "lina@cedarfoods.com", plan: "Growth", status: "active", expiry: "2027-03-14", users: 22, seeded: false, products: ["Accounting"] },
  { id: "TN-003", company: "Brightline Studio", owner: "Omar Saleh", email: "omar@brightline.io", plan: "Starter", status: "trial", expiry: "2026-12-24", users: 4, seeded: true, products: ["Accounting"] },
  { id: "TN-004", company: "Ostra Marine", owner: "Karim Nassar", email: "k.nassar@ostra.ae", plan: "Growth", status: "suspended", expiry: "2026-10-01", users: 17, seeded: false, products: ["ERP"] },
  { id: "TN-005", company: "Vela Clinics", owner: "Dr. Maya Fares", email: "maya@velaclinics.com", plan: "Enterprise", status: "expired", expiry: "2026-11-30", users: 51, seeded: false, products: ["ERP", "Accounting"] },
];

const seedPlans: Plan[] = [
  { id: "PL-1", name: "Starter", price: 49, users: 5, products: "Accounting", modules: ["Posting accounting", "Core reports", "1 branch"] },
  { id: "PL-2", name: "Growth", price: 189, users: 25, products: "Accounting + 2 ERP modules", modules: ["Real-time or posting", "Multi-branch", "Tax engine", "Maintenance add-on"], highlight: true },
  { id: "PL-3", name: "Enterprise", price: 690, users: 250, products: "Full ERP + Accounting", modules: ["All ERP modules", "Consolidation", "Custom tax rules", "Priority SLA", "API access"] },
];

const seedTax: TaxRule[] = [
  { id: "TX-1", name: "VAT Standard", rate: 5, scope: "UAE", appliesTo: "Sales & Purchases", account: "2200 VAT Payable", active: true },
  { id: "TX-2", name: "VAT KSA", rate: 15, scope: "Saudi Arabia", appliesTo: "Sales & Purchases", account: "2210 VAT Payable KSA", active: true },
  { id: "TX-3", name: "Withholding – Services", rate: 7.5, scope: "Lebanon", appliesTo: "Vendor service bills", account: "2300 WHT Payable", active: true },
  { id: "TX-4", name: "Zero-rated Exports", rate: 0, scope: "All regions", appliesTo: "Export invoices", account: "2200 VAT Payable", active: true },
  { id: "TX-5", name: "Excise – Tobacco & Energy", rate: 50, scope: "GCC", appliesTo: "Category: Excise goods", account: "2400 Excise Payable", active: false },
];

interface Store {
  companyName: string; setCompanyName: (v: string) => void;
  companyType: CompanyType; setCompanyType: (v: CompanyType) => void;
  mode: AccountingMode; setMode: (v: AccountingMode) => void;
  tx: Tx[]; setTx: (f: (t: Tx[]) => Tx[]) => void;
  tenants: Tenant[]; setTenants: (f: (t: Tenant[]) => Tenant[]) => void;
  plans: Plan[]; setPlans: (f: (p: Plan[]) => Plan[]) => void;
  taxRules: TaxRule[]; setTaxRules: (f: (p: TaxRule[]) => TaxRule[]) => void;
  addons: Record<string, boolean>; toggleAddon: (k: string) => void;
}
const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [companyName, setCompanyName] = useState("Halden Group");
  const [companyType, setCompanyType] = useState<CompanyType>("hybrid");
  const [mode, setMode] = useState<AccountingMode>("posting");
  const [tx, setTxS] = useState(seedTx);
  const [tenants, setTenantsS] = useState(seedTenants);
  const [plans, setPlansS] = useState(seedPlans);
  const [taxRules, setTaxS] = useState(seedTax);
  const [addons, setAddons] = useState<Record<string, boolean>>({ maintenance: true, assets: false, projects: true, pos: false, budgeting: false, payroll: true });
  return (
    <Ctx.Provider value={{
      companyName, setCompanyName, companyType, setCompanyType, mode, setMode,
      tx, setTx: (f) => setTxS(f), tenants, setTenants: (f) => setTenantsS(f), plans, setPlans: (f) => setPlansS(f),
      taxRules, setTaxRules: (f) => setTaxS(f), addons, toggleAddon: (k) => setAddons((a) => ({ ...a, [k]: !a[k] })),
    }}>{children}</Ctx.Provider>
  );
}
export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("StoreProvider missing");
  return c;
}

export const branches = ["Dubai HQ", "Riyadh", "Beirut"];
export const departments = ["Sales", "Operations", "Finance", "HR", "IT", "Admin"];
export const categories = ["Hardware", "Services", "Maintenance", "Raw Materials", "Utilities", "Rent", "Salaries"];

export const coa = [
  { code: "1010", name: "Bank – Main", type: "Asset", group: "Current Assets", balance: 482300 },
  { code: "1020", name: "Petty Cash", type: "Asset", group: "Current Assets", balance: 3200 },
  { code: "1200", name: "Accounts Receivable", type: "Asset", group: "Current Assets", balance: 196450 },
  { code: "1300", name: "Inventory", type: "Asset", group: "Current Assets", balance: 312800 },
  { code: "1500", name: "Equipment", type: "Asset", group: "Fixed Assets", balance: 420000 },
  { code: "1590", name: "Accumulated Depreciation", type: "Asset", group: "Fixed Assets", balance: -84000 },
  { code: "2000", name: "Accounts Payable", type: "Liability", group: "Current Liabilities", balance: 148900 },
  { code: "2200", name: "VAT Payable", type: "Liability", group: "Current Liabilities", balance: 21340 },
  { code: "2500", name: "Bank Loan", type: "Liability", group: "Long-term Liabilities", balance: 250000 },
  { code: "3000", name: "Share Capital", type: "Equity", group: "Equity", balance: 600000 },
  { code: "3100", name: "Retained Earnings", type: "Equity", group: "Equity", balance: 310510 },
  { code: "4000", name: "Sales Revenue", type: "Revenue", group: "Operating Revenue", balance: 1284000 },
  { code: "4100", name: "Service Revenue", type: "Revenue", group: "Operating Revenue", balance: 396500 },
  { code: "5000", name: "Cost of Goods Sold", type: "Expense", group: "Cost of Sales", balance: 702400 },
  { code: "6000", name: "Salaries Expense", type: "Expense", group: "Operating Expenses", balance: 518000 },
  { code: "6100", name: "Rent Expense", type: "Expense", group: "Operating Expenses", balance: 115200 },
  { code: "6200", name: "Utilities", type: "Expense", group: "Operating Expenses", balance: 28400 },
  { code: "6300", name: "Marketing", type: "Expense", group: "Operating Expenses", balance: 64300 },
  { code: "6900", name: "Depreciation", type: "Expense", group: "Operating Expenses", balance: 42000 },
];

export const monthly = [
  { m: "Jan", revenue: 118, expenses: 92 }, { m: "Feb", revenue: 124, expenses: 95 }, { m: "Mar", revenue: 131, expenses: 99 },
  { m: "Apr", revenue: 127, expenses: 101 }, { m: "May", revenue: 139, expenses: 104 }, { m: "Jun", revenue: 146, expenses: 108 },
  { m: "Jul", revenue: 142, expenses: 110 }, { m: "Aug", revenue: 151, expenses: 112 }, { m: "Sep", revenue: 158, expenses: 115 },
  { m: "Oct", revenue: 163, expenses: 117 }, { m: "Nov", revenue: 171, expenses: 121 }, { m: "Dec", revenue: 180, expenses: 124 },
];
