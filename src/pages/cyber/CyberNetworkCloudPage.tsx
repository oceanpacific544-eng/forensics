import { useMemo, useState } from 'react';
import { SIMULATED_EMAIL_HEADER } from '../../data/cyberData';
import { GENERATED_IMAGES } from '../../data/navigation';
import { MediaFrame } from '../../components/MediaFrame';

const DOMAIN_PILLARS = [
  {
    title: 'Network Packet & NetFlow Analysis',
    detail: 'Inspect PCAP session payloads and NetFlow 5-tuples (source/dest IP, port, byte volume, protocol) to isolate anomalous lateral transfers or unauthorized remote sessions.',
  },
  {
    title: 'Cloud Audit Trails & Identity Logs',
    detail: 'Correlate immutable IAM assume-role events, API token issuances, and storage bucket access logs synchronized to UTC across distributed cloud tenants.',
  },
  {
    title: 'Mobile Extraction Concepts',
    detail: 'Distinguish Logical Backup extraction, File-System acquisition, and Full Physical hardware dumps, documenting Faraday RF shielding to prevent remote wipe.',
  },
];

export function CyberNetworkCloudPage() {
  const [headerText, setHeaderText] = useState(SIMULATED_EMAIL_HEADER);

  const parsedHeader = useMemo(() => {
    const spfMatch = headerText.match(/spf=(pass|fail|softfail|neutral)/i);
    const dkimMatch = headerText.match(/dkim=(pass|fail|none)/i);
    const dmarcMatch = headerText.match(/dmarc=(pass|fail|none)/i);
    const fromMatch = headerText.match(/^From:\s*(.+)$/im);
    const replyMatch = headerText.match(/^Reply-To:\s*(.+)$/im);
    const ipMatch = headerText.match(/\[(\d{1,3}(?:\.\d{1,3}){3})\]/);

    return {
      spf: spfMatch ? spfMatch[1].toUpperCase() : 'UNKNOWN',
      dkim: dkimMatch ? dkimMatch[1].toUpperCase() : 'UNKNOWN',
      dmarc: dmarcMatch ? dmarcMatch[1].toUpperCase() : 'UNKNOWN',
      from: fromMatch ? fromMatch[1].trim() : 'Not present',
      replyTo: replyMatch ? replyMatch[1].trim() : 'Matches From',
      originIp: ipMatch ? ipMatch[1] : 'Not found',
    };
  }, [headerText]);

  return (
    <div className="space-y-10">
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <div>
            <p className="text-xs font-medium text-cyan-700 dark:text-cyan-400">
              Cyber Forensics · Module 3 of 4
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
              Network, Cloud, Mobile &amp; Email Header Forensics
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              Trace network session telemetry, cloud control-plane audit logs, mobile preservation tiers, and cryptographic email authentication headers used in defensive phishing triage.
            </p>
          </div>
          <div className="mt-6 grid grid-cols-3 gap-4 border-t border-slate-200 dark:border-slate-800 pt-5">
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">RF Isolation</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">Faraday Bag</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Email Auth</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">SPF / DKIM</p>
            </div>
            <div>
              <p className="text-xs text-slate-500 dark:text-slate-400">Network Log</p>
              <p className="mt-1 font-mono text-base font-semibold text-slate-900 dark:text-white">PCAP / Flow</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <MediaFrame
            src={GENERATED_IMAGES.cyberMobile}
            alt="Mobile digital forensics extraction dock with Faraday RF shielding bag"
            aspect="auto"
            className="h-full min-h-[260px]"
            overlayTitle="Mobile Extraction & RF Shielding"
            overlaySubtitle="Faraday isolation, logical/file-system acquisition, and cable verification"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {DOMAIN_PILLARS.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6"
          >
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              {item.title}
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {item.detail}
            </p>
          </div>
        ))}
      </section>

      {/* Interactive Email Header & Authentication Trace Inspector */}
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8 space-y-6">
        <div>
          <h2 className="font-display text-2xl font-semibold text-slate-900 dark:text-white">
            01. Interactive Email Header &amp; SPF/DKIM/DMARC Trace Inspector
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            Inspect or edit simulated RFC 5322 headers to verify sender domain alignment and reply-to mismatches.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7">
            <label htmlFor="email-header-raw" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Simulated Email Header Block
            </label>
            <textarea
              id="email-header-raw"
              rows={11}
              value={headerText}
              onChange={(e) => setHeaderText(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 font-mono text-xs text-slate-900 dark:text-slate-200 leading-relaxed"
            />
          </div>

          <div className="lg:col-span-5 space-y-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 p-5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Parsed Authentication Summary
            </p>

            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'SPF', val: parsedHeader.spf },
                { label: 'DKIM', val: parsedHeader.dkim },
                { label: 'DMARC', val: parsedHeader.dmarc },
              ].map((auth) => (
                <div
                  key={auth.label}
                  className="rounded-md border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-3"
                >
                  <p className="text-[11px] text-slate-500 dark:text-slate-400">{auth.label}</p>
                  <p
                    className={`mt-1 font-mono text-sm font-bold ${
                      auth.val === 'PASS'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : 'text-rose-600 dark:text-rose-400'
                    }`}
                  >
                    {auth.val}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-2.5 pt-2 text-xs">
              <div>
                <p className="text-slate-500 dark:text-slate-400">Display From Header</p>
                <p className="font-mono text-slate-900 dark:text-white break-all">{parsedHeader.from}</p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Reply-To Divergence</p>
                <p className="font-mono text-amber-700 dark:text-amber-400 break-all">
                  {parsedHeader.replyTo}
                </p>
              </div>
              <div>
                <p className="text-slate-500 dark:text-slate-400">Originating Relay IP</p>
                <p className="font-mono text-slate-900 dark:text-white">{parsedHeader.originIp}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
