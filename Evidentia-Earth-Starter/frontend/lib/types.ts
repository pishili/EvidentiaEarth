export type RiskBand = 'low' | 'moderate' | 'elevated' | 'high';

export interface Site {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
}

export interface SeismicMetric {
  event_count: number;
  max_magnitude: number;
}

export interface SiteContextMetric {
  highway: number;
  railway: number;
  waterway: number;
  industrial: number;
  hospital: number;
}

export interface TerrainMetric {
  center_elevation_m: number | null;
  max_neighbor_diff_m: number | null;
  slope_proxy_degrees: number | null;
}

export type EvidenceMetric = SeismicMetric | SiteContextMetric | TerrainMetric;

export interface EvidenceItem {
  type: 'seismic' | 'site_context' | 'terrain';
  title: string;
  metric: EvidenceMetric;
  source: string;
}

export interface ScoreDetail {
  type: string;
  severity: number;
  confidence: number;
  weight: number;
  contribution: number;
}

export interface Score {
  overall_score: number;
  risk_band: RiskBand;
  details: ScoreDetail[];
}

export interface SiteReport {
  site: Site;
  evidence: EvidenceItem[];
  score: Score;
  summary: string;
}

export interface GeocodeResult {
  latitude: number;
  longitude: number;
  display_name: string;
}
