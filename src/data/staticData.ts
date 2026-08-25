import { Location, Alert, Report } from "@/types";

export const LOCATIONS: Location[] = [
  { id: "A", name: "Munnar North Slope", lat: 10.089, lng: 77.059, risk: "critical", score: 87, x: 72, y: 22, rainfall: 142, soilMoisture: 91, slopeAngle: 38, elevation: 1840, vegetation: 28 },
  { id: "B", name: "Wayanad Valley", lat: 11.605, lng: 76.081, risk: "high", score: 64, x: 55, y: 55, rainfall: 88, soilMoisture: 74, slopeAngle: 26, elevation: 780, vegetation: 52 },
  { id: "C", name: "Idukki West Ridge", lat: 9.918, lng: 76.971, risk: "high", score: 71, x: 28, y: 34, rainfall: 105, soilMoisture: 80, slopeAngle: 32, elevation: 1120, vegetation: 44 },
  { id: "D", name: "Thrissur Foothills", lat: 10.519, lng: 76.214, risk: "moderate", score: 42, x: 85, y: 72, rainfall: 54, soilMoisture: 58, slopeAngle: 8, elevation: 210, vegetation: 71 },
  { id: "E", name: "Periyar River Basin", lat: 10.199, lng: 76.522, risk: "moderate", score: 38, x: 92, y: 48, rainfall: 47, soilMoisture: 65, slopeAngle: 12, elevation: 140, vegetation: 68 },
  { id: "F", name: "Kodaikanal Plateau", lat: 10.239, lng: 77.489, risk: "safe", score: 17, x: 88, y: 18, rainfall: 22, soilMoisture: 34, slopeAngle: 14, elevation: 2130, vegetation: 84 },
  { id: "G", name: "Pettimudi Escarpment", lat: 9.961, lng: 77.188, risk: "critical", score: 92, x: 62, y: 35, rainfall: 158, soilMoisture: 94, slopeAngle: 41, elevation: 1580, vegetation: 18 },
  { id: "H", name: "Kozhikode Coastal Plain", lat: 11.258, lng: 75.780, risk: "safe", score: 11, x: 15, y: 78, rainfall: 18, soilMoisture: 28, slopeAngle: 4, elevation: 22, vegetation: 79 },
];

export const ALERTS: Alert[] = [
  { id: "1", time: "14:32", location: "Pettimudi Escarpment", risk: "critical", message: "CRITICAL: Imminent landslide risk. Evacuate zone G immediately. NDRF team alerted.", channels: ["SMS", "Mobile", "Emergency"], sent: true },
  { id: "2", time: "14:18", location: "Munnar North Slope", risk: "critical", message: "CRITICAL: Risk score 87. Restrict NH-85 access. District Collector notified.", channels: ["SMS", "Emergency", "Residents"], sent: true },
  { id: "3", time: "13:55", location: "Idukki West Ridge", risk: "high", message: "HIGH RISK: IMD red alert active. Continuous rainfall increasing slope instability.", channels: ["SMS", "Mobile"], sent: true },
  { id: "4", time: "13:40", location: "Wayanad Valley", risk: "high", message: "HIGH RISK: Soil moisture threshold exceeded. Tribal hamlet advisory issued.", channels: ["Mobile", "Residents"], sent: true },
  { id: "5", time: "12:20", location: "Thrissur Foothills", risk: "moderate", message: "MODERATE: IMD orange alert. Elevated rainfall. Panchayat advisory issued.", channels: ["SMS"], sent: true },
  { id: "6", time: "11:48", location: "Periyar River Basin", risk: "moderate", message: "MODERATE: River water table rising. Watch for soil movement near embankments.", channels: ["Mobile"], sent: false },
];

export const REPORTS: Report[] = [
  { id: "1", citizen: "Rajan P.", location: "Pettimudi Escarpment", time: "14:05", type: "Soil Movement", description: "Large crack forming along plantation road. Red soil visibly sliding downhill near estate workers' quarters.", aiAnalysis: "AI confirms active soil creep. High probability of shallow landslide initiation within 6–12 hours. Immediate evacuation of estate quarters recommended.", risk: "critical", img: "photo-1619468129361-605ebea04b44" },
  { id: "2", citizen: "Sreelatha M.", location: "Munnar North Slope", time: "13:22", type: "Crack in Road", description: "3 metre crack appeared overnight on State Highway. Road surface buckled near culvert.", aiAnalysis: "Subsurface erosion detected from image analysis. Structural integrity compromised. Block SH-17 access and alert PWD geo-engineers.", risk: "critical", img: "photo-1547683905-f686c993aae5" },
  { id: "3", citizen: "Biju K.", location: "Idukki West Ridge", time: "12:44", type: "Small Landslide", description: "Small debris slide near old cardamom farm. Areca palms fallen across forest path.", aiAnalysis: "Debris flow confirmed, ~0.2 km² area. Precursor to larger event. Monitor adjacent slopes towards Chellarkovil. Issue panchayat advisory.", risk: "high", img: "photo-1504711331083-9c895941bf81" },
  { id: "4", citizen: "Anitha V.", location: "Wayanad Valley", time: "11:10", type: "Unusual Drainage", description: "Kabani stream overflowing onto tribal colony footpath. Water appears brown and thick.", aiAnalysis: "Elevated turbidity indicates upslope erosion. Soil saturation approaching critical level. Increase sensor polling. Alert Wayanad DEOC.", risk: "high", img: "photo-1611348524140-53c9a25263d6" },
];