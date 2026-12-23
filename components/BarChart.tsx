export default function BarChart({
  data,
  suffix = "",
}: {
  data: { label: string; value: number }[];
  suffix?: string;
}) {
  const max = Math.max(...data.map((d) => d.value));
  return (
    <div className="space-y-5">
      {data.map((d) => (
        <div key={d.label}>
          <div className="flex justify-between text-sm font-semibold text-ink mb-1.5">
            <span>{d.label}</span>
            <span>
              {d.value.toLocaleString()}
              {suffix}
            </span>
          </div>
          <div className="h-3 rounded-full bg-line/15 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
              style={{ width: `${Math.max((d.value / max) * 100, 4)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
