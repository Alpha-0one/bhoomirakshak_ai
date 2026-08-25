export default function SensorBar({
  label,
  value,
  max,
  unit,
  warn,
  critical: crit,
  icon,
}: {
  label: string;
  value: number;
  max: number;
  unit: string;
  warn: number;
  critical: number;
  icon: string;
}) {
  const pct = Math.min((value / max) * 100, 100);
  const color = value >= crit ? "#ef4444" : value >= warn ? "#f97316" : "#00d4ff";
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-white/50 font-medium tracking-wider uppercase">
          <span>{icon}</span> {label}
        </span>
        <span className="font-mono text-sm font-semibold" style={{ color }}>
          {value}
          <span className="text-xs font-normal text-white/30 ml-0.5">{unit}</span>
        </span>
      </div>
      <div className="h-1.5 rounded-full" style={{ background: "#1a2540" }}>
        <div
          className="h-full rounded-full"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${color}88, ${color})`,
            transition: "width 1s ease-out",
            boxShadow: `0 0 6px ${color}66`,
          }}
        />
      </div>
    </div>
  );
}