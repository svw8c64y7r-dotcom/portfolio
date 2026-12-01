import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Download, Mail, Github, Linkedin, Shield } from 'lucide-react';
import { personalData } from '../data/personal';
import { useSound } from '../context/SoundContext';

const ROLES = [
  'Cybersecurity Engineer',
  'VAPT Practitioner',
  'Security Researcher',
  'Python Automation Developer',
  'Digital Forensics Enthusiast',
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

export const Hero: React.FC = () => {
  const { playClick } = useSound();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(timer);
  }, []);

  const verifiedHighlights = [
    { label: 'Education', value: 'M.Sc. InfoSec & DFIR', sub: '8.3 CGPA • Karunya Institute' },
    { label: 'CTF Standing', value: '4th Place & Top 50', sub: 'International & DEFCON CTF' },
    { label: 'Experience', value: 'Pitowings', sub: 'Cyber Security Engineer (2025)' },
    { label: 'Case Studies', value: '4 Core Projects', sub: 'Scanner, CyberTwin, VAPT, SOC/DFIR' },
  ];

  return (
    <section
      id="home"
      className="relative flex items-center pt-24 pb-12 lg:pt-32 lg:pb-20 bg-[#10110F] text-[#F5F3ED] overflow-hidden bg-grid-pattern"
    >
      {/* Subtle floating ambient glows */}
      <div
        className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none animate-ambient-glow"
        style={{ background: 'radial-gradient(circle, rgba(185,161,106,0.06) 0%, transparent 70%)', transform: 'translate(20%, -20%)' }}
      />
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none animate-ambient-glow"
        style={{ background: 'radial-gradient(circle, rgba(163,177,138,0.05) 0%, transparent 70%)', transform: 'translate(-20%, 20%)', animationDelay: '-7s' }}
      />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">

            {/* Status Badge */}
            <motion.div
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.1}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-6 cursor-default transition-transform hover:scale-105"
              style={{ background: 'rgba(185,161,106,0.08)', border: '1px solid rgba(185,161,106,0.25)' }}
            >
              <span className="w-2 h-2 rounded-full bg-[#B9A16A] animate-pulse" />
              <span className="text-xs font-semibold tracking-widest text-[#B9A16A] uppercase font-mono">
                Cybersecurity Portfolio · VAPT & Research
              </span>
            </motion.div>

            {/* Name with subtle character-staggered cinematic reveal */}
            <div className="overflow-hidden mb-2">
              <motion.h1
                className="font-editorial text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#F5F3ED] leading-[1.05]"
                initial={{ opacity: 0, y: 45 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
              >
                Sri Ragav<br />
                <span className="relative inline-block">
                  Surya A.
                  <motion.span
                    className="absolute bottom-1 left-0 w-full h-[2px] bg-gradient-to-r from-[#B9A16A] to-transparent"
                    initial={{ scaleX: 0, originX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 1.1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  />
                </span>
              </motion.h1>
            </div>

            {/* Rotating Professional Roles */}
            <motion.div
              className="flex items-center gap-3 mb-5 h-9"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.45, duration: 0.6 }}
            >
              <div className="w-7 h-[2px] bg-[#B9A16A]" />
              <div className="relative overflow-hidden h-8 flex items-center">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    className="text-base sm:text-lg font-semibold text-[#B9A16A] tracking-wide whitespace-nowrap"
                    initial={{ opacity: 0, y: 22, filter: 'blur(4px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -22, filter: 'blur(4px)' }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Bio */}
            <motion.p
              className="text-sm sm:text-base leading-relaxed max-w-xl mb-8"
              style={{ color: '#DDD9D0' }}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.55}
            >
              M.Sc. Information Security & Digital Forensics researcher with industry VAPT experience at Pitowings. I specialize in manual web penetration testing, Python-based security automation, and forensic/SOC threat analysis to identify vulnerabilities and build practical defenses.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              className="flex flex-wrap items-center gap-3.5 mb-8 w-full sm:w-auto"
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.7}
            >
              <motion.a
                href="#projects"
                onClick={() => playClick && playClick()}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 shadow-lg cursor-pointer"
                style={{
                  background: '#B9A16A',
                  color: '#10110F',
                  boxShadow: '0 4px 20px rgba(185,161,106,0.25)',
                }}
              >
                <span>Explore My Projects</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.a>

              <motion.a
                href="/resume/Sri_Ragav_Surya_Resume.pdf"
                download="Sri_Ragav_Surya_Resume.pdf"
                onClick={() => playClick && playClick()}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-sm font-semibold transition-all duration-300 cursor-pointer"
                style={{
                  background: 'rgba(245,243,237,0.05)',
                  border: '1px solid rgba(245,243,237,0.12)',
                  color: '#F5F3ED',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(185,161,106,0.4)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.borderColor = 'rgba(245,243,237,0.12)'; }}
              >
                <Download className="w-4 h-4 text-[#B9A16A]" />
                <span>Download Resume</span>
              </motion.a>

              <motion.a
                href="#contact"
                onClick={() => playClick && playClick()}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full text-sm font-medium transition-colors"
                style={{ color: '#DDD9D0' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#B9A16A'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#DDD9D0'; }}
              >
                <Mail className="w-4 h-4" />
                <span>Contact Me</span>
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex items-center gap-5 pt-5 w-full"
              style={{ borderTop: '1px solid rgba(245,243,237,0.08)' }}
              variants={fadeUp}
              initial="hidden"
              animate="show"
              custom={0.85}
            >
              <span className="text-xs uppercase tracking-widest font-bold" style={{ color: '#B8B4AA' }}>
                Profiles
              </span>
              <motion.a
                href={personalData.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick && playClick()}
                whileHover={{ scale: 1.08, y: -1 }}
                className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                style={{ color: '#DDD9D0' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#B9A16A'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#DDD9D0'; }}
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </motion.a>
              <motion.a
                href={personalData.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => playClick && playClick()}
                whileHover={{ scale: 1.08, y: -1 }}
                className="inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                style={{ color: '#DDD9D0' }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#B9A16A'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#DDD9D0'; }}
              >
                <Github className="w-4 h-4" />
                <span>GitHub</span>
              </motion.a>
            </motion.div>
          </div>

          {/* Right Column: Portrait Card with Entrance Animation */}
          <motion.div
            className="lg:col-span-5 flex items-center justify-center"
            initial={{ opacity: 0, scale: 0.94, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1], delay: 0.35 }}
          >
            <div className="relative w-full max-w-xs sm:max-w-sm group">
              {/* Soft ambient aura */}
              <div
                className="absolute inset-0 rounded-3xl opacity-35 blur-2xl transition-opacity duration-700 group-hover:opacity-50"
                style={{ background: 'radial-gradient(circle, rgba(185,161,106,0.35), transparent 70%)' }}
              />
              <div
                className="relative rounded-3xl overflow-hidden p-2.5 transition-all duration-500 hover-gold-glow"
                style={{ background: '#191B18', border: '1px solid rgba(245,243,237,0.09)' }}
              >
                <div className="relative aspect-[4/4.5] rounded-2xl overflow-hidden" style={{ background: '#222420' }}>
                  <img
                    src="/assets/profile.jpg"
                    alt="Sri Ragav Surya A."
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="eager"
                    style={{ filter: 'contrast(1.03) brightness(0.96)' }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: 'linear-gradient(to top, rgba(16,17,15,0.65) 0%, transparent 60%)' }}
                  />
                  <div
                    className="absolute bottom-3 left-3 right-3 p-3 rounded-xl flex items-center justify-between"
                    style={{ background: 'rgba(25,27,24,0.92)', border: '1px solid rgba(245,243,237,0.1)', backdropFilter: 'blur(12px)' }}
                  >
                    <div>
                      <p className="text-xs font-semibold" style={{ color: '#F5F3ED' }}>M.Sc. InfoSec & Digital Forensics</p>
                      <p className="text-[11px]" style={{ color: '#DDD9D0' }}>Karunya Institute of Technology</p>
                    </div>
                    <span className="w-2 h-2 rounded-full bg-[#A3B18A]" style={{ boxShadow: '0 0 6px rgba(163,177,138,0.7)' }} />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Highlights Strip */}
        <motion.div
          className="mt-14 pt-8 grid grid-cols-2 md:grid-cols-4 gap-6"
          style={{ borderTop: '1px solid rgba(245,243,237,0.08)' }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.95 }}
        >
          {verifiedHighlights.map((item, i) => (
            <motion.div
              key={item.label}
              className="pl-4 transition-transform duration-300 hover:translate-x-1"
              style={{ borderLeft: '2px solid rgba(185,161,106,0.35)' }}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 1.05 + i * 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="text-xs uppercase tracking-widest font-bold mb-1" style={{ color: '#B8B4AA' }}>
                {item.label}
              </div>
              <div className="font-editorial text-lg sm:text-xl font-bold leading-snug" style={{ color: '#F5F3ED' }}>
                {item.value}
              </div>
              <div className="text-xs mt-0.5" style={{ color: '#DDD9D0' }}>
                {item.sub}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
