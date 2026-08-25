"use client";

import { useState } from "react";

export default function UploadForm() {
  const [submitted, setSubmitted] = useState(false);
  const [type, setType] = useState("Crack in Road");
  const [desc, setDesc] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState("");

  const handleSubmit = () => {
    if (!desc) return;
    setAnalyzing(true);
    setTimeout(() => {
      setAnalyzing(false);
      setAiResult("AI detected signs of shallow surface failure. Soil displacement patterns visible. Risk elevated. Recommend on-site inspection within 2 hours and advisory notice to nearby households.");
      setSubmitted(true);
    }, 2200);
  };

  return (
    <div className="rounded-xl p-5 flex flex-col gap-4" style={{ background: "#0f1520", border: "1px solid #1a2540" }}>
      <div>
        <div className="text-xs font-mono tracking-widest text-white/40 uppercase mb-0.5">Citizen Reporting</div>
        <div className="text-base font-bold text-white">Submit Field Observation</div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {["Crack in Road", "Soil Movement", "Small Landslide", "Unusual Drainage", "Tree Uprooting", "Other"].map((t) => (
          <button
            key={t}
            onClick={() => setType(t)}
            className="text-xs font-medium py-2 px-3 rounded-lg transition-all text-left"
            style={{
              background: type === t ? "rgba(0,212,255,0.12)" : "#080c12",
              border: `1px solid ${type === t ? "rgba(0,212,255,0.4)" : "#1a2540"}`,
              color: type === t ? "#00d4ff" : "#4a6080",
            }}
          >
            {t === "Crack in Road" ? "🛣️ " : t === "Soil Movement" ? "🌍 " : t === "Small Landslide" ? "⛰️ " : t === "Unusual Drainage" ? "💧 " : t === "Tree Uprooting" ? "🌲 " : "📝 "}
            {t}
          </button>
        ))}
      </div>

      <div className="rounded-xl h-32 flex flex-col items-center justify-center gap-2 cursor-pointer" style={{ background: "#080c12", border: "2px dashed #1a2540" }}>
        <span className="text-2xl">📷</span>
        <div className="text-xs text-white/30">Tap to upload photo or video</div>
        <div className="text-xs font-mono text-white/20">GPS auto-detected · {"{9.961°N 77.188°E}"}</div>
      </div>

      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Describe what you observed — location details, severity, time of occurrence..."
        rows={3}
        className="rounded-lg text-sm resize-none outline-none"
        style={{
          background: "#080c12",
          border: "1px solid #1a2540",
          color: "#e2e8f0",
          padding: "10px 12px",
          fontFamily: "Outfit, sans-serif",
        }}
      />

      <button
        onClick={handleSubmit}
        disabled={!desc || analyzing}
        className="py-3 rounded-xl font-semibold text-sm transition-all"
        style={{
          background: !desc || analyzing ? "#1a2540" : "linear-gradient(135deg, #00d4ff, #0099bb)",
          color: !desc || analyzing ? "#4a6080" : "#000",
          cursor: !desc || analyzing ? "not-allowed" : "pointer",
        }}
      >
        {analyzing ? "🧠 Analysing with AI..." : "Submit Report"}
      </button>

      {submitted && aiResult && (
        <div className="rounded-lg p-3 text-xs leading-relaxed slide-up" style={{ background: "rgba(0,212,255,0.06)", border: "1px solid rgba(0,212,255,0.2)", color: "#a0d8ef" }}>
          <span className="font-semibold text-cyan-300">🧠 AI Analysis: </span>
          {aiResult}
        </div>
      )}
    </div>
  );
}