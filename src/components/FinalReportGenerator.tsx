import React, { useState } from "react";
import {
  FileCheck,
  Printer,
  Download,
  Award,
  ShieldCheck,
  Building2,
  FileText,
  DollarSign,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import { TraineeState, CaseBrief } from "../types";
import { sounds } from "../utils/audio";

interface FinalReportGeneratorProps {
  traineeState: TraineeState;
  caseBrief: CaseBrief;
}

export const FinalReportGenerator: React.FC<FinalReportGeneratorProps> = ({
  traineeState,
  caseBrief,
}) => {
  const [officerNameInput, setOfficerNameInput] = useState<string>("Officer K. R. Sharma");
  const [designationInput, setDesignationInput] = useState<string>("Deputy Director of Income Tax (Digital Forensics)");
  const [printMode, setPrintMode] = useState<boolean>(false);

  // Score Badge
  const scorePercent = Math.round((traineeState.score / traineeState.maxScore) * 100);
  let badgeTitle = "Trainee Digital Forensic Officer";
  let badgeColor = "text-amber-400 bg-amber-500/10 border-amber-500/30";

  if (scorePercent >= 85) {
    badgeTitle = "Master Digital Forensic Investigator (Sec 132 Expert)";
    badgeColor = "text-emerald-400 bg-emerald-500/20 border-emerald-500/40";
  } else if (scorePercent >= 65) {
    badgeTitle = "Senior Forensic Inspector";
    badgeColor = "text-cyan-400 bg-cyan-500/20 border-cyan-500/40";
  }

  const handlePrint = () => {
    sounds.playClick();
    window.print();
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4 print:hidden">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-semibold uppercase">
            <FileCheck className="w-4 h-4" />
            <span>MODULE 8 | FINAL INVESTIGATION FINDINGS REPORT</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Statutory Digital Evidence Report Generator</h2>
          <p className="text-xs text-slate-400 mt-1">
            Compile structured 16-section investigative findings under Section 132 and Section 65B for assessment proceedings.
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => setPrintMode(!printMode)}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold rounded-lg border border-slate-700 transition-all"
          >
            {printMode ? "Edit Mode" : "Preview Print View"}
          </button>

          <button
            onClick={handlePrint}
            className="px-5 py-2 bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold rounded-lg shadow-lg shadow-amber-500/20 flex items-center space-x-2 transition-all"
          >
            <Printer className="w-4 h-4" />
            <span>PRINT / EXPORT OFFICIAL REPORT</span>
          </button>
        </div>
      </div>

      {/* Trainee Performance Badge */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex items-center justify-between gap-4 print:hidden">
        <div className="flex items-center space-x-3">
          <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/30 text-amber-400">
            <Award className="w-8 h-8" />
          </div>
          <div>
            <span className="text-xs text-slate-400 font-mono block">TRAINEE EVALUATION GRADE</span>
            <h3 className="text-lg font-bold text-slate-100">{badgeTitle}</h3>
            <p className="text-xs text-slate-400 font-mono">
              Score: <strong className="text-amber-300">{traineeState.score} / {traineeState.maxScore} pts</strong> ({scorePercent}%)
            </p>
          </div>
        </div>

        <span className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono border ${badgeColor}`}>
          {scorePercent >= 85 ? "EXCELLENT - RECOMMENDED" : "QUALIFIED FOR FIELD SEARCH OPERATIONS"}
        </span>
      </div>

      {/* Structured 16-Section Report Body */}
      <div className="bg-slate-950 border border-slate-800 p-8 rounded-xl shadow-2xl text-slate-200 space-y-6 font-serif max-w-4xl mx-auto print:bg-white print:text-black print:p-0 print:border-none">
        {/* Header Document Banner */}
        <div className="text-center border-b-2 border-slate-800 pb-6 space-y-1 print:border-black">
          <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase block print:text-black">
            GOVERNMENT OF INDIA | INCOME TAX DEPARTMENT (INVESTIGATION WING)
          </span>
          <h1 className="text-2xl font-bold uppercase tracking-tight text-slate-100 print:text-black">
            DIGITAL EVIDENCE INVESTIGATION & FINDINGS REPORT
          </h1>
          <p className="text-xs font-mono text-slate-400 print:text-gray-700">
            Under Section 132(1) & Section 65B of Indian Evidence Act, 1872 / Bharatiya Sakshya Adhiniyam, 2023
          </p>
        </div>

        {/* 1. Case Identification */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            1. Case Identification & Search Authorization
          </h2>
          <div className="grid grid-cols-2 gap-2 font-mono text-slate-300 print:text-gray-900">
            <div><strong>Warrant Ref:</strong> {caseBrief.searchOrderNo}</div>
            <div><strong>Taxpayer Entity:</strong> {caseBrief.primaryTaxpayer}</div>
            <div><strong>Act & Section:</strong> {caseBrief.actSection}</div>
            <div><strong>Execution Date:</strong> {caseBrief.issuingDate}</div>
          </div>
        </div>

        {/* 2. Search Details */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            2. Search Premises Covered
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-gray-900">
            {caseBrief.premisesToSearch.map((p) => (
              <li key={p.id}>
                <strong>{p.name}</strong> - {p.address} ({p.type})
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Digital Evidence Seized */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            3. Digital Devices Seized Inventory
          </h2>
          <p className="text-slate-300 print:text-gray-900 leading-relaxed">
            A total of 8 digital evidence items were seized across target premises, including Managing Director Ramesh V. Mehta's Dell XPS laptop (MD-LAPTOP), HQ Accounting workstation (HQ-ACCT-01), NAS Backup Storage box, iPhone 14 Pro, and project site ProBook.
          </p>
        </div>

        {/* 4. Evidence Integrity */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            4. Evidence Integrity & Cryptographic Hashing
          </h2>
          <p className="text-slate-300 print:text-gray-900 leading-relaxed">
            All seized storage media underwent Bitstream Forensic Imaging (E01/RAW) prior to forensic analysis. SHA-256 cryptographic hashes were calculated immediately upon acquisition to ensure zero alteration of target metadata.
          </p>
        </div>

        {/* 5. Chain of Custody */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            5. Chain of Custody Maintenance
          </h2>
          <p className="text-slate-300 print:text-gray-900">
            {traineeState.chainOfCustodyLogs.length} items logged in statutory Chain of Custody Register with officer signatures and secure locker storage locations recorded.
          </p>
        </div>

        {/* 6. Digital Evidence Findings */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            6. Digital Forensic File Examination Findings
          </h2>
          <p className="text-slate-300 print:text-gray-900 leading-relaxed">
            Forensic analysis recovered deleted temporary file <code>comm_rates_2024.tmp</code> from HQ-ACCT-01 Recycle Bin, proving systematic 35% off-record cash collection policy. Hidden encrypted vault <code>Apex_Projects_Private_v2.xlsx.enc</code> was discovered in AppData roaming path.
          </p>
        </div>

        {/* 7. Encrypted Data Findings */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            7. Encrypted Data Decryption
          </h2>
          <p className="text-slate-300 print:text-gray-900 leading-relaxed">
            Authorized decryption key <code>APEX@2024#RAID</code> (obtained via cross-referencing WhatsApp communications) successfully unlocked the AES-256 encrypted container and master SQLite database.
          </p>
        </div>

        {/* 8. Database Analysis */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            8. Database & Ledger Reconciliation Findings
          </h2>
          <div className="p-4 bg-slate-900 rounded-lg border border-slate-800 font-mono text-xs print:bg-gray-100 print:text-black print:border-gray-300">
            <p>Official Declared Sales (Tally Books): <strong>₹8,40,00,000 (₹8.40 Crore)</strong></p>
            <p>Actual Internal Sales (SQLite Shadow DB): <strong>₹11,70,00,000 (₹11.70 Crore)</strong></p>
            <p className="text-red-400 font-bold print:text-red-700">Suppressed Sales Turnover (Off-Record Cash): <strong>₹3,30,00,000 (₹3.30 Crore)</strong></p>
          </div>
        </div>

        {/* 9. Social Media OSINT */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            9. Social Media Intelligence (OSINT) Corroboration
          </h2>
          <p className="text-slate-300 print:text-gray-900 leading-relaxed">
            Public post on X by Director Ramesh Mehta boasting cash settlement for Penthouse 12 deal corroborates unrecorded cash receipt of ₹1.70 Crore on Invoice INV-2024-005.
          </p>
        </div>

        {/* 10. IP Analysis */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            10. IP Address & Network Syslog Analysis
          </h2>
          <p className="text-slate-300 print:text-gray-900 leading-relaxed">
            Network firewall logs establish late-night export of SQLite database from static IP 203.0.113.25 under User01 credentials on 2026-07-31 at 09:22:45, proving pre-search concealment attempt.
          </p>
        </div>

        {/* 11. Total Financial Discrepancies */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            11. Summary of Undisclosed Income & Tax Liability
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-slate-300 print:text-gray-900 font-mono">
            <li>Unrecorded Cash Turnover: ₹3,30,00,000</li>
            <li>Fictitious Subcontractor Expenses (BlueStar Infra): ₹60,00,000</li>
            <li>Inflated Material Purchases (Orion Supplies): ₹70,00,000</li>
            <li>Benami Assets (Plot 18 & Gold Bullion): ₹6,50,00,000</li>
            <li className="font-bold text-red-400 print:text-red-700">Total Undisclosed Income Calculated: ₹11,10,00,000 (₹11.10 Crore)</li>
          </ul>
        </div>

        {/* 12. Evidence Correlation Chains */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            12. Evidence Correlation Chains
          </h2>
          <p className="text-slate-300 print:text-gray-900">
            A continuous 7-point evidence chain connects the laptop device, encrypted vault file, HQ IP address, shadow database, OSINT posts, and Angadia WhatsApp chats.
          </p>
        </div>

        {/* 13. Chronological Sequence */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            13. Chronological Sequence of Events
          </h2>
          <p className="text-slate-300 print:text-gray-900">
            Timeline spans FY24 sales bookings to late-night database deletion attempts on 2026-07-31 right before search execution on 2026-08-01.
          </p>
        </div>

        {/* 14. Forensic Limitations */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            14. Limitations of the Digital Analysis
          </h2>
          <p className="text-slate-300 print:text-gray-900">
            Remote cloud backup stored on ProtonDrive requires international mutual legal assistance treaty (MLAT) requests for full server-side log recovery.
          </p>
        </div>

        {/* 15. Next Steps */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            15. Evidence Requiring Further Verification
          </h2>
          <p className="text-slate-300 print:text-gray-900">
            Issue Section 131 summons to Benami holder Laxmi Devi (Domestic Helper) and Angadia operator Vikram R. Patel for oral statement recording under oath.
          </p>
        </div>

        {/* 16. Overall Conclusion */}
        <div className="space-y-2 text-xs">
          <h2 className="font-sans font-bold text-sm text-amber-400 uppercase font-mono print:text-black border-b border-slate-800 pb-1">
            16. Final Conclusion & Recommendation
          </h2>
          <p className="text-slate-300 print:text-gray-900 leading-relaxed font-semibold">
            The seized digital evidence firmly proves systematic, willful tax evasion and suppression of turnover totaling ₹11.10 Crore by Apex Horizon Infra & Realty Pvt. Ltd. It is recommended to issue notice under Section 148 and initiate penalty proceedings under Section 270A / 271AAB.
          </p>
        </div>

        {/* Signatures Footer */}
        <div className="pt-8 border-t-2 border-slate-800 grid grid-cols-2 gap-8 text-xs font-mono print:border-black print:text-black">
          <div>
            <label className="text-slate-500 block mb-1 print:text-gray-700">Investigating Forensic Officer Name</label>
            <input
              type="text"
              value={officerNameInput}
              onChange={(e) => setOfficerNameInput(e.target.value)}
              className="bg-slate-900 border border-slate-800 px-2 py-1 rounded text-slate-100 w-full print:bg-transparent print:border-none print:p-0 print:font-bold"
            />
            <span className="text-[10px] text-slate-400 block mt-1 print:text-gray-600">{designationInput}</span>
          </div>

          <div className="text-right space-y-1">
            <span className="text-slate-500 block print:text-gray-700">Approved by Supervising Authority</span>
            <strong className="text-slate-200 block print:text-black">Additional Director of Income Tax (Inv)</strong>
            <span className="text-[10px] text-emerald-400 font-bold block print:text-black">[DIGITALLY SIGNED - VERIFIED]</span>
          </div>
        </div>
      </div>
    </div>
  );
};
