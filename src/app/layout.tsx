import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Landslide Early Warning System",
  description: "Real-time landslide monitoring, risk assessments, and environmental alerts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#080c12] text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-[#1a2540] bg-[#0f1520]/80 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#00d4ff] font-bold text-slate-950">
                ⛰️
              </div>
              <div>
                <span className="text-lg font-bold tracking-tight text-white block leading-none">
                  BHOOMI RAKSHAK<span style={{ color: "#00d4ff" }}>.AI</span>
                </span>
                <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
                  Landslide Early Warning AI
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-500/10 px-3 py-1 text-xs font-medium text-cyan-400 border border-cyan-500/20">
                <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
                Live Sensor Telemetry
              </span>
            </div>
          </div>
        </header>

        {/* Main Body */}
        <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {children}
        </main>
      </body>
    </html>
  );
}