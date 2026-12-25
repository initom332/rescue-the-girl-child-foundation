const PALETTES = [
  ["#17262A", "#BD502E"],
  ["#BD502E", "#AF802A"],
  ["#17262A", "#AF802A"],
  ["#3A2E22", "#BD502E"],
  ["#17262A", "#8C6A3F"],
];

export default function Visual({
  seed = 0,
  label,
  className = "",
  ratio = "aspect-[4/3]",
}: {
  seed?: number;
  label: string;
  className?: string;
  ratio?: string;
}) {
  const [c1, c2] = PALETTES[seed % PALETTES.length];
  return (
    <div
      className={`${ratio} rounded-2xl overflow-hidden relative flex items-end ${className}`}
      style={{
        background: `linear-gradient(135deg, ${c1} 0%, ${c2} 100%)`,
      }}
      role="img"
      aria-label={label}
    >
      <svg
        className="absolute inset-0 h-full w-full opacity-20"
        viewBox="0 0 200 200"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx={20 + (seed * 37) % 160} cy={30} r="70" fill="white" />
        <circle cx={160} cy={150 - (seed * 21) % 80} r="50" fill="white" />
      </svg>
      <p className="relative z-10 p-4 text-white text-sm font-semibold leading-snug drop-shadow">
        {label}
      </p>
    </div>
  );
}
