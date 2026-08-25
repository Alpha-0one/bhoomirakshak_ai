"use client";

import { Location } from "@/types";
import { riskColor, riskBg, riskBorder, riskLabel } from "@/utlis/helper";

export default function RiskMap({
  locations,
  selected,
  onSelect,
}: {
  locations: Location[];
  selected: Location | null;
  onSelect: (l: Location) => void;
}) {
  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden" style={{ background: "#080c12", border: "1px solid #1a2540", minHeight: 400 }}>
      <div className="absolute inset-0 grid-bg opacity-60" />
      <svg className="absolute inset-0 w-full h-full" style={{ opacity: 0.07 }}>
        <ellipse cx="50%" cy="35%" rx="30%" ry="22%" fill="none" stroke="#00d4ff" strokeWidth="1" />
        <ellipse cx="50%" cy="35%" rx="20%" ry="14%" fill="none" stroke="#00d4ff" strokeWidth="1" />
        <ellipse cx="50%" cy="35%" rx="10%" ry="7%" fill="none" stroke="#00d4ff" strokeWidth="1" />
        <ellipse cx="70%" cy="55%" rx="18%" ry="12%" fill="none" stroke="#00d4ff" strokeWidth="1" />
        <ellipse cx="70%" cy="55%" rx="10%" ry="6%" fill="none" stroke="#00d4ff" strokeWidth="1" />
      </svg>
      <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full" style={{ background: "#0f1520", border: "1px solid #1a2540" }}>
        <div className="text-center">
          <div className="text-xs font-mono font-bold" style={{ color: "#00d4ff", lineHeight: 1 }}>N</div>
          <div className="text-xs text-white/20" style={{ lineHeight: 1 }}>↑</div>
        </div>
      </div>
      <div className="absolute bottom-4 left-4 flex items-center gap-2">
        <div className="h-px w-16" style={{ background: "#4a6080" }} />
        <span className="text-xs font-mono text-white/30">5 km</span>
      </div>
      <div className="absolute top-4 left-4">
        <div className="text-xs font-mono tracking-widest text-white/25 uppercase">Western Ghats · Kerala</div>
        <div className="text-xs text-white/15 font-mono">10.09°N 77.05°E</div>
      </div>

      {locations.map((loc) => (
        <button
          key={loc.id}
          onClick={() => onSelect(loc)}
          className="absolute flex flex-col items-center gap-1 group"
          style={{ left: `${loc.x}%`, top: `${loc.y}%`, transform: "translate(-50%, -50%)" }}
        >
          <div className="relative">
            {(loc.risk === "critical" || loc.risk === "high") && (
              <div
                className="absolute rounded-full"
                style={{
                  inset: -6,
                  background: `${riskColor[loc.risk]}22`,
                  border: `1px solid ${riskColor[loc.risk]}44`,
                  animation: loc.risk === "critical" ? "pulse-ring 2s ease-out infinite" : undefined,
                }}
              />
            )}
            <div
              className="w-4 h-4 rounded-full flex items-center justify-center font-mono font-bold transition-transform group-hover:scale-125"
              style={{
                background: riskColor[loc.risk],
                boxShadow: `0 0 10px ${riskColor[loc.risk]}88`,
                border: selected?.id === loc.id ? "2px solid white" : `2px solid ${riskColor[loc.risk]}`,
                color: "#000",
                fontSize: 8,
              }}
            >
              {loc.id}
            </div>
          </div>
          <div
            className="text-xs font-mono px-1.5 py-0.5 rounded whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ background: "#0f1520", border: `1px solid ${riskColor[loc.risk]}55`, color: riskColor[loc.risk], fontSize: 9 }}
          >
            {loc.name}
          </div>
        </button>
      ))}

      {selected && (
        <div
          className="absolute bottom-4 right-4 rounded-xl p-4 w-56 slide-up"
          style={{ background: "#0f1520ee", border: `1px solid ${riskBorder[selected.risk]}`, backdropFilter: "blur(8px)" }}
        >
          <div className="flex items-start justify-between mb-2">
            <div className="text-sm font-bold text-white leading-tight">{selected.name}</div>
            <div
              className="text-xs font-mono px-1.5 py-0.5 rounded ml-2 flex-shrink-0"
              style={{ background: riskBg[selected.risk], color: riskColor[selected.risk], border: `1px solid ${riskBorder[selected.risk]}` }}
            >
              {selected.score}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-y-1 gap-x-3 text-xs">
            {[
              ["Rainfall", `${selected.rainfall} mm/hr`],
              ["Soil", `${selected.soilMoisture}%`],
              ["Slope", `${selected.slopeAngle}°`],
              ["Elevation", `${selected.elevation} m`],
            ].map(([k, v]) => (
              <div key={k} className="flex flex-col">
                <span className="text-white/30 text-xs">{k}</span>
                <span className="font-mono font-semibold text-white/80" style={{ fontSize: 11 }}>{v}</span>
              </div>
            ))}
          </div>
          <div
            className="mt-2 text-xs font-mono font-bold tracking-widest text-center py-1 rounded"
            style={{ background: riskBg[selected.risk], color: riskColor[selected.risk] }}
          >
            {riskLabel[selected.risk]}
          </div>
        </div>
      )}
    </div>
  );
}