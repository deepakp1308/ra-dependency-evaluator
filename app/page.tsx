"use client";

import { useState } from "react";
import {
  Shield,
  ChevronDown,
  ChevronRight,
  ArrowLeft,
  BarChart3,
  AlertTriangle,
} from "lucide-react";
import { PRESET_REQUESTS } from "@/lib/preset-requests";
import { COMPLETED_EVALUATIONS } from "@/lib/completed-evaluations";
import type { EvaluationResult } from "@/lib/types";
import { VerdictCard } from "@/components/verdict-card";
import { SummaryTable } from "@/components/summary-table";

type View = "home" | "results";

export default function Home() {
  const [view, setView] = useState<View>("home");
  const [results] = useState<EvaluationResult[]>(COMPLETED_EVALUATIONS);
  const [selectedResult, setSelectedResult] = useState<number | null>(null);
  const [expandedPreset, setExpandedPreset] = useState<string | null>(null);

  if (view === "results") {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => {
              setView("home");
              setSelectedResult(null);
            }}
            className="inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-zinc-200"
          >
            <ArrowLeft className="h-4 w-4" /> Back to overview
          </button>
          <span className="text-xs font-mono text-zinc-600">
            {results.length} evaluation{results.length !== 1 ? "s" : ""}
          </span>
        </div>

        <SummaryTable results={results} onSelect={setSelectedResult} />

        {selectedResult !== null && results[selectedResult] && (
          <div className="mt-8">
            <VerdictCard result={results[selectedResult]} />
          </div>
        )}
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="text-center space-y-4 mb-12">
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900 px-4 py-1.5">
          <Shield className="h-4 w-4 text-blue-400" />
          <span className="text-xs font-medium text-zinc-400">
            R&A Strategic Gatekeeper
          </span>
        </div>
        <h1 className="text-4xl font-bold tracking-tight text-zinc-100">
          Dependency Request Evaluator
        </h1>
        <p className="mx-auto max-w-2xl text-base text-zinc-500">
          Incoming dependency requests evaluated against the Q4 FY26 R&A roadmap.
          Each request assessed through 5 gates and scored against 9 strategic
          pillars to produce a defensible Commit / No-Commit / Need More Info
          verdict.
        </p>
      </div>

      {/* View Verdicts CTA */}
      <div className="mb-8">
        <button
          onClick={() => setView("results")}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
        >
          <BarChart3 className="h-5 w-5" /> View All {results.length} Verdicts
          &amp; Summary Table
        </button>
      </div>

      {/* Cross-Request Patterns */}
      <div className="mb-8 rounded-xl border border-amber-900/50 bg-amber-950/20 p-5 space-y-3">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-amber-400">
          <AlertTriangle className="h-4 w-4" /> Cross-Request Patterns
          Detected
        </h2>
        <div className="space-y-2 text-sm text-zinc-400">
          <p>
            <span className="font-medium text-zinc-300">Evidence gap:</span>{" "}
            5 of 6 requests lack quant sizing. Integrations team describes what
            they build but not why R&A should invest.
          </p>
          <p>
            <span className="font-medium text-zinc-300">
              DSB data completeness:
            </span>{" "}
            4 requests aim to add new data dimensions (loyalty, subscriptions,
            inventory, returns) for the #1 ICP — a strategic signal.
          </p>
          <p>
            <span className="font-medium text-zinc-300">
              Agent surface pressure:
            </span>{" "}
            3 requests want agent access during GA rollout — cumulative risk to
            the #1 Q4 initiative.
          </p>
        </div>
      </div>

      {/* Request List */}
      <div className="mb-8 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div>
          <h2 className="text-lg font-semibold text-zinc-200">
            Q4 Integrations Dependency Requests
          </h2>
          <p className="mt-1 text-sm text-zinc-500">
            {PRESET_REQUESTS.length} requests from the Integrations team.
            Click any request to see details, or view all verdicts above.
          </p>
        </div>

        <div className="mt-5 space-y-2">
          {PRESET_REQUESTS.map((preset, idx) => {
            const evaluation = results[idx];
            return (
              <div
                key={preset.id}
                className="rounded-lg border border-zinc-800 bg-zinc-950/50"
              >
                <div className="flex w-full items-center gap-3 px-4 py-3">
                  <button
                    onClick={() =>
                      setExpandedPreset(
                        expandedPreset === preset.id ? null : preset.id
                      )
                    }
                    className="flex flex-1 items-center gap-3 text-left min-w-0"
                  >
                    {expandedPreset === preset.id ? (
                      <ChevronDown className="h-4 w-4 shrink-0 text-zinc-500" />
                    ) : (
                      <ChevronRight className="h-4 w-4 shrink-0 text-zinc-500" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-zinc-200 truncate">
                        {preset.title}
                      </p>
                      <p className="text-xs text-zinc-500">
                        PM: {preset.requesterPm} &middot;{" "}
                        {preset.requestedTimeline}
                      </p>
                    </div>
                  </button>
                  {evaluation && (
                    <button
                      onClick={() => {
                        setSelectedResult(idx);
                        setView("results");
                      }}
                      className={`shrink-0 rounded-md px-3 py-1.5 text-xs font-semibold ${
                        evaluation.verdict === "COMMIT"
                          ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                          : evaluation.verdict === "CONDITIONAL COMMIT"
                            ? "bg-blue-950 text-blue-400 border border-blue-800"
                            : evaluation.verdict === "NO-COMMIT"
                              ? "bg-red-950 text-red-400 border border-red-800"
                              : "bg-amber-950 text-amber-400 border border-amber-800"
                      }`}
                    >
                      {evaluation.verdict}
                    </button>
                  )}
                </div>
                {expandedPreset === preset.id && (
                  <div className="border-t border-zinc-800 px-4 py-3 space-y-2">
                    <Detail label="Ask" value={preset.oneLinerAsk} />
                    <Detail
                      label="Customer Problem"
                      value={preset.customerProblem}
                    />
                    <Detail
                      label="What R&A Must Deliver"
                      value={preset.dependencySpecifics}
                    />
                    <Detail
                      label="Strategic Framing"
                      value={preset.strategicFraming}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-xs text-zinc-600 space-y-1">
        <p>
          Evaluated by R&A Dependency Request Evaluator Agent &middot; April 10,
          2026
        </p>
        <p>
          Framework: 5 gates &middot; 9 pillars &middot; Q4 FY26 R&A Roadmap
          DPV1.3
        </p>
      </div>
    </main>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <span className="text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
        {label}
      </span>
      <p className="text-xs text-zinc-400 leading-relaxed">{value}</p>
    </div>
  );
}
