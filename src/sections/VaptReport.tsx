import React, { useState } from 'react';
import { 
  FileCheck2, 
  Download, 
  ShieldAlert, 
  ShieldCheck, 
  ExternalLink, 
  ChevronRight, 
  AlertTriangle, 
  Bug, 
  CheckCircle2, 
  Terminal,
  Activity,
  Layers,
  Printer,
  FileText,
  X,
  Calculator,
  ArrowUpRight
} from 'lucide-react';
import { vaptAssessmentData, VulnerabilityFinding } from '../data/vaptReports';
import { CvssCalculatorModal } from '../components/CvssCalculatorModal';
import { SecurityHeadersAuditorModal } from '../components/SecurityHeadersAuditorModal';

export const VaptReport: React.FC = () => {
  const [selectedFinding, setSelectedFinding] = useState<VulnerabilityFinding | null>(null);
  const [activeSeverityFilter, setActiveSeverityFilter] = useState<string>('All');
  const [showExecutiveSummary, setShowExecutiveSummary] = useState(false);
  const [showCvssCalculator, setShowCvssCalculator] = useState(false);
  const [showHeadersAuditor, setShowHeadersAuditor] = useState(false);

  const assessment = vaptAssessmentData;

  const getSeverityStyle = (severity: string) => {
    switch (severity) {
      case 'Critical':
        return 'bg-red-50 text-red-800 border-red-200';
      case 'High':
        return 'bg-orange-50 text-orange-800 border-orange-200';
      case 'Medium':
        return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Low':
        return 'bg-blue-50 text-blue-800 border-blue-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const filteredFindings = assessment.findings.filter(f => {
    if (activeSeverityFilter === 'All') return true;
    return f.severity === activeSeverityFilter;
  });

  return (
    <section id="vapt" className="py-24 bg-cream relative border-t border-navy/10 text-navy">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
              <ShieldAlert className="w-3.5 h-3.5 text-forest" />
              <span>Assessment Deliverable</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold font-editorial text-navy tracking-tight">
              VAPT Security Assessment Report
            </h2>
            <p className="text-navy/70 text-base sm:text-lg mt-3 max-w-2xl font-sans">
              Audited web application vulnerability assessment following OWASP WSTG v4.2 methodology with verified technical Proof of Concepts and CVSS 3.1 scoring.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start md:self-end">
            <button
              onClick={() => setShowCvssCalculator(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white border border-navy/15 text-navy hover:border-forest/40 transition-all shadow-soft-sm"
              title="Interactive CVSS 3.1 Base Score Calculator"
            >
              <Calculator className="w-4 h-4 text-forest" />
              <span>CVSS 3.1 Calculator</span>
            </button>

            <button
              onClick={() => setShowHeadersAuditor(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-white border border-navy/15 text-navy hover:border-forest/40 transition-all shadow-soft-sm"
              title="Audit Security Headers & CSP Policies"
            >
              <ShieldCheck className="w-4 h-4 text-forest" />
              <span>Headers Auditor</span>
            </button>

            <button
              onClick={() => setShowExecutiveSummary(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold bg-white border border-navy/15 text-navy hover:border-forest/40 transition-all shadow-soft-sm"
            >
              <FileText className="w-4 h-4 text-navy/70" />
              <span>Executive Summary</span>
            </button>

            <button
              onClick={() => {
                setShowExecutiveSummary(true);
                setTimeout(() => window.print(), 300);
              }}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold bg-forest text-cream hover:bg-forest-900 transition-all shadow-soft"
            >
              <Printer className="w-4 h-4" />
              <span>Print / PDF</span>
            </button>
          </div>
        </div>

        {/* Assessment Scope & Methodology Card */}
        <div className="mb-10 p-8 rounded-3xl bg-white border border-navy/10 shadow-soft">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-navy/10 pb-6">
            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-forest font-bold block mb-1">
                Assessment Title & Type:
              </span>
              <div className="text-base font-bold text-navy font-editorial">
                {assessment.assessmentTitle}
              </div>
              <div className="text-xs text-navy/70 font-sans mt-0.5">
                {assessment.assessmentType}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-forest font-bold block mb-1">
                Target Perimeter Scope:
              </span>
              <div className="text-sm font-semibold text-navy font-mono">
                {assessment.targetScope}
              </div>
              <div className="text-xs text-navy/70 font-sans mt-0.5">
                Period: {assessment.dateConducted}
              </div>
            </div>

            <div>
              <span className="text-[11px] font-mono uppercase tracking-wider text-forest font-bold block mb-1">
                Testing Standard:
              </span>
              <div className="text-sm font-semibold text-navy font-sans">
                {assessment.methodology}
              </div>
              <div className="text-xs text-forest font-mono mt-0.5 font-semibold">
                NIST SP 800-115 Compliant
              </div>
            </div>
          </div>

          {/* Severity Statistics Pill Bar */}
          <div className="pt-6 flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs font-sans text-navy/70 font-bold uppercase tracking-wider">
              Vulnerability Severity Breakdown:
            </span>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setActiveSeverityFilter('All')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors ${
                  activeSeverityFilter === 'All' ? 'bg-forest text-cream font-bold' : 'bg-beige-50 border border-navy/10 text-navy'
                }`}
              >
                All ({assessment.findings.length})
              </button>

              <button
                onClick={() => setActiveSeverityFilter('High')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors ${
                  activeSeverityFilter === 'High' ? 'bg-orange-600 text-white font-bold' : 'bg-beige-50 border border-navy/10 text-orange-800'
                }`}
              >
                High: {assessment.statistics.high}
              </button>

              <button
                onClick={() => setActiveSeverityFilter('Medium')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors ${
                  activeSeverityFilter === 'Medium' ? 'bg-amber-600 text-white font-bold' : 'bg-beige-50 border border-navy/10 text-amber-800'
                }`}
              >
                Medium: {assessment.statistics.medium}
              </button>

              <button
                onClick={() => setActiveSeverityFilter('Low')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-mono font-medium transition-colors ${
                  activeSeverityFilter === 'Low' ? 'bg-blue-600 text-white font-bold' : 'bg-beige-50 border border-navy/10 text-blue-800'
                }`}
              >
                Low: {assessment.statistics.low}
              </button>
            </div>
          </div>
        </div>

        {/* Clean Findings List */}
        <div className="space-y-4">
          {filteredFindings.map((finding) => (
            <div
              key={finding.id}
              onClick={() => setSelectedFinding(finding)}
              className="p-6 sm:p-7 rounded-3xl bg-white border border-navy/10 hover:border-forest/40 hover:shadow-card-hover transition-all duration-200 cursor-pointer group shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-mono text-forest font-bold">
                    {finding.id}
                  </span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded-full border uppercase ${getSeverityStyle(finding.severity)}`}>
                    {finding.severity}
                  </span>
                  <span className="text-xs font-mono font-bold text-navy bg-beige-50 px-2 py-0.5 rounded-full border border-navy/10">
                    CVSS {finding.cvssScore}
                  </span>
                  <span className="text-xs font-sans text-navy/70">
                    • {finding.category}
                  </span>
                </div>

                <h3 className="font-editorial font-bold text-xl text-navy group-hover:text-forest transition-colors leading-snug">
                  {finding.title}
                </h3>

                <p className="text-xs text-navy/70 font-sans">
                  Affected Endpoint: <code className="text-navy bg-beige-50 px-2 py-0.5 rounded font-mono border border-navy/10">{finding.affectedComponent}</code>
                </p>

                {finding.mitreAttack && finding.mitreAttack.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <span className="text-[10px] font-mono text-forest font-semibold tracking-wider">MITRE:</span>
                    {finding.mitreAttack.map(m => (
                      <span
                        key={m.techniqueId}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-mono bg-beige-50 border border-navy/10 text-navy"
                      >
                        <span className="font-bold text-forest">{m.techniqueId}</span>
                        <span className="text-navy/40">•</span>
                        <span className="text-navy/80">{m.techniqueName}</span>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                <span className="text-xs font-semibold text-forest group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                  <span>Inspect PoC & Remediation</span>
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Finding Inspector Modal */}
        {selectedFinding && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="relative w-full max-w-3xl max-h-[90vh] bg-cream border border-navy/15 rounded-3xl shadow-2xl overflow-y-auto font-sans flex flex-col text-navy">
              
              {/* Modal Header */}
              <div className="sticky top-0 bg-white px-6 py-5 border-b border-navy/10 flex items-center justify-between z-10">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-forest font-bold">{selectedFinding.id}</span>
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border uppercase ${getSeverityStyle(selectedFinding.severity)}`}>
                      {selectedFinding.severity}
                    </span>
                    <span className="text-xs font-mono text-navy font-bold bg-beige-50 px-2 py-0.5 rounded-full border border-navy/10">
                      CVSS 3.1: {selectedFinding.cvssScore}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold font-editorial text-navy mt-1">
                    {selectedFinding.title}
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedFinding(null)}
                  className="p-2 rounded-full text-navy/60 hover:text-navy hover:bg-beige-50 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 sm:p-8 space-y-6 text-sm text-navy/80">
                {/* CVSS Vector String */}
                <div className="p-4 bg-white border border-navy/10 rounded-2xl font-mono text-xs text-navy/80 flex flex-col sm:flex-row sm:items-center justify-between gap-2 shadow-soft-sm">
                  <span><strong className="text-forest">CVSS v3.1 Vector:</strong> {selectedFinding.cvssVector}</span>
                  <span className="text-forest font-bold">{selectedFinding.status}</span>
                </div>

                {/* MITRE ATT&CK Mapping */}
                {selectedFinding.mitreAttack && selectedFinding.mitreAttack.length > 0 && (
                  <div className="p-5 rounded-2xl bg-white border border-navy/10 shadow-soft-sm">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-forest flex items-center gap-1.5">
                        <ShieldAlert className="w-4 h-4 text-forest" />
                        <span>MITRE ATT&CK Matrix Mapping</span>
                      </h4>
                      <span className="text-[10px] font-mono text-navy/60">Enterprise Framework</span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {selectedFinding.mitreAttack.map(m => (
                        <a
                          key={m.techniqueId}
                          href={`https://attack.mitre.org/techniques/${m.techniqueId.replace('.', '/')}/`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-between p-3 rounded-xl bg-beige-50 border border-navy/10 hover:border-forest/40 hover:bg-white transition-all group/mitre"
                        >
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-xs font-mono font-bold text-coral">{m.techniqueId}</span>
                              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-forest/[0.08] text-forest">
                                {m.tacticName}
                              </span>
                            </div>
                            <div className="text-xs text-navy font-sans font-medium mt-1 group-hover/mitre:text-forest transition-colors">
                              {m.techniqueName}
                            </div>
                          </div>
                          <ArrowUpRight className="w-3.5 h-3.5 text-navy/40 group-hover/mitre:text-forest shrink-0 ml-2" />
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                    Vulnerability Description & Root Cause
                  </h4>
                  <p className="bg-white p-5 rounded-2xl border border-navy/10 leading-relaxed text-xs sm:text-sm text-navy/80 shadow-soft-sm">
                    {selectedFinding.description}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-coral mb-2">
                    Security Impact
                  </h4>
                  <p className="bg-white p-5 rounded-2xl border border-navy/10 leading-relaxed text-xs sm:text-sm text-navy/80 shadow-soft-sm">
                    {selectedFinding.impact}
                  </p>
                </div>

                {/* Technical Proof of Concept */}
                {selectedFinding.pocSnippet && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-2 flex items-center gap-1.5">
                      <Terminal className="w-4 h-4 text-forest" />
                      <span>Technical Proof of Concept (PoC)</span>
                    </h4>
                    <div className="space-y-3">
                      <div className="text-xs font-mono text-navy/70">Captured HTTP Request:</div>
                      <pre className="p-4 rounded-2xl bg-navy-950 border border-navy-800 text-xs font-mono text-lime-accent overflow-x-auto whitespace-pre shadow-soft">
                        {selectedFinding.pocSnippet.request}
                      </pre>
                      <div className="text-xs font-mono text-navy/70 pt-1">Server Response Verification:</div>
                      <pre className="p-4 rounded-2xl bg-navy-950 border border-navy-800 text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre shadow-soft">
                        {selectedFinding.pocSnippet.response}
                      </pre>
                    </div>
                  </div>
                )}

                {/* Prioritized Remediation */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-2 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-forest" />
                    <span>Developer Remediation Guidelines</span>
                  </h4>
                  <ul className="space-y-2">
                    {selectedFinding.remediation.map((r, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-navy/80 bg-white p-4 rounded-2xl border border-navy/10 shadow-soft-sm">
                        <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-navy/10 flex items-center justify-between">
                <span className="text-xs font-sans text-navy/60">Standard: OWASP WSTG v4.2</span>
                <button
                  onClick={() => setSelectedFinding(null)}
                  className="px-6 py-2 rounded-full text-xs font-semibold bg-forest text-cream hover:bg-forest-900 transition-colors"
                >
                  Close Finding
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Executive Summary Modal */}
        {showExecutiveSummary && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy/60 backdrop-blur-sm animate-in fade-in">
            <div className="relative w-full max-w-4xl max-h-[90vh] bg-cream border border-navy/15 rounded-3xl shadow-2xl overflow-y-auto font-sans flex flex-col text-navy">
              
              {/* Modal Header */}
              <div className="sticky top-0 z-10 bg-white px-6 py-4 border-b border-navy/10 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldAlert className="w-5 h-5 text-forest" />
                  <span className="font-editorial font-bold text-navy text-lg">
                    Executive Deliverable: VAPT Security Assessment Report
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => window.print()}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-forest hover:bg-forest-900 text-cream text-xs font-semibold transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Print Report</span>
                  </button>
                  <button
                    onClick={() => setShowExecutiveSummary(false)}
                    className="p-2 rounded-full bg-beige-50 hover:bg-white text-navy/60 hover:text-navy transition-colors"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Printable Document Body */}
              <div className="p-6 sm:p-8 space-y-6 text-navy/80">
                
                {/* Document Banner */}
                <div className="p-6 rounded-2xl bg-white border border-navy/10 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-widest text-forest font-bold block mb-1">
                      AUDIT STATUS: FINAL EXECUTIVE DELIVERABLE
                    </span>
                    <h3 className="text-2xl font-bold font-editorial text-navy">
                      {assessment.assessmentTitle}
                    </h3>
                    <p className="text-xs font-sans text-navy/60 mt-1">
                      Lead Security Assessor: <span className="text-forest font-semibold">Sri Ragav Surya</span>
                    </p>
                  </div>
                  <div className="text-left md:text-right font-sans text-xs text-navy/70 shrink-0 space-y-0.5">
                    <div>Date: <span className="font-semibold text-navy">{assessment.dateConducted}</span></div>
                    <div>Methodology: <span className="text-forest font-semibold">{assessment.methodology}</span></div>
                    <div>Target Scope: <span className="font-mono text-navy">{assessment.targetScope}</span></div>
                  </div>
                </div>

                {/* Executive Narrative */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                    1. Executive Summary & Assessment Context
                  </h4>
                  <div className="p-5 rounded-2xl bg-white border border-navy/10 text-xs sm:text-sm text-navy/80 leading-relaxed space-y-2 shadow-soft-sm">
                    <p>{assessment.summary}</p>
                    <p>
                      During the assessment window, multiple vulnerability classes were rigorously tested against OWASP Top 10 standards. All findings below were manually reproduced with proof-of-concept exploits, scored using CVSS v3.1 base metrics, and accompanied by actionable remediation engineering guidelines.
                    </p>
                  </div>
                </div>

                {/* Risk Distribution Matrix */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-3">
                    2. Risk Severity Distribution
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                    <div className="p-4 rounded-2xl bg-red-50 border border-red-200">
                      <div className="text-2xl font-bold text-red-800">{assessment.statistics.critical}</div>
                      <div className="text-[11px] font-semibold text-red-700 uppercase">Critical Severity</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-orange-50 border border-orange-200">
                      <div className="text-2xl font-bold text-orange-800">{assessment.statistics.high}</div>
                      <div className="text-[11px] font-semibold text-orange-700 uppercase">High Severity</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
                      <div className="text-2xl font-bold text-amber-800">{assessment.statistics.medium}</div>
                      <div className="text-[11px] font-semibold text-amber-700 uppercase">Medium Severity</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200">
                      <div className="text-2xl font-bold text-blue-800">{assessment.statistics.low}</div>
                      <div className="text-[11px] font-semibold text-blue-700 uppercase">Low / Info</div>
                    </div>
                  </div>
                </div>

                {/* Findings Table */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-3">
                    3. Detailed Findings Registry
                  </h4>
                  <div className="overflow-x-auto rounded-2xl border border-navy/10 bg-white shadow-soft-sm">
                    <table className="w-full text-left text-xs font-sans">
                      <thead className="bg-beige-50 border-b border-navy/10 text-navy/70 uppercase text-[10px] font-bold">
                        <tr>
                          <th className="p-3.5">Finding ID</th>
                          <th className="p-3.5">Vulnerability Title</th>
                          <th className="p-3.5">Severity</th>
                          <th className="p-3.5">CVSS v3.1</th>
                          <th className="p-3.5">Affected Endpoint</th>
                          <th className="p-3.5">Remediation Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-navy/[0.06] text-navy/80">
                        {assessment.findings.map(f => (
                          <tr key={f.id} className="hover:bg-beige-50/50">
                            <td className="p-3.5 font-bold font-mono text-forest">{f.id}</td>
                            <td className="p-3.5 text-navy font-semibold">{f.title}</td>
                            <td className="p-3.5">
                              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${getSeverityStyle(f.severity)}`}>
                                {f.severity}
                              </span>
                            </td>
                            <td className="p-3.5 font-mono text-navy font-bold">{f.cvssScore}</td>
                            <td className="p-3.5 font-mono text-xs text-navy/70">{f.affectedComponent}</td>
                            <td className="p-3.5 font-semibold text-forest">{f.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Key Strategic Recommendations */}
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-forest mb-2">
                    4. Strategic Security Directives
                  </h4>
                  <ul className="space-y-2 text-xs font-sans text-navy/80">
                    <li className="p-4 rounded-2xl bg-white border border-navy/10 flex items-start gap-3 shadow-soft-sm">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span>Enforce server-side tenancy boundary checks across all object-level API endpoints rather than client-trusted ID parameters.</span>
                    </li>
                    <li className="p-4 rounded-2xl bg-white border border-navy/10 flex items-start gap-3 shadow-soft-sm">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span>Harden authentication cookies with <code>HttpOnly</code>, <code>Secure</code>, and strict session invalidation upon logout.</span>
                    </li>
                    <li className="p-4 rounded-2xl bg-white border border-navy/10 flex items-start gap-3 shadow-soft-sm">
                      <CheckCircle2 className="w-4 h-4 text-forest shrink-0 mt-0.5" />
                      <span>Deploy parameterized queries and contextual output encoding to eradicate SQL injection and Cross-Site Scripting vectors.</span>
                    </li>
                  </ul>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="sticky bottom-0 bg-white px-6 py-4 border-t border-navy/10 flex items-center justify-between">
                <span className="text-xs font-sans text-navy/60">Sri Ragav Surya • Lead Penetration Tester</span>
                <button
                  onClick={() => setShowExecutiveSummary(false)}
                  className="px-6 py-2 rounded-full text-xs font-semibold bg-forest text-cream hover:bg-forest-900 transition-colors"
                >
                  Close Document
                </button>
              </div>

            </div>
          </div>
        )}

        {/* Interactive CVSS 3.1 Calculator Modal */}
        <CvssCalculatorModal
          isOpen={showCvssCalculator}
          onClose={() => setShowCvssCalculator(false)}
        />

        {/* Security Headers & CSP Auditor Modal */}
        <SecurityHeadersAuditorModal
          isOpen={showHeadersAuditor}
          onClose={() => setShowHeadersAuditor(false)}
        />

      </div>
    </section>
  );
};
