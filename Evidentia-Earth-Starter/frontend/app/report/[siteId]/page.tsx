'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getReport } from '@/lib/api';
import type { SiteReport } from '@/lib/types';
import RiskBadge from '@/components/RiskBadge';
import RiskGauge from '@/components/RiskGauge';
import EvidenceCard from '@/components/EvidenceCard';
import ReportSkeleton from '@/components/ReportSkeleton';

type Status = 'loading' | 'error' | 'done';

const steps = [
  { label: 'Querying USGS earthquake catalog…',   ms: 0    },
  { label: 'Fetching OpenStreetMap context…',      ms: 2500 },
  { label: 'Sampling elevation data…',             ms: 5000 },
  { label: 'Computing risk scores…',               ms: 8000 },
];

export default function ReportPage() {
  const { siteId } = useParams<{ siteId: string }>();
  const router = useRouter();
  const [report, setReport] = useState<SiteReport | null>(null);
  const [status, setStatus] = useState<Status>('loading');
  const [error, setError] = useState('');
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const timers = steps.slice(1).map((s, i) =>
      setTimeout(() => setStepIdx(i + 1), s.ms)
    );
    return () => timers.forEach(clearTimeout);
  }, []);

  useEffect(() => {
    getReport(Number(siteId))
      .then((data) => { setReport(data); setStatus('done'); })
      .catch((err: Error) => { setError(err.message); setStatus('error'); });
  }, [siteId]);

  if (status === 'loading') {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="flex flex-col items-center gap-8">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 rounded-full border-2 border-emerald-500/20 animate-ping" />
            <div className="absolute inset-2 rounded-full border-2 border-emerald-500/40 animate-ping [animation-delay:0.3s]" />
            <div className="absolute inset-0 rounded-full border-2 border-t-emerald-500 animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-white font-semibold mb-2">Gathering site evidence</p>
            <p className="text-sm text-slate-400 transition-all duration-500">{steps[stepIdx].label}</p>
          </div>
          <div className="w-56 space-y-2">
            {steps.map((s, i) => (
              <div key={i} className="flex items-center gap-2.5">
                <div className={`w-1.5 h-1.5 rounded-full shrink-0 transition-colors duration-300 ${i <= stepIdx ? 'bg-emerald-400' : 'bg-slate-700'}`} />
                <span className={`text-xs transition-colors duration-300 ${i <= stepIdx ? 'text-slate-300' : 'text-slate-600'}`}>{s.label}</span>
              </div>
            ))}
          </div>
        </div>
        <ReportSkeleton />
      </div>
    );
  }

  if (status === 'error') {
    return (
      <div className="max-w-5xl mx-auto px-6 py-20 flex flex-col items-center justify-center min-h-[60vh]">
        <div className="glass rounded-2xl p-8 max-w-md text-center">
          <div className="w-12 h-12 rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-white font-semibold mb-2">Report generation failed</h2>
          <p className="text-sm text-slate-400 mb-6">{error}</p>
          <button onClick={() => router.push('/')}
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm text-white transition-colors">
            ← Back to search
          </button>
        </div>
      </div>
    );
  }

  if (!report) return null;
  const { site, evidence, score, summary } = report;

  return (
    <main className="max-w-5xl mx-auto px-6 py-8 animate-fade-in">
      {/* Back */}
      <button onClick={() => router.push('/')}
        className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-slate-300 transition-colors mb-8">
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        New search
      </button>

      {/* Hero row */}
      <div className="flex flex-col lg:flex-row gap-8 mb-10">
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <RiskBadge band={score.risk_band} size="lg" />
            <span className="text-xs text-slate-600 font-mono">#{site.id}</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-1 tracking-tight">{site.name}</h1>
          <p className="text-sm text-slate-500 font-mono mb-5">
            {site.latitude.toFixed(5)}, {site.longitude.toFixed(5)}
          </p>
          <div className="glass rounded-2xl p-4 max-w-xl">
            <p className="text-sm text-slate-300 leading-relaxed">{summary}</p>
          </div>
        </div>
        <div className="flex flex-col items-center justify-center glass rounded-2xl px-8 py-6 lg:w-64">
          <RiskGauge score={score.overall_score} band={score.risk_band} />
        </div>
      </div>

      {/* Evidence cards */}
      <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Evidence Cards</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {evidence.map((item) => {
          const detail = score.details.find((d) => d.type === item.type);
          return <EvidenceCard key={item.type} item={item} scoreDetail={detail} />;
        })}
      </div>

      {/* Score breakdown table */}
      <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Score Breakdown</h2>
      <div className="glass rounded-2xl overflow-hidden mb-10">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-slate-800">
              <th className="px-5 py-3 text-left text-xs text-slate-500 font-medium">Evidence Type</th>
              <th className="px-5 py-3 text-right text-xs text-slate-500 font-medium">Severity</th>
              <th className="px-5 py-3 text-right text-xs text-slate-500 font-medium">Confidence</th>
              <th className="px-5 py-3 text-right text-xs text-slate-500 font-medium">Weight</th>
              <th className="px-5 py-3 text-right text-xs text-slate-500 font-medium">Contribution</th>
            </tr>
          </thead>
          <tbody>
            {score.details.map((d) => (
              <tr key={d.type} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                <td className="px-5 py-3 text-slate-300 capitalize">{d.type.replace('_', ' ')}</td>
                <td className="px-5 py-3 text-right text-slate-400 font-mono">{(d.severity * 100).toFixed(1)}%</td>
                <td className="px-5 py-3 text-right text-slate-400 font-mono">{(d.confidence * 100).toFixed(1)}%</td>
                <td className="px-5 py-3 text-right text-slate-400 font-mono">{(d.weight * 100).toFixed(0)}%</td>
                <td className="px-5 py-3 text-right font-mono font-semibold text-white">{d.contribution.toFixed(3)}</td>
              </tr>
            ))}
            <tr className="bg-slate-800/20">
              <td colSpan={4} className="px-5 py-3 text-xs text-slate-500">Overall risk score</td>
              <td className="px-5 py-3 text-right font-mono font-bold text-white text-base">
                {score.overall_score.toFixed(3)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Data sources footer */}
      <div className="flex flex-wrap gap-3 pb-12">
        {['USGS Earthquake Catalog', 'OpenStreetMap / Overpass', 'OpenTopoData (SRTM90m)', 'Nominatim Geocoder'].map((src) => (
          <span key={src} className="px-3 py-1 rounded-lg bg-slate-800/60 border border-slate-700/50 text-xs text-slate-500">
            {src}
          </span>
        ))}
      </div>
    </main>
  );
}
