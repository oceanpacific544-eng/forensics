export interface CaseStageFinding {
  id: string;
  department: 'Cyber Forensics' | 'Chemical Forensics' | 'Biological Forensics' | 'Unified Synthesis';
  route: string;
  leadUnit: string;
  evidenceItem: string;
  methodUsed: string;
  observedResult: string;
  confidenceNote: string;
}

export const SIMULATED_CASE_ID = 'MM-2026-0418-DEMO';

export const SIMULATED_CASE_STAGES: CaseStageFinding[] = [
  {
    id: 'stage-cyber',
    department: 'Cyber Forensics',
    route: '/cyber/triage-timeline',
    leadUnit: 'Digital Acquisition & Timeline Unit',
    evidenceItem: 'Item #C-01: Telemetry Workstation NVMe Image & Security.evtx',
    methodUsed: 'Hardware write-blocked E01 imaging, SHA-256 verification, EVTX & MACB correlation',
    observedResult: 'Identified unauthorized 02:29 UTC remote configuration edit altering Cold-Vault Bay 4 alarm thresholds and suppressing automated alerts.',
    confidenceNote: 'SHA-256 verified end-to-end; timestamps synchronized to NTP UTC reference.',
  },
  {
    id: 'stage-chem',
    department: 'Chemical Forensics',
    route: '/chemistry/instrumentation',
    leadUnit: 'Trace Polymer & Analytical Chemistry Unit',
    evidenceItem: 'Item #K-04: Adhesive residue & polymer smudge on Bay 4 tamper seal',
    methodUsed: 'Non-destructive ATR-FTIR spectroscopy + GC-MS solvent swab extract',
    observedResult: 'Detected cyanoacrylate ester adhesive re-application and residual isopropyl wipe signature inconsistent with factory tamper-evident seal adhesive.',
    confidenceNote: 'Confirmed against reference polymer library (match index 0.964) with negative solvent blank.',
  },
  {
    id: 'stage-bio',
    department: 'Biological Forensics',
    route: '/biology/dna-profiling',
    leadUnit: 'Trace DNA & Serology Unit',
    evidenceItem: 'Item #B-07: Double-swab touch epithelial sample from inner latch housing',
    methodUsed: 'Silica extraction, qPCR quantitation, 20-locus autosomal STR capillary electrophoresis',
    observedResult: 'Recovered single-source male autosomal STR profile (no laboratory staff elimination match); full concordance across 20 CODIS loci.',
    confidenceNote: 'Positive 2800M & negative reagent controls passed; Likelihood Ratio evaluated under peer review.',
  },
  {
    id: 'stage-synthesis',
    department: 'Unified Synthesis',
    route: '/departments',
    leadUnit: 'MASTERMIND Multidisciplinary Case Review Board',
    evidenceItem: 'Correlated Dossier (#C-01 + #K-04 + #B-07)',
    methodUsed: 'Cross-discipline temporal alignment & ISO 17025 peer audit',
    observedResult: 'Cyber telemetry tampering (02:29 UTC) preceded physical seal alteration (cyanoacrylate trace) and inner latch contact (STR profile), reconstructing a complete simulated breach sequence.',
    confidenceNote: 'Educational demonstration dataset only. Not affiliated with any real investigation.',
  },
];

export const ORGANIZATION_LEADERSHIP = [
  {
    name: 'Dr. Elena Rostova, Ph.D.',
    role: 'Director of Biological Forensics & DNA Quality',
    credentials: 'Molecular Genetics · ISO/IEC 17025 Technical Assessor',
    focus: 'Low-template STR mixture interpretation, contamination barrier validation, and forensic serology governance.',
  },
  {
    name: 'Dr. Marcus Vance, Ph.D.',
    role: 'Director of Chemical Forensics & Spectrometry',
    credentials: 'Analytical Chemistry · Mass Spectrometry & Trace Polymers',
    focus: 'GC-MS / LC-MS/MS method validation, reference standard traceability, and non-destructive ATR-FTIR trace analysis.',
  },
  {
    name: 'Nadia Okafor, M.Sc.',
    role: 'Director of Cyber Forensics & Digital Preservation',
    credentials: 'Computer Science · ISO/IEC 27037 Digital Evidence Lead',
    focus: 'Write-blocked acquisition, volatile memory forensics, cross-platform artifact correlation, and timeline integrity.',
  },
  {
    name: 'Dr. Julian Chen, M.D., J.D.',
    role: 'Chief Quality & Ethics Compliance Officer',
    credentials: 'Forensic Pathology · Laboratory Quality Systems',
    focus: 'Chain-of-custody auditing, blind proficiency testing, privacy safeguards, and unbiased courtroom-ready reporting.',
  },
];

export const ORGANIZATION_FAQS = [
  {
    q: 'Are the datasets, spectra, and case studies on MASTERMIND real?',
    a: 'No. All case dossiers, STR allele tables, chemical chromatograms, email headers, and hash logs on this platform are simulated, educational demonstrations designed to illustrate legitimate forensic science workflows.',
  },
  {
    q: 'How does MASTERMIND prevent cross-contamination across disciplines?',
    a: 'Digital storage media is imaged in electrostatic-safe acquisition bays before physical trace swabbing or chemical solvent extraction ever occurs, preserving electronic timestamps alongside biological and chemical traces.',
  },
  {
    q: 'What standards guide MASTERMIND laboratory workflows?',
    a: 'Our simulated governance framework models ISO/IEC 17025 (testing and calibration laboratories), ISO/IEC 27037 (digital evidence identification and preservation), and SWGDAM / ASTM E1618 analytical guidelines.',
  },
];
