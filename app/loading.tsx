export default function Loading() {
  return (
    <div className="fixed top-[68px] left-0 right-0 z-40 h-0.5 overflow-hidden bg-line/10" role="status" aria-label="Loading">
      <div className="h-full w-1/3 bg-accent" style={{ animation: "bar-slide 1s ease-in-out infinite" }} />
    </div>
  );
}
