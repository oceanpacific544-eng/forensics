import { FormEvent, useState } from 'react';
import { CUSTODY_PROTOCOLS } from '../../data/biologyData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';

interface CustodyRow {
  id: string;
  itemCode: string;
  action: string;
  custodian: string;
  storageCondition: string;
  timestampUtc: string;
}

const INITIAL_CUSTODY_LOG: CustodyRow[] = [
  {
    id: 'c-1',
    itemCode: 'BIO-EXH-07A',
    action: 'Collected & Air-Dried (Inner Latch Swab)',
    custodian: 'Forensic Specialist K. Patel',
    storageCondition: '21 °C Desiccated Paper Bindle',
    timestampUtc: '2026-04-17T06:12:00Z',
  },
  {
    id: 'c-2',
    itemCode: 'BIO-EXH-07A',
    action: 'Vault Intake & Tamper Seal Verification',
    custodian: 'Evidence Custodian M. Brooks',
    storageCondition: '-20 °C Cold Vault Rack B2',
    timestampUtc: '2026-04-17T07:45:00Z',
  },
];

export function BioCustodyPage() {
  const [ledger, setLedger] = useState<CustodyRow[]>(INITIAL_CUSTODY_LOG);
  const [itemCode, setItemCode] = useState('BIO-EXH-07A');
  const [action, setAction] = useState('Transferred to Cleanroom Extraction Bench');
  const [custodian, setCustodian] = useState('Analyst D. Lin');
  const [storageCondition, setStorageCondition] = useState('4 °C Laminar Prep Fridge');

  const handleAddEntry = (e: FormEvent) => {
    e.preventDefault();
    if (!itemCode.trim() || !action.trim() || !custodian.trim()) return;
    setLedger((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        itemCode: itemCode.trim(),
        action: action.trim(),
        custodian: custodian.trim(),
        storageCondition: storageCondition.trim() || 'Ambient Controlled',
        timestampUtc: new Date().toISOString(),
      },
    ]);
  };

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Biological Forensics · Module 2 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Chain of Custody &amp; Contamination Prevention
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Biological trace DNA degrades rapidly under moisture, heat, and bacterial growth while exogenous epithelial transfer can mask true profiles. Strict drying, substrate separation, and unbroken custody logging safeguard evidentiary reliability.
            </p>
          </div>
          <div className="mt-6 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-4 text-xs text-slate-600 dark:text-slate-300">
            Staff Elimination Database Check: All laboratory personnel profiles are screened against trace low-template results to exclude accidental bench transfer.
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.orgVault}
            alt="Biological cold-storage repository and tamper-evident evidence archive"
            aspect="auto"
            className="h-full min-h-[240px]"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {CUSTODY_PROTOCOLS.map((p) => (
          <div
            key={p.step}
            className="rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-4 flex flex-col justify-between"
          >
            <div>
              <h2 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                {p.step}
              </h2>
              <p className="mt-2 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                {p.detail}
              </p>
            </div>
            <p className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-800 font-mono text-[11px] text-emerald-700 dark:text-emerald-400">
              {p.metric}
            </p>
          </div>
        ))}
      </section>

      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            01. Simulated Chain-of-Custody Transfer Ledger
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Append a simulated custody transfer event to observe chronological audit logging.
          </p>
        </div>

        <form onSubmit={handleAddEntry} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            type="text"
            value={itemCode}
            onChange={(e) => setItemCode(e.target.value)}
            aria-label="Exhibit Code"
            placeholder="Exhibit ID"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs font-mono text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={action}
            onChange={(e) => setAction(e.target.value)}
            aria-label="Transfer Action"
            placeholder="Action"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={custodian}
            onChange={(e) => setCustodian(e.target.value)}
            aria-label="Custodian"
            placeholder="Custodian"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
          />
          <input
            type="text"
            value={storageCondition}
            onChange={(e) => setStorageCondition(e.target.value)}
            aria-label="Storage Condition"
            placeholder="Storage Temp"
            className="rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-white"
          />
          <button
            type="submit"
            className="rounded-lg bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800 transition-colors"
          >
            Log Transfer
          </button>
        </form>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400">
                <th className="py-2.5 pr-4 font-semibold">UTC Timestamp</th>
                <th className="py-2.5 px-4 font-semibold">Exhibit ID</th>
                <th className="py-2.5 px-4 font-semibold">Custody Action</th>
                <th className="py-2.5 px-4 font-semibold">Custodian</th>
                <th className="py-2.5 pl-4 font-semibold">Environment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {ledger.map((row) => (
                <tr key={row.id}>
                  <td className="py-3 pr-4 font-mono text-slate-600 dark:text-slate-400 whitespace-nowrap">
                    {row.timestampUtc}
                  </td>
                  <td className="py-3 px-4 font-mono font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                    {row.itemCode}
                  </td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.action}</td>
                  <td className="py-3 px-4 text-slate-700 dark:text-slate-300">{row.custodian}</td>
                  <td className="py-3 pl-4 font-mono text-emerald-700 dark:text-emerald-400">
                    {row.storageCondition}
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
