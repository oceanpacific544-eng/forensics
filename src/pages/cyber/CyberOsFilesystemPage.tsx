import { useState } from 'react';
import { CheckSquare, Square } from 'lucide-react';
import { OS_ARTIFACTS } from '../../data/cyberData';
import { DiskStructureDiagram } from '../../components/ForensicDiagrams';

const MACB_LEGEND = [
  { code: 'M', name: 'Modified', meaning: 'Last time file data contents changed.' },
  { code: 'A', name: 'Accessed', meaning: 'Last time file bytes were read (subject to OS caching rules).' },
  { code: 'C', name: 'Changed ($MFT / ctime)', meaning: 'Last time file metadata, permissions, or name moved.' },
  { code: 'B', name: 'Born (Created)', meaning: 'Timestamp when file record was originally created on volume.' },
];

export function CyberOsFilesystemPage() {
  const [platform, setPlatform] = useState<'windows' | 'macos' | 'linux'>('windows');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({ 'win-mft': true });

  const currentOs = OS_ARTIFACTS[platform];

  const toggleArtifact = (id: string) => {
    setCheckedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-10">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
        <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
          Cyber Forensics · Module 2 of 4
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Operating System &amp; File System Forensics
        </h1>
        <p className="mt-3 max-w-3xl text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Examine file allocation geometry, file carving in unallocated clusters, slack space forensics, MACB timestamp discrepancies, and high-value artifact stores across Windows, macOS, and Linux.
        </p>
      </section>

      <DiskStructureDiagram />

      {/* MACB Timestamp Reference */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {MACB_LEGEND.map((item) => (
          <div
            key={item.code}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5"
          >
            <p className="font-mono text-xl font-bold text-cyan-700 dark:text-cyan-400">
              {item.code} · {item.name}
            </p>
            <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
              {item.meaning}
            </p>
          </div>
        ))}
      </section>

      {/* Interactive Platform Artifact Checklist */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              01. Interactive Artifact Checklist by Operating System
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Active File System: <span className="font-mono">{currentOs.filesystem}</span>
            </p>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 p-1">
            {(['windows', 'macos', 'linux'] as const).map((osKey) => (
              <button
                key={osKey}
                type="button"
                onClick={() => setPlatform(osKey)}
                className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  platform === osKey
                    ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {OS_ARTIFACTS[osKey].label}
              </button>
            ))}
          </div>
        </div>

        <div className="divide-y divide-slate-200 dark:divide-slate-800 border border-slate-200 dark:border-slate-800 rounded-lg">
          {currentOs.artifacts.map((art) => {
            const checked = !!checkedIds[art.id];
            return (
              <button
                key={art.id}
                type="button"
                onClick={() => toggleArtifact(art.id)}
                className="flex w-full items-start gap-3.5 px-4 py-4 text-left hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors"
              >
                {checked ? (
                  <CheckSquare className="h-4 w-4 shrink-0 text-cyan-600 dark:text-cyan-400 mt-0.5" />
                ) : (
                  <Square className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">
                      {art.name}
                    </span>
                    <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                      {art.location}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {art.forensicValue}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
