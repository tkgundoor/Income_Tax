import React, { useState } from "react";
import {
  Clock,
  Filter,
  Search,
  Calendar,
  Key,
  ShieldAlert,
  FileText,
  Database,
  MessageSquare,
  Network,
  Trash2,
  DollarSign,
  Laptop,
} from "lucide-react";
import { TimelineEvent } from "../types";
import { sounds } from "../utils/audio";

interface InvestigationTimelineProps {
  events: TimelineEvent[];
}

export const InvestigationTimeline: React.FC<InvestigationTimelineProps> = ({ events }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState<string>("");

  const categories = [
    "ALL",
    "Search Step",
    "File Creation",
    "Database Access",
    "Financial Tx",
    "Social Media",
    "IP Login",
    "File Deletion",
  ];

  const filteredEvents = events.filter((e) => {
    const matchesCategory = selectedCategory === "ALL" || e.category === selectedCategory;
    const matchesSearch =
      e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.deviceOrEntity.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (cat: TimelineEvent["category"]) => {
    switch (cat) {
      case "Search Step":
        return <ShieldAlert className="w-4 h-4 text-amber-400" />;
      case "File Creation":
        return <FileText className="w-4 h-4 text-emerald-400" />;
      case "Database Access":
        return <Database className="w-4 h-4 text-blue-400" />;
      case "Financial Tx":
        return <DollarSign className="w-4 h-4 text-red-400" />;
      case "Social Media":
        return <MessageSquare className="w-4 h-4 text-pink-400" />;
      case "IP Login":
        return <Network className="w-4 h-4 text-purple-400" />;
      case "File Deletion":
        return <Trash2 className="w-4 h-4 text-orange-400" />;
      default:
        return <Clock className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-semibold uppercase">
            <Clock className="w-4 h-4" />
            <span>MODULE 6 | CHRONOLOGICAL INVESTIGATION TIMELINE</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Chronological Event Timeline Visualizer</h2>
          <p className="text-xs text-slate-400 mt-1">
            Track events chronologically across pre-raid file creation, database exports, financial transactions, OSINT tweets, and search execution.
          </p>
        </div>

        <div className="bg-slate-800 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-300 font-mono">
          Timeline Events: <strong className="text-amber-400">{events.length} entries</strong>
        </div>
      </div>

      {/* Filter Controls */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <input
              type="text"
              placeholder="Search timeline events, entities, descriptions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 pl-8 pr-3 py-2 focus:border-amber-500 focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
          </div>

          <div className="flex items-center space-x-1 overflow-x-auto py-1">
            <span className="text-xs text-slate-400 font-mono mr-1">Category:</span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  sounds.playClick();
                  setSelectedCategory(cat);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-medium transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/50"
                    : "bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Vertical Timeline List */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl relative">
        <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-slate-800 hidden sm:block"></div>

        <div className="space-y-6 relative">
          {filteredEvents.map((evt, idx) => (
            <div key={evt.id} className="flex flex-col sm:flex-row items-start sm:space-x-6 space-y-2 sm:space-y-0">
              {/* Date & Time Badge */}
              <div className="sm:w-36 shrink-0 font-mono text-xs text-amber-400 font-bold bg-slate-950 px-3 py-1.5 rounded-lg border border-slate-800 text-center sm:text-right">
                {evt.timestamp}
              </div>

              {/* Icon Marker */}
              <div className="w-8 h-8 bg-slate-950 border border-slate-800 rounded-full flex items-center justify-center shrink-0 z-10 shadow-md">
                {getCategoryIcon(evt.category)}
              </div>

              {/* Content Box */}
              <div className="flex-1 bg-slate-950 p-4 rounded-xl border border-slate-800/80 space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-bold text-sm text-slate-100">{evt.title}</h3>
                    {evt.isKeyEvidence && (
                      <span className="bg-red-500/20 text-red-300 text-[10px] font-mono px-2 py-0.5 rounded border border-red-500/30 font-bold">
                        KEY CRUCIAL EVENT
                      </span>
                    )}
                  </div>

                  <span className="bg-slate-900 text-slate-400 text-[11px] font-mono px-2.5 py-0.5 rounded border border-slate-800">
                    {evt.deviceOrEntity}
                  </span>
                </div>

                <p className="text-xs text-slate-300 font-sans leading-relaxed">{evt.description}</p>

                {evt.evidenceId && (
                  <div className="pt-2 border-t border-slate-900 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-500">Associated Evidence ID:</span>
                    <span className="text-amber-400 font-bold">{evt.evidenceId}</span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
