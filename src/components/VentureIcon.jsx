// Simple monochrome marks for each venture.
export default function VentureIcon({ id, size = 28 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 32 32",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };
  if (id === "yieldport") {
    // Container ship on a wave: trade.
    return (
      <svg {...common}>
        <path d="M6 18h20l-3 6H9z" />
        <path d="M10 18v-5h5v5M15 18v-7h6v7" />
        <path d="M3 28c2 0 2-1.5 4-1.5S9 28 11 28s2-1.5 4-1.5 2 1.5 4 1.5 2-1.5 4-1.5 2 1.5 4 1.5" />
      </svg>
    );
  }
  if (id === "vyuhanai") {
    // A formation of connected nodes: strategy.
    return (
      <svg {...common}>
        <circle cx="16" cy="6" r="3" />
        <circle cx="6" cy="24" r="3" />
        <circle cx="26" cy="24" r="3" />
        <circle cx="16" cy="17" r="2.2" fill="currentColor" />
        <path d="M16 9v6M8 22l6.4-3.8M24 22l-6.4-3.8M9 24h14" />
      </svg>
    );
  }
  // Pi Pursuit: π.
  return (
    <svg {...common}>
      <path d="M5 10c1.5-2 3-2.5 6-2.5h16" />
      <path d="M12 8v17" />
      <path d="M21 8v13c0 2.5 1 4 3.5 4" />
    </svg>
  );
}
