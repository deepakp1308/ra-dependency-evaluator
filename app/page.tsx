"use client";

import { useState } from "react";
import {
  Shield,
  Play,
  Loader2,
  ChevronDown,
  ChevronRight,
  FileText,
  PlusCircle,
  ArrowLeft,
  Zap,
} from "lucide-react";
import { PRESET_REQUESTS } from "@/lib/preset-requests";
import { COMPLETED_EVALUATIONS } from "@/lib/completed-evaluations";
import type { DependencyRequest, EvaluationResult } from "@/lib/types";
import { VerdictCard } from "@/components/verdict-card";
import { SummaryTable } from "@/components/summary-table";

const EMPTY_REQUEST: DependencyRequest = {
  id: "custom",
  title: "",
  requester: "",
  requesterPm: "",
  oneLinerAsk: "",
  businessCase: "",
  customerProblem: "",
  proofPoints: "",
  quantSizing: "",
  dependencySpecifics: "",
  requestedTimeline: "",
  strategicFraming: "",
};

type View = "home" | "form" | "results";

export default function Home() {
  const [view, setView] = useState<View>("home");
  const [request, setRequest] = useState<DependencyRequest>(EMPTY_REQUEST);
  const [results, setResults] = useState<EvaluationResult[]>(COMPLETED_EVALUATIONS);
  const [selectedResult, setSelectedResult] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [batchLoading, setBatchLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedPreset, setExpandedPreset] = useState<string | null>(null);

  async function evaluateRequest(req: DependencyRequest) {
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/evaluate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req),
      });
      const data = await res.json();
      if (data.error) {
        setError(data.error);
        return;
      }
      setResults((prev) => [...prev, data]);
      setSelectedResult(results.length);
      setView("results");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Evaluation failed");
    } finally {
      setLoading(false);
    }
  }

  async function evaluateAllPresets() {
    setError(null);
    setBatchLoading(true);
    const newResults: EvaluationResult[] = [];
    for (const preset of PRESET_REQUESTS) {
      try {
        const res = await fetch("/api/evaluate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(preset),
        });
        const data = await res.json();
        if (!data.error) {
          newResults.push(data);
          setResults((prev) => [...prev, data]);
        }
      } catch {
        // continue with remaining requests
      }
    }
    setBatchLoading(false);
    if (newResults.length > 0) {
      setSelectedResult(null);
      setView("results");
    }
  }

  function updateField(field: keyof DependencyRequest, value: string) {
    setRequest((prev) => ({ ...prev, [field]: value }));
  }

  function selectPreset(preset: DependencyRequest) {
    setRequest({ ...preset });
    setView("form");
  }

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
            <ArrowLeft className="h-4 w-4" /> Back to evaluator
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

  if (view === "form") {
    return (
      <main className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
        <button
          onClick={() => setView("home")}
          className="mb-6 inline-flex items-center gap-2 text-sm text-zinc-400 transition-colors hover:text-zinc-200"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </button>

        <div className="space-y-6">
          <div>
            <h1 className="text-2xl font-bold text-zinc-100">
              Evaluate Dependency Request
            </h1>
            <p className="mt-1 text-sm text-zinc-500">
              Fill in the request details. All fields help produce a more
              accurate verdict.
            </p>
          </div>

          {error && (
            <div className="rounded-lg border border-red-900 bg-red-950/50 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Request Title"
                value={request.title}
                onChange={(v) => updateField("title", v)}
                placeholder="e.g. Loyalty Vertical — R&A Agent"
              />
              <Field
                label="Requester Team"
                value={request.requester}
                onChange={(v) => updateField("requester", v)}
                placeholder="e.g. Integrations"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Field
                label="Requester PM"
                value={request.requesterPm}
                onChange={(v) => updateField("requesterPm", v)}
                placeholder="e.g. Ofer Frenkel"
              />
              <Field
                label="Requested Timeline"
                value={request.requestedTimeline}
                onChange={(v) => updateField("requestedTimeline", v)}
                placeholder="e.g. Q4 FY26 (June)"
              />
            </div>
            <Field
              label="One-Line Ask"
              value={request.oneLinerAsk}
              onChange={(v) => updateField("oneLinerAsk", v)}
              placeholder="What do they need from R&A in one sentence?"
            />
            <AreaField
              label="Business Case"
              value={request.businessCase}
              onChange={(v) => updateField("businessCase", v)}
              placeholder="Why does this matter for the business?"
            />
            <AreaField
              label="Customer Problem Statement"
              value={request.customerProblem}
              onChange={(v) => updateField("customerProblem", v)}
              placeholder="What customer problem does this solve? Use customer language."
            />
            <AreaField
              label="Proof Points / Evidence"
              value={request.proofPoints}
              onChange={(v) => updateField("proofPoints", v)}
              placeholder="Research, VOC, experiments, telemetry, competitive benchmarks..."
            />
            <AreaField
              label="Quant Sizing"
              value={request.quantSizing}
              onChange={(v) => updateField("quantSizing", v)}
              placeholder="Revenue opportunity, MRR impact, adoption lift, addressable base..."
            />
            <AreaField
              label="Dependency Specifics"
              value={request.dependencySpecifics}
              onChange={(v) => updateField("dependencySpecifics", v)}
              placeholder="What exactly do they need from R&A / AI Agent? (API, data, surface, eng effort)"
            />
            <AreaField
              label="Strategic Framing"
              value={request.strategicFraming}
              onChange={(v) => updateField("strategicFraming", v)}
              placeholder="How does the requester map this to company priorities?"
            />
          </div>

          <button
            onClick={() => evaluateRequest(request)}
            disabled={loading || !request.title}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Evaluating...
              </>
            ) : (
              <>
                <Play className="h-4 w-4" /> Run Evaluation
              </>
            )}
          </button>
        </div>
      </main>
    );
  }

  // HOME VIEW
  return (
    <main className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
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
          Evaluate incoming dependency requests against the Q4 FY26 R&A roadmap.
          Each request is assessed through 5 gates and scored against 9
          strategic pillars to produce a defensible Commit / No-Commit / Need
          More Info verdict.
        </p>
      </div>

      {error && (
        <div className="mb-6 rounded-lg border border-red-900 bg-red-950/50 px-4 py-3 text-sm text-red-400">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <div className="mb-8">
          <button
            onClick={() => setView("results")}
            className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900 px-4 py-2.5 text-sm font-medium text-zinc-300 transition-colors hover:bg-zinc-800"
          >
            <FileText className="h-4 w-4" /> View {results.length} Evaluation
            {results.length !== 1 ? "s" : ""}
          </button>
        </div>
      )}

      {/* Batch Evaluate */}
      <div className="mb-8 rounded-xl border border-zinc-800 bg-zinc-900/50 p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-zinc-200">
              Q4 Integrations Dependency Requests
            </h2>
            <p className="mt-1 text-sm text-zinc-500">
              {PRESET_REQUESTS.length} requests from the Integrations team.
              Evaluate all at once or pick individual ones.
            </p>
          </div>
          <button
            onClick={evaluateAllPresets}
            disabled={batchLoading || loading}
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {batchLoading ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Evaluating all...
              </>
            ) : (
              <>
                <Zap className="h-4 w-4" /> Evaluate All 6
              </>
            )}
          </button>
        </div>

        <div className="mt-5 space-y-2">
          {PRESET_REQUESTS.map((preset) => (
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
                      PM: {preset.requesterPm} &middot; {preset.requestedTimeline}
                    </p>
                  </div>
                </button>
                <button
                  onClick={() => selectPreset(preset)}
                  className="shrink-0 rounded-md border border-zinc-700 px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-zinc-200"
                >
                  Evaluate
                </button>
              </div>
              {expandedPreset === preset.id && (
                <div className="border-t border-zinc-800 px-4 py-3 space-y-2">
                  <Detail label="Ask" value={preset.oneLinerAsk} />
                  <Detail label="Customer Problem" value={preset.customerProblem} />
                  <Detail label="What R&A Must Deliver" value={preset.dependencySpecifics} />
                  <Detail label="Strategic Framing" value={preset.strategicFraming} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Custom Request */}
      <button
        onClick={() => {
          setRequest(EMPTY_REQUEST);
          setView("form");
        }}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-zinc-700 bg-zinc-900/30 px-5 py-4 text-sm font-medium text-zinc-400 transition-colors hover:border-zinc-600 hover:bg-zinc-900/50 hover:text-zinc-300"
      >
        <PlusCircle className="h-4 w-4" /> Evaluate a Custom Request
      </button>
    </main>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-zinc-400">
        {label}
      </label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600"
      />
    </div>
  );
}

function AreaField({
  label,
  value,
  onChange,
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-zinc-400">
        {label}
      </label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={3}
        className="w-full rounded-lg border border-zinc-800 bg-zinc-900 px-3 py-2 text-sm text-zinc-200 placeholder:text-zinc-600 focus:border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-600 resize-y"
      />
    </div>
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
