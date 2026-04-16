import type { SiteReport, GeocodeResult, Site } from './types';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || 'http://localhost:8000';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, init);
  if (!res.ok) {
    const err = await res.json().catch(() => ({ detail: res.statusText }));
    throw new Error(err.detail || `Request failed: ${res.status}`);
  }
  return res.json();
}

export async function geocodeAddress(address: string): Promise<GeocodeResult> {
  return request<GeocodeResult>(`/geocode?address=${encodeURIComponent(address)}`);
}

export async function createSite(payload: {
  name: string;
  latitude: number;
  longitude: number;
}): Promise<Site> {
  return request<Site>('/sites', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
}

export async function getReport(siteId: number): Promise<SiteReport> {
  return request<SiteReport>(`/reports/site/${siteId}`);
}
