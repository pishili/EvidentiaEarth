import type { RiskBand } from '@/lib/types';

const bandColor: Record<RiskBand, string> = {
  low:      '#22c55e',
  moderate: '#eab308',
  elevated: '#f97316',
  high:     '#ef4444',
};

export default function RiskGauge({ score, band }: { score: number; band: RiskBand }) {
  const pct = Math.min(score, 1);
  const radius = 70;
  const cx = 100;
  const cy = 100;
  const startAngle = -210;
  const sweepAngle = 240;

  function polarToCartesian(angleDeg: number) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    return {
      x: cx + radius * Math.cos(rad),
      y: cy + radius * Math.sin(rad),
    };
  }

  function describeArc(start: number, end: number) {
    const s = polarToCartesian(start);
    const e = polarToCartesian(end);
    const large = end - start > 180 ? 1 : 0;
    return `M ${s.x} ${s.y} A ${radius} ${radius} 0 ${large} 1 ${e.x} ${e.y}`;
  }

  const trackEnd = startAngle + sweepAngle;
  const fillEnd = startAngle + sweepAngle * pct;
  const color = bandColor[band];

  const needle = polarToCartesian(startAngle + sweepAngle * pct);

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="30 30 140 100" className="w-52">
        {/* Track */}
        <path
          d={describeArc(startAngle, trackEnd)}
          fill="none"
          stroke="#1e293b"
          strokeWidth="12"
          strokeLinecap="round"
        />
        {/* Fill */}
        {pct > 0 && (
          <path
            d={describeArc(startAngle, fillEnd)}
            fill="none"
            stroke={color}
            strokeWidth="12"
            strokeLinecap="round"
            style={{ filter: `drop-shadow(0 0 6px ${color}60)` }}
          />
        )}
        {/* Needle dot */}
        <circle cx={needle.x} cy={needle.y} r="5" fill={color} style={{ filter: `drop-shadow(0 0 4px ${color})` }} />
        {/* Score text */}
        <text x={cx} y={cy + 10} textAnchor="middle" fill="white" fontSize="22" fontWeight="700" fontFamily="Inter, sans-serif">
          {(score * 100).toFixed(0)}
        </text>
        <text x={cx} y={cy + 26} textAnchor="middle" fill="#64748b" fontSize="9" fontFamily="Inter, sans-serif">
          RISK SCORE / 100
        </text>
      </svg>
    </div>
  );
}
