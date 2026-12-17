import { useState } from 'react';
import { LAB_SAFETY_MATRIX } from '../../data/chemistryData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';
import { CalibrationCurveDiagram } from '../../components/ForensicDiagrams';

const PREP_METHODS = [
  {
    name: 'Solid-Phase Extraction (SPE)',
    purpose: 'Isolates trace basic/acidic drugs from hemolyzed blood or urine while removing phospholipids that cause mass-spec ion suppression.',
    qcRule: 'Include matrix blank and low/high spiked QC controls in every extraction batch.',
  },
  {
    name: 'Liquid-Liquid Extraction (LLE)',
    purpose: 'Partitions analytes between aqueous buffered phase and immiscible organic solvent (e.g., ethyl acetate or hexane) by pH adjustment.',
    qcRule: 'Monitor deuterated internal standard recovery across all sample tubes.',
  },
  {
    name: 'Passive Headspace Concentration',
    purpose: 'Captures volatile ignitable residues from sealed fire-debris cans onto activated charcoal strips without opening or destroying charred substrate.',
    qcRule: 'Run unheated container blank and positive alkane ladder reference.',
  },
];

export function ChemSamplePrepPage() {
  const [selectedDilution, setSelectedDilution] = useState<'5' | '25' | '100'>('25');

  const simulatedArea = selectedDilution === '5' ? '14,820' : selectedDilution === '25' ? '74,110' : '296,440';

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Chemical Forensics · Module 3 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Sample Preparation, Calibration Curves &amp; Lab Safety
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Accurate instrumentation relies on clean extraction, multi-point certified reference calibration, negative solvent blanks, and engineered laboratory containment.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Linearity Target</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">R² &ge; 0.995</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Hood Airflow</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">100 fpm</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Blank Rule</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">&lt; 0.1% LOD</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.chemToxPrep}
            alt="Solid-Phase Extraction SPE vacuum manifold and toxicology vials inside fume hood"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="SPE Extraction Manifold & Gravimetric Balance"
            overlaySubtitle="Clean matrix isolation and certified internal-standard spiking"
          />
        </div>
      </section>

      <CalibrationCurveDiagram />

      {/* Extraction & QC Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {PREP_METHODS.map((m) => (
          <div
            key={m.name}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {m.name}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {m.purpose}
              </p>
            </div>
            <p className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-mono text-amber-700 dark:text-amber-400">
              {m.qcRule}
            </p>
          </div>
        ))}
      </section>

      {/* Calibration Curve & Blank Verification Explorer */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              01. Reference Calibration &amp; Quality Control Verification
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Inspect a simulated 5-point certified reference standard linearity model (R² = 0.9984).
            </p>
          </div>
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-1">
            {(['5', '25', '100'] as const).map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setSelectedDilution(level)}
                className={`rounded-md px-3 py-1.5 text-xs font-mono transition-colors ${
                  selectedDilution === level
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {level} ng/mL QC
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Calibrator Level</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-white">
              {selectedDilution} ng/mL
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Simulated Peak Area</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-white">
              {simulatedArea} counts
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Solvent Blank Carryover</p>
            <p className="mt-1 font-mono text-xl font-semibold text-emerald-700 dark:text-emerald-400">
              &lt; 0.1% LOD
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 dark:border-slate-800 p-4">
            <p className="text-xs text-slate-500 dark:text-slate-400">Curve Fit (1/x)</p>
            <p className="mt-1 font-mono text-xl font-semibold text-slate-900 dark:text-white">
              R² 0.9984
            </p>
          </div>
        </div>
      </section>

      {/* Lab Safety & PPE Reference Matrix */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          02. Laboratory Safety &amp; PPE Containment Reference
        </h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3 pr-4 font-semibold">Hazard Class</th>
                <th className="py-3 px-4 font-semibold">Engineering Control</th>
                <th className="py-3 px-4 font-semibold">Required PPE</th>
                <th className="py-3 pl-4 font-semibold">Handling Standard</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {LAB_SAFETY_MATRIX.map((row) => (
                <tr key={row.hazard} className="align-top">
                  <td className="py-4 pr-4 font-semibold text-slate-900 dark:text-white">
                    {row.hazard}
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-300">{row.engineeringControl}</td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-300">{row.ppe}</td>
                  <td className="py-4 pl-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {row.protocol}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
