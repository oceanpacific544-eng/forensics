import { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { BIOLOGICAL_EVIDENCE_TYPES } from '../../data/biologyData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';

const INTAKE_CHECKLIST_ITEMS = [
  'Verify outer packaging tamper-evident tape bears collector initials and date across seal.',
  'Confirm wet blood or saliva swabs were air-dried before breathable paper packaging (no mold growth).',
  'Inspect specimen tube label against submission manifest barcode and anatomical source site.',
  'Verify PPE barrier change between distinct exhibits and negative substrate control swab included.',
  'Log ambient vs. -20 °C cold-chain transit temperature prior to vault shelving.',
];

export function BioEvidencePage() {
  const [selectedEvidenceId, setSelectedEvidenceId] = useState(BIOLOGICAL_EVIDENCE_TYPES[0].id);
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({ 0: true, 1: true });

  const toggleItem = (idx: number) => {
    setCheckedItems((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const completedCount = Object.values(checkedItems).filter(Boolean).length;
  const activeEvidence =
    BIOLOGICAL_EVIDENCE_TYPES.find((e) => e.id === selectedEvidenceId) ||
    BIOLOGICAL_EVIDENCE_TYPES[0];

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Biological Forensics · Module 1 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Biological Evidence &amp; Collection Protocols
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Explore validated collection, substrate separation, and packaging standards for hematological stains, buccal saliva, hair follicles, touch epithelial DNA, soft tissues, and botanical or entomological traces.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Matrices Covered</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">6 Types</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Swab Protocol</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">Double-Swab</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Moisture Rule</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">Paper Only</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.bioLab}
            alt="Biological forensics cleanroom bench with sterile swabs and pipettes"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="Sterile Intake & Nuclease Prevention"
            overlaySubtitle="Double-swab recovery, breathable packaging, and dedicated cleanroom extraction"
          />
        </div>
      </section>

      {/* Evidence Matrix Selector */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            01. Evidence Matrix Reference Guide
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Select a biological trace category to inspect collection mechanics, packaging, and analytical targets.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {BIOLOGICAL_EVIDENCE_TYPES.map((ev) => {
            const active = ev.id === activeEvidence.id;
            return (
              <button
                key={ev.id}
                type="button"
                onClick={() => setSelectedEvidenceId(ev.id)}
                className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-emerald-600 bg-emerald-700 text-white'
                    : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                }`}
              >
                {ev.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-5">
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Matrix Class</p>
            <p className="mt-1.5 text-sm font-medium text-slate-900 dark:text-white">{activeEvidence.matrix}</p>
            <p className="mt-2 text-xs text-emerald-700 dark:text-emerald-400">
              Contamination Risk: {activeEvidence.contaminationRisk}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Collection Technique</p>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeEvidence.collectionMethod}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Packaging Standard</p>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeEvidence.packaging}
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Primary Analysis</p>
            <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeEvidence.primaryAnalysis}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Sample Intake & Contamination Checklist */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              02. Interactive Sample Intake &amp; Contamination Checklist
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Verify receiving conditions prior to transferring a biological exhibit into extraction.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mono text-sm font-semibold text-emerald-700 dark:text-emerald-400">
              {completedCount} / {INTAKE_CHECKLIST_ITEMS.length} Verified
            </span>
            <button
              type="button"
              onClick={() => setCheckedItems({})}
              className="rounded-md border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
          {INTAKE_CHECKLIST_ITEMS.map((text, idx) => {
            const done = !!checkedItems[idx];
            return (
              <button
                key={text}
                type="button"
                onClick={() => toggleItem(idx)}
                className="flex w-full items-start gap-3 px-4 py-3.5 text-left transition-colors hover:bg-slate-50 dark:hover:bg-slate-900"
              >
                {done ? (
                  <CheckSquare className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                ) : (
                  <Square className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
                )}
                <span
                  className={`text-sm ${
                    done
                      ? 'text-slate-900 dark:text-slate-100 font-medium'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {text}
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
