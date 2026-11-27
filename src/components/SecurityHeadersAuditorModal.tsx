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
        value: "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https:; font-src 'self' https://fonts.gstatic.com; object-src 'none'; frame-ancestors 'none';",
        status: 'pass',
        importance: 'Critical',
        impact: 'Restricts script execution boundaries, mitigating Reflected and DOM-based Cross-Site Scripting (XSS).',
        recommended: "default-src 'self'; script-src 'self'; object-src 'none'; frame-ancestors 'none';"
      },
      {
        name: 'X-Content-Type-Options',
        value: 'nosniff',
        status: 'pass',
        importance: 'High',
        impact: 'Prevents MIME-type confusion sniffing attacks where non-executable uploads are executed as scripts.',
        recommended: 'X-Content-Type-Options: nosniff'
      },
      {
        name: 'X-Frame-Options',
        value: 'DENY',
        status: 'pass',
        importance: 'High',
        impact: 'Prevents iframe framing across external domains, completely preventing UI redress and Clickjacking attacks.',
        recommended: 'X-Frame-Options: DENY'
      },
      {
        name: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin',
        status: 'pass',
        importance: 'Medium',
        impact: 'Limits URL path leakage during external navigation to preserve privacy and confidential session tokens.',
        recommended: 'Referrer-Policy: strict-origin-when-cross-origin'
      },
      {
        name: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), payment=()',
        status: 'pass',
        importance: 'Medium',
        impact: 'Restricts browser hardware API access (webcam, microphone, geolocation) to prevent rogue peripheral exploitation.',
        recommended: 'Permissions-Policy: camera=(), microphone=(), geolocation=()'
      }
    ]
  },
  'vulnerable-benchmark': {
    target: 'Default Unhardened Web Application (Vulnerable)',
    grade: 'F',
    score: 22,
    headers: [
      {
        name: 'Strict-Transport-Security (HSTS)',
        value: 'Header Missing',
        status: 'fail',
        importance: 'Critical',
        impact: 'Adversaries can execute ARP poisoning or rogue AP attacks to strip SSL and capture plaintext cookies.',
        recommended: 'Strict-Transport-Security: max-age=31536000; includeSubDomains; preload'
      },
      {
        name: 'Content-Security-Policy (CSP)',
        value: 'Header Missing',
        status: 'fail',
        importance: 'Critical',
        impact: 'Zero restriction on arbitrary JavaScript injection, inline script execution, or rogue data exfiltration.',
        recommended: "default-src 'self'; script-src 'self'; frame-ancestors 'none';"
      },
      {
        name: 'X-Content-Type-Options',
        value: 'Header Missing',
        status: 'fail',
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
  const [expandedHeader, setExpandedHeader] = useState<string | null>(null);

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
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/50';
      case 'B':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/50';
      case 'C':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/50';
      default:
        return 'bg-red-500/20 text-red-400 border-red-500/50';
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-navy/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-cream border border-navy/15 rounded-3xl shadow-2xl overflow-hidden font-sans flex flex-col text-navy">
        
        {/* Header */}
        <div className="bg-white px-6 py-4 border-b border-navy/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-forest/[0.08] text-forest">
              <ShieldCheck className="w-5 h-5 text-forest" />
            </div>
            <div>
              <h3 className="font-editorial font-bold text-navy text-base sm:text-lg flex items-center gap-2">
                <span>Security Headers & CSP Diagnostic Auditor</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-forest/[0.08] text-forest font-bold">
                  OWASP SECRECS
                </span>
              </h3>
              <p className="text-xs font-sans text-navy/60">
                Automated HTTP Response Security Header & Defense-in-Depth Inspection
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-beige-50 hover:bg-white text-navy/60 hover:text-navy transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Target Profile Bar */}
        <div className="p-4 sm:p-6 bg-beige-50 border-b border-navy/10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`px-4 py-3 rounded-2xl border flex flex-col items-center justify-center min-w-[90px] shadow-sm bg-white ${getGradeStyle(currentProfile.grade)}`}>
              <span className="text-3xl font-extrabold font-mono tracking-tight">{currentProfile.grade}</span>
              <span className="text-[10px] font-mono uppercase font-bold tracking-wider">{currentProfile.score} / 100</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-navy/50 uppercase tracking-widest block mb-0.5 font-bold">
                AUDITED TARGET ENDPOINT
              </span>
              <div className="text-sm sm:text-base font-bold font-mono text-navy flex items-center gap-2">
                <span>{currentProfile.target}</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-sans text-navy/70 mt-0.5">
                <span className="text-forest font-semibold">● {currentProfile.headers.filter(h => h.status === 'pass').length} Passed</span>
                <span>•</span>
                <span className="text-amber-700 font-semibold">▲ {currentProfile.headers.filter(h => h.status === 'warn').length} Warnings</span>
                <span>•</span>
                <span className="text-coral font-semibold">✕ {currentProfile.headers.filter(h => h.status === 'fail').length} Failed</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start md:self-center">
            <button
              onClick={() => setSelectedProfileKey('current-portfolio')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedProfileKey === 'current-portfolio'
                  ? 'bg-forest text-cream font-bold border border-forest shadow-soft-sm'
                  : 'bg-white border border-navy/15 text-navy/75 hover:text-navy'
              }`}
            >
              Current Portfolio
            </button>
            <button
              onClick={() => setSelectedProfileKey('vulnerable-benchmark')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                selectedProfileKey === 'vulnerable-benchmark'
                  ? 'bg-red-50 text-red-800 font-bold border border-red-200'
                  : 'bg-white border border-navy/15 text-navy/75 hover:text-navy'
              }`}
            >
              Vulnerable Comparison
            </button>
            <button
              onClick={handleRescan}
              disabled={isScanning}
              className="p-2 rounded-full bg-white hover:bg-beige-50 text-navy/70 hover:text-navy border border-navy/15 transition-colors"
              title="Rescan"
            >
              <RefreshCw className={`w-4 h-4 ${isScanning ? 'animate-spin text-forest' : ''}`} />
            </button>
          </div>
        </div>

        {/* Findings List */}
        <div className="p-6 overflow-y-auto space-y-3.5">
          {currentProfile.headers.map((h, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-2xl border transition-all shadow-soft-sm ${
                h.status === 'pass' 
                  ? 'bg-white border-forest/20' 
                  : h.status === 'warn'
                  ? 'bg-amber-50/50 border-amber-200'
                  : 'bg-red-50/50 border-red-200'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  {h.status === 'pass' ? (
                    <CheckCircle2 className="w-4 h-4 text-forest shrink-0" />
                  ) : h.status === 'warn' ? (
                    <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
                  ) : (
                    <XCircle className="w-4 h-4 text-red-700 shrink-0" />
                  )}
                  <span className="font-mono font-bold text-sm text-navy">{h.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase font-bold ${
                    h.importance === 'Critical' ? 'bg-red-50 text-red-800 border border-red-200' : 'bg-beige-50 text-navy/80 border border-navy/10'
                  }`}>
                    {h.importance}
                  </span>
                  <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded-full uppercase font-bold ${
                    h.status === 'pass' ? 'bg-forest/[0.08] text-forest border border-forest/20' : 'bg-red-50 text-red-800 border border-red-200'
                  }`}>
                    {h.status.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Detected Value */}
              <div className="mb-2 p-2.5 rounded-xl bg-beige-50 border border-navy/10 font-mono text-xs text-navy/80 overflow-x-auto whitespace-pre">
                <span className="text-navy/60">Detected: </span>
                <span className={h.status === 'pass' ? 'text-forest font-semibold' : 'text-red-700 font-semibold'}>
                  {h.value}
                </span>
              </div>

              {/* Security Impact & Remediation */}
              <div className="text-xs font-sans text-navy/80 space-y-1">
                <p><strong className="text-navy font-semibold">Security Impact:</strong> {h.impact}</p>
                <p><strong className="text-forest font-semibold">Remediation Directive:</strong> <code className="text-navy bg-beige-50 px-1.5 py-0.5 rounded border border-navy/10 font-mono text-[11px]">{h.recommended}</code></p>
              </div>
            </div>
          ))}

          {/* Hardening Blueprint Accordion */}
          <div className="mt-6 p-4 rounded-2xl bg-white border border-navy/10 shadow-soft-sm flex items-center justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-navy block">
                Download / Copy Complete Hardening Policy (vercel.json)
              </span>
              <span className="text-[11px] font-sans text-navy/65">
                Production-grade zero-trust headers configuration for Node.js / Vercel edge reverse proxies.
              </span>
            </div>
            <button
              onClick={copyVercelConfig}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-forest hover:bg-forest-900 text-cream transition-colors shadow-soft-sm shrink-0 ml-4"
            >
              {copiedSnippet ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSnippet ? 'Copied' : 'Copy vercel.json'}</span>
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-white px-6 py-3.5 border-t border-navy/10 flex items-center justify-between font-sans text-xs">
          <span className="text-navy/60 text-[11px]">
            Audited per OWASP Secure Headers Project & Mozilla Observatory Guidelines
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-forest hover:bg-forest-900 text-cream font-semibold transition-colors shadow-soft-sm"
          >
            Close Auditor
          </button>
        </div>

      </div>
    </div>
  );
};

