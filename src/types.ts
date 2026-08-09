export type ModuleId =
  | "briefing"
  | "evidence"
  | "encrypted_db"
  | "osint"
  | "ip_analysis"
  | "correlation"
  | "timeline"
  | "scenarios"
  | "report";

export interface CaseBrief {
  searchOrderNo: string;
  issuingAuthority: string;
  issuingDate: string;
  actSection: string;
  targetGroup: string;
  primaryTaxpayer: string;
  keyDirectors: string[];
  keyAssociates: string[];
  suspectedIrregularities: string[];
  declaredTurnoverFY24: string;
  suspectedActualTurnoverFY24: string;
  premisesToSearch: {
    id: string;
    name: string;
    address: string;
    type: string;
    expectedDevices: string[];
  }[];
  riskAssessment: {
    threat: string;
    severity: "High" | "Medium" | "Critical";
    mitigation: string;
  }[];
}

export interface EvidenceItem {
  id: string; // e.g. EVD-001
  deviceName: string;
  deviceType: "Laptop" | "Desktop" | "Mobile" | "External HDD" | "Cloud Storage" | "NAS Drive";
  fileName: string;
  filePath: string;
  fileSize: string;
  mimeType: string;
  md5Hash: string;
  sha256Hash: string;
  dateCreated: string;
  dateModified: string;
  dateAccessed: string;
  isDeleted: boolean;
  isEncrypted: boolean;
  isHidden: boolean;
  passwordProtected: boolean;
  contentPreview: string;
  fullData?: any;
  suspiciousFlags: string[];
  relevanceRating: "Direct" | "Corroborative" | "Circumstantial" | "Irrelevant";
  notes?: string;
}

export interface ChainOfCustodyEntry {
  id: string;
  evidenceId: string;
  sourceDevice: string;
  dateSeized: string;
  description: string;
  hashValue: string;
  officerName: string;
  acquisitionMethod: "Bitstream Image" | "RAM Capture" | "File System Copy" | "Physical Seizure" | "Cloud Backup Download";
  storageLocation: string;
  custodyTransfers: {
    id: string;
    timestamp: string;
    transferredFrom: string;
    transferredTo: string;
    purpose: string;
  }[];
}

export interface InvoiceRecord {
  invoiceNo: string;
  customerName: string;
  officialAmount: number;
  actualAmount: number;
  unrecordedCash: number;
  date: string;
  status: "Declared" | "Partially Declared" | "Undisclosed";
}

export interface BankTransactionRecord {
  txId: string;
  date: string;
  accountNo: string;
  bankName: string;
  narration: string;
  debit: number;
  credit: number;
  mode: "RTGS" | "Cash Deposit" | "Hawala Transfer" | "NEFT";
  counterparty: string;
  flagged: boolean;
}

export interface EncryptedDatabaseData {
  dbName: string;
  encryptionAlgorithm: string;
  passkeyPrompt: string;
  correctPasskey: string;
  declaredSales: number; // e.g. 84,00,00,00 (8.4 Cr)
  internalDatabaseSales: number; // e.g. 117,00,00,00 (11.7 Cr)
  unaccountedCashSum: number; // e.g. 33,00,00,00 (3.3 Cr)
  invoices: InvoiceRecord[];
  bankTransactions: BankTransactionRecord[];
  assets: {
    assetId: string;
    description: string;
    declaredCost: number;
    actualMarketCost: number;
    benamiOwner: string;
  }[];
  expenses: {
    expId: string;
    category: string;
    claimedAmount: number;
    actualAmount: number;
    fictitiousVendor: string;
  }[];
}

export interface SocialMediaPost {
  id: string; // e.g. OSINT-01
  platform: "LinkedIn" | "X / Twitter" | "Instagram" | "WhatsApp Export" | "Telegram Export";
  accountUsername: string;
  personName: string;
  role: string;
  postDate: string;
  location: string;
  content: string;
  keywordsMatched: string[];
  imageDesc?: string;
  relatedEvidenceId?: string;
  traineeClassification?: "Direct Evidence" | "Corroborative" | "Circumstantial" | "Unverified";
  isVerified: boolean;
}

export interface IPLogEntry {
  id: string; // e.g. LOG-101
  timestamp: string;
  ipAddress: string;
  ipType: "Public (ISP)" | "Private (LAN)" | "VPN Exit Node" | "Cloud Server";
  userAccount: string;
  deviceId: string;
  application: string;
  activity: string;
  location: string;
  suspiciousIndicator: string | null;
  correlatedEvidenceId?: string;
}

export interface CorrelationNode {
  id: string;
  label: string;
  type: "File" | "Device" | "User" | "IP" | "SocialMedia" | "Database" | "Financial";
  detail: string;
  evidenceId?: string;
}

export interface CorrelationLink {
  id: string;
  source: string;
  target: string;
  relationship: string;
  strength: "Direct" | "Corroborative" | "Circumstantial";
}

export interface TimelineEvent {
  id: string;
  timestamp: string;
  title: string;
  category: "Search Step" | "Device Seizure" | "File Creation" | "Database Access" | "Financial Tx" | "Social Media" | "IP Login" | "File Deletion";
  deviceOrEntity: string;
  description: string;
  evidenceId?: string;
  isKeyEvidence: boolean;
}

export interface ScenarioDecision {
  id: string;
  title: string;
  scenarioText: string;
  contextBadges: string[];
  choices: {
    id: string;
    optionText: string;
    isCorrect: boolean;
    scoreChange: number;
    feedback: string;
    legalRationale: string;
  }[];
}

export interface InvestigationReport {
  caseId: string;
  taxpayerName: string;
  searchDate: string;
  investigatingOfficer: string;
  searchDetails: string;
  digitalEvidenceCollected: string;
  evidenceIntegrityInfo: string;
  chainOfCustodySummary: string;
  digitalEvidenceFindings: string;
  encryptedDataFindings: string;
  databaseAnalysisFindings: string;
  osintFindings: string;
  ipAddressAnalysisFindings: string;
  financialDiscrepancySummary: string;
  evidenceCorrelationSummary: string;
  chronologicalTimelineSummary: string;
  limitationsOfAnalysis: string;
  furtherVerificationRequired: string;
  overallConclusion: string;
  calculatedUnaccountedIncome: string;
  traineeSignature: string;
}

export interface TraineeState {
  score: number;
  maxScore: number;
  completedModules: ModuleId[];
  unlockedDatabase: boolean;
  chainOfCustodyLogs: ChainOfCustodyEntry[];
  taggedEvidenceIds: string[];
  osintClassifications: Record<string, string>;
  scenarioResponses: Record<string, string>;
  reportData: Partial<InvestigationReport>;
  instructorMode: boolean;
  soundEnabled: boolean;
}
