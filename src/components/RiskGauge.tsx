"use client";

import { useEffect, useState } from "react";
import { scoreColor, riskBg } from "@/utlis/helper";

function useAnimatedValue(target: number, duration = 1200) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    let start: number | null = null;
    const initial = 0;
    const step = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(initial + (target - initial) * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration]);
  return value;
}

export default function RiskGauge({ score, location }: { score: number; location: string }) {
  const animated = useAnimatedValue(score, 1400);
  const circumference = 220;
  const offset = circumference - (animated / 100) * circumference;
  const color = scoreColor(score);

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative" style={{ width: 180, height: 180 }}>
        <svg viewBox="0 0 120 120" width={180} height={180} style={{ transform: "rotate(-90deg)" }}>
          <circle cx="60" cy="60" r="50" fill="none" stroke="#1a2540" strokeWidth="8" />
          <circle cx="60" cy="60" r="35" fill="none" stroke="rgba(0,212,255,0.05)" strokeWidth="28" />
          <circle
            cx="60" cy="60" r="50" fill="none"
            stroke={color} strokeWidth="8"
            strokeDasharray={`${circumference}`}
            strokeDashoffset={offset}
            strokeLinecap="round"
            style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.34,1.56,0.64,1), stroke 0.4s" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center" style={{ transform: "none" }}>
          <span className="font-mono font-bold" style={{ fontSize: 40, lineHeight: 1, color }}>
            {animated}
          </span>
          <span className="text-xs font-medium tracking-widest" style={{ color: "#4a6080", marginTop: 2 }}>
            RISK SCORE
          </span>
        </div>
        {score >= 75 && (
          <>
            <div
              className="absolute rounded-full"
              style={{
                inset: -8,
                background: "transparent",
                border: `2px solid ${color}`,
                opacity: 0.3,
                animation: "pulse-ring 2s ease-out infinite",
              }}
            />
            <div
              className="absolute rounded-full"
              style={{
                inset: -16,
                background: "transparent",
                border: `2px solid ${color}`,
                opacity: 0.15,
                animation: "pulse-ring 2s ease-out 0.5s infinite",
              }}
            />
          </>
        )}
      </div>
      <div className="text-center">
        <div className="text-sm font-semibold text-white/80">{location}</div>
        <div
          className="text-xs font-mono font-bold tracking-widest mt-1 px-2 py-0.5 rounded"
          style={{ color, background: riskBg[score >= 75 ? "critical" : score >= 55 ? "high" : score >= 30 ? "moderate" : "safe"] }}
        >
          {score >= 75 ? "CRITICAL" : score >= 55 ? "HIGH RISK" : score >= 30 ? "MODERATE" : "SAFE"}
        </div>
      </div>
    </div>
  );
}