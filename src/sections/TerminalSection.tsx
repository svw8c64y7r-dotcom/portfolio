import React from 'react';
import { Terminal as TerminalIcon, Sparkles, Command } from 'lucide-react';
import { Terminal } from '../components/Terminal';

export const TerminalSection: React.FC = () => {
  const quickCommands = [
    { cmd: 'help', desc: 'List all commands' },
    { cmd: 'about', desc: 'Summary & Bio' },
    { cmd: 'skills', desc: 'Skills matrix' },
    { cmd: 'projects', desc: 'Security work' },
    { cmd: 'experience', desc: 'Pitowings tenure' },
    { cmd: 'achievements', desc: 'CTF standings' },
    { cmd: 'certifications', desc: 'Credentials' },
    { cmd: 'github', desc: 'Open GitHub' },
    { cmd: 'linkedin', desc: 'Open LinkedIn' },
    { cmd: 'resume', desc: 'Download PDF' },
    { cmd: 'clear', desc: 'Reset session' },
  ];

  return (
    <section id="terminal" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
              <span>Interactive CLI</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
              Security Terminal Simulation
            </h2>
            <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
              Execute simulated shell commands, query candidate credentials, decode cipher challenges, or probe security metrics via an interactive CLI.
            </p>
          </div>

          <div className="text-xs font-mono text-navy/70 bg-white px-4 py-2 rounded-full border border-navy/10 shadow-soft-sm shrink-0">
            Type <span className="text-forest font-bold font-mono">help</span> in terminal to explore
          </div>
        </div>

        {/* Embedded Interactive Terminal */}
        <div className="relative rounded-3xl overflow-hidden shadow-soft-xl border border-navy/15">
          <Terminal isStandalone={true} />
        </div>

        {/* Command Cheat Sheet / Guide */}
        <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
          {quickCommands.map((item) => (
            <div 
              key={item.cmd} 
              className="p-3 rounded-2xl bg-white border border-navy/10 text-xs font-mono shadow-soft-sm hover:border-forest/30 transition-colors"
            >
              <span className="text-forest font-bold block mb-0.5">{item.cmd}</span>
              <span className="text-[11px] text-navy/60 font-sans">{item.desc}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
