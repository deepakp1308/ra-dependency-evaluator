"use client";

import { CheckCircle, XCircle, AlertTriangle, HelpCircle } from "lucide-react";
import type { EvaluationResult, Verdict } from "@/lib/types";

function VerdictIcon({ verdict }: { verdict: Verdict }) {
  switch (verdict) {
    case "COMMIT":
      return <CheckCircle className="h-4 w-4 text-emerald-400" />;
    case "CONDITIONAL COMMIT":
      return <AlertTriangle className="h-4 w-4 text-blue-400" />;
    case "NO-COMMIT":
      return <XCircle className="h-4 w-4 text-red-400" />;
    case "NEED MORE INFO":
      return <HelpCircle className="h-4 w-4 text-amber-400" />;
  }
}

function verdictColor(verdict: Verdict): string {
  switch (verdict) {
    case "COMMIT":
      return "text-emerald-400";
    case "CONDITIONAL COMMIT":
      return "text-blue-400";
    case "NO-COMMIT":
      return "text-red-400";
    case "NEED MORE INFO":
      return "text-amber-400";
  }
}

function topPillar(result: EvaluationResult): string {
  const scored = result.pillars.filter((p) => p.score !== "None");
  const order = ["High", "Medium", "Low"];
  scored.sort((a, b) => order.indexOf(a.score) - order.indexOf(b.score));
  return scored.length > 0 ? `${scored[0].id} ${scored[0].name}` : "—";
}

export function SummaryTable({
  results,
  onSelect,
}: {
  results: EvaluationResult[];
  onSelect: (index: number) => void;
}) {
  if (results.length === 0) return null;

  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-zinc-500">
        Consolidated Verdict Log
      </h2>
      <div className="overflow-x-auto rounded-lg border border-zinc-800">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-zinc-800 bg-zinc-900/80">
              <th className="px-4 py-3 text-left font-medium text-zinc-400">
                Request
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-400">
                Verdict
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-400">
                Top Pillar
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-400">
                ICP
              </th>
              <th className="px-4 py-3 text-left font-medium text-zinc-400">
                Next Step
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-zinc-800/50">
            {results.map((r, i) => (
              <tr
                key={i}
                onClick={() => onSelect(i)}
                className="cursor-pointer transition-colors hover:bg-zinc-900/60"
              >
                <td className="px-4 py-3 font-medium text-zinc-200 max-w-[250px] truncate">
                  {r.requestTitle}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1.5 font-medium ${verdictColor(r.verdict)}`}
                  >
                    <VerdictIcon verdict={r.verdict} />
                    {r.verdict}
                  </span>
                </td>
                <td className="px-4 py-3 text-zinc-400">{topPillar(r)}</td>
                <td className="px-4 py-3 text-zinc-400">
                  {r.gates.icpFit}
                </td>
                <td className="px-4 py-3 text-zinc-500 max-w-[300px] truncate">
                  {r.recommendedNextStep}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
