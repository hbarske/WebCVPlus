// Rivets répartis à intervalle régulier le long de l'arc du dôme.
// Calcul fait pour une largeur de cadre de référence ; les positions sont
// exprimées en pourcentage pour suivre la largeur réelle.
const W = 1088;
const H = 96;
const INSET = 11;
const STEP = 40;

function rivetPositions() {
  const a = W / 2 - INSET;
  const b = H - INSET;
  const samples = 2000;
  const th: number[] = [];
  const cum: number[] = [0];
  let prev = [a, 0];
  for (let i = 0; i <= samples; i++) {
    const t = (Math.PI * i) / samples;
    th.push(t);
    const p = [a * Math.cos(t), b * Math.sin(t)];
    if (i > 0) cum.push(cum[i - 1] + Math.hypot(p[0] - prev[0], p[1] - prev[1]));
    prev = p;
  }
  const total = cum[cum.length - 1];
  const n = Math.round(total / STEP);
  const out: { left: string; top: string }[] = [];
  let j = 0;
  for (let k = 0; k <= n; k++) {
    const target = (total * k) / n;
    while (cum[j] < target && j < cum.length - 1) j++;
    const c = Math.cos(th[j]);
    const s = Math.sin(th[j]);
    out.push({
      left: `calc(50% + ${(50 * c).toFixed(3)}% - ${(INSET * c).toFixed(2)}px)`,
      top: `${(H - b * s).toFixed(1)}px`,
    });
  }
  return out;
}

const POSITIONS = rivetPositions();

export default function DomeRivets() {
  return (
    <div className="dome-rivets" aria-hidden="true">
      {POSITIONS.map((p, i) => (
        <span key={i} className="rv" style={{ left: p.left, top: p.top }} />
      ))}
    </div>
  );
}
