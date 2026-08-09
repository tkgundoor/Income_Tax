import React, { useState } from "react";
import {
  HelpCircle,
  CheckCircle2,
  AlertTriangle,
  Award,
  BookOpen,
  ArrowRight,
  ShieldAlert,
} from "lucide-react";
import { ScenarioDecision } from "../types";
import { sounds } from "../utils/audio";

interface DecisionScenariosModuleProps {
  scenarios: ScenarioDecision[];
  scenarioResponses: Record<string, string>;
  onMakeDecision: (scenarioId: string, choiceId: string, scoreChange: number) => void;
  instructorMode: boolean;
}

export const DecisionScenariosModule: React.FC<DecisionScenariosModuleProps> = ({
  scenarios,
  scenarioResponses,
  onMakeDecision,
  instructorMode,
}) => {
  const [activeScenarioIdx, setActiveScenarioIdx] = useState<number>(0);

  const currentScenario = scenarios[activeScenarioIdx];
  const currentSelectedChoiceId = scenarioResponses[currentScenario.id];

  const handleSelectChoice = (choiceId: string, isCorrect: boolean, scoreChange: number) => {
    sounds.playClick();
    onMakeDecision(currentScenario.id, choiceId, scoreChange);
    if (isCorrect) sounds.playSuccess();
    else sounds.playError();
  };

  return (
    <div className="space-y-6">
      {/* Module Title */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-amber-400 text-xs font-mono font-semibold uppercase">
            <HelpCircle className="w-4 h-4" />
            <span>MODULE 7 | RAID TACTICAL DECISION POINT CHALLENGES</span>
          </div>
          <h2 className="text-xl font-bold text-slate-100">Investigative Procedure & Legal Decision Scenarios</h2>
          <p className="text-xs text-slate-400 mt-1">
            Test your decision-making in high-stakes raid situations. Learn statutory compliance and digital forensic protocols.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono">
          <span className="text-slate-400">Scenarios Completed:</span>
          <strong className="text-amber-400">
            {Object.keys(scenarioResponses).length} / {scenarios.length}
          </strong>
        </div>
      </div>

      {/* Scenario Stepper Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {scenarios.map((scn, idx) => {
          const isDone = Boolean(scenarioResponses[scn.id]);
          const isActive = idx === activeScenarioIdx;

          return (
            <button
              key={scn.id}
              onClick={() => {
                sounds.playClick();
                setActiveScenarioIdx(idx);
              }}
              className={`p-3 rounded-xl border text-left transition-all font-mono text-xs ${
                isActive
                  ? "bg-amber-500/20 border-amber-500/60 text-amber-300"
                  : isDone
                  ? "bg-slate-900 border-emerald-500/30 text-emerald-300"
                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>Scenario #{idx + 1}</span>
                {isDone && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
              </div>
              <span className="text-[11px] font-sans font-semibold block truncate mt-1 text-slate-200">
                {scn.title.split(":")[1] || scn.title}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Scenario Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 shadow-xl space-y-6">
        <div className="border-b border-slate-800 pb-4 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="bg-amber-500/20 text-amber-300 text-xs font-mono font-bold px-2.5 py-0.5 rounded border border-amber-500/30">
              {currentScenario.title}
            </span>
            {currentScenario.contextBadges.map((badge, bIdx) => (
              <span
                key={bIdx}
                className="bg-slate-800 text-slate-300 text-[10px] font-mono px-2 py-0.5 rounded"
              >
                {badge}
              </span>
            ))}
          </div>

          <h3 className="text-base font-bold text-slate-100 leading-relaxed pt-2">
            {currentScenario.scenarioText}
          </h3>
        </div>

        {/* Choices Options */}
        <div className="space-y-3">
          <span className="text-xs font-bold text-slate-300 uppercase font-mono block">
            Select Officer Action:
          </span>

          {currentScenario.choices.map((choice) => {
            const isSelected = currentSelectedChoiceId === choice.id;

            return (
              <div key={choice.id} className="space-y-2">
                <button
                  onClick={() => handleSelectChoice(choice.id, choice.isCorrect, choice.scoreChange)}
                  className={`w-full text-left p-4 rounded-xl border text-xs font-sans transition-all flex items-start space-x-3 ${
                    isSelected
                      ? choice.isCorrect
                        ? "bg-emerald-500/20 border-emerald-500/60 text-slate-100"
                        : "bg-red-500/20 border-red-500/60 text-slate-100"
                      : "bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800/80"
                  }`}
                >
                  <span
                    className={`font-mono font-bold px-2 py-0.5 rounded text-[11px] shrink-0 mt-0.5 ${
                      choice.isCorrect ? "bg-emerald-500/30 text-emerald-300" : "bg-red-500/30 text-red-300"
                    }`}
                  >
                    {choice.scoreChange > 0 ? `+${choice.scoreChange} PTS` : `${choice.scoreChange} PTS`}
                  </span>

                  <span className="font-medium text-slate-200 leading-relaxed flex-1">
                    {choice.optionText}
                  </span>
                </button>

                {/* Feedback Box when selected or in Instructor Mode */}
                {(isSelected || instructorMode) && (
                  <div
                    className={`p-4 rounded-xl border text-xs space-y-2 ml-4 ${
                      choice.isCorrect
                        ? "bg-emerald-950/40 border-emerald-500/40 text-emerald-200"
                        : "bg-red-950/40 border-red-500/40 text-red-200"
                    }`}
                  >
                    <div className="flex items-center space-x-2 font-bold font-mono">
                      {choice.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : (
                        <AlertTriangle className="w-4 h-4 text-red-400" />
                      )}
                      <span>{choice.feedback}</span>
                    </div>

                    <div className="pt-2 border-t border-slate-800 text-[11px] leading-relaxed">
                      <strong className="text-slate-300 block mb-0.5 font-mono">Statutory & Legal Rationale:</strong>
                      <span>{choice.legalRationale}</span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Next Scenario Button */}
        <div className="pt-4 border-t border-slate-800 flex justify-end">
          <button
            onClick={() => {
              sounds.playClick();
              setActiveScenarioIdx((prev) => (prev + 1) % scenarios.length);
            }}
            className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-lg flex items-center space-x-2 transition-all"
          >
            <span>NEXT DECISION SCENARIO</span>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </button>
        </div>
      </div>
    </div>
  );
};
