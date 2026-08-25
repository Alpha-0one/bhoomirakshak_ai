"use client";

import { useState } from "react";
import { Alert } from "@/types";
import { riskBg, riskBorder, riskColor, riskLabel } from "@/utlis/helper";

export default function AlertItem({ alert }: { alert: Alert }) {
  const [expanded, setExpanded] = useState(false);
  return (
    <button
      onClick={() => setExpanded((e) => !e)}
      className="w-full text-left rounded-xl p-4 flex flex-col gap-2 transition-all"
      style={{
        background: expanded ? riskBg[alert.risk] : "#0f1520",
        border: `1px solid ${expanded ? riskBorder[alert.risk] : "#1a2540"}`,
      }}
    >
      <div className="flex items-center gap-3">
        {alert.risk === "critical" ? (
          <div
            className="w-2 h-2 rounded-full flex-shrink-0"
            style={{ background: riskColor[alert.risk], animation: "blink 1.5s ease-in-out infinite" }}
          />
        ) : (
          <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: riskColor[alert.risk] }} />
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-semibold text-white truncate">{alert.location}</span>
            <span className="text-xs font-mono text-white/30 flex-shrink-0">{alert.time}</span>
          </div>
          <div className="text-xs text-white/50 mt-0.5 truncate">{alert.message}</div>
        </div>
        <div
          className="text-xs font-mono px-2 py-0.5 rounded flex-shrink-0"
          style={{ background: riskBg[alert.risk], color: riskColor[alert.risk], border: `1px solid ${riskBorder[alert.risk]}` }}
        >
          {riskLabel[alert.risk]}
        </div>
      </div>
      {expanded && (
        <div className="mt-2 pl-5 flex flex-col gap-2">
          <div className="text-xs text-white/60 leading-relaxed">{alert.message}</div>
          <div className="flex flex-wrap gap-1.5">
            {alert.channels.map((ch) => (
              <span
                key={ch}
                className="text-xs font-mono px-2 py-0.5 rounded-full"
                style={{ background: "#1a2540", color: "#00d4ff", border: "1px solid rgba(0,212,255,0.2)" }}
              >
                {ch === "SMS" ? "📱 SMS" : ch === "Mobile" ? "🔔 Push" : ch === "Emergency" ? "🚨 Authority" : "👥 Residents"} ·{" "}
                <span className={alert.sent ? "text-green-400" : "text-yellow-400"}>{alert.sent ? "Sent" : "Pending"}</span>
              </span>
            ))}
          </div>
        </div>
      )}
    </button>
  );
}