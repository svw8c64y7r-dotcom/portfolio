import React, { useState, useMemo } from 'react';
import { X, Calculator, Copy, Check, RotateCcw, AlertTriangle, ShieldCheck, Sparkles } from 'lucide-react';

interface CvssCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPreset?: string;
}

type AttackVector = 'N' | 'A' | 'L' | 'P';
type AttackComplexity = 'L' | 'H';
type PrivilegesRequired = 'N' | 'L' | 'H';
type UserInteraction = 'N' | 'R';
type Scope = 'U' | 'C';
type Impact = 'N' | 'L' | 'H';

interface CvssState {
  av: AttackVector;
  ac: AttackComplexity;
  pr: PrivilegesRequired;
  ui: UserInteraction;
  s: Scope;
  c: Impact;
  i: Impact;
  a: Impact;
}

const PRESETS: Record<string, { label: string; state: CvssState }> = {
  'vuln-01': {
    label: 'VULN-01: BOLA / IDOR API Flaw',
    state: { av: 'N', ac: 'L', pr: 'L', ui: 'N', s: 'U', c: 'H', i: 'H', a: 'N' }
  },
  'vuln-02': {
    label: 'VULN-02: SQL Injection Parameter',
    state: { av: 'N', ac: 'L', pr: 'N', ui: 'N', s: 'U', c: 'H', i: 'L', a: 'N' }
  },
  'vuln-03': {
    label: 'VULN-03: Reflected XSS',
    state: { av: 'N', ac: 'L', pr: 'N', ui: 'R', s: 'C', c: 'L', i: 'L', a: 'N' }
  },
  'vuln-04': {
    label: 'VULN-04: Info Disclosure / Stack Trace',
    state: { av: 'N', ac: 'L', pr: 'N', ui: 'N', s: 'U', c: 'L', i: 'N', a: 'N' }
  },
  'vuln-05': {
    label: 'VULN-05: Missing Security Headers',
    state: { av: 'N', ac: 'H', pr: 'N', ui: 'R', s: 'U', c: 'L', i: 'N', a: 'N' }
  },
  'log4shell': {
    label: 'Critical RCE (Log4Shell Example)',
    state: { av: 'N', ac: 'L', pr: 'N', ui: 'N', s: 'C', c: 'H', i: 'H', a: 'H' }
  }
};

const DEFAULT_STATE: CvssState = {
  av: 'N',
  ac: 'L',
  pr: 'N',
  ui: 'N',
  s: 'U',
  c: 'H',
  i: 'H',
  a: 'N'
};

export const CvssCalculatorModal: React.FC<CvssCalculatorModalProps> = ({
  isOpen,
  onClose,
  initialPreset
}) => {
  const [cvss, setCvss] = useState<CvssState>(() => {
    if (initialPreset && PRESETS[initialPreset]) {
      return PRESETS[initialPreset].state;
    }
    return DEFAULT_STATE;
  });
  const [copied, setCopied] = useState(false);

  // Exact FIRST.org CVSS v3.1 Mathematical Implementation
  const calculation = useMemo(() => {
    // Attack Vector weights
    const avWeights: Record<AttackVector, number> = { N: 0.85, A: 0.62, L: 0.55, P: 0.2 };
    // Attack Complexity weights
    const acWeights: Record<AttackComplexity, number> = { L: 0.77, H: 0.44 };
    // Privileges Required weights (conditional on Scope)
    const prWeights: Record<Scope, Record<PrivilegesRequired, number>> = {
      U: { N: 0.85, L: 0.62, H: 0.27 },
      C: { N: 0.85, L: 0.68, H: 0.50 }
    };
    // User Interaction weights
    const uiWeights: Record<UserInteraction, number> = { N: 0.85, R: 0.62 };
    // Impact weights for CIA
    const impactWeights: Record<Impact, number> = { N: 0, L: 0.22, H: 0.56 };

    // 1. Calculate Exploitability subscore
    const exploitability = 8.22 * avWeights[cvss.av] * acWeights[cvss.ac] * prWeights[cvss.s][cvss.pr] * uiWeights[cvss.ui];

    // 2. Calculate Impact Sub Score (ISS)
    const iss = 1 - ( (1 - impactWeights[cvss.c]) * (1 - impactWeights[cvss.i]) * (1 - impactWeights[cvss.a]) );

    // 3. Impact based on Scope
    let impact = 0;
    if (cvss.s === 'U') {
      impact = 6.42 * iss;
    } else {
      impact = 7.52 * (iss - 0.029) - 3.25 * Math.pow(iss - 0.02, 15);
    }

    // 4. Base Score formula
    let baseScore = 0;
    if (impact <= 0) {
      baseScore = 0;
    } else if (cvss.s === 'U') {
      baseScore = Math.min(impact + exploitability, 10);
    } else {
      baseScore = Math.min(1.08 * (impact + exploitability), 10);
    }

    // Official CVSS round-up to 1 decimal place
    const roundedScore = Math.ceil(Math.round(baseScore * 100000) / 10000) / 10;

    let severity = 'None';
    let severityStyle = 'bg-[#222420] text-[#DDD9D0] border-[rgba(245,243,237,0.1)]';

    if (roundedScore >= 9.0) {
      severity = 'Critical';
      severityStyle = 'bg-red-500/15 text-red-300 border-red-500/30';
    } else if (roundedScore >= 7.0) {
      severity = 'High';
      severityStyle = 'bg-orange-500/15 text-orange-300 border-orange-500/30';
    } else if (roundedScore >= 4.0) {
      severity = 'Medium';
      severityStyle = 'bg-amber-500/15 text-amber-300 border-amber-500/30';
    } else if (roundedScore >= 0.1) {
      severity = 'Low';
      severityStyle = 'bg-blue-500/15 text-blue-300 border-blue-500/30';
    }

    const vectorString = `CVSS:3.1/AV:${cvss.av}/AC:${cvss.ac}/PR:${cvss.pr}/UI:${cvss.ui}/S:${cvss.s}/C:${cvss.c}/I:${cvss.i}/A:${cvss.a}`;

    return {
      score: roundedScore.toFixed(1),
      severity,
      severityStyle,
      vectorString,
      impactSubScore: iss.toFixed(3),
      exploitabilityScore: exploitability.toFixed(2)
    };
  }, [cvss]);

  if (!isOpen) return null;

  const handleCopyVector = () => {
    navigator.clipboard.writeText(calculation.vectorString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const applyPreset = (key: string) => {
    if (PRESETS[key]) {
      setCvss(PRESETS[key].state);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-[#0A0B09]/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#141512] border border-[rgba(245,243,237,0.1)] rounded-3xl shadow-2xl overflow-hidden font-sans flex flex-col text-[#F5F3ED]">
        
        {/* Header */}
        <div className="bg-[#191B18] px-6 py-4 border-b border-[rgba(245,243,237,0.08)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[rgba(185,161,106,0.12)] text-[#B9A16A]">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-editorial font-bold text-[#F5F3ED] text-base sm:text-lg flex items-center gap-2">
                <span>Interactive CVSS 3.1 Calculator</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[rgba(185,161,106,0.15)] text-[#B9A16A] border border-[rgba(185,161,106,0.25)] font-bold">
                  FIRST.ORG SPECIFICATION
                </span>
              </h3>
              <p className="text-xs font-sans text-[#DDD9D0]">
                Common Vulnerability Scoring System v3.1 Base Metric Simulator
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

        {/* Real-Time Score Dashboard Ribbon */}
        <div className="p-4 sm:p-6 bg-[#10110F] border-b border-[rgba(245,243,237,0.08)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className={`px-4 py-3 rounded-2xl border flex flex-col items-center justify-center min-w-[100px] shadow-sm ${calculation.severityStyle}`}>
              <span className="text-3xl font-extrabold font-mono tracking-tight">{calculation.score}</span>
              <span className="text-[10px] font-mono uppercase font-bold tracking-wider">{calculation.severity}</span>
            </div>
            <div>
              <span className="text-[10px] font-mono text-[#DDD9D0] font-bold uppercase tracking-widest block mb-0.5">
                GENERATED CVSS 3.1 VECTOR STRING
              </span>
              <div className="flex items-center gap-2">
                <code className="text-xs sm:text-sm font-mono text-[#B9A16A] font-semibold bg-[#191B18] px-2.5 py-1.5 rounded-lg border border-[rgba(245,243,237,0.1)] select-all">
                  {calculation.vectorString}
                </code>
                <button
                  onClick={handleCopyVector}
                  className="p-1.5 rounded-lg bg-[#222420] hover:bg-[#2A2B28] text-[#F5F3ED] border border-[rgba(245,243,237,0.1)] transition-colors shrink-0"
                  title="Copy vector string"
                >
                  {copied ? <Check className="w-4 h-4 text-[#A3B18A]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-1.5 self-start md:self-center">
            <span className="text-[10px] font-mono text-[#DDD9D0] font-semibold uppercase mr-1">Load Preset:</span>
            {Object.entries(PRESETS).map(([key, p]) => (
              <button
                key={key}
                onClick={() => applyPreset(key)}
                className="px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold bg-[#191B18] hover:bg-[rgba(185,161,106,0.15)] text-[#DDD9D0] hover:text-[#B9A16A] border border-[rgba(245,243,237,0.08)] hover:border-[#B9A16A]/40 transition-colors"
              >
                {key.toUpperCase()}
              </button>
            ))}
            <button
              onClick={() => setCvss(DEFAULT_STATE)}
              className="p-1.5 rounded-full bg-[#191B18] text-[#DDD9D0] hover:text-[#F5F3ED] hover:bg-[#222420] border border-[rgba(245,243,237,0.08)] transition-colors"
              title="Reset"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="p-6 overflow-y-auto space-y-6 bg-[#141512]">
          
          {/* Group 1: Exploitability Metrics */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B9A16A] mb-3 flex items-center gap-1.5">
              <span>1. Exploitability Metrics</span>
              <span className="text-[10px] text-[#DDD9D0] font-normal">(Subscore: {calculation.exploitabilityScore})</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              
              {/* Attack Vector (AV) */}
              <div className="p-3.5 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] space-y-2">
                <span className="text-xs font-mono font-bold text-[#F5F3ED] block">Attack Vector (AV)</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'N', label: 'Network (N)', desc: 'Remotely exploitable' },
                    { id: 'A', label: 'Adjacent (A)', desc: 'Local subnet/WiFi' },
                    { id: 'L', label: 'Local (L)', desc: 'Local shell/read' },
                    { id: 'P', label: 'Physical (P)', desc: 'Physical device touch' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setCvss(prev => ({ ...prev, av: opt.id as AttackVector }))}
                      className={`p-2 rounded-xl text-left text-xs font-mono transition-all ${
                        cvss.av === opt.id 
                          ? 'bg-[#B9A16A] text-[#10110F] font-bold shadow-sm' 
                          : 'bg-[#222420] text-[#DDD9D0] hover:text-[#F5F3ED] hover:bg-[#2A2B28] border border-[rgba(245,243,237,0.08)]'
                      }`}
                    >
                      <div className="font-semibold">{opt.label}</div>
                      <div className="text-[9px] opacity-75">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Attack Complexity (AC) */}
              <div className="p-3.5 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] space-y-2">
                <span className="text-xs font-mono font-bold text-[#F5F3ED] block">Attack Complexity (AC)</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'L', label: 'Low (L)', desc: 'No special conditions' },
                    { id: 'H', label: 'High (H)', desc: 'Race/recon required' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setCvss(prev => ({ ...prev, ac: opt.id as AttackComplexity }))}
                      className={`p-2 rounded-xl text-left text-xs font-mono transition-all ${
                        cvss.ac === opt.id 
                          ? 'bg-[#B9A16A] text-[#10110F] font-bold shadow-sm' 
                          : 'bg-[#222420] text-[#DDD9D0] hover:text-[#F5F3ED] hover:bg-[#2A2B28] border border-[rgba(245,243,237,0.08)]'
                      }`}
                    >
                      <div className="font-semibold">{opt.label}</div>
                      <div className="text-[9px] opacity-75">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Privileges Required (PR) */}
              <div className="p-3.5 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] space-y-2">
                <span className="text-xs font-mono font-bold text-[#F5F3ED] block">Privileges Required (PR)</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'N', label: 'None (N)' },
                    { id: 'L', label: 'Low (L)' },
                    { id: 'H', label: 'High (H)' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setCvss(prev => ({ ...prev, pr: opt.id as PrivilegesRequired }))}
                      className={`p-2 rounded-xl text-center text-xs font-mono transition-all ${
                        cvss.pr === opt.id 
                          ? 'bg-[#B9A16A] text-[#10110F] font-bold shadow-sm' 
                          : 'bg-[#222420] text-[#DDD9D0] hover:text-[#F5F3ED] hover:bg-[#2A2B28] border border-[rgba(245,243,237,0.08)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* User Interaction (UI) */}
              <div className="p-3.5 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] space-y-2">
                <span className="text-xs font-mono font-bold text-[#F5F3ED] block">User Interaction (UI)</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {[
                    { id: 'N', label: 'None (N)', desc: 'Zero victim action' },
                    { id: 'R', label: 'Required (R)', desc: 'Phish/click needed' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setCvss(prev => ({ ...prev, ui: opt.id as UserInteraction }))}
                      className={`p-2 rounded-xl text-left text-xs font-mono transition-all ${
                        cvss.ui === opt.id 
                          ? 'bg-[#B9A16A] text-[#10110F] font-bold shadow-sm' 
                          : 'bg-[#222420] text-[#DDD9D0] hover:text-[#F5F3ED] hover:bg-[#2A2B28] border border-[rgba(245,243,237,0.08)]'
                      }`}
                    >
                      <div className="font-semibold">{opt.label}</div>
                      <div className="text-[9px] opacity-75">{opt.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

          {/* Group 2: Scope Metric */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B9A16A] mb-3">
              2. Scope Metric (S)
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { 
                  id: 'U', 
                  label: 'Unchanged (U)', 
                  desc: 'Vulnerable component and impacted component are identical (standard web/API authorization flaw).' 
                },
                { 
                  id: 'C', 
                  label: 'Changed (C) — Scope Expansion', 
                  desc: 'Adversary impacts resources beyond authorization authority (e.g. Cross-Site Scripting sandbox breakout or VM escape).' 
                }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => setCvss(prev => ({ ...prev, s: opt.id as Scope }))}
                  className={`p-4 rounded-2xl text-left transition-all border ${
                    cvss.s === opt.id 
                      ? 'bg-[rgba(185,161,106,0.15)] border-[#B9A16A] shadow-sm' 
                      : 'bg-[#191B18] text-[#DDD9D0] hover:text-[#F5F3ED] border-[rgba(245,243,237,0.08)]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono font-bold text-sm text-[#F5F3ED]">{opt.label}</span>
                    {cvss.s === opt.id && <Sparkles className="w-4 h-4 text-[#B9A16A]" />}
                  </div>
                  <p className="text-xs font-sans text-[#DDD9D0] leading-relaxed">
                    {opt.desc}
                  </p>
                </button>
              ))}
            </div>
          </div>

          {/* Group 3: Impact Metrics (CIA Triad) */}
          <div>
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-[#B9A16A] mb-3 flex items-center gap-1.5">
              <span>3. Impact Metrics (CIA Triad)</span>
              <span className="text-[10px] text-[#DDD9D0] font-normal">(Impact Sub Score: {calculation.impactSubScore})</span>
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              
              {/* Confidentiality Impact (C) */}
              <div className="p-3.5 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] space-y-2">
                <span className="text-xs font-mono font-bold text-[#F5F3ED] block">Confidentiality (C)</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'N', label: 'None' },
                    { id: 'L', label: 'Low' },
                    { id: 'H', label: 'High' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setCvss(prev => ({ ...prev, c: opt.id as Impact }))}
                      className={`p-2 rounded-xl text-center text-xs font-mono transition-all ${
                        cvss.c === opt.id 
                          ? 'bg-[#B9A16A] text-[#10110F] font-bold shadow-sm' 
                          : 'bg-[#222420] text-[#DDD9D0] hover:text-[#F5F3ED] hover:bg-[#2A2B28] border border-[rgba(245,243,237,0.08)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Integrity Impact (I) */}
              <div className="p-3.5 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] space-y-2">
                <span className="text-xs font-mono font-bold text-[#F5F3ED] block">Integrity (I)</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'N', label: 'None' },
                    { id: 'L', label: 'Low' },
                    { id: 'H', label: 'High' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setCvss(prev => ({ ...prev, i: opt.id as Impact }))}
                      className={`p-2 rounded-xl text-center text-xs font-mono transition-all ${
                        cvss.i === opt.id 
                          ? 'bg-[#B9A16A] text-[#10110F] font-bold shadow-sm' 
                          : 'bg-[#222420] text-[#DDD9D0] hover:text-[#F5F3ED] hover:bg-[#2A2B28] border border-[rgba(245,243,237,0.08)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Availability Impact (A) */}
              <div className="p-3.5 rounded-2xl bg-[#191B18] border border-[rgba(245,243,237,0.08)] space-y-2">
                <span className="text-xs font-mono font-bold text-[#F5F3ED] block">Availability (A)</span>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: 'N', label: 'None' },
                    { id: 'L', label: 'Low' },
                    { id: 'H', label: 'High' }
                  ].map(opt => (
                    <button
                      key={opt.id}
                      onClick={() => setCvss(prev => ({ ...prev, a: opt.id as Impact }))}
                      className={`p-2 rounded-xl text-center text-xs font-mono transition-all ${
                        cvss.a === opt.id 
                          ? 'bg-[#B9A16A] text-[#10110F] font-bold shadow-sm' 
                          : 'bg-[#222420] text-[#DDD9D0] hover:text-[#F5F3ED] hover:bg-[#2A2B28] border border-[rgba(245,243,237,0.08)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="bg-[#191B18] px-6 py-3.5 border-t border-[rgba(245,243,237,0.08)] flex items-center justify-between font-sans text-xs">
          <span className="text-[#DDD9D0] text-[11px]">
            National Vulnerability Database (NVD) & FIRST.org CVSS v3.1 standard
          </span>
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-[#B9A16A] hover:bg-[#CDB97E] text-[#10110F] font-bold transition-colors shadow-sm"
          >
            Close Calculator
          </button>
        </div>

      </div>
    </div>
  );
};
