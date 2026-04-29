import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";
import type { AlertPriority, RiskLevel } from "@/types";

type BadgeTone = "slate" | "teal" | "amber" | "red" | "blue";

const tones: Record<BadgeTone, string> = {
  slate: "bg-slate-100 text-slate-700 ring-slate-200",
  teal: "bg-accent-50 text-accent-700 ring-accent-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  red: "bg-red-50 text-red-700 ring-red-100",
  blue: "bg-blue-50 text-blue-700 ring-blue-100"
};

export function Badge({ className, tone = "slate", ...props }: HTMLAttributes<HTMLSpanElement> & { tone?: BadgeTone }) {
  return (
    <span
      className={cn("inline-flex items-center rounded-md px-2 py-1 text-xs font-medium capitalize ring-1 ring-inset", tones[tone], className)}
      {...props}
    />
  );
}

export function riskTone(risk: RiskLevel): BadgeTone {
  return risk === "high" ? "red" : risk === "medium" ? "amber" : "teal";
}

export function priorityTone(priority: AlertPriority): BadgeTone {
  if (priority === "critical" || priority === "high") return "red";
  if (priority === "medium") return "amber";
  return "blue";
}
