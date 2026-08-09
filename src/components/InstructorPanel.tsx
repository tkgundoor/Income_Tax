import React from "react";
import { UserCheck, RefreshCw, Key, ShieldCheck, Eye, Award } from "lucide-react";
import { sounds } from "../utils/audio";

interface InstructorPanelProps {
  instructorMode: boolean;
  onResetCase: () => void;
  score: number;
  maxScore: number;
}

export const InstructorPanel: React.FC<InstructorPanelProps> = ({
  instructorMode,
  onResetCase,
  score,
  maxScore,
}) => {
  if (!instructorMode) return null;

  return (
    <div className="bg-purple-950/40 border border-purple-500/40 p-4 rounded-xl text-purple-200 text-xs space-y-3 shadow-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-purple-500/30 pb-2">
        <div className="flex items-center space-x-2 font-bold font-mono">
          <UserCheck className="w-4 h-4 text-purple-400" />
          <span>INSTRUCTOR CONTROL & ASSESSMENT PANEL</span>
        </div>

        <button
          onClick={() => {
            sounds.playClick();
            if (window.confirm("Are you sure you want to reset all simulation state and trainee scores?")) {
              onResetCase();
            }
          }}
          className="px-3 py-1 bg-purple-900 hover:bg-purple-800 text-purple-100 rounded border border-purple-500/50 flex items-center space-x-1 font-mono transition-all"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Simulation Case</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono">
        <div>
          <span className="text-purple-400 block text-[10px]">CURRENT TRAINEE SCORE:</span>
          <strong className="text-purple-100 text-sm">{score} / {maxScore} pts</strong>
        </div>
        <div>
          <span className="text-purple-400 block text-[10px]">DECRYPTION PASSKEY KEY:</span>
          <strong className="text-purple-100">APEX@2024#RAID</strong>
        </div>
        <div>
          <span className="text-purple-400 block text-[10px]">UNRECORDED CASH GAP:</span>
          <strong className="text-purple-100">₹3,30,00,000 (3.30 Crore)</strong>
        </div>
      </div>
    </div>
  );
};
