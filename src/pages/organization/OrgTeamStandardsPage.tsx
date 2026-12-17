import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ORGANIZATION_LEADERSHIP } from '../../data/caseSimulationData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';

const GOVERNANCE_PRINCIPLES = [
  {
    title: '01. Unbroken Chain of Custody',
    body: 'Every physical parcel and forensic disk image carries an immutable transfer ledger recording sealing officer, UTC timestamp, storage temperature, and cryptographic verification status.',
  },
  {
    title: '02. Data Security & Minimization',
    body: 'Genetic STR profiles and digital disk captures are processed inside air-gapped examination networks using role-based access control and anonymized laboratory specimen identifiers.',
  },
  {
    title: '03. Blind Technical Peer Review',
    body: 'Primary analysts document raw electropherograms, chromatograms, or log artifacts independently; conclusions require secondary sign-off before release to any case dossier.',
  },
  {
    title: '04. Ethical & Objective Reporting',
    body: 'Reports state analytical limitations, false-positive boundaries, and statistical uncertainty explicitly, avoiding advocacy or overstated certainty.',
  },
];

export function OrgTeamStandardsPage() {
  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Organization · Page 2 of 3
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Leadership, Specialist Teams &amp; Lab Standards
            </h1>
            <p className="mt-3 text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Meet the simulated unit directors overseeing MASTERMIND’s Biological, Chemical, and Cyber Forensics divisions alongside our governance charter for chain-of-custody integrity, privacy, and scientific ethics.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Review Standard</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">Dual Peer Audit</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Privacy Model</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">Air-Gapped RBAC</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.heroLab}
            alt="MASTERMIND specialist forensic laboratory divisions"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="Cross-Division Quality & Ethics Oversight"
            overlaySubtitle="Independent technical peer review across Biological, Chemical, and Cyber benches"
          />
        </div>
      </section>

      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
          01. Division Leadership Directory (Simulated Faculty)
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ORGANIZATION_LEADERSHIP.map((leader) => (
            <article
              key={leader.name}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6"
            >
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {leader.role}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-semibold text-slate-900 dark:text-white">
                {leader.name}
              </h3>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {leader.credentials}
              </p>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {leader.focus}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              02. Governance, Privacy &amp; Ethics Charter
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Non-negotiable operational controls enforced across all laboratory workflows.
            </p>
          </div>
          <Link
            to="/organization/contact"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline"
          >
            <span>Proceed to Case Intake Portal</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {GOVERNANCE_PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 p-5"
            >
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
