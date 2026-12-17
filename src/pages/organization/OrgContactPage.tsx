import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, MapPin } from 'lucide-react';
import { ORGANIZATION_FAQS } from '../../data/caseSimulationData';

type RoutingDept = 'Biological' | 'Chemical' | 'Cyber' | 'Multi-Disciplinary';

export function OrgContactPage() {
  const [requesterName, setRequesterName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [department, setDepartment] = useState<RoutingDept>('Multi-Disciplinary');
  const [priority, setPriority] = useState<'Standard' | 'Expedited'>('Standard');
  const [summary, setSummary] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!requesterName.trim() || !email.trim() || !summary.trim()) {
      setErrorMsg('Please complete your name, contact email, and simulated case summary.');
      return;
    }
    setErrorMsg(null);
    const refId = `MM-INTAKE-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refId);
  };

  return (
    <div className="space-y-10">
      <section className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
        <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
          Organization · Page 3 of 3
        </p>
        <h1 className="mt-2 font-display text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
          Contact &amp; Case Intake Portal
        </h1>
        <p className="mt-3 max-w-3xl text-base text-slate-600 dark:text-slate-300 leading-relaxed">
          Demonstrate how an incoming analytical inquiry is routed to MASTERMIND’s Biological, Chemical, Cyber, or Multi-Disciplinary triage desk. Form submissions generate a local confirmation reference without transmitting external data.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Intake Form */}
        <section className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 sm:p-8">
          <h2 className="font-display text-xl font-semibold text-slate-900 dark:text-white">
            01. Simulated Case Intake &amp; Routing Form
          </h2>

          {submittedRef ? (
            <div className="mt-6 rounded-lg border border-emerald-600/30 bg-emerald-50/70 dark:bg-emerald-950/30 p-6 space-y-3">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-semibold">
                <CheckCircle2 className="h-5 w-5" />
                <span>Simulated Intake Logged: {submittedRef}</span>
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                Routed to <span className="font-semibold">{department} Forensics Triage</span> ({priority} queue) for{' '}
                <span className="font-semibold">{requesterName}</span>.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmittedRef(null);
                  setRequesterName('');
                  setOrganization('');
                  setEmail('');
                  setSummary('');
                }}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
              >
                Create Another Simulated Request
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="intake-name" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Investigator / Researcher Name
                  </label>
                  <input
                    id="intake-name"
                    type="text"
                    value={requesterName}
                    onChange={(e) => setRequesterName(e.target.value)}
                    placeholder="Dr. Alex Mercer"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="intake-org" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Institution / Agency (Optional)
                  </label>
                  <input
                    id="intake-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Regional Forensic Training Unit"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="intake-email" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Contact Email
                  </label>
                  <input
                    id="intake-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="analyst@institution.example"
                    className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label htmlFor="intake-priority" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                    Review Queue Priority
                  </label>
                  <select
                    id="intake-priority"
                    value={priority}
                    onChange={(e) => setPriority(e.target.value as 'Standard' | 'Expedited')}
                    className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="Standard">Standard Analytical Queue</option>
                    <option value="Expedited">Expedited Cold-Chain / Volatile Triage</option>
                  </select>
                </div>
              </div>

              <div>
                <p className="text-xs font-medium text-slate-600 dark:text-slate-400">
                  Department Routing
                </p>
                <div className="mt-2 grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {(['Biological', 'Chemical', 'Cyber', 'Multi-Disciplinary'] as RoutingDept[]).map(
                    (dept) => (
                      <button
                        key={dept}
                        type="button"
                        onClick={() => setDepartment(dept)}
                        className={`rounded-lg border px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                          department === dept
                            ? 'border-blue-600 bg-blue-600 text-white'
                            : 'border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900'
                        }`}
                      >
                        {dept}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="intake-summary" className="block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Evidence Matrix &amp; Analytical Objective (Simulated)
                </label>
                <textarea
                  id="intake-summary"
                  rows={4}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe sample types (e.g., dried swab, polymer flake, or write-blocked NVMe image) and requested analytical outputs..."
                  className="mt-1.5 w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {errorMsg && (
                <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{errorMsg}</p>
              )}

              <button
                type="submit"
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors"
              >
                Submit Simulated Intake
              </button>
            </form>
          )}
        </section>

        {/* Lab Hours, Location & FAQs */}
        <aside className="lg:col-span-5 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              02. Facility Hours &amp; Repository Desk
            </h2>
            <div className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <Clock className="h-4 w-4 shrink-0 text-slate-400 mt-1" />
              <div>
                <p className="font-medium text-slate-900 dark:text-white">
                  Monday – Friday · 07:30 – 19:00 Local
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  24/7 Cold-Chain &amp; Volatile Memory Triage Standby (Simulated Protocol)
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 text-sm text-slate-600 dark:text-slate-300">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400 mt-1" />
              <div>
                <p className="font-medium text-slate-900 dark:text-white">
                  MASTERMIND Forensic Sciences Complex
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Building B, Evidence Receiving Bay 4 · Educational Demonstration Facility
                </p>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-6 space-y-4">
            <h2 className="font-display text-lg font-semibold text-slate-900 dark:text-white">
              03. Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {ORGANIZATION_FAQS.map((faq) => (
                <div key={faq.q} className="border-t border-slate-200 dark:border-slate-800 pt-3 first:border-t-0 first:pt-0">
                  <p className="text-sm font-semibold text-slate-900 dark:text-white">{faq.q}</p>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
