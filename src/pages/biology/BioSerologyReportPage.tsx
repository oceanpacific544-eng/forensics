import { useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { SEROLOGY_TESTS } from '../../data/biologyData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';
import { exportAsJson, exportAsMarkdown, triggerPrintView } from '../../utils/exportUtils';

export function BioSerologyReportPage() {
  const [exhibitId, setExhibitId] = useState('BIO-EXH-07A');
  const [fluidScreen, setFluidScreen] = useState('Touch Epithelial DNA (Negative Heme Screen)');
  const [quantResult, setQuantResult] = useState('0.48 ng/µL Human Autosomal · IPC Nominal');
  const [strSummary, setStrSummary] = useState('Single-source male profile concordant across 20 CODIS STR loci.');
  const [limitations, setLimitations] = useState('Touch DNA reflects biological presence only; cannot determine timing or mechanism of transfer.');

  const handleExportMd = () => {
    const md = [
      `# MASTERMIND Forensic Biology Summary Report (Simulated)`,
      '',
      `- **Exhibit Identifier:** ${exhibitId}`,
      `- **Serology / Screening:** ${fluidScreen}`,
      `- **qPCR Quantitation:** ${quantResult}`,
      `- **STR / Profile Outcome:** ${strSummary}`,
      `- **Analytical Limitations:** ${limitations}`,
      '',
      '> Disclaimer: Generated in educational demonstration mode.',
    ].join('\n');
    exportAsMarkdown(`${exhibitId}_biology_report.md`, md);
  };

  const handleExportJson = () => {
    exportAsJson(`${exhibitId}_biology_report.json`, {
      exhibitId,
      fluidScreen,
      quantResult,
      strSummary,
      limitations,
      simulated: true,
    });
  };

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Biological Forensics · Module 4 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Serology, Anthropology, Entomology &amp; Report Builder
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Understand how presumptive body-fluid screening progresses to human-specific confirmatory assays, alongside osteological biological profiling and entomological degree-hour timelines.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Confirmatory Mode</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">Immunochromatography</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Export Formats</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">MD / JSON / Print</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.bioSerology}
            alt="Forensic serology specialist examining stained biological slides under microscopy"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="Cellular Microscopy & Confirmatory Serology"
            overlaySubtitle="Histological verification, lateral-flow protein assays, and case documentation"
          />
        </div>
      </section>

      {/* Serology Table */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          01. Presumptive vs. Confirmatory Body Fluid Screening
        </h2>
        <div className="mt-5 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-xs text-slate-500 dark:text-slate-400">
                <th className="py-3 pr-4 font-semibold">Biological Fluid</th>
                <th className="py-3 px-4 font-semibold">Presumptive Screen</th>
                <th className="py-3 px-4 font-semibold">Confirmatory Assay</th>
                <th className="py-3 pl-4 font-semibold">False-Positive / Limitation Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {SEROLOGY_TESTS.map((row) => (
                <tr key={row.fluid} className="align-top">
                  <td className="py-4 pr-4 font-semibold text-slate-900 dark:text-white">
                    {row.fluid}
                  </td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-300">{row.presumptive}</td>
                  <td className="py-4 px-4 text-slate-600 dark:text-slate-300">{row.confirmatory}</td>
                  <td className="py-4 pl-4 text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {row.limitation}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Anthropology & Entomology Overview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            02. Forensic Anthropology Overview
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Skeletal analysis estimates biological profile parameters—pelvic and cranial morphology, epiphyseal fusion and pubic symphysis aging, long-bone stature regression, and peri-mortem vs. post-mortem taphonomy—prior to selecting dense petrous temporal or femoral cortical bone for DNA extraction.
          </p>
        </div>
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            03. Forensic Entomology &amp; Degree-Hours
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Succession patterns and blowfly (Calliphoridae) larval instar development depend predictably on ambient temperature. Analysts calculate Accumulated Degree Hours (ADH) using local meteorological records to estimate minimum colonization intervals.
          </p>
        </div>
      </section>

      {/* Interactive Report Summary Builder */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              04. Interactive Biology Report Summary Builder
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Compose an educational forensic biology summary note and export as Markdown, JSON, or print view.
            </p>
          </div>
          <div className="flex flex-wrap gap-2 no-print">
            <button
              type="button"
              onClick={handleExportMd}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Markdown</span>
            </button>
            <button
              type="button"
              onClick={handleExportJson}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>JSON</span>
            </button>
            <button
              type="button"
              onClick={triggerPrintView}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="bio-exhibit" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Exhibit Identifier
            </label>
            <input
              id="bio-exhibit"
              type="text"
              value={exhibitId}
              onChange={(e) => setExhibitId(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm font-mono text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="bio-serology" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Serology Screening Result
            </label>
            <input
              id="bio-serology"
              type="text"
              value={fluidScreen}
              onChange={(e) => setFluidScreen(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="bio-quant" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              qPCR Quantitation Summary
            </label>
            <input
              id="bio-quant"
              type="text"
              value={quantResult}
              onChange={(e) => setQuantResult(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm font-mono text-slate-900 dark:text-white"
            />
          </div>
          <div>
            <label htmlFor="bio-str" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              STR Profile Finding
            </label>
            <input
              id="bio-str"
              type="text"
              value={strSummary}
              onChange={(e) => setStrSummary(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="bio-limits" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Scientific Limitations &amp; Caveats
            </label>
            <textarea
              id="bio-limits"
              rows={2}
              value={limitations}
              onChange={(e) => setLimitations(e.target.value)}
              className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm text-slate-900 dark:text-white"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
