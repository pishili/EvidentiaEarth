'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { geocodeAddress, createSite } from '@/lib/api';
import clsx from 'clsx';

type Mode = 'address' | 'coords';

export default function SearchForm() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>('address');
  const [address, setAddress] = useState('');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [siteName, setSiteName] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let latitude: number;
      let longitude: number;
      let resolvedName = siteName;

      if (mode === 'address') {
        const geo = await geocodeAddress(address);
        latitude = geo.latitude;
        longitude = geo.longitude;
        if (!resolvedName) resolvedName = address;
      } else {
        latitude = parseFloat(lat);
        longitude = parseFloat(lng);
        if (isNaN(latitude) || isNaN(longitude)) {
          throw new Error('Invalid coordinates. Please enter valid numbers.');
        }
        if (!resolvedName) resolvedName = `Site at ${lat}, ${lng}`;
      }

      const site = await createSite({ name: resolvedName, latitude, longitude });
      router.push(`/report/${site.id}`);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong. Please try again.');
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto">
      {/* Mode toggle */}
      <div className="flex items-center justify-center gap-1 mb-4 p-1 bg-slate-800/50 rounded-xl w-fit mx-auto">
        {(['address', 'coords'] as Mode[]).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={clsx(
              'px-4 py-1.5 rounded-lg text-xs font-medium transition-all',
              mode === m
                ? 'bg-slate-700 text-white shadow-sm'
                : 'text-slate-500 hover:text-slate-300'
            )}
          >
            {m === 'address' ? 'Address' : 'Coordinates'}
          </button>
        ))}
      </div>

      <div className="glass rounded-2xl p-2 shadow-2xl shadow-black/50">
        {mode === 'address' ? (
          <div className="flex gap-2">
            <div className="flex-1 flex items-center gap-3 px-4 py-3">
              <svg className="w-4 h-4 text-slate-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Enter address, city, or landmark..."
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 outline-none"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading || !address.trim()}
              className={clsx(
                'shrink-0 flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all',
                'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/25',
                'disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none'
              )}
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Analysing…
                </>
              ) : (
                <>
                  Analyse site
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </>
              )}
            </button>
          </div>
        ) : (
          <div className="flex flex-col sm:flex-row gap-2 p-1">
            <input
              type="text"
              value={lat}
              onChange={(e) => setLat(e.target.value)}
              placeholder="Latitude (e.g. 37.7749)"
              className="flex-1 bg-slate-800/60 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:ring-1 focus:ring-emerald-500/50"
              required
            />
            <input
              type="text"
              value={lng}
              onChange={(e) => setLng(e.target.value)}
              placeholder="Longitude (e.g. -122.4194)"
              className="flex-1 bg-slate-800/60 rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 outline-none focus:ring-1 focus:ring-emerald-500/50"
              required
            />
            <button
              type="submit"
              disabled={loading || !lat.trim() || !lng.trim()}
              className={clsx(
                'flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-all',
                'bg-emerald-500 hover:bg-emerald-400 text-white shadow-lg shadow-emerald-500/25',
                'disabled:opacity-50 disabled:cursor-not-allowed'
              )}
            >
              {loading ? (
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
              ) : 'Analyse'}
            </button>
          </div>
        )}
      </div>

      {/* Optional site name */}
      <div className="mt-3 flex items-center gap-3 px-1">
        <input
          type="text"
          value={siteName}
          onChange={(e) => setSiteName(e.target.value)}
          placeholder="Site name (optional)"
          className="flex-1 bg-transparent border-b border-slate-800 text-xs text-slate-400 placeholder-slate-600 outline-none pb-1 focus:border-slate-600 transition-colors"
        />
      </div>

      {error && (
        <div className="mt-4 flex items-start gap-2.5 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
          <svg className="w-4 h-4 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </div>
      )}
    </form>
  );
}
