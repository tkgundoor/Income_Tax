import React, { useState } from "react";
import { Bot, X, Send, Sparkles, AlertTriangle, ShieldCheck, HelpCircle } from "lucide-react";
import { sounds } from "../utils/audio";

interface AIForensicAdvisorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  caseContext: any;
}

export const AIForensicAdvisorDrawer: React.FC<AIForensicAdvisorDrawerProps> = ({
  isOpen,
  onClose,
  caseContext,
}) => {
  const [prompt, setPrompt] = useState<string>("");
  const [messages, setMessages] = useState<Array<{ role: "user" | "advisor"; text: string }>>([
    {
      role: "advisor",
      text: "Greetings, Trainee Officer. I am your Senior Digital Forensics Advisor for this search & raid operation under Section 132 of the Income Tax Act. Ask me about evidence preservation, chain of custody, encrypted database analysis, or Indian digital evidence law (Sec 65B).",
    },
  ]);
  const [loading, setLoading] = useState<boolean>(false);

  if (!isOpen) return null;

  const quickQuestions = [
    "How to handle a powered-on laptop with active RAM session?",
    "Decryption strategy for seized encrypted NAS SQLite database?",
    "Statutory requirements for Section 65B digital evidence certificate?",
    "Does an IP address alone prove individual tax evasion in court?",
  ];

  const handleSendPrompt = async (textToSend?: string) => {
    const activeText = textToSend || prompt;
    if (!activeText.trim() || loading) return;

    sounds.playClick();
    setMessages((prev) => [...prev, { role: "user", text: activeText }]);
    setPrompt("");
    setLoading(true);

    try {
      const res = await fetch("/api/advisor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: activeText,
          caseContext,
        }),
      });

      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { role: "advisor", text: data.reply || "Advisor unavailable. Please retry." },
      ]);
      sounds.playSuccess();
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: "advisor",
          text: "Offline Advisor Mode: Maintain strict bitstream imaging protocols, verify SHA-256 hashes, and correlate all digital files with bank transactions before drawing adverse tax conclusions.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 text-slate-100 flex flex-col h-full shadow-2xl">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-blue-600/20 border border-blue-500/40 rounded-lg text-blue-400">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-slate-100">Senior AI Forensic Advisor</h3>
              <p className="text-[10px] text-slate-400 font-mono">Powered by Gemini 3.6 Flash</p>
            </div>
          </div>

          <button
            onClick={() => {
              sounds.playClick();
              onClose();
            }}
            className="p-1.5 text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Messages Body */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 font-sans text-xs">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`p-3.5 rounded-xl border ${
                m.role === "user"
                  ? "bg-amber-500/10 border-amber-500/30 text-amber-200 ml-6"
                  : "bg-slate-950 border-slate-800 text-slate-200 mr-4"
              }`}
            >
              <div className="flex items-center space-x-1.5 text-[10px] font-mono font-semibold text-slate-400 mb-1">
                {m.role === "advisor" ? (
                  <>
                    <Sparkles className="w-3 h-3 text-blue-400" />
                    <span>SENIOR FORENSIC ADVISOR</span>
                  </>
                ) : (
                  <span>TRAINEE OFFICER</span>
                )}
              </div>
              <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>
            </div>
          ))}

          {loading && (
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs text-blue-400 flex items-center space-x-2 font-mono">
              <Sparkles className="w-4 h-4 animate-spin" />
              <span>Analyzing forensic principles & legal precedents...</span>
            </div>
          )}
        </div>

        {/* Quick Question Chips */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 space-y-1.5">
          <span className="text-[10px] font-mono text-slate-500 block">Suggested Training Questions:</span>
          <div className="flex flex-col space-y-1 max-h-28 overflow-y-auto pr-1">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendPrompt(q)}
                className="text-left text-[11px] p-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded text-slate-300 transition-all truncate"
              >
                💡 {q}
              </button>
            ))}
          </div>
        </div>

        {/* Input Bar */}
        <div className="p-4 border-t border-slate-800 bg-slate-950">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendPrompt();
            }}
            className="flex items-center space-x-2"
          >
            <input
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="Ask senior forensic advisor..."
              className="flex-1 bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-slate-100 focus:border-blue-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading}
              className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
