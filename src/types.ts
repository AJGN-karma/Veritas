export enum Verdict {
  TRUE = "True",
  FALSE = "False",
  MISLEADING = "Misleading",
  UNVERIFIABLE = "Unverifiable"
}

export interface Source {
  title: string;
  url: string;
  credibility: string;
  type?: string;
  category?: string;
  description?: string;
  domain?: string;
}

export interface TimelineEvent {
  date: string;
  event: string;
}

export interface VerificationResult {
  verdict: Verdict;
  confidenceScore: number;
  reasoning: string;
  sources: Source[];
  timeline: TimelineEvent[];
}

export interface TrendingClaim {
  id: number;
  title: string;
  status: string;
  confidence: number;
}
