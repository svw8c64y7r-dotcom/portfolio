import React, { useState } from 'react';
import { 
  X, 
  Download, 
  ExternalLink, 
  FileText, 
  ShieldCheck, 
  Briefcase, 
  GraduationCap, 
  Award,
  Layers
} from 'lucide-react';
import { personalData } from '../data/personal';
import { experienceData } from '../data/experience';
import { educationData } from '../data/education';
import { achievementsData } from '../data/achievements';
import { certificationsData } from '../data/certifications';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'pdf' | 'structured'>('pdf');

  if (!isOpen) return null;

  const resumePdfPath = '/resume/Sri_Ragav_Surya_Resume.pdf';

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resumePdfPath;
    link.download = 'Sri_Ragav_Surya_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenNewTab = () => {
    window.open(resumePdfPath, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div
        className="relative w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden font-sans"
        style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.1)', color: '#F5F3ED' }}
      >
        
        {/* Modal Top Bar */}
        <div
          className="px-6 py-4 flex items-center justify-between select-none shrink-0"
          style={{ background: '#191B18', borderBottom: '1px solid rgba(245,243,237,0.08)' }}
        >
          <div className="flex items-center space-x-3">
            <div
              className="p-2.5 rounded-xl flex items-center justify-center"
              style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}
            >
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-editorial font-bold text-lg" style={{ color: '#F5F3ED' }}>
                Official Resume Document
              </h3>
              <p className="text-xs font-sans" style={{ color: '#B8B4AA' }}>
                SRI RAGAV SURYA • PDF Format Verified (159 KB)
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* View Mode Switcher */}
            <div
              className="hidden sm:flex items-center p-1 rounded-full text-xs font-sans mr-2"
              style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)' }}
            >
              <button
                onClick={() => setActiveTab('pdf')}
                className="px-3 py-1 rounded-full font-medium transition-colors"
                style={activeTab === 'pdf'
                  ? { background: '#B9A16A', color: '#10110F', fontWeight: 600 }
                  : { color: '#DDD9D0' }
                }
              >
                PDF View
              </button>
              <button
                onClick={() => setActiveTab('structured')}
                className="px-3 py-1 rounded-full font-medium transition-colors"
                style={activeTab === 'structured'
                  ? { background: '#B9A16A', color: '#10110F', fontWeight: 600 }
                  : { color: '#DDD9D0' }
                }
              >
                Structured Text
              </button>
            </div>

            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all shadow-sm"
              style={{ background: '#B9A16A', color: '#10110F' }}
              title="Download PDF"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              onClick={handleOpenNewTab}
              className="p-2 rounded-full transition-colors"
              style={{ background: 'rgba(245,243,237,0.05)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
              title="Open in new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-full transition-colors"
              style={{ background: 'rgba(245,243,237,0.05)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {activeTab === 'pdf' ? (
            <div
              className="w-full h-[65vh] rounded-xl overflow-hidden flex flex-col items-center justify-center p-2"
              style={{ background: '#10110F', border: '1px solid rgba(245,243,237,0.08)' }}
            >
              <object
                data={resumePdfPath}
                type="application/pdf"
                className="w-full h-full rounded border-none"
              >
                <div className="p-8 text-center space-y-4">
                  <FileText className="w-12 h-12 mx-auto" style={{ color: '#B9A16A' }} />
                  <p className="text-sm" style={{ color: '#DDD9D0' }}>
                    PDF Preview is supported natively in modern browsers.
                  </p>
                  <div className="flex justify-center gap-3">
                    <button
                      onClick={handleOpenNewTab}
                      className="px-4 py-2 text-xs font-mono font-bold rounded-lg"
                      style={{ background: '#B9A16A', color: '#10110F' }}
                    >
                      Open PDF in New Browser Tab
                    </button>
                    <button
                      onClick={handleDownload}
                      className="px-4 py-2 text-xs font-mono rounded-lg"
                      style={{ background: 'rgba(245,243,237,0.08)', color: '#F5F3ED', border: '1px solid rgba(245,243,237,0.1)' }}
                    >
                      Download PDF Document
                    </button>
                  </div>
                </div>
              </object>
            </div>
          ) : (
            <div
              className="rounded-xl p-6 sm:p-8 space-y-6 font-sans"
              style={{ background: 'rgba(245,243,237,0.02)', border: '1px solid rgba(245,243,237,0.07)', color: '#DDD9D0' }}
            >
              {/* Document Header */}
              <div className="pb-6 flex flex-col sm:flex-row justify-between items-start gap-4" style={{ borderBottom: '1px solid rgba(245,243,237,0.08)' }}>
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold font-editorial" style={{ color: '#F5F3ED' }}>
                    {personalData.name}
                  </h1>
                  <p className="text-xs sm:text-sm font-semibold mt-1" style={{ color: '#B9A16A' }}>
                    Cybersecurity Engineer | VAPT | Digital Forensics | Python Automation
                  </p>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs mt-2" style={{ color: '#B8B4AA' }}>
                    <span>{personalData.location}</span>
                    <span>•</span>
                    <a href={`mailto:${personalData.email}`} className="hover:underline" style={{ color: '#B9A16A' }}>{personalData.email}</a>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 shrink-0">
                  <span
                    className="px-3 py-1 rounded text-xs font-mono"
                    style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
                  >
                    STATUS: READY FOR ROLES
                  </span>
                </div>
              </div>

              {/* Summary */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                  <ShieldCheck className="w-4 h-4" />
                  <span>Professional Summary</span>
                </h4>
                <p className="text-xs sm:text-sm leading-relaxed p-4 rounded-xl" style={{ background: '#10110F', border: '1px solid rgba(245,243,237,0.06)' }}>
                  {personalData.summary}
                </p>
              </div>

              {/* Experience */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                  <Briefcase className="w-4 h-4" />
                  <span>Work Experience</span>
                </h4>
                {experienceData.map((exp, idx) => (
                  <div key={idx} className="p-4 rounded-xl space-y-2 mb-3" style={{ background: '#10110F', border: '1px solid rgba(245,243,237,0.06)' }}>
                    <div className="flex justify-between items-center flex-wrap gap-2">
                      <span className="font-bold text-sm sm:text-base" style={{ color: '#F5F3ED' }}>{exp.position}</span>
                      <span className="text-xs font-mono" style={{ color: '#B9A16A' }}>{exp.duration}</span>
                    </div>
                    <div className="text-xs" style={{ color: '#A3B18A' }}>{exp.company} • {exp.location}</div>
                    <ul className="list-disc list-inside space-y-1 text-xs pt-1">
                      {exp.responsibilities.map((r, rIdx) => (
                        <li key={rIdx}>{r}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Education */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                  <GraduationCap className="w-4 h-4" />
                  <span>Academic Qualifications</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {educationData.map((edu, idx) => (
                    <div key={idx} className="p-4 rounded-xl space-y-1" style={{ background: '#10110F', border: '1px solid rgba(245,243,237,0.06)' }}>
                      <div className="text-xs font-mono" style={{ color: '#B9A16A' }}>{edu.duration}</div>
                      <div className="font-bold text-sm" style={{ color: '#F5F3ED' }}>{edu.degree}</div>
                      <div className="text-xs" style={{ color: '#B8B4AA' }}>{edu.institution}</div>
                      <div className="text-xs font-mono font-bold mt-1" style={{ color: '#A3B18A' }}>CGPA: {edu.cgpa}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5" style={{ color: '#B9A16A' }}>
                  <Award className="w-4 h-4" />
                  <span>Key Honors & Achievements</span>
                </h4>
                <div className="space-y-2">
                  {achievementsData.map((a, idx) => (
                    <div key={idx} className="p-3 rounded-xl flex items-center justify-between text-xs" style={{ background: '#10110F', border: '1px solid rgba(245,243,237,0.06)' }}>
                      <div>
                        <span className="font-bold" style={{ color: '#F5F3ED' }}>{a.title}</span>
                        <span className="block text-[11px]" style={{ color: '#B8B4AA' }}>{a.issuerOrHost}</span>
                      </div>
                      <span className="font-mono font-bold text-[11px]" style={{ color: '#B9A16A' }}>{a.rankBadge}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div
          className="px-6 py-4 flex items-center justify-between text-xs font-mono"
          style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.08)', color: '#B8B4AA' }}
        >
          <span>File: Sri_Ragav_Surya_Resume.pdf</span>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-bold transition-colors"
              style={{ background: '#B9A16A', color: '#10110F' }}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
