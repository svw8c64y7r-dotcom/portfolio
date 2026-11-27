import React, { useState } from 'react';
import { GlobeLock, Network, HardDrive, Activity, CheckCircle2, Wrench, BookOpen } from 'lucide-react';
import { useSound } from '../context/SoundContext';

interface LabModule {
  id: string;
  domain: string;
  title: string;
  icon: React.ElementType;
  objective: string;
  tools: string[];
  procedure: string[];
  learned: string;
  evidenceImage: string;
  evidenceCaption: string;
}

const LAB_MODULES: LabModule[] = [
  {
    id: 'web-app-sec',
    domain: 'Web Application Security',
    title: 'OWASP Testing, Request Interception & Vulnerability Investigation',
    icon: GlobeLock,
    objective:
      'Identify injection flaws, broken object-level authorization (BOLA/IDOR), and authentication weaknesses through manual HTTP request and response manipulation.',
    tools: ['Burp Suite', 'OWASP WSTG', 'Browser DevTools', 'Gobuster'],
    procedure: [
      'Configured Burp Suite as an intercepting proxy to map authenticated and unauthenticated application endpoints.',
      'Replayed API requests across distinct session contexts to test authorization boundaries and parameter tampering.',
      'Evaluated input handling against SQL Injection, Reflected XSS, Open Redirect, and Directory Traversal payloads.',
    ],
    learned:
      'Gained practical fluency in distinguishing true exploitability from noisy scanner alerts and documenting reproducible PoC HTTP request/response evidence.',
    evidenceImage: '/cards/card-2.png',
    evidenceCaption: 'OWASP Top 10 Manual Testing & HTTP Proxy Analysis',
  },
  {
    id: 'network-sec',
    domain: 'Network Security',
    title: 'Network Reconnaissance, Port Enumeration & Packet Traffic Analysis',
    icon: Network,
    objective:
      'Enumerate active hosts, exposed services, and anomalous network flows while inspecting packet captures for cleartext credentials and suspicious beacons.',
    tools: ['Nmap', 'Wireshark', 'Zeek', 'Kali Linux'],
    procedure: [
      'Executed service version detection and port enumeration scans with Nmap to map the target network perimeter.',
      'Captured and filtered PCAP traffic in Wireshark to inspect TCP handshakes, DNS queries, and HTTP payloads.',
      'Reviewed Zeek connection and protocol logs alongside packet captures to surface lateral movement and protocol anomalies.',
    ],
    learned:
      'Developed systematic methodologies for correlating port-scan exposure data with packet-level evidence to detect misconfigurations and covert channels.',
    evidenceImage: '/projects/project-1.png',
    evidenceCaption: 'Perimeter Enumeration & Network Protocol Telemetry',
  },
  {
    id: 'digital-forensics',
    domain: 'Digital Forensics',
    title: 'Volatile Memory Dump Analysis, File-System Triage & Evidence Integrity',
    icon: HardDrive,
    objective:
      'Investigate simulated host compromises by extracting volatile RAM artifacts, recovering deleted files, and maintaining cryptographic chain-of-custody integrity.',
    tools: ['Volatility 3', 'Autopsy', 'FTK Imager', 'Sleuth Kit'],
    procedure: [
      'Verified forensic image integrity using SHA-256 hashing prior to any host or memory examination.',
      'Traversed Windows EPROCESS structures, DLL lists, and active network sockets in Volatility 3 (`windows.pslist`, `windows.psscan`, `windows.netscan`) to spot rogue parent-child process trees.',
      'Analyzed disk images in Autopsy and parsed Windows Event Logs (`.evtx`) to reconstruct deleted file timelines and logon anomalies.',
    ],
    learned:
      'Mastered end-to-end forensic artifact correlation across RAM, disk, and event logs while preserving forensically sound documentation.',
    evidenceImage: '/cards/card-3.png',
    evidenceCaption: 'Volatility 3 Memory Forensics & Autopsy Disk Triage',
  },
  {
    id: 'security-ops',
    domain: 'Security Operations',
    title: 'SIEM Log Collection, Event Investigation & Monitoring Fundamentals',
    icon: Activity,
    objective:
      'Ingest endpoint security telemetry into a centralized SIEM to detect suspicious process execution, authentication spikes, and persistence mechanisms.',
    tools: ['Wazuh SIEM / XDR', 'Sysmon', 'Linux Auditd', 'MITRE ATT&CK'],
    procedure: [
      'Deployed telemetry collection across Windows (Sysmon) and Linux (Auditd) testbed hosts reporting to Wazuh.',
      'Tuned alert correlation and noise filtering to highlight anomalous outbound connections and privilege escalation attempts.',
      'Mapped observed host and network alerts to MITRE ATT&CK tactics to guide incident triage and containment.',
    ],
    learned:
      'Understood how SOC analysts reduce alert fatigue by correlating endpoint process creation events with outbound network telemetry.',
    evidenceImage: '/cards/card-4.png',
    evidenceCaption: 'Wazuh SIEM Telemetry & Incident Triage Workflow',
  },
];

export const Labs: React.FC = () => {
  const [activeLabId, setActiveLabId] = useState<string>(LAB_MODULES[0].id);
  const { playClick } = useSound();

  const activeLab = LAB_MODULES.find((l) => l.id === activeLabId) || LAB_MODULES[0];
  const ActiveIcon = activeLab.icon;

  return (
    <section id="labs" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-10 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Practical Training
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Hands-On Cybersecurity Labs
          </h2>
          <p className="font-sans text-base text-navy/75 mt-3">
            Completed practical laboratory exercises demonstrating offensive testing, packet inspection, forensic evidence recovery, and SIEM triage.
          </p>
        </div>

        {/* Domain Selector Tabs */}
        <div className="flex flex-wrap gap-2.5 mb-8">
          {LAB_MODULES.map((lab) => {
            const Icon = lab.icon;
            const isActive = lab.id === activeLabId;
            return (
              <button
                key={lab.id}
                type="button"
                onClick={() => {
                  if (playClick) playClick();
                  setActiveLabId(lab.id);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-forest text-cream shadow-soft-sm'
                    : 'bg-white text-navy/80 hover:text-navy border border-navy/10 hover:border-forest/30'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{lab.domain}</span>
              </button>
            );
          })}
        </div>

        {/* Active Lab Detail Card */}
        <div className="p-7 sm:p-10 rounded-3xl bg-white border border-navy/10 shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Structured Lab Breakdown */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-semibold text-forest uppercase tracking-wider mb-2">
                  <ActiveIcon className="w-4 h-4" />
                  <span>{activeLab.domain}</span>
                </div>
                <h3 className="font-editorial text-2xl sm:text-3xl font-bold text-navy leading-snug">
                  {activeLab.title}
                </h3>
              </div>

              {/* 1. Objective */}
              <div className="p-4 rounded-2xl bg-cream/70 border border-navy/10">
                <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-1">
                  1. Lab Objective
                </h4>
                <p className="text-sm text-navy/85 leading-relaxed">{activeLab.objective}</p>
              </div>

              {/* 2. Tools Used */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-2.5 flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5 text-forest" />
                  <span>2. Tools Used</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeLab.tools.map((tool) => (
                    <span
                      key={tool}
                      className="px-3 py-1 rounded-lg bg-cream border border-navy/10 text-xs font-mono text-navy/85"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3. Practical Procedure */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-navy/70 mb-2.5">
                  3. Practical Procedure
                </h4>
                <ul className="space-y-2">
                  {activeLab.procedure.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-navy/85 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* 4. What I Learned */}
              <div className="p-4 rounded-2xl bg-forest/[0.06] border border-forest/15">
                <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-1 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>4. Key Takeaways & What I Learned</span>
                </h4>
                <p className="text-sm text-navy/85 leading-relaxed">{activeLab.learned}</p>
              </div>
            </div>

            {/* Right: Lab Visual / Evidence Preview */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-navy/10 bg-beige-100 shadow-soft-sm">
                <img
                  src={activeLab.evidenceImage}
                  alt={activeLab.evidenceCaption}
                  className="w-full aspect-[4/3] object-cover object-top"
                  loading="lazy"
                />
                <div className="p-4 bg-white border-t border-navy/10">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-forest font-semibold block">
                    Lab Environment Preview
                  </span>
                  <p className="text-xs text-navy/80 mt-0.5">{activeLab.evidenceCaption}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
