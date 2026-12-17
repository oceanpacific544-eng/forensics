export type DepartmentId = 'hub' | 'organization' | 'biology' | 'chemistry' | 'cyber';

export interface PageRouteItem {
  path: string;
  title: string;
  shortTitle: string;
  department: DepartmentId;
  summary: string;
  keywords: string[];
}

export interface SearchGlossaryItem {
  id: string;
  term: string;
  department: DepartmentId;
  category: string;
  definition: string;
  route: string;
}

export interface StrLocusReading {
  locus: string;
  chromosome: string;
  evidenceAlleles: [number, number];
  referenceAlleles: [number, number];
  rfuPeak: number;
  notes: string;
}

export interface SpectrumPoint {
  x: number;
  y: number;
  label?: string;
}

export interface InstrumentProfile {
  id: string;
  name: string;
  fullName: string;
  xAxisLabel: string;
  yAxisLabel: string;
  xMin: number;
  xMax: number;
  sampleTitle: string;
  analyteSummary: string;
  points: SpectrumPoint[];
  highlights: { x: number; label: string; interpretation: string }[];
}

export interface TimelineEvent {
  id: string;
  timestampUtc: string;
  source: 'Windows EVTX' | 'Firewall / NetFlow' | 'Cloud Audit' | 'Disk MACB' | 'Volatile RAM';
  artifact: string;
  description: string;
  severity: 'Informational' | 'Elevated' | 'Critical';
}
