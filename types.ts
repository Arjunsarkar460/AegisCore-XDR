
export enum ThreatLevel {
  CLEAN = 'CLEAN',
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  CRITICAL = 'CRITICAL'
}

export interface AnalysisReport {
  id: string;
  filename: string;
  filesize: number;
  timestamp: string;
  status: 'scanning' | 'completed' | 'failed';
  threatLevel: ThreatLevel;
  riskScore: number; // 0-100
  hashes: {
    md5: string;
    sha1: string;
    sha256: string;
  };
  staticAnalysis: {
    peHeaders?: PEHeaderInfo;
    entropy: number;
    yaraMatches: string[];
    strings: string[];
    isObfuscated: boolean;
  };
  dynamicAnalysis?: {
    apiCalls: string[];
    registryChanges: string[];
    networkActivity: NetworkEvent[];
  };
  aiInsight?: string;
}

export interface PEHeaderInfo {
  machine: string;
  sections: { name: string; size: number; entropy: number }[];
  imports: string[];
  exports: string[];
}

export interface NetworkEvent {
  protocol: string;
  source: string;
  destination: string;
  info: string;
  suspicious: boolean;
}

export interface SystemEvent {
  id: string;
  time: string;
  process: string;
  action: string;
  status: 'blocked' | 'monitored' | 'quarantined';
  threat: ThreatLevel;
}
