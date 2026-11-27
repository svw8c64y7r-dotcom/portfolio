import React from 'react';
import { 
  Trophy, 
  Award, 
  Flag, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Target
} from 'lucide-react';
import { achievementsData } from '../data/achievements';
import { useSound } from '../context/SoundContext';

export const Achievements: React.FC = () => {
  const { playClick } = useSound();

  return (
    <section id="achievements" className="py-24 bg-cream border-t border-navy/10 relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            <span>Competitive Honors</span>
          </div>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold text-navy tracking-tight">
            Honors & Achievements
          </h2>
          <p className="font-sans text-base sm:text-lg text-navy/70 mt-3 max-w-2xl">
            Verified competitive cybersecurity standing across international and national Capture The Flag (CTF) tournaments.
          </p>
        </div>

        {/* Minimalist Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievementsData.map((item, index) => {
            const isTop = index === 0 || index === 1;

            return (
              <div
                key={item.id}
                className="p-8 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top Rank Badge */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-forest/[0.08] text-forest flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-forest" />
                    </div>

                    <span className="px-3 py-1 rounded-full text-xs font-mono font-bold text-forest bg-forest/[0.08] border border-forest/15">
                      {item.rankBadge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-editorial text-2xl font-bold text-navy mb-2 leading-snug">
                    {item.title}
                  </h3>

                  {/* Platform / Host */}
                  <div className="flex items-center gap-2 text-xs font-sans text-navy/55 mb-4">
                    <Flag className="w-3.5 h-3.5 text-forest" />
                    <span>Host: <strong className="text-navy/80">{item.issuerOrHost}</strong></span>
                  </div>

                  {/* Description */}
                  <p className="font-sans text-xs sm:text-sm text-navy/70 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                {/* Challenge Domains / Topics */}
                <div className="pt-4 border-t border-navy/10">
                  <span className="text-[11px] uppercase tracking-wider font-bold text-navy/70 block mb-2">
                    Challenge Domains
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.platformsOrTopics?.map((topic, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-beige-50 border border-navy/10 text-[11px] font-mono text-navy/70"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
