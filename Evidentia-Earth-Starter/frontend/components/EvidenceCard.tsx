import type { EvidenceItem, ScoreDetail, SeismicMetric, SiteContextMetric, TerrainMetric } from '@/lib/types';
import SeverityBar from './SeverityBar';

const sourceColor: Record<string, string> = {
  seismic:      'text-blue-400 bg-blue-500/10 border-blue-500/20',
  site_context: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  terrain:      'text-teal-400 bg-teal-500/10 border-teal-500/20',
};

function SeismicBody({ metric }: { metric: SeismicMetric }) {
  return (
    <div className="grid grid-cols-2 gap-3 mt-4">
      <div className="bg-slate-800/50 rounded-xl p-3">
        <p className="text-xs text-slate-500 mb-1">Earthquakes nearby</p>
        <p className="text-2xl font-bold text-white">{metric.event_count}</p>
        <p className="text-xs text-slate-500 mt-0.5">events (M≥2.5, last 10yr)</p>
      </div>
      <div className="bg-slate-800/50 rounded-xl p-3">
        <p className="text-xs text-slate-500 mb-1">Max magnitude</p>
        <p className="text-2xl font-bold text-white">{metric.max_magnitude.toFixed(1)}</p>
        <p className="text-xs text-slate-500 mt-0.5">Richter scale</p>
      </div>
    </div>
  );
}

function TerrainBody({ metric }: { metric: TerrainMetric }) {
  return (
    <div className="grid grid-cols-3 gap-3 mt-4">
      <div className="bg-slate-800/50 rounded-xl p-3">
        <p className="text-xs text-slate-500 mb-1">Elevation</p>
        <p className="text-xl font-bold text-white">
          {metric.center_elevation_m != null ? `${metric.center_elevation_m.toFixed(0)}m` : '—'}
        </p>
      </div>
      <div className="bg-slate-800/50 rounded-xl p-3">
        <p className="text-xs text-slate-500 mb-1">Max diff</p>
        <p className="text-xl font-bold text-white">
          {metric.max_neighbor_diff_m != null ? `${metric.max_neighbor_diff_m.toFixed(1)}m` : '—'}
        </p>
      </div>
      <div className="bg-slate-800/50 rounded-xl p-3">
        <p className="text-xs text-slate-500 mb-1">Slope est.</p>
        <p className="text-xl font-bold text-white">
          {metric.slope_proxy_degrees != null ? `${metric.slope_proxy_degrees}°` : '—'}
        </p>
      </div>
    </div>
  );
}

const infraIcons: Record<keyof SiteContextMetric, { label: string; icon: string }> = {
  highway:    { label: 'Highways',    icon: '🛣️' },
  railway:    { label: 'Railways',    icon: '🚂' },
  waterway:   { label: 'Waterways',   icon: '🌊' },
  industrial: { label: 'Industrial',  icon: '🏭' },
  hospital:   { label: 'Hospitals',   icon: '🏥' },
};

function SiteContextBody({ metric }: { metric: SiteContextMetric }) {
  return (
    <div className="mt-4 grid grid-cols-5 gap-2">
      {(Object.keys(infraIcons) as (keyof SiteContextMetric)[]).map((key) => (
        <div key={key} className="bg-slate-800/50 rounded-xl p-2.5 text-center">
          <span className="text-lg">{infraIcons[key].icon}</span>
          <p className="text-base font-bold text-white mt-1">{metric[key]}</p>
          <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{infraIcons[key].label}</p>
        </div>
      ))}
    </div>
  );
}

const typeIcon: Record<string, React.ReactNode> = {
  seismic: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12h2l2-6 4 12 2-8 2 4h4" />
    </svg>
  ),
  site_context: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  terrain: (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 3l4 9 4-5 4 8H2L5 3z" />
    </svg>
  ),
};

interface Props {
  item: EvidenceItem;
  scoreDetail?: ScoreDetail;
}

export default function EvidenceCard({ item, scoreDetail }: Props) {
  const colorClass = sourceColor[item.type] ?? 'text-slate-400 bg-slate-800 border-slate-700';

  return (
    <div className="glass rounded-2xl p-5 card-hover animate-slide-up">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${colorClass}`}>
            {typeIcon[item.type]}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white leading-tight">{item.title}</h3>
            <span className="text-xs text-slate-500 mt-0.5 block">{item.source}</span>
          </div>
        </div>
        {scoreDetail && (
          <div className="text-right shrink-0">
            <p className="text-xs text-slate-500">Weight</p>
            <p className="text-sm font-semibold text-white">{(scoreDetail.weight * 100).toFixed(0)}%</p>
          </div>
        )}
      </div>

      {/* Metrics */}
      {item.type === 'seismic'      && <SeismicBody metric={item.metric as SeismicMetric} />}
      {item.type === 'terrain'      && <TerrainBody metric={item.metric as TerrainMetric} />}
      {item.type === 'site_context' && <SiteContextBody metric={item.metric as SiteContextMetric} />}

      {/* Score bars */}
      {scoreDetail && (
        <div className="mt-4 space-y-2.5 pt-4 border-t border-slate-800">
          <SeverityBar value={scoreDetail.severity}   label="Severity" />
          <SeverityBar value={scoreDetail.confidence} label="Confidence" />
        </div>
      )}
    </div>
  );
}
