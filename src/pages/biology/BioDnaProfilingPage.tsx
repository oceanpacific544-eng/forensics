import { useMemo, useState } from 'react';
import { DNA_WORKFLOW_STAGES, SIMULATED_STR_LOCI } from '../../data/biologyData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';
import { ElectropherogramDiagram } from '../../components/ForensicDiagrams';

type ScenarioMode = 'concordant' | 'kinship' | 'exclusion';

export function BioDnaProfilingPage() {
  const [scenario, setScenario] = useState<ScenarioMode>('concordant');

  const simulatedRows = useMemo(() => {
    return SIMULATED_STR_LOCI.map((row, idx) => {
      if (scenario === 'concordant') {
        return {
          ...row,
          comparison: 'Full Concordance (2/2 alleles)',
          matched: true,
        };
      }
      if (scenario === 'kinship') {
        // Parent-child: shares at least one obligate allele per autosomal locus
        const ref: [number, number] =
          row.locus === 'AMEL'
            ? [1, 1]
            : [row.evidenceAlleles[0], row.evidenceAlleles[1] + (idx % 2 === 0 ? 2 : -1)];
        return {
          ...row,
          referenceAlleles: ref,
          comparison: row.locus === 'AMEL' ? 'Female Offspring (X,X)' : '1 Obligate Shared Allele',
          matched: true,
        };
      }
      // Exclusion: discordant alleles across multiple loci
      const ref: [number, number] =
        row.locus === 'AMEL'
          ? [1, 2]
          : [row.evidenceAlleles[0] + 3, row.evidenceAlleles[1] + 2];
      return {
        ...row,
        referenceAlleles: ref,
        comparison: row.locus === 'AMEL' ? 'Sex Marker Only' : 'Discordant (Excluded)',
        matched: row.locus === 'AMEL',
      };
    });
  }, [scenario]);

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Biological Forensics · Module 3 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              DNA Profiling, STR Amplification &amp; Mixture Interpretation
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Follow the validated DNA analytical pipeline from cellular lysis and real-time qPCR quantitation through multiplex STR amplification, capillary electrophoresis, and NGS sequencing concepts.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Core Panel</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">20+ STR</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Thermal Cycles</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">28–30x</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Threshold</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">150 RFU</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.bioSequencer}
            alt="Capillary electrophoresis genetic analyzer and PCR amplification thermal cycler"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="Capillary Electrophoresis & Thermal Cycling"
            overlaySubtitle="Multiplex STR sizing against Internal Lane Standard (ILS-500)"
          />
        </div>
      </section>

      {/* 5-Stage Pipeline */}
      <section className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {DNA_WORKFLOW_STAGES.map((item) => (
          <div
            key={item.stage}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-4 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                {item.stage}
              </h2>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {item.summary}
              </p>
            </div>
            <p className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] font-mono text-emerald-700 dark:text-emerald-400">
              QC: {item.qcCheck}
            </p>
          </div>
        ))}
      </section>

      {/* Capillary Electropherogram SVG */}
      <ElectropherogramDiagram />

      {/* Interactive STR Profile Comparison Simulator */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              01. Interactive STR Profile Comparison Simulator
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Switch comparison mode to inspect allele concordance, obligate kinship sharing, or exclusion.
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-1">
            {(
              [
                { id: 'concordant', label: 'Direct Concordance' },
                { id: 'kinship', label: 'Kinship (Parent/Child)' },
                { id: 'exclusion', label: 'Non-Match Exclusion' },
              ] as const
            ).map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => setScenario(mode.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  scenario === mode.id
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4 text-xs text-slate-700 dark:text-slate-300 flex flex-wrap items-center justify-between gap-3">
          <span>
            Statistical Summary (Simulated):{' '}
            <strong className="text-slate-900 dark:text-white">
              {scenario === 'concordant'
                ? 'All 9 displayed loci concordant · Likelihood Ratio supports single-source inclusion'
                : scenario === 'kinship'
                ? 'Every autosomal locus shares 1 obligate allele · Consistent with biological parent-offspring trio'
                : 'Multiple discordant loci observed · Reference individual excluded as contributor'}
            </strong>
          </span>
          <span className="font-mono text-emerald-700 dark:text-emerald-400">
            Analytical Threshold: 150 RFU
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">Locus</th>
                <th className="py-2.5 px-4 font-semibold">Chr Location</th>
                <th className="py-2.5 px-4 font-semibold">Evidence Item #B-07</th>
                <th className="py-2.5 px-4 font-semibold">Reference Sample</th>
                <th className="py-2.5 px-4 font-semibold">Peak Height (RFU)</th>
                <th className="py-2.5 pl-4 font-semibold">Interpretation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {simulatedRows.map((row) => (
                <tr key={row.locus}>
                  <td className="py-3 pr-4 font-mono font-semibold text-slate-900 dark:text-white">
                    {row.locus}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-500 dark:text-slate-400">
                    {row.chromosome}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-800 dark:text-slate-200">
                    {row.evidenceAlleles.join(', ')}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-800 dark:text-slate-200">
                    {row.referenceAlleles.join(', ')}
                  </td>
                  <td className="py-3 px-4 font-mono text-slate-600 dark:text-slate-400">
                    {row.rfuPeak.toLocaleString()} RFU
                  </td>
                  <td
                    className={`py-3 pl-4 font-medium ${
                      row.matched
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {row.comparison}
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
