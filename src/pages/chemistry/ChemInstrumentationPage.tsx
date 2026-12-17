import { useMemo, useState } from 'react';
import { INSTRUMENT_PROFILES } from '../../data/chemistryData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';

const SECONDARY_TECHNIQUES = [
  {
    name: 'HPLC-DAD (High-Performance Liquid Chromatography)',
    identifies: 'Non-volatile pharmaceuticals, document ink dyes, and explosive nitro-compounds without thermal degradation.',
    reading: 'Separates analytes by polarity through a pressurized liquid column; Diode Array Detector measures UV-Vis absorbance spectra across retention peaks.',
  },
  {
    name: 'UV-Vis Spectrophotometry',
    identifies: 'Conjugated organic chromophores, dye colorimetry, and blood carbon-monoxide saturation screening.',
    reading: 'Plots absorbance vs. wavelength (190–800 nm) using Beer-Lambert linearity for rapid screening before confirmatory mass spectrometry.',
  },
];

export function ChemInstrumentationPage() {
  const [selectedId, setSelectedId] = useState(INSTRUMENT_PROFILES[0].id);
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);

  const profile =
    INSTRUMENT_PROFILES.find((p) => p.id === selectedId) || INSTRUMENT_PROFILES[0];

  const chartGeometry = useMemo(() => {
    const width = 720;
    const height = 230;
    const padL = 48;
    const padR = 24;
    const padT = 20;
    const padB = 34;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const mapped = profile.points.map((pt) => {
      const px = padL + ((pt.x - profile.xMin) / (profile.xMax - profile.xMin)) * plotW;
      const py = padT + (1 - pt.y / 100) * plotH;
      return { ...pt, px, py };
    });

    const polyline = mapped.map((p) => `${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ');
    const areaPath =
      `M ${mapped[0].px.toFixed(1)},${padT + plotH} ` +
      mapped.map((p) => `L ${p.px.toFixed(1)},${p.py.toFixed(1)}`).join(' ') +
      ` L ${mapped[mapped.length - 1].px.toFixed(1)},${padT + plotH} Z`;

    return { width, height, padL, padR, padT, padB, plotW, plotH, mapped, polyline, areaPath };
  }, [profile]);

  const activePoint =
    hoverIdx !== null ? chartGeometry.mapped[hoverIdx] : chartGeometry.mapped[4];

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Chemical Forensics · Module 2 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Analytical Instrumentation &amp; Simulated Spectra Viewer
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Learn what GC-MS, LC-MS/MS, ATR-FTIR, Raman, HPLC, and UV-Vis identify in plain scientific language, and explore simulated chromatograms and spectra with live coordinate inspection.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Mass Spec</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">70 eV EI</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">IR Range</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">600–3600</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Raman Laser</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">785 nm</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.chemFtir}
            alt="Forensic chemist operating ATR-FTIR infrared spectrometer with trace vials"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="ATR-FTIR & Vibrational Spectroscopy Bench"
            overlaySubtitle="Non-destructive functional-group identification on microgram trace samples"
          />
        </div>
      </section>

      {/* Interactive Simulated Spectrum / Chromatogram Viewer */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              01. Interactive Simulated Chromatogram &amp; Spectral Inspector
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Select an instrument and hover or click peaks to read simulated coordinates and structural assignments.
            </p>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-1">
            {INSTRUMENT_PROFILES.map((inst) => (
              <button
                key={inst.id}
                type="button"
                onClick={() => {
                  setSelectedId(inst.id);
                  setHoverIdx(null);
                }}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  inst.id === profile.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {inst.name}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Chart Canvas */}
          <div className="lg:col-span-8 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
              <div>
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  {profile.fullName}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{profile.sampleTitle}</p>
              </div>
              {activePoint && (
                <div className="font-mono text-xs text-amber-700 dark:text-amber-400">
                  X: {activePoint.x} · Signal: {activePoint.y}%
                  {activePoint.label ? ` · ${activePoint.label}` : ''}
                </div>
              )}
            </div>

            <svg
              viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height}`}
              className="mt-3 w-full h-auto cursor-crosshair"
              role="img"
              aria-label={`Simulated ${profile.name} readout`}
            >
              {/* Grid lines */}
              {[0, 25, 50, 75, 100].map((tick) => {
                const y = chartGeometry.padT + (1 - tick / 100) * chartGeometry.plotH;
                return (
                  <g key={tick}>
                    <line
                      x1={chartGeometry.padL}
                      y1={y}
                      x2={chartGeometry.width - chartGeometry.padR}
                      y2={y}
                      className="stroke-slate-200 dark:stroke-slate-800"
                      strokeWidth="0.8"
                    />
                    <text
                      x={chartGeometry.padL - 8}
                      y={y + 3}
                      fontSize="9"
                      textAnchor="end"
                      className="fill-slate-500 font-mono"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Area and Line */}
              <path d={chartGeometry.areaPath} fill="#F59E0B" fillOpacity="0.14" />
              <polyline
                fill="none"
                stroke="#D97706"
                strokeWidth="2.2"
                points={chartGeometry.polyline}
              />

              {/* Crosshair */}
              {activePoint && (
                <line
                  x1={activePoint.px}
                  y1={chartGeometry.padT}
                  x2={activePoint.px}
                  y2={chartGeometry.padT + chartGeometry.plotH}
                  stroke="#94A3B8"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              )}

              {/* Interactive nodes */}
              {chartGeometry.mapped.map((pt, idx) => (
                <g key={`${pt.x}-${idx}`}>
                  <circle
                    cx={pt.px}
                    cy={pt.py}
                    r={hoverIdx === idx ? 5.5 : pt.label ? 4 : 2.5}
                    fill={pt.label ? '#F59E0B' : '#94A3B8'}
                    className="cursor-pointer"
                    onMouseEnter={() => setHoverIdx(idx)}
                    onClick={() => setHoverIdx(idx)}
                  />
                  {pt.label && pt.y > 60 && (
                    <text
                      x={pt.px}
                      y={pt.py - 10}
                      fontSize="9"
                      textAnchor="middle"
                      className="fill-slate-700 dark:fill-slate-300 font-mono"
                    >
                      {pt.x}
                    </text>
                  )}
                </g>
              ))}

              {/* Axis Labels */}
              <text
                x={chartGeometry.padL + chartGeometry.plotW / 2}
                y={chartGeometry.height - 6}
                fontSize="10"
                textAnchor="middle"
                className="fill-slate-500 font-mono"
              >
                {profile.xAxisLabel}
              </text>
            </svg>
          </div>

          {/* Plain-Language Interpretation Panel */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
              <p className="text-xs font-semibold text-amber-700 dark:text-amber-400">
                How {profile.name} Works
              </p>
              <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {profile.analyteSummary}
              </p>
            </div>

            <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4 space-y-3">
              <p className="text-xs font-semibold text-slate-900 dark:text-white">
                Key Diagnostic Peaks
              </p>
              {profile.highlights.map((h) => (
                <div
                  key={h.label}
                  className="border-t border-slate-100 dark:border-slate-800 pt-2.5 first:border-t-0 first:pt-0"
                >
                  <p className="font-mono text-xs font-semibold text-slate-900 dark:text-slate-100">
                    {h.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {h.interpretation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Complementary Optical & Liquid Techniques */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {SECONDARY_TECHNIQUES.map((tech) => (
          <div
            key={tech.name}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6"
          >
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {tech.name}
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <strong className="text-slate-900 dark:text-white">Identifies:</strong> {tech.identifies}
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              <strong className="text-slate-700 dark:text-slate-200">How to read:</strong> {tech.reading}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
