import clsx from 'clsx';

export default function SeverityBar({ value, label }: { value: number; label?: string }) {
  const pct = Math.round(value * 100);
  const color =
    pct < 25  ? 'bg-emerald-500' :
    pct < 55  ? 'bg-yellow-500'  :
    pct < 80  ? 'bg-orange-500'  :
                'bg-red-500';

  return (
    <div className="w-full">
      {label && (
        <div className="flex justify-between text-xs text-slate-500 mb-1">
          <span>{label}</span>
          <span className={clsx(
            pct < 25 ? 'text-emerald-400' : pct < 55 ? 'text-yellow-400' : pct < 80 ? 'text-orange-400' : 'text-red-400'
          )}>{pct}%</span>
        </div>
      )}
      <div className="h-1.5 rounded-full bg-slate-800 overflow-hidden">
        <div
          className={clsx('h-full rounded-full transition-all duration-700', color)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
