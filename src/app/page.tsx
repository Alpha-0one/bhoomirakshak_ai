"use client";

import { useState } from "react";

// Default imports (matches 'export default function ComponentName')
import RiskGauge from "@/components/RiskGauge";
import RiskMap from "@/components/RiskMap";
import SensorBar from "@/components/SensorBar";
import ExplainPanel from "@/components/ExplainPanel";
import AlertItem from "@/components/AlertItem";
import ReportCard from "@/components/ReportCard";
import UploadForm from "@/components/UploadForm";

// Data and Types
import { LOCATIONS, ALERTS, REPORTS } from "@/data/staticData";
import { Location, Tab } from "@/types";

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("dashboard");
  const [selectedLocation, setSelectedLocation] = useState<Location>(LOCATIONS[0]);

  return (
    <div className="flex flex-col gap-6">
      {/* Navigation Tabs */}
      <div className="flex items-center justify-between border-b border-[#1a2540] pb-4">
        <div className="flex gap-2">
          {(["dashboard", "map", "alerts", "report"] as Tab[]).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-4 py-2 rounded-lg text-xs font-mono tracking-wider uppercase transition-all"
              style={{
                background: activeTab === tab ? "rgba(0,212,255,0.12)" : "#0f1520",
                border: `1px solid ${activeTab === tab ? "rgba(0,212,255,0.4)" : "#1a2540"}`,
                color: activeTab === tab ? "#00d4ff" : "#4a6080",
              }}
            >
              {tab === "dashboard" && "📊 Overview"}
              {tab === "map" && "🗺️ Risk Map"}
              {tab === "alerts" && `🚨 Alerts (${ALERTS.length})`}
              {tab === "report" && "📝 Report Incident"}
            </button>
          ))}
        </div>
        <div className="text-xs font-mono text-white/30 hidden sm:block">
          Active Zone: <span className="text-white/80 font-semibold">{selectedLocation.name}</span>
        </div>
      </div>

      {/* Sensor Bars Grid */}
      <section className="rounded-xl p-5" style={{ background: "#0f1520", border: "1px solid #1a2540" }}>
        <div className="text-xs font-mono tracking-widest text-white/40 uppercase mb-4">
          Real-Time Telemetry · {selectedLocation.name}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <SensorBar label="Rainfall Rate" value={selectedLocation.rainfall} max={200} unit="mm/hr" warn={60} critical={100} icon="🌧️" />
          <SensorBar label="Soil Moisture" value={selectedLocation.soilMoisture} max={100} unit="%" warn={65} critical={80} icon="💧" />
          <SensorBar label="Slope Angle" value={selectedLocation.slopeAngle} max={60} unit="°" warn={25} critical={35} icon="⛰️" />
          <SensorBar label="Vegetation Cover" value={selectedLocation.vegetation} max={100} unit="%" warn={40} critical={20} icon="🌿" />
        </div>
      </section>

      {/* Dynamic View based on Active Tab */}
      {activeTab === "dashboard" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Map & Explanation */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="h-[420px]">
              <RiskMap
                locations={LOCATIONS}
                selected={selectedLocation}
                onSelect={(loc) => setSelectedLocation(loc)}
              />
            </div>
            <ExplainPanel loc={selectedLocation} />
          </div>

          {/* Gauge & Alerts Sidebar */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="rounded-xl p-6 flex flex-col items-center justify-center" style={{ background: "#0f1520", border: "1px solid #1a2540" }}>
              <RiskGauge score={selectedLocation.score} location={selectedLocation.name} />
            </div>

            <div className="rounded-xl p-5 flex flex-col gap-3" style={{ background: "#0f1520", border: "1px solid #1a2540" }}>
              <div className="flex items-center justify-between">
                <div className="text-xs font-mono tracking-widest text-white/40 uppercase">Recent System Alerts</div>
                <span className="text-xs font-mono px-2 py-0.5 rounded bg-red-500/10 text-red-400 border border-red-500/20">
                  {ALERTS.filter((a) => a.risk === "critical").length} Critical
                </span>
              </div>
              <div className="flex flex-col gap-2.5 max-h-[360px] overflow-y-auto pr-1">
                {ALERTS.slice(0, 3).map((alert) => (
                  <AlertItem key={alert.id} alert={alert} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === "map" && (
        <div className="h-[600px]">
          <RiskMap
            locations={LOCATIONS}
            selected={selectedLocation}
            onSelect={(loc) => setSelectedLocation(loc)}
          />
        </div>
      )}

      {activeTab === "alerts" && (
        <div className="flex flex-col gap-3 max-w-4xl mx-auto w-full">
          <div className="text-xs font-mono tracking-widest text-white/40 uppercase mb-2">
            System Alert Feed ({ALERTS.length} total)
          </div>
          {ALERTS.map((alert) => (
            <AlertItem key={alert.id} alert={alert} />
          ))}
        </div>
      )}

      {activeTab === "report" && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <UploadForm />
          <div className="flex flex-col gap-4">
            <div className="text-xs font-mono tracking-widest text-white/40 uppercase">Recent Citizen Feed</div>
            <div className="grid gap-4 max-h-[600px] overflow-y-auto pr-1">
              {REPORTS.map((report) => (
                <ReportCard key={report.id} report={report} />
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}