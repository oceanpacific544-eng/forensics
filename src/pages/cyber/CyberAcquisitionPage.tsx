import { ChangeEvent, useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { ACQUISITION_STEPS } from '../../data/cyberData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';
import { computeSha256Hex, exportAsJson } from '../../utils/exportUtils';

interface HashLogEntry {
  id: string;
  exhibitLabel: string;
  sourceType: string;
  byteLength: number;
  sha256: string;
  capturedUtc: string;
}

export function CyberAcquisitionPage() {
  const [exhibitLabel, setExhibitLabel] = useState('DIG-NVME-01');
  const [sampleText, setSampleText] = useState(
    'MASTERMIND-E01-HEADER:SECTOR_0-512|UTC=2026-04-17T02:29:41Z|WRITE_BLOCK=ON'
  );
  const [liveHash, setLiveHash] = useState('');
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const [selectedFileBytes, setSelectedFileBytes] = useState<number>(0);
  const [hashLogs, setHashLogs] = useState<HashLogEntry[]>([]);

  useEffect(() => {
    let active = true;
    if (!selectedFileName) {
      computeSha256Hex(sampleText).then((hex) => {
        if (active) setLiveHash(hex);
      });
    }
    return () => {
      active = false;
    };
  }, [sampleText, selectedFileName]);

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const buffer = await file.arrayBuffer();
    const hex = await computeSha256Hex(buffer);
    setSelectedFileName(file.name);
    setSelectedFileBytes(file.size);
    setLiveHash(hex);
  };

  const handleAppendLog = () => {
    if (!liveHash) return;
    setHashLogs((prev) => [
      {
        id: `hash-${Date.now()}`,
        exhibitLabel: exhibitLabel.trim() || 'UNLABELED-EXHIBIT',
        sourceType: selectedFileName ? `File (${selectedFileName})` : 'Text Payload',
        byteLength: selectedFileName ? selectedFileBytes : new TextEncoder().encode(sampleText).length,
        sha256: liveHash,
        capturedUtc: new Date().toISOString(),
      },
      ...prev,
    ]);
  };

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              Cyber Forensics · Module 1 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Digital Evidence Acquisition &amp; Cryptographic Hashing
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Digital media must be acquired without altering a single bit. Explore live volatile RAM capture, hardware write-blocked disk imaging, and client-side cryptographic SHA-256 verification.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Standard Digest</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">SHA-256</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Isolation</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">Write-Block</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">First Capture</p>
              <p className="mt-1 font-mono text-lg font-semibold text-slate-900 dark:text-white">Live RAM</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.cyberLab}
            alt="Digital forensics acquisition workstation with hardware write-blocker and NVMe drive"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="Hardware Write-Blocked Bitstream Acquisition"
            overlaySubtitle="Preserving original NVMe/SATA media with verifiable SHA-256 digests"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ACQUISITION_STEPS.map((step) => (
          <div
            key={step.phase}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
                {step.phase}
              </h2>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {step.summary}
              </p>
            </div>
            <p className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 font-mono text-xs text-cyan-700 dark:text-cyan-400">
              Output: {step.artifact}
            </p>
          </div>
        ))}
      </section>

      {/* Interactive Client-Side SHA-256 Hash & Evidence Log Generator */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
              01. Live SHA-256 Hash &amp; Evidence Log Generator
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Computes a genuine 256-bit SHA-256 digest locally inside your browser using the Web Crypto API.
            </p>
          </div>
          {hashLogs.length > 0 && (
            <button
              type="button"
              onClick={() => exportAsJson('mastermind_hash_ledger.json', hashLogs)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export Hash Ledger</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-4">
            <div>
              <label htmlFor="hash-exhibit" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Exhibit Identifier
              </label>
              <input
                id="hash-exhibit"
                type="text"
                value={exhibitLabel}
                onChange={(e) => setExhibitLabel(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-sm font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div>
              <label htmlFor="hash-payload" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                Simulated Artifact String (or choose a local file below)
              </label>
              <textarea
                id="hash-payload"
                rows={3}
                value={sampleText}
                onChange={(e) => {
                  setSelectedFileName(null);
                  setSampleText(e.target.value);
                }}
                className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <label className="cursor-pointer rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
                <span>Hash Local File (Client-Side)</span>
                <input type="file" onChange={handleFileUpload} className="sr-only" />
              </label>
              {selectedFileName && (
                <button
                  type="button"
                  onClick={() => setSelectedFileName(null)}
                  className="text-xs text-slate-500 underline"
                >
                  Clear file ({selectedFileName})
                </button>
              )}
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5">
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Computed SHA-256 Digest (Hexadecimal)
              </p>
              <p className="mt-2 break-all rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-3 font-mono text-xs text-cyan-700 dark:text-cyan-400 select-all">
                {liveHash || 'Computing...'}
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400 font-mono">
                Source: {selectedFileName ? `${selectedFileName} (${selectedFileBytes} B)` : 'In-memory text buffer'}
              </p>
            </div>

            <button
              type="button"
              onClick={handleAppendLog}
              className="mt-4 w-full rounded-lg bg-cyan-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-cyan-800 transition-colors"
            >
              Record Digest to Evidence Log
            </button>
          </div>
        </div>

        {hashLogs.length > 0 && (
          <div className="overflow-x-auto pt-2">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                  <th className="py-2 pr-4 font-semibold">Timestamp (UTC)</th>
                  <th className="py-2 px-4 font-semibold">Exhibit</th>
                  <th className="py-2 px-4 font-semibold">Bytes</th>
                  <th className="py-2 pl-4 font-semibold">SHA-256 Digest</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                {hashLogs.map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 pr-4 font-mono text-slate-500 whitespace-nowrap">
                      {log.capturedUtc}
                    </td>
                    <td className="py-2.5 px-4 font-mono font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                      {log.exhibitLabel}
                    </td>
                    <td className="py-2.5 px-4 font-mono text-slate-600 dark:text-slate-400">
                      {log.byteLength}
                    </td>
                    <td className="py-2.5 pl-4 font-mono text-cyan-700 dark:text-cyan-400 break-all">
                      {log.sha256}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
