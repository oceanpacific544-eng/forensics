import { FormEvent, useMemo, useState } from 'react';
import { Download } from 'lucide-react';
import { INITIAL_TIMELINE_EVENTS } from '../../data/cyberData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';
import { OrderOfVolatilityDiagram } from '../../components/ForensicDiagrams';
import { TimelineEvent } from '../../types/forensics';
import { exportAsJson, exportAsMarkdown } from '../../utils/exportUtils';

export function CyberTriageTimelinePage() {
  const [events, setEvents] = useState<TimelineEvent[]>(INITIAL_TIMELINE_EVENTS);
  const [filterSource, setFilterSource] = useState<string>('ALL');
  const [newSource, setNewSource] = useState<TimelineEvent['source']>('Windows EVTX');
  const [newArtifact, setNewArtifact] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newSeverity, setNewSeverity] = useState<TimelineEvent['severity']>('Elevated');

  const filteredEvents = useMemo(() => {
    const list =
      filterSource === 'ALL'
        ? events
        : events.filter((ev) => ev.source === filterSource);
    return [...list].sort((a, b) => a.timestampUtc.localeCompare(b.timestampUtc));
  }, [events, filterSource]);

  const handleAddEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!newArtifact.trim() || !newDescription.trim()) return;
    setEvents((prev) => [
      ...prev,
      {
        id: `tl-${Date.now()}`,
        timestampUtc: new Date().toISOString(),
        source: newSource,
        artifact: newArtifact.trim(),
        description: newDescription.trim(),
        severity: newSeverity,
      },
    ]);
    setNewArtifact('');
    setNewDescription('');
  };

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              Cyber Forensics · Module 4 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Incident Triage &amp; Super-Timeline Reconstruction
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Defensive incident response follows the Order of Volatility—from CPU registers and live RAM down to disk logs and archival backups—normalizing every artifact into a single UTC timeline.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Time Base</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">UTC / NTP</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Standard</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">RFC 3227</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Export</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">JSON / MD</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.cyberSoc}
            alt="Digital forensics analyst reviewing network packet flow and UTC timeline on dual monitors"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="Super-Timeline & Multi-Source Correlation"
            overlaySubtitle="Aligning NetFlow, Windows EVTX, MACB disk events, and Cloud IAM audit trails"
          />
        </div>
      </section>

      <OrderOfVolatilityDiagram />

      {/* Interactive Incident Timeline Builder & Explorer */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              01. Interactive Incident Timeline Builder &amp; Explorer
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Filter simulated telemetry events by artifact source, append analyst findings, and export to JSON or Markdown.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => exportAsJson('incident_timeline.json', filteredEvents)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export JSON</span>
            </button>
            <button
              type="button"
              onClick={() =>
                exportAsMarkdown(
                  'incident_timeline.md',
                  filteredEvents
                    .map(
                      (ev) =>
                        `- **${ev.timestampUtc}** [${ev.severity}] (${ev.source} — ${ev.artifact}): ${ev.description}`
                    )
                    .join('\n')
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-cyan-800"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Markdown</span>
            </button>
          </div>
        </div>

        {/* Source Filter */}
        <div className="flex flex-wrap gap-1.5">
          {['ALL', 'Firewall / NetFlow', 'Windows EVTX', 'Disk MACB', 'Cloud Audit', 'Volatile RAM'].map(
            (src) => (
              <button
                key={src}
                type="button"
                onClick={() => setFilterSource(src)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  filterSource === src
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400'
                }`}
              >
                {src}
              </button>
            )
          )}
        </div>

        {/* Add Event Form */}
        <form
          onSubmit={handleAddEvent}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-4"
        >
          <select
            value={newSource}
            onChange={(e) => setNewSource(e.target.value as TimelineEvent['source'])}
            aria-label="Event Source"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
          >
            <option value="Windows EVTX">Windows EVTX</option>
            <option value="Firewall / NetFlow">Firewall / NetFlow</option>
            <option value="Disk MACB">Disk MACB</option>
            <option value="Cloud Audit">Cloud Audit</option>
            <option value="Volatile RAM">Volatile RAM</option>
          </select>
          <input
            type="text"
            value={newArtifact}
            onChange={(e) => setNewArtifact(e.target.value)}
            placeholder="Artifact (e.g., memdump.raw)"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={newDescription}
            onChange={(e) => setNewDescription(e.target.value)}
            placeholder="Observed forensic finding..."
            className="lg:col-span-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
          />
          <select
            value={newSeverity}
            onChange={(e) => setNewSeverity(e.target.value as TimelineEvent['severity'])}
            aria-label="Event Severity"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 px-3 py-2 text-xs text-slate-900 dark:text-white"
          >
            <option value="Informational">Informational</option>
            <option value="Elevated">Elevated</option>
            <option value="Critical">Critical</option>
          </select>
          <button
            type="submit"
            className="rounded-lg bg-cyan-700 px-4 py-2 text-xs font-semibold text-white hover:bg-cyan-800 transition-colors"
          >
            Append Event
          </button>
        </form>

        {/* Chronological Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">UTC Timestamp</th>
                <th className="py-2.5 px-4 font-semibold">Source</th>
                <th className="py-2.5 px-4 font-semibold">Artifact</th>
                <th className="py-2.5 px-4 font-semibold">Severity</th>
                <th className="py-2.5 pl-4 font-semibold">Description</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {filteredEvents.map((ev) => (
                <tr key={ev.id} className="align-top">
                  <td className="py-3 pr-4 font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {ev.timestampUtc}
                  </td>
                  <td className="py-3 px-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                    {ev.source}
                  </td>
                  <td className="py-3 px-4 font-mono text-cyan-700 dark:text-cyan-400 whitespace-nowrap">
                    {ev.artifact}
                  </td>
                  <td
                    className={`py-3 px-4 font-semibold whitespace-nowrap ${
                      ev.severity === 'Critical'
                        ? 'text-rose-600 dark:text-rose-400'
                        : ev.severity === 'Elevated'
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {ev.severity}
                  </td>
                  <td className="py-3 pl-4 text-slate-700 dark:text-slate-300 leading-relaxed">
                    {ev.description}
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
