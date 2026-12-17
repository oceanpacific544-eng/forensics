import { DepartmentId, PageRouteItem, SearchGlossaryItem } from '../types/forensics';

export const GENERATED_IMAGES = {
  heroLab: '/src/assets/images/hero_forensics_lab_1797518190735.jpg',
  bioLab: '/src/assets/images/bio_dna_laboratory_1797518190504.jpg',
  bioSequencer: '/src/assets/images/bio_dna_sequencer_1797518875537.jpg',
  bioSerology: '/src/assets/images/bio_serology_microscopy_1797518874339.jpg',
  chemLab: '/src/assets/images/chem_gcms_spectrometry_1797518189776.jpg',
  chemFtir: '/src/assets/images/chem_ftir_raman_1797518876845.jpg',
  chemToxPrep: '/src/assets/images/chem_toxicology_prep_1797518876199.jpg',
  cyberLab: '/src/assets/images/cyber_forensics_workstation_1797518191141.jpg',
  cyberSoc: '/src/assets/images/cyber_network_soc_1797518876096.jpg',
  cyberMobile: '/src/assets/images/cyber_mobile_chip_1797518876756.jpg',
  orgVault: '/src/assets/images/org_evidence_vault_1797518190211.jpg',
  caseDesk: '/src/assets/images/case_multidisciplinary_desk_1797518191146.jpg',
};

export interface DepartmentMeta {
  id: DepartmentId;
  label: string;
  shortLabel: string;
  accentText: string;
  accentBorder: string;
  accentBg: string;
  accentSolid: string;
  description: string;
  defaultPath: string;
}

export const DEPARTMENTS: Record<DepartmentId, DepartmentMeta> = {
  hub: {
    id: 'hub',
    label: 'Investigation Hub',
    shortLabel: 'Hub',
    accentText: 'text-blue-600 dark:text-blue-400',
    accentBorder: 'border-blue-600/30 dark:border-blue-400/30',
    accentBg: 'bg-blue-600/10 dark:bg-blue-400/10',
    accentSolid: 'bg-blue-600 text-white hover:bg-blue-700',
    description: 'Cross-disciplinary triage, global search, and unified case reconstruction.',
    defaultPath: '/',
  },
  organization: {
    id: 'organization',
    label: 'MASTERMIND Organization',
    shortLabel: 'Organization',
    accentText: 'text-slate-700 dark:text-slate-300',
    accentBorder: 'border-slate-400/40 dark:border-slate-600',
    accentBg: 'bg-slate-200/60 dark:bg-slate-800/70',
    accentSolid: 'bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900',
    description: 'Mission, accreditation standards, specialist leadership, and case intake.',
    defaultPath: '/organization/about',
  },
  biology: {
    id: 'biology',
    label: 'Biological Forensics',
    shortLabel: 'Biology',
    accentText: 'text-emerald-700 dark:text-emerald-400',
    accentBorder: 'border-emerald-600/30 dark:border-emerald-400/30',
    accentBg: 'bg-emerald-600/10 dark:bg-emerald-400/10',
    accentSolid: 'bg-emerald-700 text-white hover:bg-emerald-800',
    description: 'DNA profiling, serology, biological trace collection, and contamination control.',
    defaultPath: '/biology/evidence-collection',
  },
  chemistry: {
    id: 'chemistry',
    label: 'Chemical Forensics',
    shortLabel: 'Chemistry',
    accentText: 'text-amber-700 dark:text-amber-400',
    accentBorder: 'border-amber-600/30 dark:border-amber-400/30',
    accentBg: 'bg-amber-600/10 dark:bg-amber-400/10',
    accentSolid: 'bg-amber-700 text-white hover:bg-amber-800',
    description: 'Toxicology, trace spectroscopy, chromatography, and substance characterization.',
    defaultPath: '/chemistry/trace-toxicology',
  },
  cyber: {
    id: 'cyber',
    label: 'Cyber Forensics',
    shortLabel: 'Cyber',
    accentText: 'text-cyan-700 dark:text-cyan-400',
    accentBorder: 'border-cyan-600/30 dark:border-cyan-400/30',
    accentBg: 'bg-cyan-600/10 dark:bg-cyan-400/10',
    accentSolid: 'bg-cyan-700 text-white hover:bg-cyan-800',
    description: 'Disk imaging, volatile RAM analysis, OS artifacts, and timeline reconstruction.',
    defaultPath: '/cyber/acquisition-hashing',
  },
};

export const ALL_PAGES: PageRouteItem[] = [
  // Home & Hub (2)
  {
    path: '/',
    title: 'MASTERMIND Investigation Hub',
    shortTitle: 'Overview Hub',
    department: 'hub',
    summary: 'Central command hub for Biological, Chemical, and Cyber Forensics modules and workflows.',
    keywords: ['home', 'overview', 'hub', 'search', 'departments', 'mastermind'],
  },
  {
    path: '/departments',
    title: 'Department Workflows & Unified Case Simulation',
    shortTitle: 'Case Simulation',
    department: 'hub',
    summary: 'Side-by-side comparison of lab disciplines and interactive end-to-end simulated case reconstruction.',
    keywords: ['comparison', 'simulation', 'case study', 'export', 'dossier', 'end-to-end'],
  },

  // Organization (3)
  {
    path: '/organization/about',
    title: 'About MASTERMIND',
    shortTitle: 'About',
    department: 'organization',
    summary: 'Mission, interdisciplinary scientific methodology, ISO/IEC 17025 quality framework, and lab scope.',
    keywords: ['about', 'mission', 'vision', 'iso 17025', 'iso 27037', 'accreditation'],
  },
  {
    path: '/organization/team-standards',
    title: 'Leadership, Teams & Lab Standards',
    shortTitle: 'Teams & Standards',
    department: 'organization',
    summary: 'Unit directors, chain-of-custody governance, data privacy controls, and forensic ethics charter.',
    keywords: ['leadership', 'team', 'governance', 'privacy', 'ethics', 'chain of custody'],
  },
  {
    path: '/organization/contact',
    title: 'Contact & Case Intake Portal',
    shortTitle: 'Case Intake',
    department: 'organization',
    summary: 'Simulated inquiry and analytical routing portal across Biological, Chemical, and Cyber units.',
    keywords: ['contact', 'intake', 'routing', 'hours', 'faq', 'submission'],
  },

  // Biological Forensics (4)
  {
    path: '/biology/evidence-collection',
    title: 'Biological Evidence & Collection',
    shortTitle: 'Evidence & Collection',
    department: 'biology',
    summary: 'Blood, saliva, hair follicles, touch DNA, tissue, and botanical traces with an intake checklist.',
    keywords: ['blood', 'saliva', 'hair', 'touch dna', 'swab', 'botanical', 'entomology', 'checklist'],
  },
  {
    path: '/biology/chain-of-custody',
    title: 'Preservation & Contamination Control',
    shortTitle: 'Custody & Storage',
    department: 'biology',
    summary: 'Chain-of-custody logging, breathable drying protocols, cold-chain storage, and PPE barriers.',
    keywords: ['chain of custody', 'contamination', 'cold storage', 'drying', 'tamper seal', 'ppe'],
  },
  {
    path: '/biology/dna-profiling',
    title: 'DNA Profiling & STR Analysis',
    shortTitle: 'DNA & STR Profiler',
    department: 'biology',
    summary: 'Extraction, qPCR quantitation, STR amplification, capillary electrophoresis, and interactive allele simulator.',
    keywords: ['dna', 'str', 'pcr', 'electrophoresis', 'ngs', 'codis', 'kinship', 'mixture'],
  },
  {
    path: '/biology/serology-report',
    title: 'Serology, Anthropology & Report Builder',
    shortTitle: 'Serology & Reports',
    department: 'biology',
    summary: 'Presumptive and confirmatory body fluid screening, osteology/entomology overview, and report exporter.',
    keywords: ['serology', 'kastle-meyer', 'luminol', 'anthropology', 'entomology', 'report builder'],
  },

  // Chemical Forensics (4)
  {
    path: '/chemistry/trace-toxicology',
    title: 'Trace Evidence, Toxicology & Arson',
    shortTitle: 'Trace & Toxicology',
    department: 'chemistry',
    summary: 'Controlled substances, post-mortem toxicology, ignitable liquid residues, explosives, fibers, and paint.',
    keywords: ['toxicology', 'arson', 'accelerants', 'explosives', 'paint', 'ink', 'polymers', 'fibers'],
  },
  {
    path: '/chemistry/instrumentation',
    title: 'Analytical Instrumentation & Spectra Viewer',
    shortTitle: 'Instrumentation',
    department: 'chemistry',
    summary: 'GC-MS, LC-MS/MS, FTIR, Raman, HPLC, and UV-Vis with an interactive simulated spectrum inspector.',
    keywords: ['gc-ms', 'lc-ms', 'ftir', 'raman', 'hplc', 'uv-vis', 'chromatogram', 'spectrum'],
  },
  {
    path: '/chemistry/sample-prep-qc',
    title: 'Sample Prep, Calibration & Lab Safety',
    shortTitle: 'Prep, QC & Safety',
    department: 'chemistry',
    summary: 'Solid-phase extraction, calibration curves, blank controls, reference standards, and PPE safety matrix.',
    keywords: ['calibration', 'spe', 'extraction', 'quality control', 'blanks', 'ppe', 'fume hood'],
  },
  {
    path: '/chemistry/technique-matcher',
    title: 'Evidence-to-Technique Matcher',
    shortTitle: 'Technique Matcher',
    department: 'chemistry',
    summary: 'Interactive analytical decision matrix matching evidence matrices to validated chemical workflows.',
    keywords: ['matcher', 'workflow', 'selector', 'limitations', 'analytical matrix'],
  },

  // Cyber Forensics (4)
  {
    path: '/cyber/acquisition-hashing',
    title: 'Digital Acquisition & Cryptographic Hashing',
    shortTitle: 'Acquisition & Hash',
    department: 'cyber',
    summary: 'Write blockers, forensic imaging, RAM capture, and live client-side SHA-256 hash & evidence log generator.',
    keywords: ['write blocker', 'disk image', 'ram', 'sha-256', 'hash', 'e01', 'volatility'],
  },
  {
    path: '/cyber/os-filesystem',
    title: 'OS & File System Forensics',
    shortTitle: 'OS & File Systems',
    department: 'cyber',
    summary: 'Windows Registry/EVTX, macOS APFS/Unified Logs, Linux journald, file carving, slack space, and MACB timestamps.',
    keywords: ['windows', 'registry', 'evtx', 'apfs', 'linux', 'carving', 'slack space', 'macb'],
  },
  {
    path: '/cyber/network-cloud-mobile',
    title: 'Network, Cloud, Mobile & Email Forensics',
    shortTitle: 'Network & Cloud',
    department: 'cyber',
    summary: 'PCAP/NetFlow inspection, cloud audit logs, mobile extraction tiers, and email header authentication parser.',
    keywords: ['pcap', 'netflow', 'cloud', 'mobile', 'email header', 'spf', 'dkim', 'dmarc'],
  },
  {
    path: '/cyber/triage-timeline',
    title: 'Incident Triage & Timeline Reconstruction',
    shortTitle: 'Triage & Timeline',
    department: 'cyber',
    summary: 'Order of volatility, IOC correlation, and interactive incident super-timeline builder with export.',
    keywords: ['triage', 'timeline', 'ioc', 'incident response', 'reconstruction', 'export'],
  },
];

export const SEARCH_GLOSSARY: SearchGlossaryItem[] = [
  {
    id: 'term-str',
    term: 'Short Tandem Repeat (STR)',
    department: 'biology',
    category: 'DNA Profiling',
    definition: 'Polymorphic DNA regions of 2–6 base-pair repeating units used to differentiate individuals at standardized autosomal loci.',
    route: '/biology/dna-profiling',
  },
  {
    id: 'term-qpcr',
    term: 'Real-Time qPCR Quantitation',
    department: 'biology',
    category: 'DNA Workflow',
    definition: 'Assay measuring total human and male DNA concentration and detecting PCR inhibitors prior to STR amplification.',
    route: '/biology/dna-profiling',
  },
  {
    id: 'term-kastle',
    term: 'Kastle-Meyer Presumptive Assay',
    department: 'biology',
    category: 'Serology',
    definition: 'Phenolphthalein catalytic test screening for hemoglobin peroxidase activity; requires confirmatory testing to verify human blood.',
    route: '/biology/serology-report',
  },
  {
    id: 'term-pmi',
    term: 'Post-Mortem Interval (PMI) Entomology',
    department: 'biology',
    category: 'Entomology',
    definition: 'Estimation of minimum elapsed time since colonization using insect developmental stages and accumulated degree-hours.',
    route: '/biology/serology-report',
  },
  {
    id: 'term-gcms',
    term: 'GC-MS (Gas Chromatography–Mass Spectrometry)',
    department: 'chemistry',
    category: 'Instrumentation',
    definition: 'Separates volatile mixtures in a capillary column before ionizing fragments by mass-to-charge ratio for structural matching.',
    route: '/chemistry/instrumentation',
  },
  {
    id: 'term-ftir',
    term: 'FTIR (Fourier-Transform Infrared Spectroscopy)',
    department: 'chemistry',
    category: 'Instrumentation',
    definition: 'Non-destructive vibrational spectroscopy identifying covalent functional groups in polymers, paints, fibers, and powders.',
    route: '/chemistry/instrumentation',
  },
  {
    id: 'term-lcms',
    term: 'LC-MS/MS (Liquid Chromatography Tandem MS)',
    department: 'chemistry',
    category: 'Toxicology',
    definition: 'High-sensitivity separation and precursor-to-product ion confirmation for thermally labile drugs and metabolites.',
    route: '/chemistry/instrumentation',
  },
  {
    id: 'term-spe',
    term: 'Solid-Phase Extraction (SPE)',
    department: 'chemistry',
    category: 'Sample Prep',
    definition: 'Selective sorbent cleanup separating trace analytes from complex biological matrices prior to chromatographic injection.',
    route: '/chemistry/sample-prep-qc',
  },
  {
    id: 'term-sha256',
    term: 'SHA-256 Cryptographic Verification',
    department: 'cyber',
    category: 'Acquisition',
    definition: 'Deterministic 256-bit digest proving bit-for-bit mathematical equivalence between original media and forensic image copies.',
    route: '/cyber/acquisition-hashing',
  },
  {
    id: 'term-writeblocker',
    term: 'Hardware Write Blocker',
    department: 'cyber',
    category: 'Acquisition',
    definition: 'Physical bridge intercepting host write commands so storage media remains unaltered during acquisition.',
    route: '/cyber/acquisition-hashing',
  },
  {
    id: 'term-macb',
    term: 'MACB File System Timestamps',
    department: 'cyber',
    category: 'File Systems',
    definition: 'Modified, Accessed, MFT/Metadata Changed, and Born (Created) timestamps correlated across NTFS, APFS, and ext4.',
    route: '/cyber/os-filesystem',
  },
  {
    id: 'term-dmarc',
    term: 'SPF / DKIM / DMARC Alignment',
    department: 'cyber',
    category: 'Email Forensics',
    definition: 'Cryptographic and DNS-based sender verification standards inspected during phishing and spoofed-relay trace investigations.',
    route: '/cyber/network-cloud-mobile',
  },
];
