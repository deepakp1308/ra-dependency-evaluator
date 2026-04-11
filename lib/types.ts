export type GateResult = "PASS" | "FAIL" | "PARTIAL";
export type IcpFit = "Strong" | "Moderate" | "Weak" | "None";
export type CapacityImpact = "Low" | "Medium" | "High";
export type PillarScore = "High" | "Medium" | "Low" | "None";
export type Verdict =
  | "COMMIT"
  | "CONDITIONAL COMMIT"
  | "NO-COMMIT"
  | "NEED MORE INFO";

export interface PillarEvaluation {
  id: string;
  name: string;
  score: PillarScore;
  mechanism: string;
}

export interface EvaluationResult {
  requestTitle: string;
  requester: string;
  dateEvaluated: string;
  verdict: Verdict;
  gates: {
    customerProblem: GateResult;
    evidence: GateResult;
    pillarAlignment: GateResult;
    icpFit: IcpFit;
    capacityImpact: CapacityImpact;
  };
  pillars: PillarEvaluation[];
  rationale: string;
  whatWouldChange: string;
  followUpQuestions: string[];
  recommendedNextStep: string;
  escalationFlags: string[];
}

export interface DependencyRequest {
  id: string;
  title: string;
  requester: string;
  requesterPm: string;
  oneLinerAsk: string;
  businessCase: string;
  customerProblem: string;
  proofPoints: string;
  quantSizing: string;
  dependencySpecifics: string;
  requestedTimeline: string;
  strategicFraming: string;
}
