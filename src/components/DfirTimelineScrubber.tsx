import React, { useState, useEffect } from 'react';
import { 
  Binary, 
  Terminal, 
  ChevronRight, 
  ChevronLeft, 
  Play, 
  Pause, 
  RotateCcw, 
  FileText, 
  AlertTriangle, 
  ShieldAlert, 
  CheckCircle2, 
  Cpu, 
  HardDrive,
  Copy,
  Check
} from 'lucide-react';

interface TimelinePhase {
  id: number;
  time: string;
  title: string;
  category: string;
  command: string;
  outputPreview: string;
  analystDeduction: string;
  keyArtifact: string;
  severity: 'Info' | 'Warning' | 'High' | 'Critical';
}

const DFIR_PHASES: TimelinePhase[] = [
  {
    id: 1,
    time: 'T+00:00:00',
    title: 'Volatile RAM Acquisition & Triage',
    category: 'Evidence Preservation',
    command: 'winpmem.exe -o memdump_win10.raw --volume_mode 1\nsha256sum memdump_win10.raw',
    outputPreview: `[+] WinPmem v4.0 Physical Memory Imager
[+] Target OS: Windows 10 x64 Build 19045
[+] Physical RAM Size: 16,777,216 KB (16 GB)
[+] Output Image: memdump_win10.raw written successfully
[+] SHA256: 9b87fc120aa489f6d71b29e018d9f48ac62bf450912d7b...
[+] Chain of Custody: VERIFIED`,
    analystDeduction: 'Physical RAM captured live without powering down the host to preserve active network sockets, decrypted encryption keys, and ephemeral injection payloads in user-space.',
    keyArtifact: 'Raw 16GB Memory Dump (memdump_win10.raw)',
    severity: 'Info'
  },
  {
    id: 2,
    time: 'T+00:02:40',
    title: 'Kernel EPROCESS Doubly-Linked List Traversal',
    category: 'Kernel Pool Scanning',
    command: 'vol.py -f memdump_win10.raw windows.pslist\nvol.py -f memdump_win10.raw windows.psscan',
    outputPreview: `PID    PPID   ImageFileName    Offset(V)          Threads  Handles  CreateTime
4      0      System           0xffffba0a1200     192      0        2025-02-14 09:12:01
680    4      smss.exe         0xffffba0a2400     4        32       2025-02-14 09:12:02
...
4812   2410   svchost.exe      0xffffba0a9800     14       182      2025-02-14 10:45:12
[*] Anomaly Detected: PID 4812 (svchost.exe) parent PID is cmd.exe (2410), not services.exe (688).`,
    analystDeduction: 'Discrepancy identified between ActiveProcessLinks (pslist) and unlinked pool allocations (psscan). Rogue svchost.exe spawned by an interactive shell.',
    keyArtifact: 'Suspicious Process PID 4812 (Parent PID 2410)',
    severity: 'Warning'
  },
  {
    id: 3,
    time: 'T+00:05:15',
    title: 'VAD (Virtual Address Descriptor) Tree Inspection',
    category: 'Memory Injection Detection',
    command: 'vol.py -f memdump_win10.raw windows.malfind --pid 4812',
    outputPreview: `Process: svchost.exe Pid: 4812 Address: 0x228e5780000
VAD Tag: VadS  Protection: PAGE_EXECUTE_READWRITE (0x40)
HexDump:
0x228e5780000  4d 5a 90 00 03 00 00 00  04 00 00 00 ff ff 00 00  MZ..............
0x228e5780010  b8 00 00 00 00 00 00 00  40 00 00 00 00 00 00 00  ........@.......
[*] INJECTION CONFIRMED: Embedded PE executable header located inside RWX memory page!`,
    analystDeduction: 'PAGE_EXECUTE_READWRITE permissions combined with MZ header in unbacked memory indicates reflective DLL injection or process hollowing into svchost.exe.',
    keyArtifact: 'Extracted Injected PE Payload (Offset: 0x228e5780000)',
    severity: 'Critical'
  },
  {
    id: 4,
    time: 'T+00:08:30',
    title: 'Network Socket & TCP Endpoint Correlation',
    category: 'C2 Beacon Tracking',
    command: 'vol.py -f memdump_win10.raw windows.netscan',
    outputPreview: `Offset          Proto  Local Address          Foreign Address        State        PID   Owner
0xffffba0a8710  TCPv4  192.168.1.145:49712    198.51.100.42:443      ESTABLISHED  4812  svchost.exe
0xffffba0a9100  TCPv4  0.0.0.0:135            0.0.0.0:0              LISTENING    920   svchost.exe
[*] Outbound HTTPS connection beaconing to untrusted external IP every 45 seconds.`,
    analystDeduction: 'The hollowed svchost.exe process maintains an established TLS tunnel to 198.51.100.42:443. Traffic patterns indicate an active command-and-control beacon.',
    keyArtifact: 'C2 IP Address: 198.51.100.42:443 (Outbound Established)',
    severity: 'High'
  },
  {
    id: 5,
    time: 'T+00:12:00',
    title: 'Injected Executable Memory Dump & YARA Signature',
    category: 'Malware Extraction & YARA Rule',
    command: 'vol.py -f memdump_win10.raw windows.dumpfiles --pid 4812 --virtaddr 0x228e5780000\nyara -s rules/trojan_inject.yar file.0x228e5780000.dmp',
    outputPreview: `[+] Dumped memory range 0x228e5780000 to file.0x228e5780000.dmp (512 KB)
[+] YARA rule match: CobaltStrike_Beacon_HTTPS
    0x1a4: $str1: "POST /submit.php?id="
    0x2c0: $str2: "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
    0x5f8: $config: [Encrypted Beacon Profile Block]`,
    analystDeduction: 'Payload successfully dumped from volatile memory. YARA pattern matching conclusively identifies Cobalt Strike HTTPS malleable beacon payload.',
    keyArtifact: 'Dumped Executable (file.0x228e5780000.dmp) + Beacon Configuration',
    severity: 'Critical'
  },
  {
    id: 6,
    time: 'T+00:16:00',
    title: 'Forensic Remediation & SIEM Sigma Detection Rule',
    category: 'Incident Response & Mitigation',
    command: 'sigma-cli generate -t wazuh rules/proc_hollow_svchost.yml',
    outputPreview: `title: Suspicious svchost.exe Non-System Parent & RWX Memory
status: production
logsource:
  category: process_creation
  product: windows
detection:
  selection:
    Image|endswith: '\\svchost.exe'
  filter:
    ParentImage|endswith: '\\services.exe'
  condition: selection and not filter
tags:
  - attack.t1055.012  # Process Hollowing
  - attack.t1059.001  # PowerShell / Command Execution
level: critical`,
    analystDeduction: 'IOCs cataloged (C2 IP 198.51.100.42, Domain c2.threat-actor.xyz). Automated Wazuh SIEM rule deployed to alert on non-services svchost parentage across enterprise fleet.',
    keyArtifact: 'Deployed Sigma / Wazuh Rule + Threat Intelligence IOC Feed',
    severity: 'Info'
  }
];

export const DfirTimelineScrubber: React.FC = () => {
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const phase = DFIR_PHASES[currentPhaseIndex];

  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        setCurrentPhaseIndex(prev => {
          if (prev >= DFIR_PHASES.length - 1) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 3500);
    }
    return () => clearInterval(timer);
  }, [isPlaying]);

  const handleCopyCommand = () => {
    navigator.clipboard.writeText(phase.command);
    setCopiedCmd(true);
    setTimeout(() => setCopiedCmd(false), 2000);
  };

  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'Critical':
        return 'bg-red-500/15 text-red-300 border-red-500/30';
      case 'High':
        return 'bg-orange-500/15 text-orange-300 border-orange-500/30';
      case 'Warning':
        return 'bg-amber-500/15 text-amber-300 border-amber-500/30';
      default:
        return 'bg-[#A3B18A]/15 text-[#A3B18A] border-[#A3B18A]/30';
    }
  };

  return (
    <div className="rounded-2xl bg-[#141512] border border-[rgba(245,243,237,0.08)] overflow-hidden shadow-2xl font-sans text-[#F5F3ED]">
      
      {/* Title & Toolbar */}
      <div className="bg-[#191B18] p-5 sm:p-6 border-b border-[rgba(245,243,237,0.08)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[rgba(185,161,106,0.12)] text-[#B9A16A] border border-[rgba(185,161,106,0.25)] font-bold uppercase tracking-wider">
              INTERACTIVE FORENSIC TIMELINE
            </span>
            <span className="text-xs font-mono text-[#DDD9D0]">
              Volatility 3 Framework
            </span>
          </div>
          <h3 className="font-editorial font-bold text-lg sm:text-xl text-[#F5F3ED] tracking-wide">
            Process Hollowing & In-Memory Code Injection Investigation
          </h3>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center gap-2 self-start sm:self-center">
          <button
            onClick={() => setCurrentPhaseIndex(prev => Math.max(0, prev - 1))}
            disabled={currentPhaseIndex === 0}
            className="p-2 rounded-full bg-[#222420] hover:bg-[#2A2B28] text-[#F5F3ED] disabled:opacity-30 border border-[rgba(245,243,237,0.1)] transition-colors"
            title="Previous Phase"
            aria-label="Previous Phase"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#B9A16A] hover:bg-[#CDB97E] text-[#10110F] font-sans text-xs font-bold transition-all shadow-sm"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            <span>{isPlaying ? 'Pause' : 'Auto Play'}</span>
          </button>

          <button
            onClick={() => setCurrentPhaseIndex(prev => Math.min(DFIR_PHASES.length - 1, prev + 1))}
            disabled={currentPhaseIndex === DFIR_PHASES.length - 1}
            className="p-2 rounded-full bg-[#222420] hover:bg-[#2A2B28] text-[#F5F3ED] disabled:opacity-30 border border-[rgba(245,243,237,0.1)] transition-colors"
            title="Next Phase"
            aria-label="Next Phase"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => {
              setIsPlaying(false);
              setCurrentPhaseIndex(0);
            }}
            className="p-2 rounded-full bg-[#222420] hover:bg-[#2A2B28] text-[#DDD9D0] hover:text-[#F5F3ED] border border-[rgba(245,243,237,0.1)] transition-colors"
            title="Reset to Phase 1"
            aria-label="Reset to Phase 1"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrubber Progress Bar */}
      <div className="px-5 sm:px-6 py-4 bg-[#141512] border-b border-[rgba(245,243,237,0.08)]">
        <div className="flex items-center justify-between gap-1 sm:gap-2">
          {DFIR_PHASES.map((p, idx) => (
            <button
              key={p.id}
              onClick={() => {
                setIsPlaying(false);
                setCurrentPhaseIndex(idx);
              }}
              className="flex-1 flex flex-col items-center gap-1.5 group transition-all text-center focus:outline-none"
            >
              <div className={`w-full h-1.5 rounded-full transition-all ${
                idx === currentPhaseIndex 
                  ? 'bg-[#B9A16A] shadow-[0_0_12px_rgba(185,161,106,0.5)]' 
                  : idx < currentPhaseIndex 
                  ? 'bg-[#B9A16A]/50' 
                  : 'bg-[rgba(245,243,237,0.1)]'
              }`} />
              <div className="flex items-center gap-1">
                <span className={`text-[10px] font-mono font-bold transition-colors ${
                  idx === currentPhaseIndex ? 'text-[#B9A16A] font-extrabold' : 'text-[#DDD9D0] group-hover:text-[#F5F3ED]'
                }`}>
                  P{p.id}
                </span>
                <span className="hidden md:inline text-[9px] font-mono text-[#B8B4AA] truncate max-w-[80px]">
                  {p.time}
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Investigation Panel */}
      <div className="p-6 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-6 bg-[#10110F]">
        
        {/* Left Column: Volatility CLI Command & Terminal Output (7 cols) */}
        <div className="lg:col-span-7 space-y-3">
          <div className="flex items-center justify-between text-xs font-sans text-[#DDD9D0]">
            <span className="flex items-center gap-1.5 font-semibold text-[#F5F3ED]">
              <Terminal className="w-3.5 h-3.5 text-[#B9A16A]" />
              <span>Volatility 3 Forensics Console:</span>
            </span>
            <button
              onClick={handleCopyCommand}
              className="inline-flex items-center gap-1 text-[11px] font-mono text-[#B9A16A] hover:text-[#CDB97E] transition-colors"
            >
              {copiedCmd ? <Check className="w-3 h-3 text-[#A3B18A]" /> : <Copy className="w-3 h-3" />}
              <span>{copiedCmd ? 'Copied' : 'Copy CLI'}</span>
            </button>
          </div>

          {/* Interactive Shell Box */}
          <div className="rounded-2xl bg-[#0A0B09] border border-[rgba(245,243,237,0.1)] overflow-hidden font-mono text-xs shadow-xl">
            <div className="bg-[#191B18] px-3.5 py-2.5 border-b border-[rgba(245,243,237,0.08)] flex items-center justify-between text-[11px] text-[#DDD9D0]">
              <span className="text-[#DDD9D0]">ragav@dfir-workstation:~/investigations/case-021</span>
              <span className="text-[#B9A16A] font-semibold">volatility3 v2.5.0</span>
            </div>
            
            <div className="p-4 space-y-3 overflow-x-auto">
              <div>
                <span className="text-[#B9A16A] font-bold">$ </span>
                <span className="text-[#F5F3ED] font-bold whitespace-pre">{phase.command}</span>
              </div>
              <pre className="text-[#D8D5CC] text-[11px] leading-relaxed whitespace-pre font-mono border-t border-[rgba(245,243,237,0.08)] pt-2.5">
                {phase.outputPreview}
              </pre>
            </div>
          </div>
        </div>

        {/* Right Column: Forensic Deduction & Artifact Analysis (5 cols) */}
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            
            {/* Phase Tag & Title */}
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase font-bold ${getSeverityBadge(phase.severity)}`}>
                  {phase.severity} SEVERITY
                </span>
                <span className="text-xs font-mono text-[#B9A16A] font-semibold">
                  {phase.time}
                </span>
              </div>
              <h4 className="font-editorial font-bold text-lg text-[#F5F3ED]">
                {phase.title}
              </h4>
              <p className="text-xs font-sans text-[#DDD9D0] mt-0.5">
                Discipline: <strong className="text-[#F5F3ED]">{phase.category}</strong>
              </p>
            </div>

            {/* Forensic Analyst Deduction */}
            <div className="p-4 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] space-y-1 shadow-sm">
              <span className="text-[10px] uppercase tracking-wider text-[#B9A16A] block font-bold">
                Lead Investigator Finding:
              </span>
              <p className="text-xs text-[#F5F3ED] leading-relaxed font-sans opacity-90">
                {phase.analystDeduction}
              </p>
            </div>

            {/* Key Artifact Card */}
            <div className="p-4 rounded-2xl bg-[#1A1D18] border border-[#A3B18A]/25 space-y-1 shadow-sm">
              <span className="text-[10px] uppercase tracking-wider text-[#A3B18A] block font-bold">
                Extracted Evidence Artifact:
              </span>
              <p className="text-xs font-mono text-[#F5F3ED] font-semibold">
                {phase.keyArtifact}
              </p>
            </div>

          </div>

          {/* Stepper Footer info */}
          <div className="pt-3 flex items-center justify-between text-[11px] font-sans text-[#B8B4AA] border-t border-[rgba(245,243,237,0.08)]">
            <span>Phase {phase.id} of {DFIR_PHASES.length}</span>
            <span className="font-medium text-[#DDD9D0]">Sri Ragav Surya</span>
          </div>

        </div>

      </div>

    </div>
  );
};
