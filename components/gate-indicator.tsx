"use client";

import { CheckCircle, XCircle, AlertCircle } from "lucide-react";
import type { GateResult, IcpFit, CapacityImpact } from "@/lib/types";

export function GateBadge({ result }: { result: GateResult }) {
  if (result === "PASS")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-950 px-2.5 py-0.5 text-xs font-medium text-emerald-400">
        <CheckCircle className="h-3 w-3" /> PASS
      </span>
    );
  if (result === "FAIL")
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-red-950 px-2.5 py-0.5 text-xs font-medium text-red-400">
        <XCircle className="h-3 w-3" /> FAIL
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-amber-950 px-2.5 py-0.5 text-xs font-medium text-amber-400">
      <AlertCircle className="h-3 w-3" /> PARTIAL
    </span>
  );
}

export function IcpBadge({ fit }: { fit: IcpFit }) {
  const colors: Record<IcpFit, string> = {
    Strong: "bg-emerald-950 text-emerald-400",
    Moderate: "bg-blue-950 text-blue-400",
    Weak: "bg-amber-950 text-amber-400",
    None: "bg-zinc-800 text-zinc-400",
  };
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[fit]}`}>
      {fit}
    </span>
  );
}

export function CapacityBadge({ impact }: { impact: CapacityImpact }) {
  const colors: Record<CapacityImpact, string> = {
    Low: "bg-emerald-950 text-emerald-400",
    Medium: "bg-amber-950 text-amber-400",
    High: "bg-red-950 text-red-400",
  };
  return (
    <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${colors[impact]}`}>
      {impact}
    </span>
  );
}
