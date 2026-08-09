import React, { useState } from "react";
import { ModuleId, ChainOfCustodyEntry, TraineeState } from "./types";
import {
  MOCK_CASE_BRIEF,
  MOCK_EVIDENCE_ITEMS,
  MOCK_ENCRYPTED_DB,
  MOCK_SOCIAL_MEDIA_POSTS,
  MOCK_IP_LOGS,
  MOCK_CORRELATION_NODES,
  MOCK_CORRELATION_LINKS,
  MOCK_TIMELINE_EVENTS,
  MOCK_SCENARIOS,
} from "./data/mockCaseData";

import { Header } from "./components/Header";
import { CaseBriefingModule } from "./components/CaseBriefingModule";
import { DigitalEvidenceBrowser } from "./components/DigitalEvidenceBrowser";
import { EncryptedDatabaseViewer } from "./components/EncryptedDatabaseViewer";
import { OSINTKeywordAnalyzer } from "./components/OSINTKeywordAnalyzer";
import { IPAddressAnalyzer } from "./components/IPAddressAnalyzer";
import { EvidenceCorrelationEngine } from "./components/EvidenceCorrelationEngine";
import { InvestigationTimeline } from "./components/InvestigationTimeline";
import { DecisionScenariosModule } from "./components/DecisionScenariosModule";
import { FinalReportGenerator } from "./components/FinalReportGenerator";
import { AIForensicAdvisorDrawer } from "./components/AIForensicAdvisorDrawer";
import { InstructorPanel } from "./components/InstructorPanel";

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleId>("briefing");
  const [score, setScore] = useState<number>(0);
  const maxScore = 100;

  const [instructorMode, setInstructorMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [advisorOpen, setAdvisorOpen] = useState<boolean>(false);

  // Simulation State
  const [unlockedDatabase, setUnlockedDatabase] = useState<boolean>(false);
  const [custodyLogs, setCustodyLogs] = useState<ChainOfCustodyEntry[]>([]);
  const [osintClassifications, setOsintClassifications] = useState<Record<string, string>>({});
  const [scenarioResponses, setScenarioResponses] = useState<Record<string, string>>({});

  const handleAddCustodyLog = (log: ChainOfCustodyEntry, scoreChange: number) => {
    setCustodyLogs((prev) => [...prev, log]);
    setScore((prev) => Math.min(maxScore, prev + scoreChange));
  };

  const handleUnlockDatabase = (scoreChange: number) => {
    setUnlockedDatabase(true);
    setScore((prev) => Math.min(maxScore, prev + scoreChange));
  };

  const handleClassifyPost = (postId: string, category: string, scoreChange: number) => {
    setOsintClassifications((prev) => ({ ...prev, [postId]: category }));
    setScore((prev) => Math.min(maxScore, prev + scoreChange));
  };

  const handleMakeDecision = (scenarioId: string, choiceId: string, scoreChange: number) => {
    setScenarioResponses((prev) => ({ ...prev, [scenarioId]: choiceId }));
    setScore((prev) => Math.max(0, Math.min(maxScore, prev + scoreChange)));
  };

  const handleAnswerTrainingCheck = (scoreChange: number) => {
    setScore((prev) => Math.min(maxScore, prev + scoreChange));
  };

  const handleResetCase = () => {
    setScore(0);
    setUnlockedDatabase(false);
    setCustodyLogs([]);
    setOsintClassifications({});
    setScenarioResponses({});
    setActiveModule("briefing");
  };

  const traineeStateObj: TraineeState = {
    score,
    maxScore,
    completedModules: [],
    unlockedDatabase,
    chainOfCustodyLogs: custodyLogs,
    taggedEvidenceIds: [],
    osintClassifications,
    scenarioResponses,
    reportData: {},
    instructorMode,
    soundEnabled,
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-amber-500 selection:text-slate-950 flex flex-col">
      {/* Top Header Navigation */}
      <Header
        activeModule={activeModule}
        setActiveModule={setActiveModule}
        score={score}
        maxScore={maxScore}
        instructorMode={instructorMode}
        setInstructorMode={setInstructorMode}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        toggleAdvisorDrawer={() => setAdvisorOpen(!advisorOpen)}
      />

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 space-y-6">
        {/* Instructor Banner */}
        <InstructorPanel
          instructorMode={instructorMode}
          onResetCase={handleResetCase}
          score={score}
          maxScore={maxScore}
        />

        {/* Active Module Container */}
        <div className="transition-all duration-300">
          {activeModule === "briefing" && (
            <CaseBriefingModule
              brief={MOCK_CASE_BRIEF}
              onBeginInvestigation={(next) => setActiveModule(next)}
            />
          )}

          {activeModule === "evidence" && (
            <DigitalEvidenceBrowser
              evidenceList={MOCK_EVIDENCE_ITEMS}
              custodyLogs={custodyLogs}
              onAddCustodyLog={handleAddCustodyLog}
              instructorMode={instructorMode}
            />
          )}

          {activeModule === "encrypted_db" && (
            <EncryptedDatabaseViewer
              dbData={MOCK_ENCRYPTED_DB}
              isUnlocked={unlockedDatabase}
              onUnlockDatabase={handleUnlockDatabase}
              instructorMode={instructorMode}
            />
          )}

          {activeModule === "osint" && (
            <OSINTKeywordAnalyzer
              posts={MOCK_SOCIAL_MEDIA_POSTS}
              classifications={osintClassifications}
              onClassifyPost={handleClassifyPost}
              instructorMode={instructorMode}
            />
          )}

          {activeModule === "ip_analysis" && (
            <IPAddressAnalyzer
              logs={MOCK_IP_LOGS}
              instructorMode={instructorMode}
              onAnswerTrainingCheck={handleAnswerTrainingCheck}
            />
          )}

          {activeModule === "correlation" && (
            <EvidenceCorrelationEngine
              nodes={MOCK_CORRELATION_NODES}
              links={MOCK_CORRELATION_LINKS}
              instructorMode={instructorMode}
            />
          )}

          {activeModule === "timeline" && (
            <InvestigationTimeline events={MOCK_TIMELINE_EVENTS} />
          )}

          {activeModule === "scenarios" && (
            <DecisionScenariosModule
              scenarios={MOCK_SCENARIOS}
              scenarioResponses={scenarioResponses}
              onMakeDecision={handleMakeDecision}
              instructorMode={instructorMode}
            />
          )}

          {activeModule === "report" && (
            <FinalReportGenerator
              traineeState={traineeStateObj}
              caseBrief={MOCK_CASE_BRIEF}
            />
          )}
        </div>
      </main>

      {/* AI Senior Forensic Advisor Drawer */}
      <AIForensicAdvisorDrawer
        isOpen={advisorOpen}
        onClose={() => setAdvisorOpen(false)}
        caseContext={{
          primaryTaxpayer: MOCK_CASE_BRIEF.primaryTaxpayer,
          score,
          unlockedDatabase,
          custodyLogsCount: custodyLogs.length,
        }}
      />

      {/* Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500 font-mono print:hidden">
        <p>
          TaxForensics - Income Tax Investigation & Digital Evidence Training Simulator • Fictional Case Study (Apex Horizon Pvt Ltd) • Section 132 / Section 65B
        </p>
      </footer>
    </div>
  );
}
