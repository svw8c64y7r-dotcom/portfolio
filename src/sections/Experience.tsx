import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Calendar, MapPin, CheckCircle2 } from 'lucide-react';
import { experienceData } from '../data/experience';

export const Experience: React.FC = () => {
  return (
    <section
      id="experience"
      className="py-16 lg:py-24 scroll-mt-20"
      style={{ background: '#10110F', borderTop: '1px solid rgba(245,243,237,0.06)' }}
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">

        {/* Header */}
        <motion.div
          className="mb-14"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            className="inline-block px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ background: 'rgba(185,161,106,0.1)', border: '1px solid rgba(185,161,106,0.2)', color: '#B9A16A' }}
          >
            Experience
          </span>
          <h2 className="font-editorial text-4xl sm:text-5xl font-bold tracking-tight" style={{ color: '#F5F3ED' }}>
            Professional Experience
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-10 max-w-4xl">
          {/* Animated line */}
          <motion.div
            className="absolute left-0 top-0 w-px"
            style={{ background: 'linear-gradient(to bottom, rgba(185,161,106,0.6), rgba(185,161,106,0.08))', originY: 0 }}
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          />

          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              className="relative mb-8 last:mb-0"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.1 + idx * 0.15 }}
            >
              {/* Timeline dot */}
              <motion.div
                className="absolute -left-[25px] sm:-left-[33px] top-6 w-3 h-3 rounded-full"
                style={{ background: '#B9A16A', boxShadow: '0 0 0 3px rgba(16,17,15,1), 0 0 0 5px rgba(185,161,106,0.25)' }}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.3 + idx * 0.15 }}
              />

              <div
                className="p-6 sm:p-8 rounded-2xl transition-all duration-300"
                style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.07)' }}
              >
                {/* Header row */}
                <div
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 mb-5"
                  style={{ borderBottom: '1px solid rgba(245,243,237,0.07)' }}
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1">
                      <h3 className="font-editorial text-2xl font-bold" style={{ color: '#F5F3ED' }}>
                        {exp.position}
                      </h3>
                      <span
                        className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                        style={{ background: 'rgba(185,161,106,0.14)', color: '#D4B978', border: '1px solid rgba(185,161,106,0.28)' }}
                      >
                        {exp.badge}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-sm mt-1">
                      <span className="inline-flex items-center gap-1.5 font-semibold" style={{ color: '#D4B978' }}>
                        <Building2 className="w-4 h-4" />
                        {exp.company}
                      </span>
                      <span style={{ color: 'rgba(245,243,237,0.2)' }}>•</span>
                      <span className="inline-flex items-center gap-1" style={{ color: '#DDD9D0' }}>
                        <MapPin className="w-3.5 h-3.5" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <span
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono self-start sm:self-center"
                    style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
                  >
                    <Calendar className="w-3.5 h-3.5" style={{ color: '#B9A16A' }} />
                    {exp.duration}
                  </span>
                </div>

                {/* Responsibilities */}
                <ul className="space-y-2.5">
                  {exp.responsibilities.map((item, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2.5 text-sm leading-relaxed" style={{ color: '#EAE7E0' }}>
                      <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#D4B978' }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tools */}
                {exp.toolsUsed && exp.toolsUsed.length > 0 && (
                  <div
                    className="mt-5 pt-4 flex flex-wrap gap-1.5"
                    style={{ borderTop: '1px solid rgba(245,243,237,0.06)' }}
                  >
                    {exp.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono"
                        style={{ background: 'rgba(245,243,237,0.04)', border: '1px solid rgba(245,243,237,0.08)', color: '#DDD9D0' }}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
