export function ElectropherogramDiagram() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Simulated Capillary Electrophoresis Trace (FAM / VIC / NED Channels)
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Educational RFU baseline vs. fragment length (bp) · Analytical threshold 150 RFU
          </p>
        </div>
        <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400">
          ILS-500 Calibrated
        </span>
      </div>

      <svg
        viewBox="0 0 760 200"
        className="mt-4 w-full h-auto"
        role="img"
        aria-label="Simulated DNA capillary electrophoresis electropherogram"
      >
        <defs>
          <pattern id="bioGrid" width="38" height="25" patternUnits="userSpaceOnUse">
            <path
              d="M 38 0 L 0 0 0 25"
              fill="none"
              stroke="currentColor"
              className="text-slate-200 dark:text-slate-800"
              strokeWidth="0.7"
            />
          </pattern>
        </defs>
        <rect x="40" y="10" width="700" height="150" fill="url(#bioGrid)" />
        <line
          x1="40"
          y1="142"
          x2="740"
          y2="142"
          stroke="#94A3B8"
          strokeDasharray="4 4"
          strokeWidth="1"
        />
        <text x="46" y="138" fontSize="9" className="fill-slate-500 font-mono">
          150 RFU Threshold
        </text>
        <line x1="40" y1="160" x2="740" y2="160" stroke="#64748B" strokeWidth="1.2" />

        <path
          d="M 40 160 L 112 160 L 122 52 L 132 160 L 165 160 L 175 48 L 185 160 L 295 160 L 306 60 L 317 160 L 352 160 L 362 66 L 372 160 L 740 160"
          fill="none"
          stroke="#2563EB"
          strokeWidth="2"
        />
        <path
          d="M 40 160 L 420 160 L 430 44 L 440 160 L 468 160 L 478 55 L 488 160 L 570 160 L 580 72 L 590 160 L 620 160 L 630 68 L 640 160 L 740 160"
          fill="none"
          stroke="#10B981"
          strokeWidth="2"
        />
        <g className="fill-slate-700 dark:fill-slate-300 font-mono" fontSize="10" textAnchor="middle">
          <text x="148" y="34">D3S1358 (15, 17)</text>
          <text x="334" y="42">vWA (16, 18)</text>
          <text x="454" y="28">D8S1179 (13, 14)</text>
          <text x="605" y="54">D21S11 (29, 31.2)</text>
        </g>

        <g className="fill-slate-500 font-mono" fontSize="10" textAnchor="middle">
          <text x="40" y="182">100 bp</text>
          <text x="215" y="182">180 bp</text>
          <text x="390" y="182">260 bp</text>
          <text x="565" y="182">340 bp</text>
          <text x="735" y="182">420 bp</text>
        </g>
      </svg>
    </div>
  );
}

export function ChemicalWorkflowSchematic() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            GC-MS &amp; Vibrational Spectroscopy Signal Flow
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Sample injection · Capillary separation · 70 eV electron ionization · Mass analyzer
          </p>
        </div>
        <span className="font-mono text-xs text-amber-700 dark:text-amber-400">
          NIST / ASTM Pipeline
        </span>
      </div>

      <svg
        viewBox="0 0 760 150"
        className="mt-4 w-full h-auto"
        role="img"
        aria-label="GC-MS analytical instrumentation schematic"
      >
        {[
          { x: 20, title: '1. Inlet & Carrier', sub: 'He 1.2 mL/min · 250 °C' },
          { x: 205, title: '2. Capillary Column', sub: '30 m DB-5ms · Oven ramp' },
          { x: 390, title: '3. EI Ion Source', sub: '70 eV fragmentation' },
          { x: 575, title: '4. Quadrupole MS', sub: 'm/z 35–550 scan + QC' },
        ].map((box, idx) => (
          <g key={box.title}>
            <rect
              x={box.x}
              y="26"
              width="160"
              height="74"
              rx="6"
              className="fill-slate-50 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
              strokeWidth="1.2"
            />
            <text
              x={box.x + 12}
              y="54"
              fontSize="12"
              fontWeight="600"
              className="fill-slate-900 dark:fill-slate-100"
            >
              {box.title}
            </text>
            <text
              x={box.x + 12}
              y="76"
              fontSize="10"
              className="fill-slate-500 dark:fill-slate-400 font-mono"
            >
              {box.sub}
            </text>
            {idx < 3 && (
              <line
                x1={box.x + 160}
                y1="63"
                x2={box.x + 185}
                y2="63"
                stroke="#F59E0B"
                strokeWidth="2"
              />
            )}
          </g>
        ))}
        <text x="20" y="130" fontSize="10" className="fill-slate-500 dark:fill-slate-400 font-mono">
          Solvent Blank &rarr; Matrix Spike &rarr; Calibration Curve &rarr; Unknown Evidence Extract &rarr; Peer Review
        </text>
      </svg>
    </div>
  );
}

export function CalibrationCurveDiagram() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            5-Point Certified Standard Calibration Curve (1/x Weighted Regression)
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Internal standard area ratio vs. concentration (ng/mL) · Simulated linearity benchmark
          </p>
        </div>
        <span className="font-mono text-xs text-amber-700 dark:text-amber-400">
          R² = 0.9984
        </span>
      </div>

      <svg
        viewBox="0 0 760 190"
        className="mt-4 w-full h-auto"
        role="img"
        aria-label="Simulated analytical calibration curve"
      >
        <line x1="60" y1="20" x2="60" y2="155" stroke="#94A3B8" strokeWidth="1.2" />
        <line x1="60" y1="155" x2="720" y2="155" stroke="#94A3B8" strokeWidth="1.2" />
        {[45, 80, 118].map((y) => (
          <line
            key={y}
            x1="60"
            y1={y}
            x2="720"
            y2={y}
            className="stroke-slate-200 dark:stroke-slate-800"
            strokeWidth="0.8"
          />
        ))}
        <line x1="80" y1="148" x2="680" y2="30" stroke="#D97706" strokeWidth="2.2" />
        {[
          { x: 110, y: 142, label: '5 ng/mL' },
          { x: 210, y: 122, label: '15 ng/mL' },
          { x: 350, y: 95, label: '40 ng/mL' },
          { x: 510, y: 63, label: '70 ng/mL' },
          { x: 670, y: 32, label: '100 ng/mL' },
        ].map((pt) => (
          <g key={pt.label}>
            <circle cx={pt.x} cy={pt.y} r="5" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1.5" />
            <text
              x={pt.x}
              y={pt.y + 18}
              fontSize="10"
              textAnchor="middle"
              className="fill-slate-600 dark:fill-slate-400 font-mono"
            >
              {pt.label}
            </text>
          </g>
        ))}
        <text x="390" y="180" fontSize="10" textAnchor="middle" className="fill-slate-500 font-mono">
          Certified Reference Concentration (ng/mL)
        </text>
      </svg>
    </div>
  );
}

export function DiskStructureDiagram() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Storage Block Layout: Allocated Clusters, File Slack &amp; Unallocated Space
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Illustrating why logical file copies miss residual bytes inside cluster slack and deleted extents
          </p>
        </div>
        <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
          4096-Byte Cluster Geometry
        </span>
      </div>

      <svg
        viewBox="0 0 760 130"
        className="mt-4 w-full h-auto"
        role="img"
        aria-label="Disk cluster allocation and slack space diagram"
      >
        <rect x="20" y="25" width="210" height="52" rx="4" fill="#0891B2" fillOpacity="0.18" stroke="#0891B2" />
        <text x="32" y="48" fontSize="12" fontWeight="600" className="fill-slate-900 dark:fill-slate-100">
          Allocated File Data (2,640 B)
        </text>
        <text x="32" y="65" fontSize="10" className="fill-slate-600 dark:fill-slate-400 font-mono">
          Logical EOF boundary
        </text>

        <rect x="234" y="25" width="146" height="52" rx="4" fill="#F59E0B" fillOpacity="0.18" stroke="#F59E0B" />
        <text x="246" y="48" fontSize="12" fontWeight="600" className="fill-slate-900 dark:fill-slate-100">
          File Slack (1,456 B)
        </text>
        <text x="246" y="65" fontSize="10" className="fill-slate-600 dark:fill-slate-400 font-mono">
          Residual prior-cluster data
        </text>

        <rect x="384" y="25" width="356" height="52" rx="4" className="fill-slate-100 dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-700" strokeDasharray="4 3" />
        <text x="398" y="48" fontSize="12" fontWeight="600" className="fill-slate-900 dark:fill-slate-100">
          Unallocated Space (Carvable Deleted Blocks)
        </text>
        <text x="398" y="65" fontSize="10" className="fill-slate-500 dark:fill-slate-400 font-mono">
          Recoverable via file header/footer signatures until overwritten
        </text>

        <text x="20" y="106" fontSize="10" className="fill-slate-500 dark:fill-slate-400 font-mono">
          Physical Bitstream Acquisition (E01/DD) captures all three regions · Logical copy captures Allocated Data only
        </text>
      </svg>
    </div>
  );
}

export function OrderOfVolatilityDiagram() {
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B0E17] p-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
        <div>
          <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            RFC 3227 Order of Volatility Acquisition Hierarchy
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Acquire most ephemeral digital state first before imaging non-volatile storage
          </p>
        </div>
        <span className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
          Triage Sequence
        </span>
      </div>

      <svg
        viewBox="0 0 760 120"
        className="mt-4 w-full h-auto"
        role="img"
        aria-label="RFC 3227 Order of Volatility acquisition stages"
      >
        {[
          { x: 16, w: 132, title: '1. Registers & Cache', sub: 'Nanoseconds' },
          { x: 164, w: 140, title: '2. Live RAM & Sockets', sub: 'Volatile memory' },
          { x: 320, w: 140, title: '3. Running Processes', sub: 'Kernel /proc state' },
          { x: 476, w: 136, title: '4. NVMe / SSD Image', sub: 'Write-blocked E01' },
          { x: 628, w: 116, title: '5. Archival Logs', sub: 'Cloud & backups' },
        ].map((step, idx) => (
          <g key={step.title}>
            <rect
              x={step.x}
              y="22"
              width={step.w}
              height="66"
              rx="6"
              className="fill-slate-50 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700"
              strokeWidth="1.2"
            />
            <text
              x={step.x + 10}
              y="48"
              fontSize="11"
              fontWeight="600"
              className="fill-slate-900 dark:fill-slate-100"
            >
              {step.title}
            </text>
            <text
              x={step.x + 10}
              y="68"
              fontSize="10"
              className="fill-cyan-700 dark:fill-cyan-400 font-mono"
            >
              {step.sub}
            </text>
            {idx < 4 && (
              <line
                x1={step.x + step.w}
                y1="55"
                x2={step.x + step.w + 16}
                y2="55"
                stroke="#0891B2"
                strokeWidth="2"
              />
            )}
          </g>
        ))}
      </svg>
    </div>
  );
}
