import clsx from 'clsx';
import type { RiskBand } from '@/lib/types';

const config: Record<RiskBand, { label: string; classes: string; dot: string }> = {
  low:      { label: 'Low Risk',      classes: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20', dot: 'bg-emerald-400' },
  moderate: { label: 'Moderate Risk', classes: 'bg-yellow-500/10  text-yellow-400  border-yellow-500/20',  dot: 'bg-yellow-400' },
  elevated: { label: 'Elevated Risk', classes: 'bg-orange-500/10  text-orange-400  border-orange-500/20',  dot: 'bg-orange-400' },
  high:     { label: 'High Risk',     classes: 'bg-red-500/10     text-red-400     border-red-500/20',     dot: 'bg-red-400'    },
};

export default function RiskBadge({ band, size = 'md' }: { band: RiskBand; size?: 'sm' | 'md' | 'lg' }) {
  const { label, classes, dot } = config[band];
  return (
    <span className={clsx(
      'inline-flex items-center gap-1.5 rounded-full border font-medium',
      classes,
      size === 'sm'  && 'px-2.5 py-0.5 text-xs',
      size === 'md'  && 'px-3 py-1 text-sm',
      size === 'lg'  && 'px-4 py-1.5 text-base',
    )}>
      <span className={clsx('rounded-full shrink-0', dot,
        size === 'sm' && 'w-1.5 h-1.5',
        size === 'md' && 'w-2 h-2',
        size === 'lg' && 'w-2.5 h-2.5',
      )} />
      {label}
    </span>
  );
}
