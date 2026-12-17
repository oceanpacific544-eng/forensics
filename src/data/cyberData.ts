import { TimelineEvent } from '../types/forensics';

export const ACQUISITION_STEPS = [
  {
    phase: '01. Volatile Memory Capture (Live)',
    summary: 'Acquire physical RAM before powering down a running host so decrypted keys, active network sockets, and memory-only processes are preserved.',
    artifact: 'memdump.raw + SHA-256 verification digest',
  },
  {
    phase: '02. Hardware Write-Blocked Disk Imaging',
    summary: 'Interpose a validated hardware write blocker between the target SATA/NVMe drive and imaging workstation to guarantee zero sector modifications.',
    artifact: 'E01 / Raw DD image + acquisition audit log',
  },
  {
    phase: '03. Cryptographic Hashing (SHA-256)',
    summary: 'Compute SHA-256 immediately upon acquisition and re-verify before every examination copy is mounted to prove mathematical integrity.',
    artifact: 'Immutable 64-character hex digest',
  },
];

export const OS_ARTIFACTS: Record<
  'windows' | 'macos' | 'linux',
  {
    label: string;
    filesystem: string;
    artifacts: { id: string; name: string; location: string; forensicValue: string }[];
  }
> = {
  windows: {
    label: 'Windows (NTFS)',
    filesystem: 'NTFS ($MFT, $UsnJrnl, $LogFile)',
    artifacts: [
      { id: 'win-mft', name: '$MFT & $UsnJrnl', location: 'Volume Root Metadata', forensicValue: 'Records MACB timestamps ($STANDARD_INFORMATION vs $FILE_NAME) and file creation/rename history.' },
      { id: 'win-evtx', name: 'Security & System EVTX', location: 'C:\\Windows\\System32\\winevt\\Logs', forensicValue: 'Authentication events (4624/4625), service installs (7045), and log clearing (1102).' },
      { id: 'win-reg', name: 'Registry Hives (SAM, SYSTEM, NTUSER.DAT)', location: 'System32\\config & User Profiles', forensicValue: 'USB serial numbers (USBSTOR), UserAssist execution counts, and persistence keys.' },
      { id: 'win-prefetch', name: 'Prefetch & Amcache', location: 'C:\\Windows\\Prefetch', forensicValue: 'Program execution timestamps, run counts, and referenced file handles.' },
    ],
  },
  macos: {
    label: 'macOS (APFS)',
    filesystem: 'APFS (Containers, Snapshots, B-Tree)',
    artifacts: [
      { id: 'mac-unified', name: 'Unified Logs (.tracev3)', location: '/var/db/diagnostics', forensicValue: 'High-granularity process, Gatekeeper, authentication, and network session logs.' },
      { id: 'mac-quarantine', name: 'QuarantineEventsV2', location: '~/Library/Preferences/com.apple.LaunchServices.QuarantineEventsV2', forensicValue: 'Tracks downloaded archive/app origin URLs and timestamps.' },
      { id: 'mac-fsevents', name: 'FSEventsd & APFS Snapshots', location: '/.fseventsd', forensicValue: 'Chronological directory change ledger and point-in-time volume states.' },
      { id: 'mac-plist', name: 'LaunchAgents & LaunchDaemons', location: '/Library/LaunchDaemons', forensicValue: 'Scheduled background services and startup execution configurations.' },
    ],
  },
  linux: {
    label: 'Linux (ext4 / XFS)',
    filesystem: 'ext4 (Inodes, Journal, Unallocated Blocks)',
    artifacts: [
      { id: 'lin-journal', name: 'auth.log / systemd-journald', location: '/var/log/journal & /var/log/auth.log', forensicValue: 'SSH sessions, sudo privilege escalations, and daemon restarts.' },
      { id: 'lin-bash', name: 'Shell History & Timestamps', location: '~/.bash_history / ~/.zsh_history', forensicValue: 'Interactive operator commands; cross-check against inode ctime to spot truncation.' },
      { id: 'lin-cron', name: 'Crontab & Systemd Units', location: '/etc/cron* & /etc/systemd/system', forensicValue: 'Recurring scheduled tasks and authorized daemon definitions.' },
      { id: 'lin-proc', name: 'Live /proc & Open Descriptors', location: '/proc/[pid]/exe & /proc/net/tcp', forensicValue: 'Unlinked running binaries and active socket endpoints captured during live triage.' },
    ],
  },
};

export const SIMULATED_EMAIL_HEADER = `Return-Path: <alerts@vendor-portal-verify.example>
Received: from mail-relay04.example.net (198.51.100.42)
  by mx1.mastermind-lab.example with ESMTPS; Fri, 17 Apr 2026 02:14:09 +0000
Authentication-Results: mx1.mastermind-lab.example;
  spf=fail (sender IP 198.51.100.42 not authorized for domain mastermind-coldchain.example)
  dkim=none (message not signed)
  dmarc=fail action=quarantine header.from=mastermind-coldchain.example
From: "ColdChain Ops" <ops@mastermind-coldchain.example>
Reply-To: <support-desk@vendor-portal-verify.example>
Subject: Urgent Vault Calibration Certificate Renewal
Message-ID: <202604170214.9912a@mail-relay04.example.net>
X-Originating-IP: [198.51.100.42]`;

export const INITIAL_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'tl-1',
    timestampUtc: '2026-04-17T02:14:09Z',
    source: 'Firewall / NetFlow',
    artifact: 'SMTP Inbound (198.51.100.42)',
    description: 'Spoofed calibration notice quarantined with failed SPF/DMARC alignment; operator opened telemetry preview from archive.',
    severity: 'Elevated',
  },
  {
    id: 'tl-2',
    timestampUtc: '2026-04-17T02:29:41Z',
    source: 'Windows EVTX',
    artifact: 'Security.evtx (Event ID 4624 Type 10)',
    description: 'Remote interactive session established to Cold-Storage Telemetry Workstation from non-standard internal jump address.',
    severity: 'Critical',
  },
  {
    id: 'tl-3',
    timestampUtc: '2026-04-17T02:34:15Z',
    source: 'Disk MACB',
    artifact: 'C:\\ProgramData\\VaultSync\\calib.cfg',
    description: 'Configuration file Modified timestamp shifted; freezer alarm threshold altered by +8.5 °C.',
    severity: 'Critical',
  },
  {
    id: 'tl-4',
    timestampUtc: '2026-04-17T02:41:03Z',
    source: 'Cloud Audit',
    artifact: 'IAM / Vault Access Ledger',
    description: 'Badge access override logged at Bay 4 Repository matching physical tampering window.',
    severity: 'Elevated',
  },
];
