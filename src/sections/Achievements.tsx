import React from 'react';
import { Trophy, Flag } from 'lucide-react';
import { achievementsData } from '../data/achievements';

export const Achievements: React.FC = () => {
  const highlighted = achievementsData.filter(
    (item) => item.id === 'ctf-international-4th' || item.id === 'ctf-defcon-top50'
  );

  return (
    <section id="achievements" className="py-20 lg:py-24 bg-cream border-t border-navy/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="mb-12 max-w-2xl">
          <span className="inline-block px-3 py-1 rounded-full bg-forest/[0.08] text-forest text-xs font-semibold tracking-wider uppercase mb-3">
            Recognition
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-5xl font-bold text-navy tracking-tight">
            Competitive Cybersecurity Achievements
          </h2>
          <p className="font-sans text-base text-navy/75 mt-3">
            Verified competitive standings in international Capture The Flag (CTF) competitions testing real-world exploitation, forensics, and reverse engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {highlighted.map((item) => (
            <div
              key={item.id}
              className="p-8 rounded-3xl bg-white border border-navy/10 shadow-soft hover:shadow-card-hover hover:border-forest/30 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-forest/[0.08] text-forest flex items-center justify-center shrink-0">
                    <Trophy className="w-5 h-5" />
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-mono font-bold text-forest bg-forest/[0.08] border border-forest/15">
                    {item.rankBadge}
                  </span>
                </div>

                <h3 className="font-editorial text-2xl font-bold text-navy mb-2">
                  {item.title}
                </h3>

                <div className="flex items-center gap-2 text-xs text-muted mb-4">
                  <Flag className="w-3.5 h-3.5 text-forest" />
                  <span>Host / Division: <strong className="text-navy/80">{item.issuerOrHost}</strong></span>
                </div>

                <p className="font-sans text-sm text-navy/80 leading-relaxed mb-6">
                  {item.description}
                </p>
              </div>

              {item.platformsOrTopics && (
                <div className="pt-4 border-t border-navy/10">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-navy/70 block mb-2">
                    Skills Demonstrated
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {item.platformsOrTopics.map((topic) => (
                      <span
                        key={topic}
                        className="px-2.5 py-1 rounded-lg bg-cream border border-navy/10 text-xs font-mono text-navy/85"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
