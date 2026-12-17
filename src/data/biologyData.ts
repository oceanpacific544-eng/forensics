import { StrLocusReading } from '../types/forensics';

export interface BiologicalEvidenceType {
  id: string;
  name: string;
  matrix: string;
  collectionMethod: string;
  packaging: string;
  primaryAnalysis: string;
  contaminationRisk: 'High' | 'Moderate' | 'Critical';
}

export const BIOLOGICAL_EVIDENCE_TYPES: BiologicalEvidenceType[] = [
  {
    id: 'blood',
    name: 'Liquid or Dried Blood',
    matrix: 'Cellular / Hematological',
    collectionMethod: 'Sterile cotton swab moistened with nuclease-free water; air-dry completely before sealing.',
    packaging: 'Breathable paper bindle or cardboard swab box; never airtight plastic while damp.',
    primaryAnalysis: 'Presumptive Kastle-Meyer, human-specific immunochromatography, autosomal STR profiling.',
    contaminationRisk: 'High',
  },
  {
    id: 'saliva',
    name: 'Saliva & Buccal Epithelial Cells',
    matrix: 'Mucosal Secretion',
    collectionMethod: 'Double-swab technique (wet swab followed by dry swab) on rims, envelopes, or skin.',
    packaging: 'Individually vented swab cartons with tamper-evident barcode seal.',
    primaryAnalysis: 'Phadebas alpha-amylase assay, RSID-Saliva confirmation, STR DNA extraction.',
    contaminationRisk: 'High',
  },
  {
    id: 'hair',
    name: 'Hair Shafts & Follicular Roots',
    matrix: 'Keratinized Tissue / Root Sheath',
    collectionMethod: 'Sterile Teflon-tipped forceps; preserve root tag intact without crushing.',
    packaging: 'Folded druggist paper packet inside a rigid outer envelope.',
    primaryAnalysis: 'Microscopic comparison; nuclear STR if anagen root present, mtDNA sequencing if telogen/rootless.',
    contaminationRisk: 'Moderate',
  },
  {
    id: 'touch-dna',
    name: 'Touch / Trace Epithelial DNA',
    matrix: 'Low-Template Cellular Residue',
    collectionMethod: 'Micro-moistened flocked swab or adhesive tape lift over high-contact surfaces.',
    packaging: 'DNA-free sterile tube with desiccant sleeve; process in dedicated low-copy cleanroom.',
    primaryAnalysis: 'Concentrated silica extraction, qPCR inhibitor check, enhanced-sensitivity STR / NGS.',
    contaminationRisk: 'Critical',
  },
  {
    id: 'tissue',
    name: 'Soft Tissue & Physiological Fluids',
    matrix: 'Organ / Semen / Cellular Matrix',
    collectionMethod: 'Sterile scalpel excision or sterile pipette aspiration into nuclease-free cryovials.',
    packaging: 'Frozen at -20 °C or -80 °C with temperature-monitored cold-chain log.',
    primaryAnalysis: 'Differential lysis (if mixed), histological verification, autosomal & Y-STR profiling.',
    contaminationRisk: 'High',
  },
  {
    id: 'botanical-entomology',
    name: 'Botanical & Entomological Traces',
    matrix: 'Pollen, Leaf Fragments, Larvae',
    collectionMethod: 'Separate representative specimens into dry paper (botanical) or ethanol/live-rearing vials (larvae).',
    packaging: 'Rigid specimen containers with ambient microclimate log (temperature & humidity).',
    primaryAnalysis: 'Palynology microscopy, plant DNA barcoding (rbcL/matK), species & PMI degree-hour modeling.',
    contaminationRisk: 'Moderate',
  },
];

export const CUSTODY_PROTOCOLS = [
  {
    step: '01. Scene Isolation & PPE Barrier',
    detail: 'Don double nitrile gloves, surgical mask, hair net, and Tyvek suit prior to approach. Change outer gloves between every distinct evidence item.',
    metric: 'Zero cross-transfer',
  },
  {
    step: '02. In-Situ Photography & Spatial Scale',
    detail: 'Capture overall, mid-range, and macro calibrated-scale images before touching or swabbing biological stains.',
    metric: '1:1 metric scale',
  },
  {
    step: '03. Breathable Drying & Substrate Separation',
    detail: 'Air-dry moist swabs in a laminar flow drying cabinet to halt microbial nuclease degradation before sealing in paper.',
    metric: '< 15% relative humidity',
  },
  {
    step: '04. Tamper-Evident Sealing & Ledger Hash',
    detail: 'Apply initialed evidence tape across container seams and log collector ID, UTC timestamp, and storage temperature.',
    metric: 'Unbroken signature trail',
  },
  {
    step: '05. Controlled Cold-Chain Vaulting',
    detail: 'Store dried swabs at room temperature with desiccant or freeze wet/liquid biological specimens at -20 °C to -80 °C.',
    metric: '-20 °C / -80 °C verified',
  },
];

export const DNA_WORKFLOW_STAGES = [
  {
    stage: '01. Lysis & Extraction',
    summary: 'Cell membranes and nuclear proteins are disrupted using Proteinase K and chaotropic salts, binding DNA onto silica columns or magnetic beads while washing away heme and soil inhibitors.',
    qcCheck: 'Extraction reagent blank verified negative.',
  },
  {
    stage: '02. qPCR Quantitation',
    summary: 'Real-time PCR measures total human autosomal DNA, Y-chromosomal male DNA ratio, and an Internal Positive Control (IPC) to detect degradation or chemical PCR inhibition.',
    qcCheck: 'Standard curve R² >= 0.990.',
  },
  {
    stage: '03. Multiplex PCR / STR Amplification',
    summary: 'Fluorescently labeled primers amplify 20+ CODIS core Short Tandem Repeat loci simultaneously across 28–30 thermal cycles, producing size-distinguishable amplicons.',
    qcCheck: 'Positive 2800M control & negative amplification blank.',
  },
  {
    stage: '04. Capillary Electrophoresis & NGS',
    summary: 'Amplicons migrate through polymer-filled capillaries by size while a laser records Relative Fluorescence Units (RFU); Massively Parallel Sequencing (NGS) resolves isoalleles and SNPs.',
    qcCheck: 'Internal Lane Standard (ILS) sizing +/- 0.5 bp.',
  },
  {
    stage: '05. Mixture, Kinship & Likelihood Ratio',
    summary: 'Analysts evaluate peak-height ratios, stutter artifacts, and dropout thresholds using probabilistic genotyping to calculate Likelihood Ratios (LR) rather than subjective certainty.',
    qcCheck: 'Independent technical & administrative peer review.',
  },
];

export const SIMULATED_STR_LOCI: StrLocusReading[] = [
  { locus: 'D3S1358', chromosome: '3p21.31', evidenceAlleles: [15, 17], referenceAlleles: [15, 17], rfuPeak: 3420, notes: 'Balanced heterozygous peak pair (ratio 0.94).' },
  { locus: 'vWA', chromosome: '12p13.31', evidenceAlleles: [16, 18], referenceAlleles: [16, 18], rfuPeak: 2980, notes: 'Concordant repeat units; minor -4 bp stutter < 7%.' },
  { locus: 'D16S539', chromosome: '16q24.1', evidenceAlleles: [11, 13], referenceAlleles: [11, 13], rfuPeak: 3150, notes: 'Clear baseline resolution above analytical threshold (150 RFU).' },
  { locus: 'CSF1PO', chromosome: '5q33.1', evidenceAlleles: [10, 12], referenceAlleles: [10, 12], rfuPeak: 2610, notes: 'Concordant single-source autosomal alleles.' },
  { locus: 'TPOX', chromosome: '2p25.3', evidenceAlleles: [8, 11], referenceAlleles: [8, 11], rfuPeak: 2890, notes: 'Full concordance across both alleles.' },
  { locus: 'D8S1179', chromosome: '8q24.13', evidenceAlleles: [13, 14], referenceAlleles: [13, 14], rfuPeak: 3340, notes: 'Adjacent alleles separated with zero spectral pull-up.' },
  { locus: 'D21S11', chromosome: '21q21.1', evidenceAlleles: [29, 31.2], referenceAlleles: [29, 31.2], rfuPeak: 2475, notes: 'Microvariant .2 allele confirmed by allelic ladder.' },
  { locus: 'FGA', chromosome: '4q31.3', evidenceAlleles: [21, 24], referenceAlleles: [21, 24], rfuPeak: 2210, notes: 'Longer amplicon shows expected mild degradation slope.' },
  { locus: 'AMEL', chromosome: 'X / Y', evidenceAlleles: [1, 2], referenceAlleles: [1, 2], rfuPeak: 4110, notes: '1 = X, 2 = Y marker indicating male biological contributor.' },
];

export const SEROLOGY_TESTS = [
  {
    fluid: 'Blood',
    presumptive: 'Kastle-Meyer (phenolphthalein) / Luminol chemiluminescence',
    confirmatory: 'ABAcard HemaTrace (anti-human hemoglobin) / Raman spectroscopy',
    limitation: 'Oxidants, rust, and plant peroxidases can cause false positives on presumptive screens.',
  },
  {
    fluid: 'Semen',
    presumptive: 'Alternate Light Source (ALS 450 nm) + Acid Phosphatase (AP) spot test',
    confirmatory: 'Christmas Tree histological stain (spermatozoa) / RSID-Semen (semenogelin)',
    limitation: 'Vasectomized donors lack spermatozoa but remain positive for semenogelin protein.',
  },
  {
    fluid: 'Saliva',
    presumptive: 'Phadebas paper dye-release assay for alpha-amylase',
    confirmatory: 'RSID-Saliva lateral flow immunochromatography (human salivary amylase)',
    limitation: 'Pancreatic amylase or microbial activity may trigger weak cross-reactivity on presumptive screens.',
  },
];
