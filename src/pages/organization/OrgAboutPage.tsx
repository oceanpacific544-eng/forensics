import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';

const ACCREDITATION_PILLARS = [
  {
    standard: 'ISO/IEC 17025 Framework',
    scope: 'Testing & Calibration Laboratories',
    detail: 'Establishes method validation, instrument calibration traceability, uncertainty estimation, and blind proficiency verification across biology and chemistry benches.',
  },
  {
    standard: 'ISO/IEC 27037 Alignment',
    scope: 'Digital Evidence Identification & Preservation',
    detail: 'Defines bit-level acquisition protocols, hardware write-blocking verification, cryptographic hashing, and repeatable imaging documentation.',
  },
  {
    standard: 'SWGDAM & ASTM E1618',
    scope: 'DNA STR & Ignitable Liquid Benchmarks',
    detail: 'Guides probabilistic DNA mixture interpretation, analytical RFU thresholds, and extracted-ion chromatographic pattern matching.',
  },
];

export function OrgAboutPage() {
  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Organization · Page 1 of 3
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              About MASTERMIND
            </h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              MASTERMIND is an educational and analytical digital forensics institute model designed to demonstrate how biological, chemical, and cyber evidence operate together under rigorous chain-of-custody governance.
            </p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              Modern investigations rarely remain confined to a single laboratory bench. A compromised cold-storage log, a tampered polymer seal, and a trace cellular swab belong to one unified physical and digital timeline.
            </p>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/organization/team-standards"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-slate-100 px-4 py-2.5 text-xs font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors"
            >
              <span>Leadership &amp; Lab Standards</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/organization/contact"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
            >
              <span>Case Intake Portal</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.orgVault}
            alt="MASTERMIND certified evidence vault and high-density repository"
            aspect="auto"
            className="h-full min-h-[280px]"
            overlayTitle="Central Evidence Repository & Quality Control"
            overlaySubtitle="Environmental monitoring, barcode indexing, and dual-custody sign-off"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            01. Mission &amp; Scientific Independence
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Our mission is to advance transparent, reproducible forensic methodology by presenting complex laboratory pipelines—from qPCR quantitation and GC-MS fragmentation to volatile memory triage—with crystal-clear scientific documentation.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            02. Interdisciplinary Triage Model
          </h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Every incoming item follows a non-destructive triage order: high-resolution optical photography first, electrostatic-safe digital acquisition second, non-destructive FTIR/Raman screening third, and targeted biological swabbing or chemical extraction last.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          03. Accreditation Benchmarks &amp; Quality Assurance
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Reference standards modeled across MASTERMIND’s simulated laboratory documentation.
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
          {ACCREDITATION_PILLARS.map((item) => (
            <div
              key={item.standard}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-5"
            >
              <p className="font-mono text-xs text-blue-600 dark:text-blue-400">{item.standard}</p>
              <h3 className="mt-1.5 font-display text-base font-semibold text-slate-900 dark:text-white">
                {item.scope}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
