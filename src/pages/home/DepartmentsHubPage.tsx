import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Printer } from 'lucide-react';
import { GENERATED_IMAGES } from '../../data/navigation';
import { SIMULATED_CASE_ID, SIMULATED_CASE_STAGES } from '../../data/caseSimulationData';
import { MediaFrame } from '../../components/MediaFrame';
import { exportAsJson, exportAsMarkdown, triggerPrintView } from '../../utils/exportUtils';

const WORKFLOW_COMPARISON = [
  {
    dimension: 'Primary Evidence Matrix',
    biology: 'Blood, saliva, hair roots, touch epithelial DNA, tissue, botanical & insect samples',
    chemistry: 'Powders, toxicological fluids, ignitable debris, paint chips, inks, polymers',
    cyber: 'NVMe/SSD media, volatile RAM dumps, EVTX/APFS logs, PCAPs, email headers',
  },
  {
    dimension: 'Preservation & First Step',
    biology: 'Sterile double-swabbing, air-drying, breathable paper bindles, -20 °C cold chain',
    chemistry: 'Airtight lined metal cans (arson), amber borosilicate vials, non-reactive PTFE seals',
    cyber: 'Live RAM capture -> Hardware write blocker -> Bitstream E01/DD imaging -> SHA-256 hash',
  },
  {
    dimension: 'Core Analytical Method',
    biology: 'Silica extraction -> qPCR quantitation -> 20-locus STR PCR -> Capillary electrophoresis',
    chemistry: 'SPE / Headspace prep -> ATR-FTIR / Raman screen -> GC-MS or LC-MS/MS confirmation',
    cyber: 'MFT/inode MACB timeline parsing, file carving, keyword indexing, SPF/DKIM validation',
  },
  {
    dimension: 'Output & Reporting Metric',
    biology: 'Electropherogram RFU peaks & statistical Likelihood Ratio (LR)',
    chemistry: 'Retention time, m/z fragmentation spectrum & certified standard calibration curve',
    cyber: 'Verified SHA-256 digests, UTC-normalized super-timeline & artifact provenance',
  },
];

export function DepartmentsHubPage() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [analystNote, setAnalystNote] = useState(
    'Verified cross-discipline timestamp alignment between EVTX Event 4624 and physical seal resin findings.'
  );

  const activeStage = SIMULATED_CASE_STAGES[activeStageIdx];

  const handleExportJson = () => {
    exportAsJson(`${SIMULATED_CASE_ID}_dossier.json`, {
      caseId: SIMULATED_CASE_ID,
      disclaimer: 'Simulated educational forensic demonstration dataset.',
      exportedAtUtc: new Date().toISOString(),
      analystNote,
      stages: SIMULATED_CASE_STAGES,
    });
  };

  const handleExportMarkdown = () => {
    const md = [
      `# MASTERMIND Unified Case Dossier (${SIMULATED_CASE_ID})`,
      '',
      '> Notice: Simulated educational demonstration dataset.',
      '',
      `Exported: ${new Date().toISOString()}`,
      '',
      ...SIMULATED_CASE_STAGES.flatMap((s, i) => [
        `## Stage ${i + 1}: ${s.department}`,
        `- **Lead Unit:** ${s.leadUnit}`,
        `- **Evidence Item:** ${s.evidenceItem}`,
        `- **Method:** ${s.methodUsed}`,
        `- **Observed Result:** ${s.observedResult}`,
        `- **Confidence / QC:** ${s.confidenceNote}`,
        '',
      ]),
      '## Reviewing Analyst Note',
      analystNote,
    ].join('\n');

    exportAsMarkdown(`${SIMULATED_CASE_ID}_dossier.md`, md);
  };

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              Cross-Disciplinary Architecture · {SIMULATED_CASE_ID}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Department Comparison &amp; End-to-End Case Simulation
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Compare how MASTERMIND’s Biological, Chemical, and Cyber Forensics units preserve evidence integrity, then step through a complete multi-department simulated investigation and export the unified dossier.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3 no-print">
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-slate-100 px-4 py-2 text-xs font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Markdown Dossier</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={triggerPrintView}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Summary</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-5">
          <MediaFrame
            src={GENERATED_IMAGES.caseDesk}
            alt="Forensic case desk showing STR electropherogram and FTIR printout"
            aspect="auto"
            className="h-full min-h-[240px]"
          />
        </div>
      </section>

      {/* Interactive 4-Stage Case Simulation */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              01. Step-by-Step Case Simulation: Cold-Vault Tampering
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Select each investigative phase to inspect how findings from one lab guide the next.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
            Stage {activeStageIdx + 1} of {SIMULATED_CASE_STAGES.length}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 no-print">
          {SIMULATED_CASE_STAGES.map((stage, idx) => {
            const active = idx === activeStageIdx;
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => setActiveStageIdx(idx)}
                className={`rounded-lg border p-3.5 text-left transition-colors ${
                  active
                    ? 'border-blue-600 dark:border-blue-400 bg-blue-50/70 dark:bg-blue-950/30'
                    : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Phase 0{idx + 1}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {stage.department}
                </p>
              </button>
            );
          })}
        </div>

        <div className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <p className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                {activeStage.department} · {activeStage.leadUnit}
              </p>
              <h3 className="mt-1 font-display text-xl font-semibold text-slate-900 dark:text-white">
                {activeStage.evidenceItem}
              </h3>
            </div>
            <Link
              to={activeStage.route}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline no-print"
            >
              <span>Open department lab</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-sm">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Analytical Method
              </p>
              <p className="mt-1.5 text-slate-800 dark:text-slate-200 leading-relaxed">
                {activeStage.methodUsed}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Observed Finding
              </p>
              <p className="mt-1.5 text-slate-800 dark:text-slate-200 leading-relaxed">
                {activeStage.observedResult}
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Quality &amp; Confidence Note
              </p>
              <p className="mt-1.5 text-slate-800 dark:text-slate-200 leading-relaxed">
                {activeStage.confidenceNote}
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 dark:border-slate-800">
            <label
              htmlFor="case-analyst-note"
              className="block text-xs font-medium text-slate-600 dark:text-slate-400"
            >
              Analyst Review Annotation (included in JSON / Markdown / Print export)
            </label>
            <textarea
              id="case-analyst-note"
              rows={2}
              value={analystNote}
              onChange={(e) => setAnalystNote(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Side-by-Side Discipline Comparison Table */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          02. Side-by-Side Forensic Workflow Matrix
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Direct operational comparison across MASTERMIND’s three core scientific divisions.
        </p>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3 pr-4 font-semibold">Workflow Dimension</th>
                <th className="py-3 px-4 font-semibold text-emerald-700 dark:text-emerald-400">
                  Biological Forensics
                </th>
                <th className="py-3 px-4 font-semibold text-amber-700 dark:text-amber-400">
                  Chemical Forensics
                </th>
                <th className="py-3 pl-4 font-semibold text-cyan-700 dark:text-cyan-400">
                  Cyber Forensics
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {WORKFLOW_COMPARISON.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <td className="py-4 pr-4 font-semibold text-slate-900 dark:text-white">
                    {row.dimension}
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {row.biology}
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {row.chemistry}
                  </td>
                  <td className="py-4 pl-4 text-slate-600 dark:text-slate-300 leading-relaxed">
                    {row.cyber}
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
