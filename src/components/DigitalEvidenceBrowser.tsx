import React, { useState } from "react";
import {
  HardDrive,
  FileText,
  Search,
  Key,
  Trash2,
  Lock,
  Eye,
  Hash,
  ShieldCheck,
  AlertTriangle,
  PlusCircle,
  Clock,
  User,
  CheckCircle,
  FileCode,
  Laptop,
  Smartphone,
  Server,
  Download,
} from "lucide-react";
import { EvidenceItem, ChainOfCustodyEntry } from "../types";
import { generateSimpleMD5, generateSimpleSHA256 } from "../utils/hash";
import { sounds } from "../utils/audio";

interface DigitalEvidenceBrowserProps {
  evidenceList: EvidenceItem[];
  custodyLogs: ChainOfCustodyEntry[];
  onAddCustodyLog: (log: ChainOfCustodyEntry, scoreChange: number) => void;
  instructorMode: boolean;
}

export const DigitalEvidenceBrowser: React.FC<DigitalEvidenceBrowserProps> = ({
  evidenceList,
  custodyLogs,
  onAddCustodyLog,
  instructorMode,
}) => {
  const [selectedItem, setSelectedItem] = useState<EvidenceItem>(evidenceList[0]);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filterDevice, setFilterDevice] = useState<string>("ALL");
  const [filterDeleted, setFilterDeleted] = useState<boolean>(false);

  // Chain of Custody Form State
  const [officerName, setOfficerName] = useState<string>("Officer K. R. Sharma (Digital Forensics)");
  const [acquisitionMethod, setAcquisitionMethod] = useState<
    "Bitstream Image" | "RAM Capture" | "File System Copy" | "Physical Seizure" | "Cloud Backup Download"
  >("Bitstream Image");
  const [storageLocation, setStorageLocation] = useState<string>("Evidence Locker A-12, Cyber Forensic Lab");
  const [customNotes, setCustomNotes] = useState<string>("");

  const [feedbackMsg, setFeedbackMsg] = useState<{ text: string; isError: boolean } | null>(null);

  // Filter evidence list
  const filteredEvidence = evidenceList.filter((item) => {
    const matchesSearch =
      item.fileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.filePath.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.deviceName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDevice = filterDevice === "ALL" || item.deviceName.includes(filterDevice);
    const matchesDeleted = filterDeleted ? item.isDeleted : true;
    return matchesSearch && matchesDevice && matchesDeleted;
  });

  // Calculate live hash
  const calculatedMD5 = generateSimpleMD5(selectedItem.fileName + selectedItem.filePath);
  const calculatedSHA256 = generateSimpleSHA256(selectedItem.fileName + selectedItem.fullData);

  const handleLogChainOfCustody = (e: React.FormEvent) => {
    e.preventDefault();

    // Check if already logged
    const existing = custodyLogs.find((c) => c.evidenceId === selectedItem.id);
    if (existing) {
      setFeedbackMsg({
        text: `Evidence ${selectedItem.id} is already logged in the Chain of Custody record.`,
        isError: true,
      });
      sounds.playError();
      return;
    }

    // Evaluate method choice
    let scoreDelta = 10;
    let feedbackText = `Evidence ${selectedItem.id} logged successfully with SHA-256 Hash verified.`;
    let isError = false;

    if (selectedItem.deviceName.includes("LAPTOP") && acquisitionMethod === "File System Copy") {
      scoreDelta = 0;
      feedbackText = `Warning: Using 'File System Copy' on an active drive alters file timestamps. Standard protocol prefers 'Bitstream Image' or 'RAM Capture'. Log recorded with caution.`;
      isError = true;
    }

    const newLog: ChainOfCustodyEntry = {
      id: `COC-${Date.now().toString().slice(-4)}`,
      evidenceId: selectedItem.id,
      sourceDevice: selectedItem.deviceName,
      dateSeized: new Date().toISOString().replace("T", " ").slice(0, 19),
      description: `${selectedItem.fileName} (${selectedItem.mimeType}) - ${selectedItem.fileSize}`,
      hashValue: selectedItem.sha256Hash || calculatedSHA256,
      officerName: officerName || "Investigating Officer",
      acquisitionMethod,
      storageLocation,
      custodyTransfers: [
        {
          id: `TRF-1`,
          timestamp: new Date().toISOString().replace("T", " ").slice(0, 19),
          transferredFrom: "Seizure Team at Raid Premise",
          transferredTo: storageLocation,
          purpose: "Initial Seizure & Preservation for Analysis",
        },
      ],
    };

    onAddCustodyLog(newLog, scoreDelta);
    setFeedbackMsg({ text: feedbackText, isError });
    if (!isError) sounds.playSuccess();
    else sounds.playError();
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-semibold uppercase">
            <HardDrive className="w-4 h-4" />
            <span>MODULE 1 | DIGITAL EVIDENCE WORKSTATION</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Forensic Evidence Examination & Preservation</h2>
          <p className="text-xs text-slate-400 mt-1">
            Examine file system metadata, analyze deleted files, verify cryptographic hashes, and maintain statutory Chain of Custody logs.
          </p>
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300">
            Total Seized Items: <strong className="text-amber-400 font-mono">{evidenceList.length}</strong>
          </div>
          <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300">
            Chain of Custody Logged: <strong className="text-emerald-400 font-mono">{custodyLogs.length}</strong>
          </div>
        </div>
      </div>

      {/* Main Grid: File Explorer vs Metadata & Chain of Custody */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Evidence List & Explorer (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
                <Search className="w-4 h-4 text-amber-400" />
                <span>Seized Evidence Inventory</span>
              </h3>
            </div>

            {/* Filters */}
            <div className="space-y-2">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search file name, path, device..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 pl-8 pr-3 py-2 focus:border-amber-500 focus:outline-none"
                />
                <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
              </div>

              <div className="flex items-center justify-between gap-2 text-xs">
                <select
                  value={filterDevice}
                  onChange={(e) => setFilterDevice(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-lg text-slate-300 px-2.5 py-1.5 text-xs focus:outline-none"
                >
                  <option value="ALL">All Devices</option>
                  <option value="LAPTOP">Ramesh Mehta Laptop</option>
                  <option value="HQ-ACCT">HQ Accountant Desktop</option>
                  <option value="NAS">NAS Backup Storage</option>
                  <option value="iPhone">Suresh Shah Mobile</option>
                  <option value="Site">Site ProBook</option>
                </select>

                <button
                  onClick={() => setFilterDeleted(!filterDeleted)}
                  className={`px-2.5 py-1 rounded-lg border text-[11px] font-medium transition-all ${
                    filterDeleted
                      ? "bg-red-500/20 border-red-500/40 text-red-300"
                      : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Trash2 className="w-3 h-3 inline mr-1" />
                  Deleted Only
                </button>
              </div>
            </div>

            {/* File List */}
            <div className="space-y-1.5 max-h-[500px] overflow-y-auto pr-1">
              {filteredEvidence.map((item) => {
                const isSelected = selectedItem.id === item.id;
                const isLogged = custodyLogs.some((c) => c.evidenceId === item.id);

                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      sounds.playClick();
                      setSelectedItem(item);
                      setFeedbackMsg(null);
                    }}
                    className={`w-full text-left p-3 rounded-lg border transition-all relative ${
                      isSelected
                        ? "bg-amber-500/15 border-amber-500/50 text-slate-100 shadow-md"
                        : "bg-slate-950/60 border-slate-800/80 text-slate-300 hover:bg-slate-800/50"
                    }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        {item.isDeleted ? (
                          <Trash2 className="w-4 h-4 text-red-400 shrink-0" />
                        ) : item.isEncrypted ? (
                          <Lock className="w-4 h-4 text-amber-400 shrink-0" />
                        ) : (
                          <FileText className="w-4 h-4 text-cyan-400 shrink-0" />
                        )}
                        <div>
                          <span className="font-semibold text-xs block truncate max-w-[200px]">{item.fileName}</span>
                          <span className="text-[10px] text-slate-400 font-mono block">{item.deviceName}</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end space-y-1">
                        <span className="text-[10px] font-mono text-slate-500">{item.fileSize}</span>
                        {isLogged ? (
                          <span className="bg-emerald-500/20 text-emerald-400 text-[9px] font-mono px-1.5 py-0.5 rounded border border-emerald-500/30 flex items-center space-x-0.5">
                            <ShieldCheck className="w-2.5 h-2.5" />
                            <span>COC OK</span>
                          </span>
                        ) : (
                          <span className="bg-amber-500/10 text-amber-400 text-[9px] font-mono px-1.5 py-0.5 rounded">
                            UNLOGGED
                          </span>
                        )}
                      </div>
                    </div>

                    {item.suspiciousFlags.length > 0 && (
                      <div className="mt-2 flex flex-wrap gap-1">
                        {item.suspiciousFlags.map((flag, idx) => (
                          <span
                            key={idx}
                            className="bg-red-950/80 text-red-300 text-[9px] px-1.5 py-0.2 rounded border border-red-800/50"
                          >
                            ⚠️ {flag}
                          </span>
                        ))}
                      </div>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column: Evidence Inspector & Chain of Custody Form (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {/* Evidence Inspector Detail */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
            <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-3 gap-2">
              <div className="flex items-center space-x-2">
                <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400 border border-amber-500/30">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono text-amber-400 font-bold">{selectedItem.id}</span>
                    <span className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded">
                      {selectedItem.relevanceRating} Evidence
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-slate-100">{selectedItem.fileName}</h3>
                </div>
              </div>

              <div className="flex items-center space-x-2 text-xs">
                <span className="text-slate-400 font-mono">Size: {selectedItem.fileSize}</span>
              </div>
            </div>

            {/* Metadata Fields Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono">
              <div>
                <span className="text-slate-500 block">File Path:</span>
                <span className="text-slate-300 break-all">{selectedItem.filePath}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Device Source:</span>
                <span className="text-cyan-300">{selectedItem.deviceName} ({selectedItem.deviceType})</span>
              </div>
              <div>
                <span className="text-slate-500 block">Created Timestamp:</span>
                <span className="text-slate-300">{selectedItem.dateCreated}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Modified Timestamp:</span>
                <span className="text-slate-300">{selectedItem.dateModified}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Accessed Timestamp:</span>
                <span className="text-slate-300">{selectedItem.dateAccessed}</span>
              </div>
              <div>
                <span className="text-slate-500 block">MIME Type:</span>
                <span className="text-slate-300">{selectedItem.mimeType}</span>
              </div>
            </div>

            {/* Cryptographic Hash Verification Box */}
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2 font-mono text-xs">
              <div className="flex items-center justify-between text-amber-400 font-bold">
                <span className="flex items-center space-x-1.5">
                  <Hash className="w-4 h-4" />
                  <span>CRYPTOGRAPHIC HASH INTEGRITY VERIFICATION</span>
                </span>
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] px-2 py-0.5 rounded">VERIFIED</span>
              </div>

              <div className="space-y-1 text-[11px]">
                <div>
                  <span className="text-slate-500 block">MD5 Digest:</span>
                  <span className="text-amber-200 break-all">{selectedItem.md5Hash || calculatedMD5}</span>
                </div>
                <div>
                  <span className="text-slate-500 block">SHA-256 Digest (Statutory Standard):</span>
                  <span className="text-emerald-300 break-all">{selectedItem.sha256Hash || calculatedSHA256}</span>
                </div>
              </div>
            </div>

            {/* Content Preview */}
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
              <span className="text-xs font-semibold text-slate-400 block">Excellence Preview / Data Extract:</span>
              <div className="bg-slate-900 p-3 rounded border border-slate-800 font-mono text-xs text-amber-100 whitespace-pre-wrap">
                {selectedItem.contentPreview}
              </div>
              {selectedItem.notes && (
                <p className="text-xs text-slate-400 italic">
                  <strong className="text-amber-400 font-normal">Investigator Note:</strong> {selectedItem.notes}
                </p>
              )}
            </div>

            {/* Chain of Custody Logging Form */}
            <div className="bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <div className="flex items-center space-x-2 text-emerald-400 font-bold text-sm border-b border-slate-800 pb-2">
                <ShieldCheck className="w-5 h-5" />
                <span>Statutory Chain of Custody (Sec 65B Preservations)</span>
              </div>

              {feedbackMsg && (
                <div
                  className={`p-3 rounded-lg text-xs font-medium border flex items-start space-x-2 ${
                    feedbackMsg.isError
                      ? "bg-amber-500/10 border-amber-500/30 text-amber-300"
                      : "bg-emerald-500/10 border-emerald-500/30 text-emerald-300"
                  }`}
                >
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{feedbackMsg.text}</span>
                </div>
              )}

              <form onSubmit={handleLogChainOfCustody} className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-400 block mb-1">Seizing Officer Name & Designation</label>
                    <input
                      type="text"
                      value={officerName}
                      onChange={(e) => setOfficerName(e.target.value)}
                      required
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-slate-400 block mb-1">Acquisition Method</label>
                    <select
                      value={acquisitionMethod}
                      onChange={(e) => setAcquisitionMethod(e.target.value as any)}
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
                    >
                      <option value="Bitstream Image">Bitstream Image (Forensic RAW/E01)</option>
                      <option value="RAM Capture">Volatile RAM Capture (Live)</option>
                      <option value="File System Copy">File System Copy (Logical)</option>
                      <option value="Physical Seizure">Physical Hardware Seizure</option>
                      <option value="Cloud Backup Download">Cloud Backup Download</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Secure Storage Location</label>
                  <input
                    type="text"
                    value={storageLocation}
                    onChange={(e) => setStorageLocation(e.target.value)}
                    required
                    className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 text-slate-200 focus:border-emerald-500 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold rounded-lg shadow-md flex items-center justify-center space-x-2 transition-all"
                >
                  <PlusCircle className="w-4 h-4" />
                  <span>RECORD IN CHAIN OF CUSTODY (+10 PTS)</span>
                </button>
              </form>
            </div>
          </div>

          {/* Chain of Custody Table View */}
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-200 flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Recorded Chain of Custody Register ({custodyLogs.length})</span>
              </h3>
            </div>

            {custodyLogs.length === 0 ? (
              <p className="text-xs text-slate-500 italic p-3 text-center">
                No items recorded in Chain of Custody yet. Select evidence above and click 'Record in Chain of Custody'.
              </p>
            ) : (
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {custodyLogs.map((log) => (
                  <div
                    key={log.id}
                    className="p-3 bg-slate-950 rounded-lg border border-slate-800/80 text-xs space-y-1 font-mono"
                  >
                    <div className="flex items-center justify-between text-emerald-400 font-bold">
                      <span>
                        {log.id} | Evidence ID: {log.evidenceId}
                      </span>
                      <span className="text-slate-400 text-[10px]">{log.dateSeized}</span>
                    </div>
                    <p className="text-slate-300">{log.description}</p>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-400 pt-1 border-t border-slate-900">
                      <span>Method: <strong className="text-slate-200">{log.acquisitionMethod}</strong></span>
                      <span>Officer: <strong className="text-slate-200">{log.officerName}</strong></span>
                      <span className="truncate max-w-[180px]">Hash: {log.hashValue}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
