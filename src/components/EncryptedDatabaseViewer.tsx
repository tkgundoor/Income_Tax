import React, { useState } from "react";
import {
  KeyRound,
  Lock,
  Unlock,
  Database,
  Table,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingDown,
  FileSpreadsheet,
  Building,
  CreditCard,
  DollarSign,
  ShieldCheck,
} from "lucide-react";
import { EncryptedDatabaseData } from "../types";
import { sounds } from "../utils/audio";

interface EncryptedDatabaseViewerProps {
  dbData: EncryptedDatabaseData;
  isUnlocked: boolean;
  onUnlockDatabase: (scoreChange: number) => void;
  instructorMode: boolean;
}

export const EncryptedDatabaseViewer: React.FC<EncryptedDatabaseViewerProps> = ({
  dbData,
  isUnlocked,
  onUnlockDatabase,
  instructorMode,
}) => {
  const [passkeyInput, setPasskeyInput] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<"reconciliation" | "invoices" | "bank" | "assets" | "expenses">(
    "reconciliation"
  );

  const handleUnlockSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passkeyInput.trim() === dbData.correctPasskey) {
      setErrorMsg(null);
      onUnlockDatabase(20);
      sounds.playSuccess();
    } else {
      setErrorMsg("Decryption Failed: Invalid Passkey or Key Derivation Error. Check seized WhatsApp chat EVD-105.");
      sounds.playError();
    }
  };

  const formatRupees = (val: number) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-semibold uppercase">
            <KeyRound className="w-4 h-4" />
            <span>MODULE 2 | ENCRYPTED DATABASE & RECONCILIATION</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Encrypted Evidence Extraction & Ledger Analysis</h2>
          <p className="text-xs text-slate-400 mt-1">
            Decrypt seized SQLite database files, examine internal shadow accounting tables, and reconcile declared vs undisclosed revenue.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          {isUnlocked ? (
            <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-mono px-3 py-1.5 rounded-lg flex items-center space-x-1.5">
              <Unlock className="w-4 h-4 text-emerald-400" />
              <span>DATABASE DECRYPTED & UNLOCKED</span>
            </span>
          ) : (
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono px-3 py-1.5 rounded-lg flex items-center space-x-1.5">
              <Lock className="w-4 h-4 text-amber-400" />
              <span>ENCRYPTED CONTAINER LOCKED</span>
            </span>
          )}
        </div>
      </div>

      {!isUnlocked ? (
        /* Lock Screen Challenge */
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 shadow-2xl max-w-2xl mx-auto text-center space-y-6">
          <div className="w-16 h-16 bg-amber-500/10 border border-amber-500/30 rounded-2xl flex items-center justify-center mx-auto text-amber-400">
            <Lock className="w-8 h-8 animate-pulse" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-100">{dbData.dbName}</h3>
            <p className="text-xs font-mono text-amber-400 mt-1">Algorithm: {dbData.encryptionAlgorithm}</p>
            <p className="text-xs text-slate-400 mt-2">
              Seized from NAS Drive storage. Authorized decryption key required for access.
            </p>
          </div>

          {instructorMode && (
            <div className="bg-purple-950/60 border border-purple-500/40 p-3 rounded-lg text-xs text-purple-200 text-left font-mono">
              <strong>Instructor Solution Hint:</strong> Decryption key is{" "}
              <code className="bg-purple-900 text-purple-100 px-1.5 py-0.5 rounded">{dbData.correctPasskey}</code> (Found
              by analyzing WhatsApp chat EVD-105 & Intelligence Brief).
            </div>
          )}

          <form onSubmit={handleUnlockSubmit} className="space-y-4 max-w-md mx-auto">
            <div>
              <label className="text-xs text-slate-400 block mb-1 font-medium text-left">
                Enter Decryption Key / Passkey
              </label>
              <input
                type="text"
                value={passkeyInput}
                onChange={(e) => setPasskeyInput(e.target.value)}
                placeholder="e.g. APEX@2024#RAID"
                className="w-full bg-slate-950 border border-slate-800 rounded-lg px-4 py-2.5 text-sm font-mono text-slate-100 focus:border-amber-500 focus:outline-none"
              />
            </div>

            {errorMsg && (
              <div className="p-3 bg-red-500/10 border border-red-500/30 text-red-300 text-xs rounded-lg flex items-center space-x-2 text-left">
                <AlertTriangle className="w-4 h-4 shrink-0 text-red-400" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-lg shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-all"
            >
              <KeyRound className="w-4 h-4" />
              <span>DECRYPT DATABASE CONTAINER (+20 PTS)</span>
            </button>
          </form>

          <p className="text-[11px] text-slate-500">
            * Authorized access only under Sec 132(1)(ib) IT Act. Do not attempt brute-force without authorization.
          </p>
        </div>
      ) : (
        /* Unlocked Database Views */
        <div className="space-y-6">
          {/* Sub Navigation */}
          <div className="flex border-b border-slate-800 space-x-2 overflow-x-auto">
            <button
              onClick={() => setActiveTab("reconciliation")}
              className={`px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 flex items-center space-x-2 transition-all ${
                activeTab === "reconciliation"
                  ? "border-amber-400 text-amber-300 bg-slate-900"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <TrendingDown className="w-4 h-4" />
              <span>Revenue Reconciliation Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab("invoices")}
              className={`px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 flex items-center space-x-2 transition-all ${
                activeTab === "invoices"
                  ? "border-amber-400 text-amber-300 bg-slate-900"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Table className="w-4 h-4" />
              <span>Invoices Table ({dbData.invoices.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("bank")}
              className={`px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 flex items-center space-x-2 transition-all ${
                activeTab === "bank"
                  ? "border-amber-400 text-amber-300 bg-slate-900"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <CreditCard className="w-4 h-4" />
              <span>Bank & Hawala Tx ({dbData.bankTransactions.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("assets")}
              className={`px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 flex items-center space-x-2 transition-all ${
                activeTab === "assets"
                  ? "border-amber-400 text-amber-300 bg-slate-900"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <Building className="w-4 h-4" />
              <span>Benami Assets ({dbData.assets.length})</span>
            </button>

            <button
              onClick={() => setActiveTab("expenses")}
              className={`px-4 py-2.5 text-xs font-bold rounded-t-lg border-b-2 flex items-center space-x-2 transition-all ${
                activeTab === "expenses"
                  ? "border-amber-400 text-amber-300 bg-slate-900"
                  : "border-transparent text-slate-400 hover:text-slate-200"
              }`}
            >
              <DollarSign className="w-4 h-4" />
              <span>Fictitious Expenses ({dbData.expenses.length})</span>
            </button>
          </div>

          {/* TAB 1: Reconciliation Dashboard */}
          {activeTab === "reconciliation" && (
            <div className="space-y-6">
              {/* Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
                  <span className="text-xs font-mono text-slate-400 uppercase">OFFICIAL DECLARED SALES (TALLY)</span>
                  <div className="text-2xl font-bold font-mono text-emerald-400">{formatRupees(dbData.declaredSales)}</div>
                  <p className="text-[11px] text-slate-500">As submitted in Income Tax Returns FY24</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
                  <span className="text-xs font-mono text-slate-400 uppercase">INTERNAL ACTUAL SALES (SQLITE)</span>
                  <div className="text-2xl font-bold font-mono text-cyan-400">{formatRupees(dbData.internalDatabaseSales)}</div>
                  <p className="text-[11px] text-slate-500">Extracted from decrypted database table</p>
                </div>

                <div className="bg-red-950/40 border border-red-500/40 p-5 rounded-xl space-y-2 shadow-lg">
                  <span className="text-xs font-mono text-red-400 font-bold uppercase">UNDISCLOSED CASH SALES GAP</span>
                  <div className="text-2xl font-bold font-mono text-red-300">{formatRupees(dbData.unaccountedCashSum)}</div>
                  <p className="text-[11px] text-red-400">Total suppressed revenue subject to tax & penalty</p>
                </div>
              </div>

              {/* Side-by-Side Comparison Matrix */}
              <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
                <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
                  <FileSpreadsheet className="w-5 h-5 text-amber-400" />
                  <span>Financial Ledger Discrepancy Breakdown</span>
                </h3>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-slate-300">
                    <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                      <tr>
                        <th className="p-3">Financial Head</th>
                        <th className="p-3">Declared in Tax Return</th>
                        <th className="p-3">Internal Shadow DB</th>
                        <th className="p-3">Discrepancy Amount</th>
                        <th className="p-3">Investigative Finding</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800">
                      <tr>
                        <td className="p-3 font-semibold text-slate-100">Gross Sales Turnover</td>
                        <td className="p-3 font-mono text-emerald-400">{formatRupees(dbData.declaredSales)}</td>
                        <td className="p-3 font-mono text-cyan-400">{formatRupees(dbData.internalDatabaseSales)}</td>
                        <td className="p-3 font-mono text-red-400 font-bold">+{formatRupees(dbData.unaccountedCashSum)}</td>
                        <td className="p-3 text-slate-400">Suppression of turnover on luxury apartments</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-100">Sub-Contractor Expenses</td>
                        <td className="p-3 font-mono text-emerald-400">{formatRupees(7500000)}</td>
                        <td className="p-3 font-mono text-cyan-400">{formatRupees(1500000)}</td>
                        <td className="p-3 font-mono text-red-400 font-bold">+{formatRupees(6000000)}</td>
                        <td className="p-3 text-slate-400">Fictitious expense bills issued by BlueStar Infra</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-semibold text-slate-100">Material Purchase Cost</td>
                        <td className="p-3 font-mono text-emerald-400">{formatRupees(11000000)}</td>
                        <td className="p-3 font-mono text-cyan-400">{formatRupees(4000000)}</td>
                        <td className="p-3 font-mono text-red-400 font-bold">+{formatRupees(7000000)}</td>
                        <td className="p-3 text-slate-400">Inflated steel purchase invoices from Orion Supplies</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Invoices Table */}
          {activeTab === "invoices" && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <h3 className="text-sm font-bold text-slate-200">Sales Invoices & Cash Component Table</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                    <tr>
                      <th className="p-3">Invoice No</th>
                      <th className="p-3">Customer Name</th>
                      <th className="p-3">Official Billed Amount</th>
                      <th className="p-3">Actual Contract Amount</th>
                      <th className="p-3">Unrecorded Cash</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {dbData.invoices.map((inv) => (
                      <tr key={inv.invoiceNo} className="hover:bg-slate-800/40 font-mono">
                        <td className="p-3 font-bold text-amber-400">{inv.invoiceNo}</td>
                        <td className="p-3 font-sans font-medium text-slate-200">{inv.customerName}</td>
                        <td className="p-3 text-emerald-400">{formatRupees(inv.officialAmount)}</td>
                        <td className="p-3 text-cyan-300">{formatRupees(inv.actualAmount)}</td>
                        <td className="p-3 text-red-400 font-bold">{formatRupees(inv.unrecordedCash)}</td>
                        <td className="p-3 text-slate-400">{inv.date}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] ${
                              inv.status === "Declared"
                                ? "bg-emerald-500/20 text-emerald-400"
                                : inv.status === "Partially Declared"
                                ? "bg-amber-500/20 text-amber-400"
                                : "bg-red-500/20 text-red-400 font-bold"
                            }`}
                          >
                            {inv.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: Bank & Hawala Transactions */}
          {activeTab === "bank" && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <h3 className="text-sm font-bold text-slate-200">Bank Accounts & Angadia Hawala Transactions</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                    <tr>
                      <th className="p-3">Tx ID</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Account Number / Ledger</th>
                      <th className="p-3">Narration / Token</th>
                      <th className="p-3">Credit (INR)</th>
                      <th className="p-3">Mode</th>
                      <th className="p-3">Counterparty</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800 font-mono">
                    {dbData.bankTransactions.map((tx) => (
                      <tr key={tx.txId} className={tx.flagged ? "bg-red-950/20" : ""}>
                        <td className="p-3 font-bold text-slate-200">{tx.txId}</td>
                        <td className="p-3 text-slate-400">{tx.date}</td>
                        <td className="p-3 text-slate-300">{tx.accountNo}</td>
                        <td className="p-3 font-sans text-slate-200">{tx.narration}</td>
                        <td className="p-3 font-bold text-emerald-400">{formatRupees(tx.credit)}</td>
                        <td className="p-3">
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] ${
                              tx.mode === "Hawala Transfer"
                                ? "bg-purple-500/20 text-purple-300 font-bold"
                                : "bg-slate-800 text-slate-300"
                            }`}
                          >
                            {tx.mode}
                          </span>
                        </td>
                        <td className="p-3 font-sans text-slate-300">{tx.counterparty}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: Benami Assets */}
          {activeTab === "assets" && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <h3 className="text-sm font-bold text-slate-200">Benami Assets & Unrecorded Holdings</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dbData.assets.map((ast) => (
                  <div key={ast.assetId} className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                    <span className="text-[10px] font-mono text-amber-400 font-bold">{ast.assetId}</span>
                    <h4 className="font-bold text-sm text-slate-100">{ast.description}</h4>
                    <div className="text-xs space-y-1 font-mono">
                      <p className="text-slate-400">
                        Declared Cost: <span className="text-slate-200">{formatRupees(ast.declaredCost)}</span>
                      </p>
                      <p className="text-slate-400">
                        Actual Market Value: <span className="text-amber-300 font-bold">{formatRupees(ast.actualMarketCost)}</span>
                      </p>
                      <p className="text-red-400 font-semibold pt-2 border-t border-slate-800">
                        Benami Owner: {ast.benamiOwner}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: Fictitious Expenses */}
          {activeTab === "expenses" && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
              <h3 className="text-sm font-bold text-slate-200">Fictitious & Inflated Expense Claims</h3>
              <div className="space-y-3">
                {dbData.expenses.map((exp) => (
                  <div key={exp.expId} className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                    <div>
                      <span className="text-amber-400 font-bold">{exp.expId} | {exp.category}</span>
                      <p className="text-slate-400 mt-1">Fictitious Billing Entity: <strong className="text-red-400 font-sans">{exp.fictitiousVendor}</strong></p>
                    </div>
                    <div className="text-right space-y-1">
                      <span className="text-slate-400 block">Claimed: <strong className="text-red-400">{formatRupees(exp.claimedAmount)}</strong></span>
                      <span className="text-slate-400 block">Actual Work Done: <strong className="text-emerald-400">{formatRupees(exp.actualAmount)}</strong></span>
                      <span className="bg-red-500/20 text-red-300 text-[10px] px-2 py-0.5 rounded inline-block">Fictitious Inflation: {formatRupees(exp.claimedAmount - exp.actualAmount)}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
