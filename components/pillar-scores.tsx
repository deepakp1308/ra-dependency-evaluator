"use client";

import type { PillarEvaluation, PillarScore } from "@/lib/types";

function ScoreDot({ score }: { score: PillarScore }) {
  const colors: Record<PillarScore, string> = {
    High: "bg-emerald-500",
    Medium: "bg-blue-500",
    Low: "bg-amber-500",
    None: "bg-zinc-700",
  };
  return (
    <span className={`inline-block h-2.5 w-2.5 rounded-full ${colors[score]}`} />
  );
}

export function PillarScores({ pillars }: { pillars: PillarEvaluation[] }) {
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
        Pillar Scoring
      </h3>
      <div className="divide-y divide-zinc-800 rounded-lg border border-zinc-800 bg-zinc-900/50">
        {pillars.map((p) => (
          <div key={p.id} className="flex items-start gap-3 px-4 py-3">
            <div className="flex items-center gap-2 min-w-[200px]">
              <ScoreDot score={p.score} />
              <span className="text-sm font-medium text-zinc-300">
                {p.id} {p.name}
              </span>
            </div>
            <span className="text-xs font-mono text-zinc-500 min-w-[50px]">
              {p.score}
            </span>
            <span className="text-sm text-zinc-400 flex-1">
              {p.mechanism}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
