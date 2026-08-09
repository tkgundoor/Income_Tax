import React from "react";
import {
  ShieldAlert,
  HardDrive,
  KeyRound,
  MessageSquare,
  Network,
  GitMerge,
  Clock,
  HelpCircle,
  FileCheck,
  Award,
  Volume2,
  VolumeX,
  Bot,
  UserCheck,
} from "lucide-react";
import { ModuleId } from "../types";
import { sounds } from "../utils/audio";

interface HeaderProps {
  activeModule: ModuleId;
  setActiveModule: (m: ModuleId) => void;
  score: number;
  maxScore: number;
  instructorMode: boolean;
  setInstructorMode: React.Dispatch<React.SetStateAction<boolean>>;
  soundEnabled: boolean;
  setSoundEnabled: React.Dispatch<React.SetStateAction<boolean>>;
  toggleAdvisorDrawer: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeModule,
  setActiveModule,
  score,
  maxScore,
  instructorMode,
  setInstructorMode,
  soundEnabled,
  setSoundEnabled,
  toggleAdvisorDrawer,
}) => {
  const navItems: { id: ModuleId; label: string; icon: React.ReactNode }[] = [
    { id: "briefing", label: "0. Case Brief", icon: <ShieldAlert className="w-4 h-4" /> },
    { id: "evidence", label: "1. Forensics", icon: <HardDrive className="w-4 h-4" /> },
    { id: "encrypted_db", label: "2. DB & Ledger", icon: <KeyRound className="w-4 h-4" /> },
    { id: "osint", label: "3. OSINT Keywords", icon: <MessageSquare className="w-4 h-4" /> },
    { id: "ip_analysis", label: "4. IP Tracing", icon: <Network className="w-4 h-4" /> },
    { id: "correlation", label: "5. Correlation", icon: <GitMerge className="w-4 h-4" /> },
    { id: "timeline", label: "6. Timeline", icon: <Clock className="w-4 h-4" /> },
    { id: "scenarios", label: "7. Raid Decisions", icon: <HelpCircle className="w-4 h-4" /> },
    { id: "report", label: "8. Final Report", icon: <FileCheck className="w-4 h-4" /> },
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 text-white sticky top-0 z-40 shadow-xl">
      {/* Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80">
        <div className="flex items-center space-x-3">
          <div className="bg-amber-500/20 border border-amber-500/40 p-2 rounded-lg text-amber-400">
            <ShieldAlert className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-red-500/20 text-red-400 text-xs font-semibold px-2 py-0.5 rounded border border-red-500/30">
                RESTRICTED - TRAINING SIMULATION
              </span>
              <span className="text-slate-400 text-xs font-mono">Sec 132 IT Act, 1961</span>
            </div>
            <h1 className="text-lg font-bold text-slate-100 tracking-tight">
              TaxForensics <span className="text-amber-400 font-normal">| Digital Evidence Investigation Simulator</span>
            </h1>
          </div>
        </div>

        {/* Status Indicators & Score */}
        <div className="flex items-center space-x-3">
          {/* Score Badge */}
          <div className="flex items-center space-x-2 bg-slate-800/90 border border-slate-700/80 px-3 py-1.5 rounded-lg">
            <Award className="w-4 h-4 text-amber-400" />
            <div className="text-xs">
              <span className="text-slate-400 block text-[10px]">TRAINEE SCORE</span>
              <span className="font-bold text-amber-300 font-mono text-sm">
                {score} / {maxScore} pts
              </span>
            </div>
          </div>

          {/* AI Advisor Trigger */}
          <button
            onClick={() => {
              sounds.playClick();
              toggleAdvisorDrawer();
            }}
            className="flex items-center space-x-1.5 bg-blue-600/30 hover:bg-blue-600/50 border border-blue-500/40 text-blue-200 text-xs font-medium px-3 py-1.5 rounded-lg transition-all"
            title="Open AI Senior Forensic Advisor"
          >
            <Bot className="w-4 h-4 text-blue-400" />
            <span className="hidden sm:inline">AI Forensic Advisor</span>
          </button>

          {/* Audio Toggle */}
          <button
            onClick={() => {
              setSoundEnabled(!soundEnabled);
              sounds.setEnabled(!soundEnabled);
            }}
            className="p-2 text-slate-400 hover:text-slate-200 bg-slate-800 border border-slate-700 rounded-lg transition-all"
            title={soundEnabled ? "Mute audio effects" : "Enable audio effects"}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Instructor Mode Toggle */}
          <button
            onClick={() => {
              sounds.playClick();
              setInstructorMode(!instructorMode);
            }}
            className={`flex items-center space-x-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
              instructorMode
                ? "bg-purple-900/40 border-purple-500/50 text-purple-200"
                : "bg-slate-800 border-slate-700 text-slate-400 hover:text-slate-200"
            }`}
            title="Toggle Instructor Mode (reveal answer keys & solution rationale)"
          >
            <UserCheck className="w-3.5 h-3.5" />
            <span className="hidden md:inline">{instructorMode ? "Instructor Mode ON" : "Instructor Mode"}</span>
          </button>
        </div>
      </div>

      {/* Module Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-2 sm:px-4 overflow-x-auto no-scrollbar">
        <nav className="flex space-x-1 py-1.5">
          {navItems.map((item) => {
            const isActive = activeModule === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  sounds.playClick();
                  setActiveModule(item.id);
                }}
                className={`flex items-center space-x-1.5 px-3 py-2 rounded-md text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm"
                    : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent"
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
