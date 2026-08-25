export type RiskLevel = "safe" | "moderate" | "high" | "critical";
export type Tab = "dashboard" | "map" | "alerts" | "report";

export interface Location {
  id: string;
  name: string;
  lat: number;
  lng: number;
  risk: RiskLevel;
  score: number;
  x: number;
  y: number;
  rainfall: number;
  soilMoisture: number;
  slopeAngle: number;
  elevation: number;
  vegetation: number;
}

export interface Alert {
  id: string;
  time: string;
  location: string;
  risk: RiskLevel;
  message: string;
  channels: string[];
  sent: boolean;
}

export interface Report {
  id: string;
  citizen: string;
  location: string;
  time: string;
  type: string;
  description: string;
  aiAnalysis: string;
  risk: RiskLevel;
  img: string;
}