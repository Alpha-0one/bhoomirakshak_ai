"use client";

import { useState } from "react";
import { Report } from "@/types";
import { riskBg, riskBorder, riskColor, riskLabel } from "@/utlis/helper";

export default function ReportCard({ report }: { report: Report }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <div className="rounded-xl overflow-hidden" style={{ background: "#0f1520", border: `1px solid ${riskBorder[report.risk]}` }}>
      <div className="relative h-32 overflow-hidden">
        <img
          src={`https://images.unsplash.com/${report.img}?w=400&h=200&fit=crop&auto=format`}
          alt={report.type}
          className="w-full h-full object-cover"
          style={{ opacity: 0.7 }}
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, #0f1520, transparent)" }} />
        <div
          className="absolute top-2 right-2 text-xs font-mono px-2 py-0.5 rounded"
          style={{ background: riskBg[report.risk], color: riskColor[report.risk], border: `1px solid ${riskBorder[report.risk]}` }}
        >
          {riskLabel[report.risk]}
        </div>
        <div className="absolute bottom-2 left-3">
          <div className="text-sm font-bold text-white">{report.type}</div>
          <div className="text-xs text-white/50">{report.location}</div>
        </div>
      </div>
      <div className="p-4 flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold" style={{ background: "#1a2540", color: "#00d4ff" }}>
              {report.citizen[0]}
            </div>
            <span className="text-xs text-white/60">{report.citizen}</span>
          </div>
          <span className="text-xs font-mono text-white/30">{report.time}</span>
        </div>
        <p className="text-xs text-white/50 leading-relaxed">{report.description}</p>
        <button onClick={() => setExpanded((e) => !e)} className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: "#00d4ff" }}>
          🧠 {expanded ? "Hide" : "View"} AI Analysis
        </button>
        {expanded && (
          <div className="rounded-lg p-3 text-xs leading-relaxed slide-up" style={{ background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)", color: "#a0d8ef" }}>
            <span className="font-semibold text-cyan-300">AI: </span>
            {report.aiAnalysis}
          </div>
        )}
      </div>
    </div>
  );
}