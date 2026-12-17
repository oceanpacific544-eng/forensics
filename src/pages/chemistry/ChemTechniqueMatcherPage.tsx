import { useState } from 'react';
import { TECHNIQUE_MATCH_RULES } from '../../data/chemistryData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';

export function ChemTechniqueMatcherPage() {
  const [selectedMatrix, setSelectedMatrix] = useState(TECHNIQUE_MATCH_RULES[0].evidenceMatrix);

  const match =
    TECHNIQUE_MATCH_RULES.find((r) => r.evidenceMatrix === selectedMatrix) ||
    TECHNIQUE_MATCH_RULES[0];

  return (
    <div className="space-y-10">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
        <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
          Chemical Forensics · Module 4 of 4
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Interactive Evidence-to-Technique Matcher
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Select an incoming evidence matrix to inspect the recommended non-destructive screening step, confirmatory analytical instrumentation, preparation method, and known limitations.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <MediaFrame
            src={GENERATED_IMAGES.chemFtir}
            alt="Non-destructive ATR-FTIR screening stage"
            aspect="4/3"
            caption="Category A Screening · Non-destructive ATR-FTIR & confocal Raman before solvent dissolution."
          />
          <MediaFrame
            src={GENERATED_IMAGES.chemLab}
            alt="Confirmatory GC-MS mass spectrometry system"
            aspect="4/3"
            caption="Category A Confirmation · Capillary GC-MS & LC-MS/MS structural fragment verification."
          />
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            Step 1 · Select Evidence Matrix
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {TECHNIQUE_MATCH_RULES.map((rule) => {
              const active = rule.evidenceMatrix === selectedMatrix;
              return (
                <button
                  key={rule.evidenceMatrix}
                  type="button"
                  onClick={() => setSelectedMatrix(rule.evidenceMatrix)}
                  className={`rounded-lg border px-4 py-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'border-amber-600 bg-amber-700 text-white'
                      : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                  }`}
                >
                  {rule.evidenceMatrix}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-6 space-y-5">
          <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
            <p className="text-xs font-mono text-amber-700 dark:text-amber-400">
              Analytical Objective
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-slate-900 dark:text-white">
              {match.evidenceMatrix} — {match.objective}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Primary Screening / Separation
              </p>
              <p className="mt-1.5 font-semibold text-slate-900 dark:text-white">
                {match.recommendedPrimary}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Confirmatory Instrumentation
              </p>
              <p className="mt-1.5 font-semibold text-slate-900 dark:text-white">
                {match.confirmatoryInstrument}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Sample Preparation Protocol
              </p>
              <p className="mt-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                {match.samplePrep}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Known Analytical Limitations
              </p>
              <p className="mt-1.5 text-slate-600 dark:text-slate-300 leading-relaxed">
                {match.limitations}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
