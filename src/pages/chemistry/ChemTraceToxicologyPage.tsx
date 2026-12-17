import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CHEMICAL_EVIDENCE_CATEGORIES } from '../../data/chemistryData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';
import { ChemicalWorkflowSchematic } from '../../components/ForensicDiagrams';

export function ChemTraceToxicologyPage() {
  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">
              Chemical Forensics · Module 1 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Trace Evidence, Toxicology, Arson &amp; Material Analysis
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Chemical forensics characterizes microscopic materials and molecular signatures across biological fluids, seized powders, ignitable fire debris, energetic residues, automotive paints, inks, and synthetic polymers.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/chemistry/instrumentation"
              className="inline-flex items-center gap-2 rounded-lg bg-amber-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-amber-800 transition-colors"
            >
              <span>Inspect Spectral &amp; Chromatogram Viewer</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/chemistry/technique-matcher"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              <span>Open Technique Matcher</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.chemLab}
            alt="Chemical forensics GC-MS analytical spectrometer bench"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="Analytical Chemistry & Reference Standard Traceability"
            overlaySubtitle="Validated GC-MS, LC-MS/MS, ATR-FTIR, and Raman confirmation pipelines"
          />
        </div>
      </section>

      <ChemicalWorkflowSchematic />

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            01. Specialized Forensic Chemistry Sub-Disciplines
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Matrix types, preparation workflows, and analytical objectives across the five chemistry benches.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {CHEMICAL_EVIDENCE_CATEGORIES.map((cat) => (
            <article
              key={cat.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                  {cat.title}
                </h3>
                <p className="mt-2 text-xs font-mono text-amber-700 dark:text-amber-400">
                  Matrices: {cat.samples}
                </p>
                <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {cat.objective}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Validated Workflow
                </p>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {cat.workflow}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
