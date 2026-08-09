import React, { useState } from "react";
import {
  Network,
  Globe,
  ShieldAlert,
  Search,
  CheckCircle2,
  AlertTriangle,
  HelpCircle,
  Clock,
  Terminal,
  Activity,
  User,
} from "lucide-react";
import { IPLogEntry } from "../types";
import { sounds } from "../utils/audio";

interface IPAddressAnalyzerProps {
  logs: IPLogEntry[];
  instructorMode: boolean;
  onAnswerTrainingCheck: (scoreChange: number) => void;
}

export const IPAddressAnalyzer: React.FC<IPAddressAnalyzerProps> = ({
  logs,
  instructorMode,
  onAnswerTrainingCheck,
}) => {
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedUser, setSelectedUser] = useState<string>("ALL");
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  const filteredLogs = logs.filter((log) => {
    const matchesSearch =
      log.ipAddress.includes(searchTerm) ||
      log.activity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.userAccount.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesUser = selectedUser === "ALL" || log.userAccount.includes(selectedUser);
    return matchesSearch && matchesUser;
  });

  const handleQuizSubmit = (choice: string) => {
    sounds.playClick();
    setQuizAnswer(choice);
    if (choice === "correct") {
      onAnswerTrainingCheck(15);
      sounds.playSuccess();
    } else {
      sounds.playError();
    }
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-semibold uppercase">
            <Network className="w-4 h-4" />
            <span>MODULE 4 | IP ADDRESS & NETWORK LOG TRACING</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Network Log Analysis & User Attribution</h2>
          <p className="text-xs text-slate-400 mt-1">
            Analyze public/private IP addresses, VPN exit nodes, application access timestamps, and late-night database exports.
          </p>
        </div>

        <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 font-mono">
          Logs Analyzed: <strong className="text-cyan-400">{logs.length} events</strong>
        </div>
      </div>

      {/* Primary Training Principle Banner */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl space-y-2">
        <div className="flex items-center space-x-2 text-cyan-400 font-bold text-sm">
          <Globe className="w-5 h-5" />
          <span>Investigative Rule: IP Address as an Evidence Lead</span>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed">
          An IP address identifies a <strong>network interface and location</strong>, not a physical person. To attribute tax evasion to an individual in court, the tax officer must corroborate IP logs with MAC addresses, user credentials, timestamped activity, and independent financial evidence.
        </p>
      </div>

      {/* Network Log Filter & Search */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <input
              type="text"
              placeholder="Filter by IP address, activity, or user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 pl-8 pr-3 py-2 focus:border-amber-500 focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
          </div>

          <div className="flex items-center space-x-2 text-xs">
            <span className="text-slate-400 font-mono">Filter User:</span>
            <select
              value={selectedUser}
              onChange={(e) => setSelectedUser(e.target.value)}
              className="bg-slate-950 border border-slate-800 rounded-lg text-slate-300 px-3 py-1.5 focus:outline-none"
            >
              <option value="ALL">All Accounts</option>
              <option value="User01">User01 (Ramesh Mehta)</option>
              <option value="User02">User02 (Anand Joshi)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Network Log Table */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-amber-400" />
            <span>Syslog Access & Remote Session Event Matrix</span>
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
              <tr>
                <th className="p-3">Log ID</th>
                <th className="p-3">Timestamp</th>
                <th className="p-3">IP Address</th>
                <th className="p-3">IP Category</th>
                <th className="p-3">User Account</th>
                <th className="p-3">Device / App</th>
                <th className="p-3">Activity Description</th>
                <th className="p-3">Suspicious Indicator</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 font-mono">
              {filteredLogs.map((log) => (
                <tr
                  key={log.id}
                  className={`hover:bg-slate-800/40 ${
                    log.suspiciousIndicator ? "bg-amber-950/20" : ""
                  }`}
                >
                  <td className="p-3 font-bold text-amber-400">{log.id}</td>
                  <td className="p-3 text-slate-300">{log.timestamp}</td>
                  <td className="p-3 font-bold text-cyan-300">{log.ipAddress}</td>
                  <td className="p-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] ${
                        log.ipType.includes("VPN")
                          ? "bg-purple-500/20 text-purple-300 font-bold"
                          : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      {log.ipType}
                    </span>
                  </td>
                  <td className="p-3 font-sans font-medium text-slate-200">{log.userAccount}</td>
                  <td className="p-3 text-slate-300">
                    {log.deviceId} / {log.application}
                  </td>
                  <td className="p-3 font-sans text-slate-200">{log.activity}</td>
                  <td className="p-3 font-sans">
                    {log.suspiciousIndicator ? (
                      <span className="text-red-400 font-bold flex items-center space-x-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{log.suspiciousIndicator}</span>
                      </span>
                    ) : (
                      <span className="text-slate-500">Normal</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Training Assessment Scenario */}
      <div className="bg-slate-900 border border-amber-500/30 rounded-xl p-6 shadow-xl space-y-4">
        <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
          <HelpCircle className="w-5 h-5" />
          <span>Interactive Training Check: Legal & Forensic IP Weight</span>
        </div>

        <p className="text-xs text-slate-200 leading-relaxed">
          <strong>Question:</strong> During trial, the defense argues that public IP '203.0.113.25' belongs to an office router shared by 15 employees, so Director Ramesh Mehta cannot be personally held liable for the 09:22 SQLite database export. How should the investigating officer counter this defense?
        </p>

        <div className="space-y-2">
          <button
            onClick={() => handleQuizSubmit("wrong")}
            className={`w-full text-left p-3 rounded-lg border text-xs transition-all ${
              quizAnswer === "wrong"
                ? "bg-red-500/20 border-red-500/50 text-red-200"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800"
            }`}
          >
            A) Claim that IP address match alone is legally conclusive evidence in India regardless of other factors.
          </button>

          <button
            onClick={() => handleQuizSubmit("correct")}
            className={`w-full text-left p-3 rounded-lg border text-xs transition-all ${
              quizAnswer === "correct"
                ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-200"
                : "bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800"
            }`}
          >
            B) Present corroborated evidence: User01 login credentials, MD-LAPTOP MAC address, file modification timestamps, and matching WhatsApp messages sent from the director's mobile at that exact minute (+15 PTS).
          </button>
        </div>

        {quizAnswer === "correct" && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs rounded-lg flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              Correct! Multi-factor correlation firmly establishes physical control and individual liability under Section 65B.
            </span>
          </div>
        )}
      </div>
    </div>
  );
};
