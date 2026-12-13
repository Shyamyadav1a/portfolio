import { ventures } from "../data/content";
import { prefersReducedMotion } from "../hooks/motion";
import VentureIcon from "./VentureIcon";

// Animated diagram: Shyam at the centre, linked to each venture.
const NODES = {
  yieldport: { x: 118, y: 128, path: "M240 270 C 200 250, 140 210, 118 128", lx: 118, ly: 76, anchor: "middle" },
  vyuhanai: { x: 382, y: 214, path: "M240 270 C 290 280, 340 270, 382 214", lx: 382, ly: 268, anchor: "middle" },
  pipursuit: { x: 160, y: 412, path: "M240 270 C 240 330, 210 380, 160 412", lx: 160, ly: 466, anchor: "middle" },
};

export default function VentureNetwork() {
  const motion = !prefersReducedMotion();

  return (
    <div className="net">
      <svg viewBox="0 0 480 540" role="img" aria-labelledby="net-title" className="net-svg">
        <title id="net-title">Shyam Yadav connected to Yieldport, VyuhanAI and Pi Pursuit</title>
        <defs>
          <pattern id="net-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="#1c1c1c" strokeWidth="1" />
          </pattern>
          <radialGradient id="net-fade" cx="50%" cy="50%" r="60%">
            <stop offset="0" stopColor="#000" stopOpacity="0" />
            <stop offset="1" stopColor="#000" stopOpacity="1" />
          </radialGradient>
        </defs>

        <rect width="480" height="540" fill="url(#net-grid)" />
        <rect width="480" height="540" fill="url(#net-fade)" />

        {/* Orbits */}
        <g className="net-orbit" style={{ transformOrigin: "240px 270px" }}>
          <circle cx="240" cy="270" r="120" fill="none" stroke="#2a2a2a" strokeDasharray="2 6" />
          <circle cx="360" cy="270" r="3" fill="#808080" />
        </g>
        <g className="net-orbit net-orbit-rev" style={{ transformOrigin: "240px 270px" }}>
          <circle cx="240" cy="270" r="200" fill="none" stroke="#1f1f1f" />
          <circle cx="240" cy="70" r="2.5" fill="#4d4d4d" />
          <circle cx="40" cy="270" r="2.5" fill="#4d4d4d" />
        </g>

        {/* Links */}
        {ventures.map((v, i) => {
          const n = NODES[v.id];
          return (
            <g key={v.id}>
              <path d={n.path} fill="none" stroke="#333" strokeWidth="1.5" />
              <path
                d={n.path}
                fill="none"
                stroke="#fff"
                strokeWidth="1.5"
                pathLength="1"
                className="net-link"
                style={{ animationDelay: `${600 + i * 250}ms` }}
              />
              {motion && (
                <circle r="3.5" fill="#fff">
                  <animateMotion dur={`${3.2 + i * 0.6}s`} begin={`${1.6 + i * 0.4}s`} repeatCount="indefinite" path={n.path} keyPoints="0;1" keyTimes="0;1" />
                  <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur={`${3.2 + i * 0.6}s`} begin={`${1.6 + i * 0.4}s`} repeatCount="indefinite" />
                </circle>
              )}
            </g>
          );
        })}

        {/* Venture nodes */}
        {ventures.map((v, i) => {
          const n = NODES[v.id];
          return (
            <a key={v.id} href={`#${v.id}`} className="net-node" style={{ animationDelay: `${900 + i * 250}ms` }}>
              <circle cx={n.x} cy={n.y} r="38" fill="none" stroke="#fff" strokeOpacity="0.12" className="net-halo" />
              <circle cx={n.x} cy={n.y} r="28" fill="#0d0d0d" stroke="#fff" strokeWidth="1.5" />
              <foreignObject x={n.x - 14} y={n.y - 14} width="28" height="28" style={{ color: "#fff" }}>
                <VentureIcon id={v.id} size={28} />
              </foreignObject>
              <text x={n.lx} y={n.ly} textAnchor={n.anchor} className="net-label">{v.name}</text>
              <text x={n.lx} y={n.ly + 18} textAnchor={n.anchor} className="net-sub">{v.category}</text>
            </a>
          );
        })}

        {/* Centre */}
        <g className="net-center">
          <circle cx="240" cy="270" r="46" fill="#fff" className="net-pulse" />
          <circle cx="240" cy="270" r="40" fill="#fff" />
          <text x="240" y="279" textAnchor="middle" className="net-initials">SY</text>
        </g>
      </svg>
    </div>
  );
}
