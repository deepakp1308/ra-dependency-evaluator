"use client";

import {
  CheckCircle,
  XCircle,
  AlertTriangle,
  HelpCircle,
  Shield,
} from "lucide-react";
import type { EvaluationResult, Verdict } from "@/lib/types";
import { GateBadge, IcpBadge, CapacityBadge } from "./gate-indicator";
import { PillarScores } from "./pillar-scores";

function VerdictBanner({ verdict }: { verdict: Verdict }) {
  const config: Record<
    Verdict,
    { icon: React.ReactNode; bg: string; text: string; border: string }
  > = {
    COMMIT: {
      icon: <CheckCircle className="h-6 w-6" />,
      bg: "bg-emerald-950/60",
      text: "text-emerald-400",
      border: "border-emerald-800",
    },
    "CONDITIONAL COMMIT": {
      icon: <AlertTriangle className="h-6 w-6" />,
      bg: "bg-blue-950/60",
      text: "text-blue-400",
      border: "border-blue-800",
    },
    "NO-COMMIT": {
      icon: <XCircle className="h-6 w-6" />,
      bg: "bg-red-950/60",
      text: "text-red-400",
      border: "border-red-800",
    },
    "NEED MORE INFO": {
      icon: <HelpCircle className="h-6 w-6" />,
      bg: "bg-amber-950/60",
      text: "text-amber-400",
      border: "border-amber-800",
    },
  };
  const c = config[verdict];
  return (
    <div
      className={`flex items-center gap-3 rounded-lg border px-5 py-4 ${c.bg} ${c.border}`}
    >
      <span className={c.text}>{c.icon}</span>
      <span className={`text-lg font-bold tracking-wide ${c.text}`}>
        {verdict}
      </span>
    </div>
  );
}

export function VerdictCard({ result }: { result: EvaluationResult }) {
  return (
    <div className="space-y-6 rounded-xl border border-zinc-800 bg-zinc-950 p-6">
      {/* Header */}
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-zinc-100">
              {result.requestTitle}
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              Requester: {result.requester} &middot; Evaluated:{" "}
              {result.dateEvaluated}
            </p>
          </div>
        </div>
        <VerdictBanner verdict={result.verdict} />
      </div>

      {/* Gate Summary */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Gate Summary
        </h3>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 space-y-1">
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              G1 Customer Problem
            </p>
            <GateBadge result={result.gates.customerProblem} />
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 space-y-1">
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              G2 Evidence
            </p>
            <GateBadge result={result.gates.evidence} />
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 space-y-1">
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              G3 Pillar Alignment
            </p>
            <GateBadge result={result.gates.pillarAlignment} />
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 space-y-1">
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              G4 ICP Fit
            </p>
            <IcpBadge fit={result.gates.icpFit} />
          </div>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900/50 p-3 space-y-1">
            <p className="text-[10px] font-medium uppercase tracking-wider text-zinc-500">
              G5 Capacity
            </p>
            <CapacityBadge impact={result.gates.capacityImpact} />
          </div>
        </div>
      </div>

      {/* Pillar Scores */}
      <PillarScores pillars={result.pillars} />

      {/* Rationale */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Rationale
        </h3>
        <p className="text-sm leading-relaxed text-zinc-300">
          {result.rationale}
        </p>
      </div>

      {/* What Would Change */}
      {result.whatWouldChange && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            What Would Change the Answer
          </h3>
          <p className="text-sm leading-relaxed text-zinc-400">
            {result.whatWouldChange}
          </p>
        </div>
      )}

      {/* Follow-up Questions */}
      {result.followUpQuestions?.length > 0 && (
        <div className="space-y-2">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
            Follow-up Questions
          </h3>
          <ol className="list-decimal space-y-1 pl-5">
            {result.followUpQuestions.map((q, i) => (
              <li key={i} className="text-sm text-zinc-400">
                {q}
              </li>
            ))}
          </ol>
        </div>
      )}

      {/* Recommended Next Step */}
      <div className="space-y-2">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
          Recommended Next Step
        </h3>
        <p className="text-sm font-medium text-zinc-300">
          {result.recommendedNextStep}
        </p>
      </div>

      {/* Escalation Flags */}
      {result.escalationFlags?.length > 0 && (
        <div className="space-y-2">
          <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-500">
            <Shield className="h-3.5 w-3.5" /> Escalation Flags
          </h3>
          <ul className="space-y-1">
            {result.escalationFlags.map((f, i) => (
              <li
                key={i}
                className="text-sm text-amber-400/80 flex items-start gap-2"
              >
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
                {f}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
