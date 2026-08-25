import { RiskLevel } from "@/types";

export const riskColor: Record<RiskLevel, string> = {
  safe: "#22c55e",
  moderate: "#f59e0b",
  high: "#f97316",
  critical: "#ef4444",
};

export const riskBg: Record<RiskLevel, string> = {
  safe: "rgba(34,197,94,0.12)",
  moderate: "rgba(245,158,11,0.12)",
  high: "rgba(249,115,22,0.12)",
  critical: "rgba(239,68,68,0.12)",
};

export const riskBorder: Record<RiskLevel, string> = {
  safe: "rgba(34,197,94,0.35)",
  moderate: "rgba(245,158,11,0.35)",
  high: "rgba(249,115,22,0.35)",
  critical: "rgba(239,68,68,0.35)",
};

export const riskLabel: Record<RiskLevel, string> = {
  safe: "SAFE",
  moderate: "MODERATE",
  high: "HIGH RISK",
  critical: "CRITICAL",
};

export function scoreColor(score: number): string {
  if (score < 30) return "#22c55e";
  if (score < 55) return "#f59e0b";
  if (score < 75) return "#f97316";
  return "#ef4444";
}