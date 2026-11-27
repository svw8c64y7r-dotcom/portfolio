import React, { useState } from 'react';
import {
  FileSearch,
  Tag,
  Calendar,
  Clock,
  X,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Binary,
  ArrowUpRight
} from 'lucide-react';
import { researchArticles, researchCategories } from '../data/research';
import { ResearchArticle } from '../types';
import { DfirTimelineScrubber } from '../components/DfirTimelineScrubber';
import { useSound } from '../context/SoundContext';

export const Research: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Categories');
  const [activeArticle, setActiveArticle] = useState<ResearchArticle | null>(null);
  const [showInteractiveScrubber, setShowInteractiveScrubber] = useState<boolean>(false);
  const { playClick, playModalOpen } = useSound();

  const filteredArticles = researchArticles.filter(art => {
    if (selectedCategory === 'All Categories') return true;
    return art.category === selectedCategory;
  });

  const handleOpenArticle = (article: ResearchArticle) => {
    if (playModalOpen) playModalOpen();
    setActiveArticle(article);
  };

  const handleCloseArticle = () => {
    if (playClick) playClick();
    setActiveArticle(null);
  };

  return (
    <section id="research" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
              <span>Security Research & Articles</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
              Publications & Technical Write-Ups
            </h2>
            <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
              In-depth research notes on OWASP vulnerabilities, memory forensics investigations, network protocols, and CTF exploitation.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              if (playClick) playClick();
              setShowInteractiveScrubber(!showInteractiveScrubber);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all shadow-soft-sm ${showInteractiveScrubber
              ? 'bg-forest text-cream'
              : 'bg-white text-navy/75 border border-navy/15 hover:border-forest/40'
              }`}
          >
            <Binary className="w-4 h-4 text-forest" />
            <span>{showInteractiveScrubber ? 'Hide DFIR Timeline' : 'Explore DFIR Timeline'}</span>
          </button>
        </div>

        {/* Interactive DFIR Scrubber (When toggled) */}
        {showInteractiveScrubber && (
          <div className="mb-14 p-6 rounded-3xl bg-white border border-navy/10 shadow-soft animate-in fade-in duration-300">
            <DfirTimelineScrubber />
          </div>
        )}

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {researchCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                if (playClick) playClick();
                setSelectedCategory(cat);
              }}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0 ${selectedCategory === cat
                ? 'bg-forest text-cream shadow-sm'
                : 'bg-white text-navy/70 hover:text-navy border border-navy/10'
                }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Clean Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((article) => (
            <div
              key={article.id}
              onClick={() => handleOpenArticle(article)}
              className="p-7 sm:p-8 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300 flex flex-col justify-between cursor-pointer group"
            >
              <div>
                {/* Meta bar: Category & Status */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold text-forest bg-forest/[0.08]">
                    {article.category}
                  </span>
                  <span className="text-[11px] font-mono text-navy/70">
                    {article.status}
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="font-editorial text-xl font-bold text-navy group-hover:text-forest transition-colors mb-2.5 leading-snug">
                  {article.title}
                </h3>

                {/* Summary */}
                <p className="font-sans text-xs text-navy/65 leading-relaxed mb-6 line-clamp-3">
                  {article.summary}
                </p>
              </div>

              {/* Bottom Tags & Read Action */}
              <div className="pt-4 border-t border-navy/[0.07] flex items-center justify-between">
                <div className="flex flex-wrap gap-1.5">
                  {article.tools.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono text-navy/60 bg-beige-50 px-2 py-0.5 rounded border border-navy/10"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold text-forest group-hover:translate-x-0.5 transition-transform">
                  <span>View Overview</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Reader Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-3xl bg-cream border border-navy/15 shadow-2xl p-6 sm:p-10 text-navy"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleCloseArticle}
              className="absolute top-6 right-6 p-2 rounded-full text-navy/60 hover:text-navy hover:bg-navy/10 transition-colors"
              aria-label="Close modal"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="pr-10 mb-6">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-semibold text-forest bg-forest/[0.08] inline-block mb-3">
                {activeArticle.category} • {activeArticle.status}
              </span>
              <h2 className="font-editorial text-3xl font-bold text-navy mb-2">
                {activeArticle.title}
              </h2>
              <p className="font-sans text-sm text-navy/60">
                Target Publication: {activeArticle.datePlaceholder} • By Sri Ragav Surya
              </p>
            </div>

            <div className="space-y-6 font-sans text-navy/80 text-sm leading-relaxed border-t border-navy/10 pt-6">
              <div>
                <h4 className="font-editorial text-lg font-bold text-navy mb-2">
                  Executive Summary
                </h4>
                <p className="text-sm text-navy/75 leading-relaxed">
                  {activeArticle.summary}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white border border-navy/10 shadow-soft-sm">
                <h4 className="font-bold text-xs uppercase tracking-wider text-forest mb-2">
                  Methodology & Architectural Approach
                </h4>
                <p className="text-xs sm:text-sm text-navy/75 leading-relaxed">
                  {activeArticle.methodologyOverview}
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-beige-100 border border-navy/10">
                <h4 className="font-bold text-xs uppercase tracking-wider text-navy/70 mb-2">
                  Intended Research Findings & Threat Model
                </h4>
                <p className="text-xs sm:text-sm text-navy/75 leading-relaxed">
                  {activeArticle.intendedFindings}
                </p>
              </div>

              <div>
                <h5 className="text-xs uppercase tracking-wider font-bold text-navy/50 mb-2">
                  Tools & Environments Analyzed
                </h5>
                <div className="flex flex-wrap gap-2">
                  {activeArticle.tools.map(t => (
                    <span key={t} className="px-3 py-1 rounded-md text-xs font-mono bg-white border border-navy/10 text-navy font-medium shadow-soft-sm">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-navy/10 flex justify-end">
              <button
                type="button"
                onClick={handleCloseArticle}
                className="px-6 py-2.5 rounded-full bg-forest text-cream text-xs font-semibold hover:bg-forest-900 transition-colors shadow-sm"
              >
                Close Publication Note
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
