import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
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
    <section
      id="research"
      className="py-16 lg:py-24 scroll-mt-20 relative"
      style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.06)' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Section Header */}
        <motion.div
          className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div>
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
              style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
            >
              <span>Security Research & Articles</span>
            </div>
            <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: '#F5F3ED' }}>
              Research & Technical Write-Ups
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              if (playClick) playClick();
              setShowInteractiveScrubber(!showInteractiveScrubber);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold transition-all"
            style={showInteractiveScrubber
              ? { background: '#B9A16A', color: '#10110F' }
              : { background: '#191B18', color: '#DDD9D0', border: '1px solid rgba(245,243,237,0.07)' }
            }
          >
            <Binary className="w-4 h-4" style={{ color: showInteractiveScrubber ? '#10110F' : '#B9A16A' }} />
            <span>{showInteractiveScrubber ? 'Hide DFIR Timeline' : 'Explore DFIR Timeline'}</span>
          </button>
        </motion.div>

        {/* Interactive DFIR Scrubber (When toggled) */}
        <AnimatePresence>
          {showInteractiveScrubber && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mb-14 overflow-hidden rounded-2xl shadow-2xl"
            >
              <DfirTimelineScrubber />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-10 scrollbar-none">
          {researchCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => {
                if (playClick) playClick();
                setSelectedCategory(cat);
              }}
              className="px-4 py-2 rounded-full text-xs font-semibold transition-all shrink-0"
              style={selectedCategory === cat
                ? { background: '#B9A16A', color: '#10110F' }
                : { background: '#191B18', color: '#DDD9D0', border: '1px solid rgba(245,243,237,0.07)' }
              }
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Article Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article, index) => (
            <motion.div
              key={article.id}
              onClick={() => handleOpenArticle(article)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: index * 0.08 }}
              className="p-7 sm:p-8 rounded-2xl flex flex-col justify-between cursor-pointer group transition-all duration-300"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
              whileHover={{
                borderColor: 'rgba(185,161,106,0.3)',
                y: -3,
                boxShadow: '0 20px 40px -10px rgba(0,0,0,0.5)',
                transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] }
              }}
            >
              <div>
                {/* Meta bar: Category & Status */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold"
                    style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}
                  >
                    {article.category}
                  </span>
                  <span className="text-[11px] font-mono" style={{ color: '#B8B4AA' }}>
                    {article.status}
                  </span>
                </div>

                {/* Article Title */}
                <h3
                  className="font-editorial text-xl font-bold mb-2.5 leading-snug transition-colors group-hover:text-[#B9A16A]"
                  style={{ color: '#F5F3ED' }}
                >
                  {article.title}
                </h3>

                {/* Summary */}
                <p className="text-xs leading-relaxed mb-6 line-clamp-3" style={{ color: '#DDD9D0' }}>
                  {article.summary}
                </p>
              </div>

              {/* Bottom Tags & Read Action */}
              <div
                className="pt-4 flex items-center justify-between"
                style={{ borderTop: '1px solid rgba(245,243,237,0.06)' }}
              >
                <div className="flex flex-wrap gap-1.5">
                  {article.tools.slice(0, 2).map((t) => (
                    <span
                      key={t}
                      className="text-[10px] font-mono px-2 py-0.5 rounded"
                      style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#B8B4AA' }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <span className="inline-flex items-center gap-1 text-xs font-semibold group-hover:translate-x-0.5 transition-transform" style={{ color: '#B9A16A' }}>
                  <span>View Overview</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Reader Modal */}
      <AnimatePresence>
        {activeArticle && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
            style={{ background: 'rgba(10,11,9,0.8)', backdropFilter: 'blur(12px)' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseArticle}
          >
            <motion.div
              className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto rounded-2xl p-6 sm:p-10"
              style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.1)' }}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={handleCloseArticle}
                className="absolute top-6 right-6 p-2 rounded-full transition-colors"
                style={{ background: 'rgba(245,243,237,0.06)', color: '#DDD9D0' }}
                onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.color = '#F5F3ED'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.color = '#DDD9D0'; }}
                aria-label="Close modal"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="pr-10 mb-6">
                <span
                  className="px-3 py-1 rounded-full text-xs font-mono font-semibold inline-block mb-3"
                  style={{ background: 'rgba(185,161,106,0.1)', color: '#B9A16A' }}
                >
                  {activeArticle.category} • {activeArticle.status}
                </span>
                <h2 className="font-editorial text-3xl font-bold mb-2" style={{ color: '#F5F3ED' }}>
                  {activeArticle.title}
                </h2>
                <p className="text-sm" style={{ color: '#B8B4AA' }}>
                  Target Publication: {activeArticle.datePlaceholder} • By Sri Ragav Surya
                </p>
              </div>

              <div
                className="space-y-6 text-sm leading-relaxed pt-6"
                style={{ borderTop: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
              >
                <div>
                  <h4 className="font-editorial text-lg font-bold mb-2" style={{ color: '#F5F3ED' }}>
                    Executive Summary
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: '#DDD9D0' }}>
                    {activeArticle.summary}
                  </p>
                </div>

                <div className="p-5 rounded-xl" style={{ background: 'rgba(245,243,237,0.03)', border: '1px solid rgba(245,243,237,0.07)' }}>
                  <h4 className="font-bold text-xs uppercase tracking-wider mb-2" style={{ color: '#B9A16A' }}>
                    Methodology & Architectural Approach
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#DDD9D0' }}>
                    {activeArticle.methodologyOverview}
                  </p>
                </div>

                <div className="p-5 rounded-xl" style={{ background: 'rgba(185,161,106,0.06)', border: '1px solid rgba(185,161,106,0.15)' }}>
                  <h4 className="font-bold text-xs uppercase tracking-wider mb-2" style={{ color: '#B9A16A' }}>
                    Intended Research Findings & Threat Model
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed" style={{ color: '#DDD9D0' }}>
                    {activeArticle.intendedFindings}
                  </p>
                </div>

                <div>
                  <h5 className="text-xs uppercase tracking-wider font-bold mb-2" style={{ color: '#B8B4AA' }}>
                    Tools & Environments Analyzed
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {activeArticle.tools.map(t => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-md text-xs font-mono"
                        style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 flex justify-end" style={{ borderTop: '1px solid rgba(245,243,237,0.08)' }}>
                <button
                  type="button"
                  onClick={handleCloseArticle}
                  className="px-6 py-2.5 rounded-full text-xs font-semibold transition-colors"
                  style={{ background: '#B9A16A', color: '#10110F' }}
                >
                  Close Publication Note
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
