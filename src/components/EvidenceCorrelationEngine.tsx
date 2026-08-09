import React, { useState } from "react";
import {
  GitMerge,
  Laptop,
  FileText,
  User,
  Globe,
  Database,
  DollarSign,
  MessageSquare,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Info,
} from "lucide-react";
import { CorrelationNode, CorrelationLink } from "../types";
import { sounds } from "../utils/audio";

interface EvidenceCorrelationEngineProps {
  nodes: CorrelationNode[];
  links: CorrelationLink[];
  instructorMode: boolean;
}

export const EvidenceCorrelationEngine: React.FC<EvidenceCorrelationEngineProps> = ({
  nodes,
  links,
  instructorMode,
}) => {
  const [selectedNode, setSelectedNode] = useState<CorrelationNode | null>(nodes[0]);

  const getNodeIcon = (type: CorrelationNode["type"]) => {
    switch (type) {
      case "Device":
        return <Laptop className="w-4 h-4 text-cyan-400" />;
      case "File":
        return <FileText className="w-4 h-4 text-emerald-400" />;
      case "User":
        return <User className="w-4 h-4 text-amber-400" />;
      case "IP":
        return <Globe className="w-4 h-4 text-purple-400" />;
      case "Database":
        return <Database className="w-4 h-4 text-blue-400" />;
      case "SocialMedia":
        return <MessageSquare className="w-4 h-4 text-pink-400" />;
      case "Financial":
        return <DollarSign className="w-4 h-4 text-red-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-semibold uppercase">
            <GitMerge className="w-4 h-4" />
            <span>MODULE 5 | INTEGRATED EVIDENCE CORRELATION ENGINE</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Multi-Source Evidence Chain & Link Analysis</h2>
          <p className="text-xs text-slate-400 mt-1">
            Connect digital files, seized devices, IP network logs, social media intelligence, and financial ledgers into a cohesive legal proof chain.
          </p>
        </div>

        <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 font-mono">
          Correlated Nodes: <strong className="text-amber-400">{nodes.length}</strong> | Links: <strong className="text-emerald-400">{links.length}</strong>
        </div>
      </div>

      {/* Primary Investigative Chain Visualizer */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-base font-bold text-slate-100 flex items-center space-x-2">
            <GitMerge className="w-5 h-5 text-amber-400" />
            <span>Primary Master Evidence Chain (Apex Horizon Case)</span>
          </h3>
          <span className="bg-emerald-500/20 text-emerald-400 text-xs font-mono px-3 py-1 rounded border border-emerald-500/30">
            PROOF CHAIN VALIDATED
          </span>
        </div>

        {/* Horizontal Flow Pipeline */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-3 text-center">
          {[
            { step: "1. Device", name: "MD-LAPTOP", detail: "Dell XPS Seized", color: "border-cyan-500/50 bg-cyan-950/30" },
            { step: "2. Encrypted File", name: "Apex_Private.xlsx.enc", detail: "Hidden Vault", color: "border-emerald-500/50 bg-emerald-950/30" },
            { step: "3. User & IP", name: "Ramesh / 203.0.113.25", detail: "HQ Session 09:22", color: "border-amber-500/50 bg-amber-950/30" },
            { step: "4. Database Export", name: "internal_sqlite.db", detail: "Decrypted Master", color: "border-blue-500/50 bg-blue-950/30" },
            { step: "5. Unrecorded Revenue", name: "₹3.30 Crore Cash Gap", detail: "Actual vs Declared", color: "border-red-500/50 bg-red-950/30" },
            { step: "6. OSINT Post", name: "X Tweet @RameshMehta", detail: "Penthouse Deal", color: "border-pink-500/50 bg-pink-950/30" },
            { step: "7. Hawala Chat", name: "WhatsApp EVD-105", detail: "Angadia Token 8819", color: "border-purple-500/50 bg-purple-950/30" },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`p-3 rounded-xl border ${item.color} space-y-1 relative flex flex-col justify-between`}
            >
              <span className="text-[10px] font-mono text-slate-400 font-bold block">{item.step}</span>
              <h4 className="font-bold text-xs text-slate-100">{item.name}</h4>
              <p className="text-[10px] text-slate-400 font-mono">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Explanation Rationale */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
          <div className="flex items-center space-x-2 text-amber-400 font-bold">
            <Info className="w-4 h-4" />
            <span>Investigative Chain Rationale for Assessment Order</span>
          </div>
          <p className="leading-relaxed">
            This 7-step chain proves that the <strong>₹3.30 Crore undisclosed income</strong> was not an accidental omission, but a deliberate parallel accounting system. The encrypted spreadsheet on the Director's laptop, exported under user credentials from the office IP address, directly matches the internal SQLite database records, while social media posts and WhatsApp hawala chats confirm physical cash transfers.
          </p>
        </div>
      </div>

      {/* Node Matrix & Link Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Node Selection List (5 cols) */}
        <div className="lg:col-span-5 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
          <h3 className="text-sm font-bold text-slate-200">Correlated Evidence Nodes ({nodes.length})</h3>

          <div className="space-y-2 max-h-[420px] overflow-y-auto pr-1">
            {nodes.map((node) => {
              const isSelected = selectedNode?.id === node.id;
              return (
                <button
                  key={node.id}
                  onClick={() => {
                    sounds.playClick();
                    setSelectedNode(node);
                  }}
                  className={`w-full text-left p-3 rounded-lg border text-xs transition-all flex items-center justify-between ${
                    isSelected
                      ? "bg-amber-500/20 border-amber-500/60 text-slate-100"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800"
                  }`}
                >
                  <div className="flex items-center space-x-2">
                    {getNodeIcon(node.type)}
                    <div>
                      <span className="font-bold block">{node.label}</span>
                      <span className="text-[10px] text-slate-400 font-mono">{node.type}</span>
                    </div>
                  </div>

                  <span className="text-[10px] font-mono bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                    {node.id}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Link Relationships Detail (7 cols) */}
        <div className="lg:col-span-7 bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
          {selectedNode ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-3 border-b border-slate-800 pb-3">
                <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg text-amber-400">
                  {getNodeIcon(selectedNode.type)}
                </div>
                <div>
                  <span className="text-xs font-mono text-amber-400 font-bold">{selectedNode.id} | {selectedNode.type}</span>
                  <h3 className="text-lg font-bold text-slate-100">{selectedNode.label}</h3>
                  <p className="text-xs text-slate-400">{selectedNode.detail}</p>
                </div>
              </div>

              {/* Connected Links */}
              <div>
                <h4 className="text-xs font-bold text-slate-300 uppercase font-mono mb-2">Connected Evidence Links</h4>
                <div className="space-y-2">
                  {links
                    .filter((l) => l.source === selectedNode.id || l.target === selectedNode.id)
                    .map((link) => {
                      const otherNodeId = link.source === selectedNode.id ? link.target : link.source;
                      const otherNode = nodes.find((n) => n.id === otherNodeId);

                      return (
                        <div
                          key={link.id}
                          className="p-3 bg-slate-950 rounded-lg border border-slate-800/80 text-xs flex items-center justify-between gap-3 font-mono"
                        >
                          <div className="flex items-center space-x-2">
                            <span className="text-amber-400 font-bold">{link.relationship}</span>
                            <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                            <span className="text-slate-200 font-sans font-semibold">{otherNode?.label}</span>
                          </div>

                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              link.strength === "Direct"
                                ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                                : "bg-amber-500/20 text-amber-400 border border-amber-500/30"
                            }`}
                          >
                            {link.strength} Link
                          </span>
                        </div>
                      );
                    })}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-xs text-slate-500 italic p-4">Select a node from the left panel to inspect links.</p>
          )}
        </div>
      </div>
    </div>
  );
};
