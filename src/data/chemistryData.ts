import { InstrumentProfile } from '../types/forensics';

export const CHEMICAL_EVIDENCE_CATEGORIES = [
  {
    id: 'toxicology',
    title: 'Post-Mortem & Clinical Toxicology',
    samples: 'Whole blood, vitreous humor, urine, hair segments, gastric contents',
    workflow: 'Protein precipitation or Solid-Phase Extraction (SPE) followed by LC-MS/MS targeted MRM screening and quantitative calibration.',
    objective: 'Identify therapeutic, abused, or toxic compounds and distinguish antemortem dosing from post-mortem redistribution.',
  },
  {
    id: 'controlled',
    title: 'Seized & Controlled Substances',
    samples: 'Powders, tablets, crystalline residues, blotter substrates, plant material',
    workflow: 'Colorimetric spot screen -> FTIR ATR solid-state scan -> GC-MS electron-ionization library matching.',
    objective: 'Establish definitive chemical structure, polymorph form, and cutting-agent excipients.',
  },
  {
    id: 'arson',
    title: 'Fire Debris & Ignitable Liquids',
    samples: 'Charred carpet, wood flooring, soil inside sealed lined paint cans',
    workflow: 'Passive headspace concentration on activated charcoal strip (ASTM E1412) -> CS₂ elution -> GC-MS extracted-ion profiling.',
    objective: 'Differentiate petroleum distillates (gasoline, kerosene) from pyrolysis products of synthetic polymers.',
  },
  {
    id: 'explosives',
    title: 'Post-Blast & Energetic Residues',
    samples: 'Swabs of metallic fragments, soil extracts, soot particulates',
    workflow: 'Aqueous/organic split extraction -> Ion Chromatography (inorganic nitrates/chlorates) & LC-MS/MS (organic nitroaromatics).',
    objective: 'Detect trace energetic formulations (TNT, RDX, PETN, black powder oxidizers) after detonation.',
  },
  {
    id: 'trace-materials',
    title: 'Paint, Ink, Glass & Polymer Trace',
    samples: 'Automotive multi-layer paint chips, questioned document inks, micro-fibers, window shards',
    workflow: 'Stereomicroscopy -> Micro-FTIR / Raman spectroscopy -> Pyrolysis-GC-MS (binder/polymer) or LA-ICP-MS (glass elemental ratio).',
    objective: 'Compare layered chemical composition and refractive index against known manufacturer reference databases.',
  },
];

export const INSTRUMENT_PROFILES: InstrumentProfile[] = [
  {
    id: 'gc-ms',
    name: 'GC-MS',
    fullName: 'Gas Chromatography – Mass Spectrometry',
    xAxisLabel: 'Retention Time (min)',
    yAxisLabel: 'Total Ion Abundance (%)',
    xMin: 2,
    xMax: 16,
    sampleTitle: 'Simulated Headspace Extract — Class 2 Medium Petroleum Distillate',
    analyteSummary: 'Separates volatile organic components by boiling point and polarity, then fragments molecules at 70 eV for mass-spectral matching.',
    points: [
      { x: 2.0, y: 4 },
      { x: 3.1, y: 7 },
      { x: 3.8, y: 68, label: 'Toluene (m/z 91)' },
      { x: 4.5, y: 12 },
      { x: 5.4, y: 84, label: 'm/p-Xylene (m/z 91, 106)' },
      { x: 6.2, y: 49, label: 'o-Xylene' },
      { x: 7.0, y: 11 },
      { x: 7.9, y: 92, label: '1,2,4-Trimethylbenzene' },
      { x: 8.8, y: 54, label: 'n-Decane (C10)' },
      { x: 9.7, y: 18 },
      { x: 10.6, y: 73, label: 'n-Undecane (C11)' },
      { x: 11.8, y: 41, label: 'Naphthalene' },
      { x: 13.0, y: 62, label: 'n-Dodecane (C12)' },
      { x: 14.5, y: 15 },
      { x: 16.0, y: 6 },
    ],
    highlights: [
      { x: 3.8, label: 'Toluene (3.8 min)', interpretation: 'Aromatic marker ion m/z 91 tropylium cation; common solvent/gasoline constituent.' },
      { x: 7.9, label: '1,2,4-Trimethylbenzene (7.9 min)', interpretation: 'Key C3-alkylbenzene signature distinguishing petroleum accelerant from wood pyrolysis.' },
      { x: 11.8, label: 'Naphthalene (11.8 min)', interpretation: 'Bicyclic aromatic ion m/z 128; persists in weathered fire-debris matrices.' },
    ],
  },
  {
    id: 'ftir',
    name: 'FTIR',
    fullName: 'Fourier-Transform Infrared Spectroscopy (ATR)',
    xAxisLabel: 'Wavenumber (cm⁻¹)',
    yAxisLabel: 'Absorbance Intensity (%)',
    xMin: 600,
    xMax: 3600,
    sampleTitle: 'Simulated ATR-FTIR Spectrum — Alkyd Automotive Clearcoat Resin',
    analyteSummary: 'Non-destructive measurement of molecular bond stretching and bending vibrations without consuming or dissolving micro-samples.',
    points: [
      { x: 600, y: 14 },
      { x: 730, y: 76, label: 'C-H aromatic out-of-plane' },
      { x: 950, y: 20 },
      { x: 1120, y: 68, label: 'C-O-C ester stretch' },
      { x: 1265, y: 89, label: 'Phthalate C-O band' },
      { x: 1450, y: 44, label: 'CH₂ bending' },
      { x: 1598, y: 38, label: 'Aromatic ring C=C' },
      { x: 1725, y: 96, label: 'Carbonyl C=O stretch' },
      { x: 2100, y: 6 },
      { x: 2850, y: 42 },
      { x: 2930, y: 64, label: 'Aliphatic C-H stretch' },
      { x: 3250, y: 18 },
      { x: 3440, y: 31, label: 'O-H hydroxyl envelope' },
      { x: 3600, y: 8 },
    ],
    highlights: [
      { x: 1725, label: '1725 cm⁻¹ (Carbonyl C=O)', interpretation: 'Intense sharp band diagnostic of ester carbonyl groups in alkyd/acrylic binders.' },
      { x: 1265, label: '1265 cm⁻¹ (Ester C-O)', interpretation: 'Paired with 1120 cm⁻¹ and 730 cm⁻¹ aromatic band, confirms ortho-phthalate alkyd resin.' },
      { x: 2930, label: '2930 cm⁻¹ (Aliphatic C-H)', interpretation: 'Asymmetric methylene stretching from fatty-acid modifier chains.' },
    ],
  },
  {
    id: 'lc-ms',
    name: 'LC-MS/MS',
    fullName: 'Liquid Chromatography – Tandem Mass Spectrometry',
    xAxisLabel: 'Retention Time (min)',
    yAxisLabel: 'MRM Transition Signal (%)',
    xMin: 1,
    xMax: 10,
    sampleTitle: 'Simulated Targeted Toxicology Panel — Blood Extract (Deuterated IS)',
    analyteSummary: 'Separates non-volatile, thermally labile drugs and metabolites in liquid phase, confirming identity via two precursor-to-product ion transitions.',
    points: [
      { x: 1.0, y: 3 },
      { x: 2.2, y: 48, label: 'Benzoylecgonine (m/z 290 -> 168)' },
      { x: 3.1, y: 9 },
      { x: 4.3, y: 85, label: 'Alprazolam-d5 IS (m/z 314 -> 286)' },
      { x: 4.4, y: 78, label: 'Alprazolam (m/z 309 -> 281)' },
      { x: 5.5, y: 10 },
      { x: 6.8, y: 63, label: 'Diazepam (m/z 285 -> 193)' },
      { x: 8.1, y: 52, label: 'Nordiazepam (m/z 271 -> 140)' },
      { x: 9.2, y: 8 },
      { x: 10.0, y: 4 },
    ],
    highlights: [
      { x: 2.2, label: 'Benzoylecgonine (2.2 min)', interpretation: 'Polar primary metabolite captured cleanly without chemical derivatization.' },
      { x: 4.3, label: 'Deuterated Internal Standard (4.3 min)', interpretation: 'Co-eluting d5-labeled standard corrects for matrix ion suppression.' },
      { x: 6.8, label: 'Diazepam (6.8 min)', interpretation: 'Quantifier/qualifier ion ratio within +/- 15% tolerance of certified reference standard.' },
    ],
  },
  {
    id: 'raman',
    name: 'Raman',
    fullName: 'Confocal Raman Spectroscopy (785 nm)',
    xAxisLabel: 'Raman Shift (cm⁻¹)',
    yAxisLabel: 'Scattered Intensity (a.u.)',
    xMin: 300,
    xMax: 1800,
    sampleTitle: 'Simulated Non-Destructive Raman Scan — Sealed Vial Screening',
    analyteSummary: 'Measures inelastic laser scattering through clear glass or polymer evidence bags without opening sealed packaging.',
    points: [
      { x: 300, y: 10 },
      { x: 480, y: 34, label: 'Skeletal ring mode' },
      { x: 620, y: 41 },
      { x: 790, y: 22 },
      { x: 1002, y: 95, label: 'Monosubstituted phenyl breathing' },
      { x: 1180, y: 29 },
      { x: 1365, y: 58, label: 'C-N / CH₂ wag' },
      { x: 1585, y: 69, label: 'Aromatic quadrant stretch' },
      { x: 1710, y: 18 },
      { x: 1800, y: 9 },
    ],
    highlights: [
      { x: 1002, label: '1002 cm⁻¹ (Phenyl Breathing)', interpretation: 'Sharp, unmistakable ring-breathing band ideal for rapid library screening.' },
      { x: 1585, label: '1585 cm⁻¹ (Ring Quadrant)', interpretation: 'Complements FTIR data because symmetric ring modes are Raman-active.' },
    ],
  },
];

export interface TechniqueMatchRule {
  evidenceMatrix: string;
  objective: string;
  recommendedPrimary: string;
  confirmatoryInstrument: string;
  samplePrep: string;
  limitations: string;
}

export const TECHNIQUE_MATCH_RULES: TechniqueMatchRule[] = [
  {
    evidenceMatrix: 'Unknown Powder / Tablet',
    objective: 'Non-destructive rapid ID & structure confirmation',
    recommendedPrimary: 'Raman (through sealed bag) + ATR-FTIR',
    confirmatoryInstrument: 'GC-MS (70 eV EI library match)',
    samplePrep: 'Homogenize micro-aliquot; dissolve 1 mg in methanol for GC-MS; maintain dry reserve.',
    limitations: 'Fluorescence may mask 785 nm Raman spectra in heavily dyed tablets; salt vs. freebase requires FTIR.',
  },
  {
    evidenceMatrix: 'Whole Blood / Biological Fluid',
    objective: 'Quantitative trace drug & metabolite assay',
    recommendedPrimary: 'LC-MS/MS (Multiple Reaction Monitoring)',
    confirmatoryInstrument: 'HPLC-DAD or High-Res Q-TOF MS',
    samplePrep: 'Spike deuterated internal standard, protein precipitation or mixed-mode SPE cleanup.',
    limitations: 'Post-mortem hemolysis causes ion suppression unless matrix-matched calibrators are used.',
  },
  {
    evidenceMatrix: 'Charred Fire Debris',
    objective: 'Ignitable liquid / accelerant residue profiling',
    recommendedPrimary: 'Passive Headspace Concentration + GC-MS',
    confirmatoryInstrument: 'Extracted Ion Chromatogram (EIC) pattern match (ASTM E1618)',
    samplePrep: 'Activated charcoal strip suspended at 65 °C for 16 h, eluted with carbon disulfide.',
    limitations: 'Background pyrolysis of carpet backing or adhesives can mimic aromatic peaks.',
  },
  {
    evidenceMatrix: 'Multi-Layer Paint Chip',
    objective: 'Binder polymer & pigment layer comparison',
    recommendedPrimary: 'Cross-sectional Stereomicroscopy + Micro-ATR-FTIR',
    confirmatoryInstrument: 'Pyrolysis-GC-MS & SEM-EDS (elemental pigments)',
    samplePrep: 'Mount in microtome or polish cross-section so each coat layer is probed independently.',
    limitations: 'FTIR struggles with inorganic extender pigments below 650 cm⁻¹; pair with SEM-EDS or Raman.',
  },
  {
    evidenceMatrix: 'Questioned Document Ink',
    objective: 'Non-destructive dye & formulation differentiation',
    recommendedPrimary: 'Video Spectral Comparator (UV-Vis-IR luminescence) + Micro-Raman',
    confirmatoryInstrument: 'HPLC-DAD / LC-MS micro-punch extract (when destructive sampling permitted)',
    samplePrep: 'Acquire optical spectra before any micro-plug extraction to preserve document integrity.',
    limitations: 'Paper brighteners fluoresce strongly under short-wavelength excitation.',
  },
];

export const LAB_SAFETY_MATRIX = [
  {
    hazard: 'Volatile Solvents (CS₂, Methanol, Hexane)',
    engineeringControl: 'Certified chemical fume hood (face velocity 100 fpm)',
    ppe: 'Nitrile/Viton chemical-resistant gloves, splash goggles, FR lab coat',
    protocol: 'Keep ignition sources clear; log waste in segregated halogenated/non-halogenated carboys.',
  },
  {
    hazard: 'Potent Unknown Powders & Synthetic Analogs',
    engineeringControl: 'HEPA-filtered powder containment enclosure',
    ppe: 'Double nitrile gloves, N95/P100 respirator during weighing, disposable sleeves',
    protocol: 'Never dry-sweep spills; wet-wipe and verify containment monitor before ungloving.',
  },
  {
    hazard: 'Laser Spectroscopy (785 nm / 532 nm Raman)',
    engineeringControl: 'Interlocked Class 1 sample enclosure',
    ppe: 'Wavelength-rated OD 5+ laser safety eyewear during open-beam alignment',
    protocol: 'Start at < 10% laser power to avoid igniting dark energetic or carbonaceous trace particles.',
  },
];
