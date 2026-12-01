import React from 'react';
import { 
  Terminal as TerminalIcon, 
  ShieldAlert, 
  Network, 
  Activity, 
  CheckCircle2, 
  HardDrive,
  GlobeLock
} from 'lucide-react';

interface ProjectPreviewProps {
  projectId: string;
  title: string;
}

export const ProjectPreview: React.FC<ProjectPreviewProps> = ({ projectId, title }) => {
  switch (projectId) {
    case 'web-vulnerability-scanner':
    case 'network-sec':
      return (
        <div className="w-full h-full bg-[#0F172A] p-3 text-left font-mono text-[10px] sm:text-[11px] text-slate-300 flex flex-col justify-between select-none relative overflow-hidden">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5 mb-1 text-slate-400">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-rose-500/80 inline-block" />
              <span className="w-2 h-2 rounded-full bg-amber-500/80 inline-block" />
              <span className="w-2 h-2 rounded-full bg-emerald-500/80 inline-block" />
              <span className="text-[10px] text-slate-400 font-medium ml-1 flex items-center gap-1">
                <TerminalIcon className="w-3 h-3 text-emerald-400" />
                scanner_engine.py --depth 3
              </span>
            </div>
            <span className="text-[9px] bg-emerald-500/15 text-emerald-300 px-1.5 py-0.2 rounded border border-emerald-500/30">
              ACTIVE CRAWL
            </span>
          </div>

          {/* Terminal Logs */}
          <div className="space-y-1 text-[10px] leading-tight text-slate-300">
            <div className="flex items-center gap-1 text-slate-400">
              <span className="text-emerald-400">[+]</span>
              <span>Scope target: <span className="text-cyan-300">https://assessment-scope.internal</span></span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-blue-400">[*]</span>
              <span>Recursive crawl: 142 endpoints discovered | BFS depth=3</span>
            </div>
            <div className="flex items-center gap-1 text-amber-300 bg-amber-950/40 px-1 rounded border border-amber-800/40">
              <span className="text-rose-400 font-bold">[!]</span>
              <span>SQLi Reflection: <code className="text-rose-200">' OR 1=1--</code> on /api/v1/search</span>
            </div>
            <div className="flex items-center gap-1 text-rose-300">
              <span className="text-rose-400 font-bold">[!]</span>
              <span>XSS Payload Verified: &lt;svg/onload=alert(1)&gt; reflected in DOM</span>
            </div>
          </div>

          {/* Footer Badges */}
          <div className="pt-1 border-t border-slate-800 flex items-center justify-between text-[9px]">
            <div className="flex gap-1.5">
              <span className="bg-rose-500/20 text-rose-300 px-1.5 py-0.5 rounded font-semibold">2 HIGH</span>
              <span className="bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-semibold">3 MEDIUM</span>
              <span className="bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-semibold">CLEAN EXIT</span>
            </div>
            <span className="text-slate-400">Python 3.11 • Requests</span>
          </div>
        </div>
      );

    case 'cybertwin-ai':
    case 'security-ops':
      return (
        <div className="w-full h-full bg-[#0B132B] p-3 text-left font-mono text-[10px] sm:text-[11px] text-slate-300 flex flex-col justify-between select-none relative overflow-hidden">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-cyan-900/40 pb-1.5 mb-1 text-cyan-300">
            <div className="flex items-center gap-1.5">
              <Network className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span className="font-semibold text-slate-200">Attack Graph & Adversarial Simulation</span>
            </div>
            <span className="text-[9px] bg-cyan-950 text-cyan-300 px-1.5 py-0.2 rounded border border-cyan-800/60">
              MITRE ATT&CK MATRIX
            </span>
          </div>

          {/* Graph Nodes Visual */}
          <div className="grid grid-cols-3 gap-1.5 my-1 text-[9px] text-center">
            <div className="bg-slate-900/90 border border-slate-700 p-1 rounded">
              <div className="text-slate-400 text-[8px] uppercase">Node 01</div>
              <div className="font-semibold text-slate-200">DMZ Gateway</div>
              <div className="text-emerald-400 text-[8px]">CVE-2023-38606</div>
            </div>
            <div className="bg-cyan-950/60 border border-cyan-600/50 p-1 rounded relative">
              <div className="text-cyan-400 text-[8px] uppercase">Pivot Node</div>
              <div className="font-semibold text-cyan-200">App Server</div>
              <div className="text-amber-300 text-[8px]">T1078 PrivEsc</div>
            </div>
            <div className="bg-rose-950/50 border border-rose-600/50 p-1 rounded">
              <div className="text-rose-400 text-[8px] uppercase">Target Crown</div>
              <div className="font-semibold text-rose-200">Active Directory</div>
              <div className="text-rose-400 text-[8px]">High Blast Radius</div>
            </div>
          </div>

          {/* Analysis Snippet */}
          <div className="bg-slate-900/60 rounded p-1 text-[9px] text-slate-400 border border-slate-800 flex items-center justify-between">
            <span>Simulated Path: <span className="text-cyan-300 font-semibold">T1190 → T1059 → T1068 → T1003</span></span>
            <span className="text-rose-400 font-semibold">BLAST: 87%</span>
          </div>

          {/* Footer Badges */}
          <div className="pt-1 border-t border-slate-800/80 flex items-center justify-between text-[9px] text-slate-400">
            <span>NIST SP 800-53 Mapping</span>
            <span className="text-cyan-400">NetworkX • LangChain</span>
          </div>
        </div>
      );

    case 'owasp-top-10-assessment':
    case 'web-app-sec':
      return (
        <div className="w-full h-full bg-[#131B2E] p-3 text-left font-mono text-[10px] sm:text-[11px] text-slate-300 flex flex-col justify-between select-none relative overflow-hidden">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-slate-700/60 pb-1.5 mb-1.5 text-slate-300">
            <div className="flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-semibold text-slate-200">Burp Suite Pro • Interceptor</span>
            </div>
            <span className="text-[9px] bg-rose-950 text-rose-300 px-1.5 py-0.2 rounded border border-rose-800/60 font-semibold">
              CVSS 8.2 HIGH
            </span>
          </div>

          {/* HTTP Intercept Snippet */}
          <div className="bg-[#090D16] p-1.5 rounded border border-slate-800 text-[9.5px] leading-tight space-y-0.5">
            <div className="text-emerald-400 font-semibold">POST /api/v2/tenant/1049/credentials HTTP/1.1</div>
            <div className="text-slate-400">Host: target-platform.internal</div>
            <div className="text-slate-400">Authorization: Bearer user_token_role_staff</div>
            <div className="text-amber-300 bg-amber-950/40 px-1 rounded inline-block mt-0.5">
              [CONFIRMED] BOLA / IDOR Bypass: Unauthorized Tenant Write
            </div>
          </div>

          {/* OWASP Category Bar */}
          <div className="flex items-center justify-between text-[9px] text-slate-400 pt-1">
            <span className="text-slate-300 font-semibold">OWASP A01:2021 — Broken Access Control</span>
            <span className="text-emerald-400 flex items-center gap-0.5">
              <CheckCircle2 className="w-3 h-3" /> PoC Documented
            </span>
          </div>

          {/* Footer Badges */}
          <div className="pt-1 border-t border-slate-800 flex items-center justify-between text-[9px] text-slate-400">
            <span>OWASP WSTG v4.2 Scope</span>
            <span className="text-amber-300">Nmap • Burp Suite • Gobuster</span>
          </div>
        </div>
      );

    case 'digital-forensics-lab':
    case 'digital-forensics':
      return (
        <div className="w-full h-full bg-[#0D1821] p-3 text-left font-mono text-[10px] sm:text-[11px] text-slate-300 flex flex-col justify-between select-none relative overflow-hidden">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-indigo-900/60 pb-1.5 mb-1.5 text-indigo-300">
            <div className="flex items-center gap-1.5">
              <Activity className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
              <span className="font-semibold text-slate-200">Wazuh SIEM & Memory Forensics</span>
            </div>
            <span className="text-[9px] bg-indigo-950 text-indigo-300 px-1.5 py-0.2 rounded border border-indigo-800/60">
              DFIR INVESTIGATION
            </span>
          </div>

          {/* Forensics Artifacts */}
          <div className="space-y-1 text-[9.5px] leading-tight">
            <div className="flex items-center justify-between bg-slate-900/80 px-1.5 py-0.5 rounded border border-slate-800">
              <span className="text-indigo-300">Volatility 3: windows.pslist</span>
              <span className="text-rose-400 font-bold">PID 4812 (Injected lsass.exe)</span>
            </div>
            <div className="flex items-center justify-between bg-slate-900/80 px-1.5 py-0.5 rounded border border-slate-800">
              <span className="text-slate-400">Wireshark PCAP Filter:</span>
              <span className="text-amber-300 font-mono">ip.dst == 198.51.100.24:443 (C2)</span>
            </div>
            <div className="flex items-center justify-between text-slate-400 text-[8.5px] px-1">
              <span>Artifact Hash: <span className="text-slate-300">SHA-256 Verified Integrity</span></span>
              <span className="text-emerald-400">Chain of Custody OK</span>
            </div>
          </div>

          {/* Footer Badges */}
          <div className="pt-1.5 border-t border-slate-800 flex items-center justify-between text-[9px] text-slate-400">
            <span>Wazuh XDR • Sysmon • Autopsy</span>
            <span className="text-indigo-400">Volatility 3 • FTK</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="w-full h-full bg-slate-900 flex items-center justify-center text-slate-400 font-mono text-xs">
          <TerminalIcon className="w-5 h-5 mr-2 text-forest" />
          {title}
        </div>
      );
  }
};
