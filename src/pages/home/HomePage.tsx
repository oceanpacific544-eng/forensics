import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Dna, FlaskConical, HardDrive, Search } from 'lucide-react';
import { ALL_PAGES, DEPARTMENTS, GENERATED_IMAGES, SEARCH_GLOSSARY } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';
import { DepartmentId } from '../../types/forensics';

const FEATURED_DEPARTMENTS: {
  id: Exclude<DepartmentId, 'hub' | 'organization'>;
  image: string;
  alt: string;
  highlights: string[];
}[] = [
  {
    id: 'biology',
    image: GENERATED_IMAGES.bioLab,
    alt: 'Biological Forensics cleanroom bench with sterile swabs and micropipettes',
    highlights: [
      'Blood, saliva, hair follicle, and trace touch DNA protocols',
      '20-locus autosomal STR capillary electrophoresis simulator',
      'Presumptive/confirmatory serology & printable biology report builder',
    ],
  },
  {
    id: 'chemistry',
    image: GENERATED_IMAGES.chemLab,
    alt: 'Chemical Forensics GC-MS analytical mass spectrometer station',
    highlights: [
      'Toxicology, controlled substances, arson accelerants, and trace polymers',
      'Interactive GC-MS, LC-MS/MS, FTIR, and Raman spectrum explorer',
      'Evidence-to-technique analytical matcher & lab PPE matrix',
    ],
  },
  {
    id: 'cyber',
    image: GENERATED_IMAGES.cyberLab,
    alt: 'Cyber Forensics write-blocker acquisition and evidence workstation',
    highlights: [
      'Hardware write-blocked imaging, RAM capture, and live SHA-256 generator',
      'Windows EVTX/Registry, macOS APFS, and Linux journald artifact checklists',
      'Email SPF/DKIM/DMARC header trace & incident super-timeline builder',
    ],
  },
];

const TOPIC_GALLERY = [
  {
    title: 'DNA Sequencing & PCR Amplification',
    dept: 'Biology',
    route: '/biology/dna-profiling',
    image: GENERATED_IMAGES.bioSequencer,
    caption: 'Capillary electrophoresis genetic analyzer and thermal cycler workflow.',
  },
  {
    title: 'Forensic Serology & Slide Microscopy',
    dept: 'Biology',
    route: '/biology/serology-report',
    image: GENERATED_IMAGES.bioSerology,
    caption: 'Cellular staining verification and body-fluid confirmatory screening.',
  },
  {
    title: 'ATR-FTIR & Polymer Spectroscopy',
    dept: 'Chemistry',
    route: '/chemistry/instrumentation',
    image: GENERATED_IMAGES.chemFtir,
    caption: 'Non-destructive diamond-stage infrared scans for paints, powders, and adhesives.',
  },
  {
    title: 'Toxicology & SPE Sample Prep',
    dept: 'Chemistry',
    route: '/chemistry/sample-prep-qc',
    image: GENERATED_IMAGES.chemToxPrep,
    caption: 'Solid-Phase Extraction manifold and analytical reference balance.',
  },
  {
    title: 'Network Traffic & Timeline Triage',
    dept: 'Cyber',
    route: '/cyber/triage-timeline',
    image: GENERATED_IMAGES.cyberSoc,
    caption: 'Correlating NetFlow sessions and host event logs on a UTC super-timeline.',
  },
  {
    title: 'Mobile Extraction & RF Shielding',
    dept: 'Cyber',
    route: '/cyber/network-cloud-mobile',
    image: GENERATED_IMAGES.cyberMobile,
    caption: 'Faraday isolation bags and calibrated mobile extraction bridges.',
  },
];

export function HomePage() {
  const [selectedDept, setSelectedDept] = useState<'biology' | 'chemistry' | 'cyber'>('biology');
  const [quickQuery, setQuickQuery] = useState('');

  const activePages = useMemo(
    () => ALL_PAGES.filter((p) => p.department === selectedDept),
    [selectedDept]
  );

  const searchMatches = useMemo(() => {
    const q = quickQuery.trim().toLowerCase();
    if (!q) return [];
    const pageHits = ALL_PAGES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.keywords.some((k) => k.toLowerCase().includes(q))
    ).map((p) => ({
      title: p.title,
      subtitle: `${DEPARTMENTS[p.department].shortLabel} · ${p.path}`,
      path: p.path,
    }));

    const termHits = SEARCH_GLOSSARY.filter(
      (t) =>
        t.term.toLowerCase().includes(q) ||
        t.definition.toLowerCase().includes(q)
    ).map((t) => ({
      title: t.term,
      subtitle: `${DEPARTMENTS[t.department].shortLabel} · ${t.category}`,
      path: t.route,
    }));

    return [...pageHits, ...termHits].slice(0, 6);
  }, [quickQuery]);

  const deptIcon = (id: 'biology' | 'chemistry' | 'cyber') => {
    if (id === 'biology') return <Dna className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />;
    if (id === 'chemistry') return <FlaskConical className="h-4 w-4 text-amber-600 dark:text-amber-400" />;
    return <HardDrive className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />;
  };

  return (
    <div className="space-y-12">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E17] p-6 sm:p-8 lab-grid-bg">
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
              MASTERMIND Forensic Sciences · Simulated Analytical Platform
            </p>
            <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]">
              Unified biological, chemical, and cyber forensics.
            </h1>
            <p className="mt-4 text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
              Explore 17 structured laboratory modules spanning DNA profiling, analytical spectrometry, write-blocked digital acquisition, and cross-disciplinary case reconstruction.
            </p>

            {/* Quick Jump Search */}
            <div className="mt-6 relative">
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5">
                <Search className="h-4 w-4 shrink-0 text-slate-400" />
                <input
                  type="text"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Jump to module or technique (STR, GC-MS, EVTX, SHA-256)..."
                  aria-label="Jump to forensic module or technique"
                  className="w-full bg-transparent text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none"
                />
              </div>

              {searchMatches.length > 0 && (
                <div className="mt-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 divide-y divide-slate-100 dark:divide-slate-800 shadow-lg">
                  {searchMatches.map((item, idx) => (
                    <Link
                      key={`${item.path}-${idx}`}
                      to={item.path}
                      className="flex items-center justify-between px-3.5 py-2.5 text-sm hover:bg-slate-50 dark:hover:bg-slate-900"
                    >
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">{item.title}</p>
                        <p className="text-xs text-slate-500 dark:text-slate-400">{item.subtitle}</p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-slate-400" />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/departments"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
            >
              <span>Launch End-to-End Case Simulation</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/organization/about"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <span>About MASTERMIND</span>
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.heroLab}
            alt="MASTERMIND multidisciplinary forensic science complex"
            aspect="auto"
            className="h-full min-h-[320px]"
            overlayTitle="Three Scientific Disciplines, One Chain of Custody"
            overlaySubtitle="ISO/IEC 17025 & ISO/IEC 27037 Educational Reference Architecture"
          />
        </div>
      </section>

      {/* Full-Width 4-Column Capability Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Dedicated Routes', value: '17 Pages', note: 'Hub, Org & 3 Departments' },
          { label: 'Biological Assays', value: '20 CODIS Loci', note: 'STR & Serology Workflow' },
          { label: 'Chemical Methods', value: '4 Spectrometers', note: 'GC-MS, LC-MS/MS, FTIR, Raman' },
          { label: 'Digital Hashing', value: 'SHA-256 Live', note: 'Client-side Web Crypto' },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-[#0B0E17] p-5"
          >
            <p className="text-xs text-slate-500 dark:text-slate-400">{stat.label}</p>
            <p className="mt-1 font-mono text-xl sm:text-2xl font-semibold text-slate-900 dark:text-white">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{stat.note}</p>
          </div>
        ))}
      </section>

      {/* Interactive Department Selector */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
        <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              01. Interactive Department Explorer
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Select a forensic unit to inspect its four specialized workflows and interactive tools.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Forensic discipline selector"
            className="inline-flex items-center gap-1 rounded-lg bg-slate-100 dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-800"
          >
            {(['biology', 'chemistry', 'cyber'] as const).map((deptId) => {
              const active = selectedDept === deptId;
              return (
                <button
                  key={deptId}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedDept(deptId)}
                  className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                    active
                      ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {deptIcon(deptId)}
                  <span>{DEPARTMENTS[deptId].shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5">
            {(() => {
              const featured = FEATURED_DEPARTMENTS.find((d) => d.id === selectedDept)!;
              const meta = DEPARTMENTS[selectedDept];
              return (
                <div className="space-y-4">
                  <MediaFrame
                    src={featured.image}
                    alt={featured.alt}
                    aspect="4/3"
                  />
                  <div>
                    <h3 className={`font-display text-lg font-semibold ${meta.accentText}`}>
                      {meta.label}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {meta.description}
                    </p>
                    <ul className="mt-3 space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                      {featured.highlights.map((h) => (
                        <li key={h}>· {h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activePages.map((page, index) => (
              <Link
                key={page.path}
                to={page.path}
                className="group flex flex-col justify-between rounded-lg border border-slate-200 dark:border-slate-800 p-5 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/70 dark:bg-slate-900/40 transition-colors"
              >
                <div>
                  <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
                    Module 0{index + 1} · {page.path}
                  </p>
                  <h4 className="mt-2 font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {page.title}
                  </h4>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                    {page.summary}
                  </p>
                </div>
                <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-200">
                  <span>Open module</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Visual Forensic Topic Atlas (6 Topic Plates + 3 Core Units) */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              02. Laboratory Instrumentation &amp; Topic Visual Atlas
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              High-resolution analytical stations across Biological, Chemical, and Cyber Forensics.
            </p>
          </div>
          <Link
            to="/departments"
            className="text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1"
          >
            <span>Compare all workflows</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {TOPIC_GALLERY.map((card) => (
            <Link
              key={card.title}
              to={card.route}
              className="group rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-4 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between"
            >
              <div>
                <MediaFrame src={card.image} alt={card.title} aspect="4/3" />
                <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {card.dept} · {card.route}
                </p>
                <h3 className="mt-1 font-display text-base font-semibold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {card.caption}
                </p>
              </div>
              <div className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-slate-800 dark:text-slate-200">
                <span>Inspect bench</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Organization & Governance Bridge */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0E17] p-6 sm:p-8">
        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.caseDesk}
            alt="Multidisciplinary forensic case review table with electropherogram and FTIR spectrum"
            aspect="video"
          />
        </div>
        <div className="lg:col-span-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Cross-Department Integration · Case MM-2026-0418-DEMO
            </p>
            <h2 className="mt-2 font-display text-2xl font-semibold text-slate-900 dark:text-white">
              03. Simulated Multi-Discipline Case Reconstruction
            </h2>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Walk step-by-step through a complete simulated incident where Cyber Forensics uncovers unauthorized cold-storage telemetry edits, Chemical Forensics identifies cyanoacrylate seal tampering via ATR-FTIR, and Biological Forensics recovers a single-source touch DNA STR profile.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/departments"
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-slate-100 px-4 py-2.5 text-sm font-semibold text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white transition-colors"
            >
              <span>Inspect Case Dossier</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/organization/team-standards"
              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              <span>Review Governance &amp; Standards</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
