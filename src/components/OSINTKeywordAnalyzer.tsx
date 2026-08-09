import React, { useState } from "react";
import {
  MessageSquare,
  Search,
  Tag,
  Share2,
  CheckCircle2,
  AlertCircle,
  Filter,
  Eye,
  FileText,
  UserCheck,
  ShieldAlert,
} from "lucide-react";
import { SocialMediaPost } from "../types";
import { sounds } from "../utils/audio";

interface OSINTKeywordAnalyzerProps {
  posts: SocialMediaPost[];
  classifications: Record<string, string>;
  onClassifyPost: (postId: string, category: string, scoreChange: number) => void;
  instructorMode: boolean;
}

export const OSINTKeywordAnalyzer: React.FC<OSINTKeywordAnalyzerProps> = ({
  posts,
  classifications,
  onClassifyPost,
  instructorMode,
}) => {
  const [selectedKeyword, setSelectedKeyword] = useState<string>("ALL");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [activeView, setActiveView] = useState<"feed" | "mapping">("feed");

  const keywordsList = [
    "ALL",
    "Cash",
    "Property",
    "Investment",
    "Settlement",
    "Off-record",
    "Transfer",
    "Commission",
    "Gold",
    "Warehouse",
    "Books",
  ];

  const filteredPosts = posts.filter((p) => {
    const matchesKeyword = selectedKeyword === "ALL" || p.keywordsMatched.includes(selectedKeyword);
    const matchesSearch =
      p.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.personName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.accountUsername.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesKeyword && matchesSearch;
  });

  const handleClassify = (postId: string, category: string) => {
    sounds.playClick();

    // Reward points if trainee correctly classifies OSINT-01/02/03 as Corroborative or Direct
    let scoreDelta = 5;
    if (category === "Unverified" && postId === "OSINT-01") {
      scoreDelta = 0; // Less accurate for direct tweet mentioning cash
    }

    onClassifyPost(postId, category, scoreDelta);
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-semibold uppercase">
            <MessageSquare className="w-4 h-4" />
            <span>MODULE 3 | SOCIAL MEDIA INTELLIGENCE (OSINT) & KEYWORDS</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Keyword Analysis & OSINT Evidence Corroboration</h2>
          <p className="text-xs text-slate-400 mt-1">
            Perform keyword searches across social posts and chat exports. Corroborate intelligence leads with seized financial evidence.
          </p>
        </div>

        <div className="flex items-center space-x-2">
          <button
            onClick={() => setActiveView("feed")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeView === "feed"
                ? "bg-amber-500 text-slate-950"
                : "bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            Social Stream Feed
          </button>
          <button
            onClick={() => setActiveView("mapping")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              activeView === "mapping"
                ? "bg-amber-500 text-slate-950"
                : "bg-slate-800 text-slate-400 hover:text-slate-200"
            }`}
          >
            Keyword → Evidence Mapping Matrix
          </button>
        </div>
      </div>

      {/* Principle Reminder Banner */}
      <div className="bg-amber-950/40 border border-amber-500/40 p-4 rounded-xl text-xs text-amber-200 flex items-start space-x-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div>
          <strong className="text-amber-300 block mb-0.5">Core Investigative Principle:</strong>
          <span>
            A keyword match (e.g. 'Cash' or 'Gold') is an <strong>intelligence lead</strong>, NOT conclusive proof of tax evasion on its own.
            Trainees must correlate OSINT records with independent financial evidence (seized ledgers, bank transactions, or invoices) before drawing legal conclusions.
          </span>
        </div>
      </div>

      {/* Keyword Filter Bar */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="relative flex-1 min-w-[240px]">
            <input
              type="text"
              placeholder="Filter by keyword, name, or handle..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-200 pl-8 pr-3 py-2 focus:border-amber-500 focus:outline-none"
            />
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
          </div>

          <div className="flex items-center space-x-1 overflow-x-auto py-1">
            <span className="text-xs text-slate-400 font-mono mr-1">Target Keywords:</span>
            {keywordsList.map((kw) => (
              <button
                key={kw}
                onClick={() => {
                  sounds.playClick();
                  setSelectedKeyword(kw);
                }}
                className={`px-2.5 py-1 rounded-md text-xs font-mono font-medium transition-all whitespace-nowrap ${
                  selectedKeyword === kw
                    ? "bg-amber-500/20 text-amber-300 border border-amber-500/50"
                    : "bg-slate-950 text-slate-400 hover:text-slate-200 border border-slate-800"
                }`}
              >
                {kw}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* VIEW 1: Social Stream Feed */}
      {activeView === "feed" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredPosts.map((post) => {
            const currentTag = classifications[post.id] || post.traineeClassification || "Unverified";

            return (
              <div
                key={post.id}
                className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  {/* Account Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="bg-slate-800 text-amber-400 text-[10px] font-mono px-2 py-0.5 rounded border border-slate-700">
                          {post.platform}
                        </span>
                        <span className="text-xs text-slate-400 font-mono">{post.postDate}</span>
                      </div>
                      <h3 className="font-bold text-sm text-slate-100 mt-1">{post.personName}</h3>
                      <p className="text-xs text-slate-400 font-mono">
                        {post.accountUsername} • {post.role}
                      </p>
                    </div>

                    <span className="text-[10px] text-slate-500 font-mono">{post.location}</span>
                  </div>

                  {/* Post Content */}
                  <div className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 text-xs text-slate-200 font-sans leading-relaxed">
                    "{post.content}"
                  </div>

                  {/* Keywords Matched */}
                  <div className="flex flex-wrap items-center gap-1.5 text-xs">
                    <span className="text-slate-500 text-[11px]">Keywords Matched:</span>
                    {post.keywordsMatched.map((kw) => (
                      <span
                        key={kw}
                        className="bg-red-500/10 border border-red-500/30 text-red-300 text-[10px] font-mono px-2 py-0.5 rounded"
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>

                  {/* Related Evidence Link */}
                  {post.relatedEvidenceId && (
                    <div className="bg-slate-950 p-2.5 rounded border border-slate-800 text-xs flex items-center justify-between text-slate-300 font-mono">
                      <span>Correlated Digital Evidence:</span>
                      <strong className="text-amber-400">{post.relatedEvidenceId}</strong>
                    </div>
                  )}
                </div>

                {/* Classification Controls */}
                <div className="pt-3 border-t border-slate-800 space-y-2">
                  <span className="text-[11px] font-semibold text-slate-400 block">
                    Tag Evidentiary Classification:
                  </span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {["Direct Evidence", "Corroborative", "Circumstantial", "Unverified"].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => handleClassify(post.id, cat)}
                        className={`py-1.5 px-2 rounded text-[11px] font-medium border text-center transition-all ${
                          currentTag === cat
                            ? "bg-amber-500/20 border-amber-500/60 text-amber-300 font-bold"
                            : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW 2: Keyword -> Evidence Mapping Matrix Table */}
      {activeView === "mapping" && (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg space-y-4">
          <h3 className="text-sm font-bold text-slate-200">
            Keyword → Social Account → Date → Evidence ID Correlation Table
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-slate-950 text-slate-400 uppercase font-mono border-b border-slate-800">
                <tr>
                  <th className="p-3">Matched Keyword</th>
                  <th className="p-3">Social Handle / Person</th>
                  <th className="p-3">Timestamp</th>
                  <th className="p-3">Communication Extract</th>
                  <th className="p-3">Correlated Evidence ID</th>
                  <th className="p-3">Classification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 font-mono">
                {posts.map((p) => {
                  const currentTag = classifications[p.id] || p.traineeClassification || "Unverified";

                  return (
                    <tr key={p.id} className="hover:bg-slate-800/40">
                      <td className="p-3 font-bold text-red-400">
                        {p.keywordsMatched.join(", ")}
                      </td>
                      <td className="p-3 font-sans font-medium text-slate-200">
                        {p.personName} ({p.accountUsername})
                      </td>
                      <td className="p-3 text-slate-400">{p.postDate}</td>
                      <td className="p-3 font-sans text-slate-300 max-w-xs truncate">
                        {p.content}
                      </td>
                      <td className="p-3 font-bold text-amber-400">
                        {p.relatedEvidenceId || "None"}
                      </td>
                      <td className="p-3 font-sans">
                        <span className="bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded text-[10px] font-semibold border border-amber-500/30">
                          {currentTag}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
