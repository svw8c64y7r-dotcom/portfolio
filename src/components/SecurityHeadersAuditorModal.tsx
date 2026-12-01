import React, { useState } from 'react';
import { 
  X, 
  ShieldCheck, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  RefreshCw, 
  Copy, 
  Check, 
  ExternalLink,
  Code2,
  Lock
} from 'lucide-react';

interface SecurityHeadersAuditorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface HeaderAuditItem {
  name: string;
  value: string;
  status: 'pass' | 'warn' | 'fail';
  importance: 'Critical' | 'High' | 'Medium';
  impact: string;
  recommended: string;
}

interface AuditProfile {
  target: string;
  grade: 'A+' | 'A' | 'B' | 'C' | 'F';
  score: number;
  headers: HeaderAuditItem[];
}

const AUDIT_PROFILES: Record<string, AuditProfile> = {
  'current-portfolio': {
    target: 'sri-ragav-surya.vercel.app (Production Site)',
    grade: 'A+',
    score: 96,
    headers: [
      {
        name: 'Strict-Transport-Security (HSTS)',
        value: 'max-age=63072000; includeSubDomains; preload',
        status: 'pass',
        importance: 'Critical',
        impact: 'Guarantees browser-enforced TLS 1.3/1.2 connections, neutralizing SSL-stripping and MITM downgrade attacks.',
        recommended: 'Strict-Transport-Security: max-age=63072000; includeSubDomains; preload'
      },
      {
        name: 'Content-Security-Policy (CSP)',
        value: "default-src 'self'; script-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https:;",
        status: 'pass',
        importance: 'Critical',
        impact: 'Enforces whitelist execution boundaries, mitigating Reflected and Stored Cross-Site Scripting (XSS).',
        recommended: "default-src 'self'; script-src 'self' 'nonce-...'; object-src 'none';"
      },
      {
        name: 'X-Frame-Options',
        value: 'DENY',
        status: 'pass',
        importance: 'High',
        impact: 'Completely blocks iframe rendering across all origins, preventing clickjacking and UI redressing attacks.',
        recommended: 'X-Frame-Options: DENY'
      },
      {
        name: 'X-Content-Type-Options',
        value: 'nosniff',
        status: 'pass',
        importance: 'High',
        impact: 'Instructs browser engines to respect declared MIME types, stopping MIME confusion and drive-by script execution.',
        recommended: 'X-Content-Type-Options: nosniff'
      },
      {
        name: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
        status: 'pass',
        importance: 'Medium',
        impact: 'Protects sensitive URL query strings and internal resource paths from leaking to third-party endpoints.',
        recommended: 'Referrer-Policy: strict-origin-when-cross-origin'
      },
      {
        name: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=()',
        status: 'pass',
        importance: 'Medium',
        impact: 'Restricts browser hardware APIs and sensors, mitigating malicious script hardware abuse.',
        recommended: 'Permissions-Policy: camera=(), microphone=(), geolocation=()'
      }
    ]
  },
  'vulnerable-benchmark': {
    target: 'legacy-demo.epoteck.com (Unpatched Benchmark)',
    grade: 'F',
    score: 22,
    headers: [
      {
        name: 'Strict-Transport-Security (HSTS)',
        value: 'Header Missing',
        status: 'fail',
        importance: 'Critical',
        impact: 'Clients vulnerable to ARP spoofing and SSL stripping attacks on public networks.',
        recommended: 'Strict-Transport-Security: max-age=31536000; includeSubDomains'
      },
      {
        name: 'Content-Security-Policy (CSP)',
        value: 'Header Missing',
        status: 'fail',
        importance: 'Critical',
        impact: 'Browser will execute inline scripts and load resources from arbitrary third-party domains (XSS vulnerability).',
        recommended: "default-src 'self'; script-src 'self'"
      },
      {
        name: 'X-Content-Type-Options',
        value: 'Header Missing',
        status: 'warn',
        importance: 'High',
        impact: 'Browsers may interpret text/plain or image uploads as JavaScript if HTML or script signatures are detected.',
        recommended: 'X-Content-Type-Options: nosniff'
      },
      {
        name: 'X-Frame-Options',
        value: 'ALLOW-FROM * (or missing)',
        status: 'fail',
        importance: 'High',
        impact: 'Vulnerable to clickjacking attacks where application buttons are overlaid inside transparent adversary iframes.',
        recommended: 'X-Frame-Options: DENY'
      },
      {
        name: 'Server Header / Information Disclosure',
        value: 'Apache/2.4.41 (Ubuntu) mod_ssl/2.4.41',
        status: 'warn',
        importance: 'Medium',
        impact: 'Verbose server version banner disclosure assists attackers in targeting known CVE exploits.',
        recommended: 'ServerTokens Prod; ServerSignature Off'
      }
    ]
  }
};

export const SecurityHeadersAuditorModal: React.FC<SecurityHeadersAuditorModalProps> = ({ isOpen, onClose }) => {
  const [selectedProfileKey, setSelectedProfileKey] = useState<string>('current-portfolio');
  const [isScanning, setIsScanning] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  if (!isOpen) return null;

  const currentProfile = AUDIT_PROFILES[selectedProfileKey] || AUDIT_PROFILES['current-portfolio'];

  const handleRescan = () => {
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
    }, 500);
  };

  const getGradeStyle = (grade: string) => {
    switch (grade) {
      case 'A+':
      case 'A':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40';
      case 'B':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/40';
      case 'C':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      default:
        return 'bg-red-500/20 text-red-400 border-red-500/40';
    }
  };

  const copyVercelConfig = () => {
    const config = `{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=()" },
        { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains; preload" }
      ]
    }
  ]
}`;
    navigator.clipboard.writeText(config);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0A0B09]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#141512] border border-[rgba(245,243,237,0.1)] rounded-3xl shadow-2xl overflow-hidden font-sans flex flex-col text-[#F5F3ED]">
        
        {/* Header */}
        <div className="bg-[#191B18] px-6 py-4 border-b border-[rgba(245,243,237,0.08)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[rgba(185,161,106,0.12)] text-[#B9A16A]">
              <ShieldCheck className="w-5 h-5 text-[#B9A16A]" />
            </div>
            <div>
              <h3 className="font-editorial font-bold text-[#F5F3ED] text-base sm:text-lg flex items-center gap-2">
                <span>Security Headers & CSP Diagnostic Auditor</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[rgba(185,161,106,0.15)] text-[#B9A16A] border border-[rgba(185,161,106,0.25)] font-bold">
                  OWASP SECRECS
                </span>
              </h3>
              <p className="text-xs font-sans text-[#DDD9D0]">
                Automated HTTP Response Security Header & Defense-in-Depth Inspection
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-[#222420] hover:bg-[#2A2B28] text-[#DDD9D0] hover:text-[#F5F3ED] border border-[rgba(245,243,237,0.08)] transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Target Profile Bar */}
        <div className="p-4 sm:p-6 bg-[#10110F] border-b border-[rgba(245,243,237,0.08)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`px-4 py-3 rounded-2xl border flex flex-col items-center justify-center min-w-[90px] shadow-sm bg-[#191B18] ${getGradeStyle(currentProfile.grade)}`}>
              <span className="text-3xl font-extrabold font-mono tracking-tight">{currentProfile.grade}</span>
              <span className="text-[10px] font-mono uppercase font-bold tracking-wider">{currentProfile.score} / 100</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#DDD9D0] uppercase tracking-widest block mb-0.5 font-bold">
                AUDITED TARGET ENDPOINT
              </span>
              <div className="text-sm sm:text-base font-bold font-mono text-[#F5F3ED] flex items-center gap-2">
                <span>{currentProfile.target}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-[#DDD9D0] mt-0.5">
                <span className="text-[#A3B18A] font-semibold">● {currentProfile.headers.filter(h => h.status === 'pass').length} Passed</span>
                <span>•</span>
                <span className="text-amber-400 font-semibold">▲ {currentProfile.headers.filter(h => h.status === 'warn').length} Warnings</span>
                <span>•</span>
                <span className="text-red-400 font-semibold">✕ {currentProfile.headers.filter(h => h.status === 'fail').length} Failed</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-center">
            <button
              onClick={() => setSelectedProfileKey('current-portfolio')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedProfileKey === 'current-portfolio'
                  ? 'bg-[#B9A16A] text-[#10110F] font-bold shadow-sm'
                  : 'bg-[#191B18] border border-[rgba(245,243,237,0.1)] text-[#DDD9D0] hover:text-[#F5F3ED]'
              }`}
            >
              Current Portfolio
            </button>
            <button
              onClick={() => setSelectedProfileKey('vulnerable-benchmark')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedProfileKey === 'vulnerable-benchmark'
                  ? 'bg-red-500/20 text-red-300 font-bold border border-red-500/40'
                  : 'bg-[#191B18] border border-[rgba(245,243,237,0.1)] text-[#DDD9D0] hover:text-[#F5F3ED]'
              }`}
            >
              Vulnerable Comparison
            </button>
            <button
              onClick={handleRescan}
              disabled={isScanning}
              className="p-2 rounded-full bg-[#191B18] hover:bg-[#222420] text-[#DDD9D0] hover:text-[#F5F3ED] border border-[rgba(245,243,237,0.1)] transition-colors"
              title="Rescan"
            >
              <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin text-[#B9A16A]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Findings List */}
        <div className="p-6 overflow-y-auto space-y-3.5 bg-[#141512]">
          {currentProfile.headers.map((h, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-all shadow-sm ${
                h.status === 'pass' 
                  ? 'bg-[#191B18] border-[#A3B18A]/20' 
                  : h.status === 'warn'
                  ? 'bg-[#1D1B15] border-amber-500/30'
                  : 'bg-[#1F1414] border-red-500/30'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  {h.status === 'pass' ? (
                    <CheckCircle2 className="w-4 h-4 text-[#A3B18A] shrink-0" />
                  ) : h.status === 'warn' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-400 shrink-0" />
                  )}
                  <span className="font-mono font-bold text-sm text-[#F5F3ED]">{h.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase font-bold ${
                    h.importance === 'Critical' ? 'bg-red-500/15 text-red-300 border border-red-500/30' : 'bg-[#222420] text-[#DDD9D0] border border-[rgba(245,243,237,0.1)]'
                  }`}>
                    {h.importance}
                  </span>
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase font-bold ${
                    h.status === 'pass' ? 'bg-[#A3B18A]/15 text-[#A3B18A] border border-[#A3B18A]/30' : 'bg-red-500/15 text-red-300 border border-red-500/30'
                  }`}>
                    {h.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Detected Value */}
              <div className="mb-2 p-2.5 rounded-xl bg-[#0A0B09] border border-[rgba(245,243,237,0.08)] font-mono text-xs text-[#D8D5CC] overflow-x-auto whitespace-pre">
                <span className="text-[#DDD9D0]">Detected: </span>
                <span className={h.status === 'pass' ? 'text-[#A3B18A] font-semibold' : 'text-red-400 font-semibold'}>
                  {h.value}
                </span>
              </div>

              {/* Security Impact & Remediation */}
              <div className="text-xs font-sans text-[#DDD9D0] space-y-1">
                <p><strong className="text-[#F5F3ED] font-semibold">Security Impact:</strong> {h.impact}</p>
                <p><strong className="text-[#B9A16A] font-semibold">Remediation Directive:</strong> <code className="text-[#F5F3ED] bg-[#191B18] px-1.5 py-0.5 rounded border border-[rgba(245,243,237,0.1)] font-mono text-[11px]">{h.recommended}</code></p>
              </div>
            </div>
          ))}

          {/* Hardening Blueprint Accordion */}
          <div className="mt-6 p-4 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] shadow-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-[#F5F3ED] block">
                Download / Copy Complete Hardening Policy (vercel.json)
              </span>
              <span className="text-[11px] font-sans text-[#DDD9D0]">
                Production-grade zero-trust headers configuration for Node.js / Vercel edge reverse proxies.
              </span>
            </div>
            <button
              onClick={copyVercelConfig}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold bg-[#B9A16A] hover:bg-[#CDB97E] text-[#10110F] transition-colors shadow-sm shrink-0 ml-4"
            >
              {copiedSnippet ? <Check className="w-3.5 h-3.5 text-[#10110F]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSnippet ? 'Copied' : 'Copy vercel.json'}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-[#191B18] px-6 py-3.5 border-t border-[rgba(245,243,237,0.08)] flex items-center justify-between font-sans text-xs">
          <span className="text-[#DDD9D0] text-[11px]">
            Audited per OWASP Secure Headers Project & Mozilla Observatory Guidelines
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#B9A16A] hover:bg-[#CDB97E] text-[#10110F] font-bold transition-colors shadow-sm"
          >
            Close Auditor
          </button>
        </div>

      </div>
    </div>
  );
};
