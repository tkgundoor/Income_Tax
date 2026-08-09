import React from "react";
import { ShieldAlert, Building2, User, AlertTriangle, FileText, CheckCircle2, Laptop, HardDrive, Smartphone, Radio } from "lucide-react";
import { CaseBrief, ModuleId } from "../types";
import { sounds } from "../utils/audio";

interface CaseBriefingProps {
  brief: CaseBrief;
  onBeginInvestigation: (nextModule: ModuleId) => void;
}

export const CaseBriefingModule: React.FC<CaseBriefingProps> = ({ brief, onBeginInvestigation }) => {
  return (
    <div className="space-y-6">
      {/* Official Search Order Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 opacity-5 pointer-events-none">
          <ShieldAlert className="w-80 h-80 text-amber-500" />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-400">
              <FileText className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest block">
                GOVERNMENT OF INDIA | INCOME TAX DEPARTMENT (INVESTIGATION WING)
              </span>
              <h2 className="text-2xl font-bold text-slate-100">
                SEARCH & SEIZURE AUTHORIZATION ORDER
              </h2>
            </div>
          </div>

          <div className="bg-slate-800/90 border border-slate-700/80 px-4 py-2 rounded-lg text-right">
            <span className="text-xs text-slate-400 block font-mono">WARRANT NO.</span>
            <span className="text-sm font-bold font-mono text-amber-300">{brief.searchOrderNo}</span>
          </div>
        </div>

        {/* Legal Authority Box */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-slate-950/60 p-4 rounded-lg border border-slate-800/80 text-sm">
          <div>
            <span className="text-xs text-slate-500 uppercase font-semibold block">Statutory Act & Section</span>
            <span className="font-semibold text-slate-200">{brief.actSection}</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 uppercase font-semibold block">Issuing Authority</span>
            <span className="font-semibold text-slate-200">{brief.issuingAuthority}</span>
          </div>
          <div>
            <span className="text-xs text-slate-500 uppercase font-semibold block">Execution Date</span>
            <span className="font-semibold text-slate-200">{brief.issuingDate}</span>
          </div>
        </div>

        {/* Primary Entity Profile */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-950/50 p-5 rounded-xl border border-slate-800">
            <div className="flex items-center space-x-2 text-amber-400 font-semibold mb-3">
              <Building2 className="w-5 h-5" />
              <h3>Primary Taxpayer Entity Profile</h3>
            </div>
            <div className="space-y-2 text-sm text-slate-300">
              <p>
                <strong className="text-slate-100">Business Name:</strong> {brief.primaryTaxpayer}
              </p>
              <p>
                <strong className="text-slate-100">Target Group:</strong> {brief.targetGroup}
              </p>
              <p>
                <strong className="text-slate-100">Declared Turnover FY24:</strong>{" "}
                <span className="text-emerald-400 font-mono font-semibold">{brief.declaredTurnoverFY24}</span>
              </p>
              <p>
                <strong className="text-slate-100">Suspected Actual Turnover:</strong>{" "}
                <span className="text-red-400 font-mono font-semibold">{brief.suspectedActualTurnoverFY24}</span>
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-800/80">
              <span className="text-xs text-slate-400 uppercase font-semibold block mb-1">Key Directors & Personnel</span>
              <div className="flex flex-wrap gap-2">
                {brief.keyDirectors.concat(brief.keyAssociates).map((person, idx) => (
                  <span
                    key={idx}
                    className="inline-flex items-center space-x-1 bg-slate-800 text-slate-300 text-xs px-2.5 py-1 rounded border border-slate-700"
                  >
                    <User className="w-3 h-3 text-amber-400" />
                    <span>{person}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Suspected Financial Irregularities */}
          <div className="bg-slate-950/50 p-5 rounded-xl border border-slate-800">
            <div className="flex items-center space-x-2 text-red-400 font-semibold mb-3">
              <AlertTriangle className="w-5 h-5" />
              <h3>Intelligence & Suspected Tax Evasion Inputs</h3>
            </div>
            <ul className="space-y-2 text-xs text-slate-300">
              {brief.suspectedIrregularities.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-2">
                  <span className="text-red-400 font-bold font-mono mt-0.5">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Premises & Expected Digital Devices */}
        <div className="mt-6">
          <h3 className="text-md font-semibold text-slate-200 mb-3 flex items-center space-x-2">
            <Laptop className="w-5 h-5 text-amber-400" />
            <span>Target Search Premises & Expected Digital Evidence</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {brief.premisesToSearch.map((p) => (
              <div key={p.id} className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="bg-amber-500/20 text-amber-300 text-[10px] font-mono px-2 py-0.5 rounded border border-amber-500/30">
                    {p.id} | {p.type}
                  </span>
                </div>
                <h4 className="font-semibold text-sm text-slate-100">{p.name}</h4>
                <p className="text-xs text-slate-400">{p.address}</p>

                <div className="pt-2 border-t border-slate-800/60">
                  <span className="text-[11px] font-semibold text-slate-300 block mb-1">Target Devices:</span>
                  <div className="space-y-1">
                    {p.expectedDevices.map((dev, i) => (
                      <div key={i} className="flex items-center space-x-1.5 text-xs text-slate-400 font-mono">
                        {dev.includes("Laptop") ? (
                          <Laptop className="w-3 h-3 text-cyan-400" />
                        ) : dev.includes("Mobile") || dev.includes("iPhone") ? (
                          <Smartphone className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <HardDrive className="w-3 h-3 text-purple-400" />
                        )}
                        <span>{dev}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Digital Risk Assessment Matrix */}
        <div className="mt-6 bg-slate-950/80 p-5 rounded-xl border border-amber-500/30">
          <div className="flex items-center space-x-2 text-amber-400 font-semibold mb-3">
            <Radio className="w-5 h-5 animate-pulse" />
            <h3>Digital Forensics & Evidence Risk Assessment</h3>
          </div>

          <div className="space-y-2">
            {brief.riskAssessment.map((r, idx) => (
              <div
                key={idx}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-3 bg-slate-900 rounded-lg border border-slate-800 text-xs gap-2"
              >
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span
                      className={`px-2 py-0.5 rounded font-bold font-mono text-[10px] ${
                        r.severity === "Critical"
                          ? "bg-red-500/20 text-red-400 border border-red-500/40"
                          : "bg-amber-500/20 text-amber-400 border border-amber-500/40"
                      }`}
                    >
                      {r.severity} RISK
                    </span>
                    <span className="font-medium text-slate-200">{r.threat}</span>
                  </div>
                </div>
                <div className="text-slate-400 font-mono bg-slate-950 px-2.5 py-1 rounded border border-slate-800/80">
                  <span className="text-emerald-400 font-semibold">Mitigation:</span> {r.mitigation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Begin Investigation CTA */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between bg-gradient-to-r from-amber-500/10 via-slate-900 to-slate-900 p-5 rounded-xl border border-amber-500/40 gap-4">
          <div>
            <h4 className="font-bold text-slate-100 text-base">Search Teams Assembled & Prepared</h4>
            <p className="text-xs text-slate-400">
              Proceed to Module 1 to examine seized digital evidence drives, calculate file hashes, and maintain chain of custody.
            </p>
          </div>

          <button
            onClick={() => {
              sounds.playRadioSquelch();
              onBeginInvestigation("evidence");
            }}
            className="w-full sm:w-auto px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm rounded-lg shadow-lg shadow-amber-500/20 flex items-center justify-center space-x-2 transition-all transform hover:scale-105"
          >
            <CheckCircle2 className="w-5 h-5" />
            <span>ACKNOWLEDGE & START DIGITAL FORENSICS (MOD 1)</span>
          </button>
        </div>
      </div>
    </div>
  );
};
