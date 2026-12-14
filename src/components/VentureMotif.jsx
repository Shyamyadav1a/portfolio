// Small line drawings, one per venture. They redraw each time a tab opens.

function Yieldport() {
  const ports = [[40, 150], [200, 60], [330, 130], [450, 40]];
  return (
    <>
      <path pathLength="1" d="M40 150 Q120 40 200 60" />
      <path pathLength="1" d="M200 60 Q270 160 330 130" />
      <path pathLength="1" d="M330 130 Q400 20 450 40" />
      <path pathLength="1" className="faint" d="M40 150 Q250 210 450 40" strokeDasharray="0.012 0.012" />
      {ports.map(([x, y], i) => (
        <g key={i} style={{ "--i": i }} className="node">
          <circle cx={x} cy={y} r="14" className="ring" />
          <circle cx={x} cy={y} r="6" className="fill" />
        </g>
      ))}
    </>
  );
}

function VyuhanAI() {
  // a formation: rows of points converging on one lead point
  const rows = [[1], [2], [3], [4], [3], [2], [1]];
  const pts = [];
  rows.forEach((r, ci) => {
    const n = r[0];
    for (let k = 0; k < n; k++) {
      pts.push([60 + ci * 60, 100 + (k - (n - 1) / 2) * 38]);
    }
  });
  const lead = [460, 100];
  return (
    <>
      {pts.map(([x, y], i) => (
        <path key={`l${i}`} pathLength="1" className="faint" d={`M${x} ${y} L${lead[0]} ${lead[1]}`} />
      ))}
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" className="fill node" style={{ "--i": i * 0.4 }} />
      ))}
      <g className="node" style={{ "--i": 6 }}>
        <circle cx={lead[0]} cy={lead[1]} r="16" className="ring" />
        <circle cx={lead[0]} cy={lead[1]} r="7" className="fill" />
      </g>
    </>
  );
}

function PiPursuit() {
  // a learning path: steps that climb, each a little higher
  const steps = [[30, 170], [110, 170], [110, 130], [190, 130], [190, 95], [270, 95], [270, 65], [350, 65], [350, 40], [450, 40]];
  const d = steps.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  return (
    <>
      <path pathLength="1" d={d} />
      <path pathLength="1" className="faint" d="M30 185 L450 185" />
      {[[110, 170], [190, 130], [270, 95], [350, 65]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" className="fill node" style={{ "--i": i }} />
      ))}
      <g className="node" style={{ "--i": 5 }}>
        <circle cx="450" cy="40" r="16" className="ring" />
        <circle cx="450" cy="40" r="7" className="fill" />
      </g>
    </>
  );
}

const MOTIFS = { yieldport: Yieldport, vyuhanai: VyuhanAI, pipursuit: PiPursuit };

export default function VentureMotif({ id }) {
  const Motif = MOTIFS[id];
  if (!Motif) return null;
  return (
    <svg className="motif" viewBox="0 0 490 200" aria-hidden="true" focusable="false">
      <Motif />
    </svg>
  );
}
