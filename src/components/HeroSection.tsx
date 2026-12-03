import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import CrystalizedBall from './CrystalizedBall';

interface HeroSectionProps {
  isEntered?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ isEntered = true }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768
    );
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-12 px-6 sm:px-12 md:px-16 max-w-[1600px] mx-auto overflow-hidden"
    >
      {/* Center 3D Interactive CrystalizedBall */}
      <motion.div
        data-framer-name="Hero Sculpture"
        initial={{ opacity: 0, y: 120, scale: 0.8 }}
        animate={
          isEntered
            ? { opacity: 1, y: '-50%', scale: 1 }
            : { opacity: 0, y: 120, scale: 0.8 }
        }
        transition={{
          duration: 1.1,
          delay: 0.05,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="absolute top-[48%] md:top-[57%] left-1/2 -translate-x-1/2 w-[260px] sm:w-[400px] md:w-[520px] lg:w-[620px] aspect-square pointer-events-auto z-0"
      >
        <div className="w-full h-full relative flex items-center justify-center">
          <CrystalizedBall
            preset="nebula"
            color="#52bfe0"
            size={0.65}
            crackle={0.45}
            fill={0.45}
            interactive
            hoverStrength={0.75}
            strands={4}
            flares={0.5}
            glow={0}
            sparks={0.35}
            particleCount={isMobile ? 6500 : 18000}
            motion="orbit"
            particleShape="round"
            depth={1}
            sway={0.4}
            twinkle={1}
            haze={0}
            dustSpeed={0.6}
            speed={1}
            intro
            paused={!isVisible}
            className="w-full h-full"
          />
        </div>
      </motion.div>

      {/* Main Massive Headline (Cinematic Letter-Rise choreography with adjusted typography) */}
      <div className="relative z-10 select-none pointer-events-none mt-10 sm:mt-14 max-w-6xl">
        {/* Subtle Brand Tag */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4 sm:mb-6"
        >
          <span className="font-mono-code text-xs sm:text-sm uppercase tracking-[0.25em] text-[#52bfe0] font-semibold">
            Welcome to
          </span>
        </motion.div>

        {/* Primary Headline in balanced stacked typography */}
        <div className="flex flex-col tracking-[-0.035em] leading-[0.92] overflow-hidden">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="font-archivo text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[78px] font-black uppercase text-[#edebd6] drop-shadow-2xl"
          >
            Bramha Evolving
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isEntered ? { opacity: 0.92, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="font-archivo text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[78px] font-black uppercase text-[#edebd6]/90"
          >
            Techinfra
          </motion.h1>
        </div>
      </div>

      {/* Hero Bottom Bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-5 md:gap-8 pt-6 sm:pt-8 md:pt-10 border-t border-white/10 mt-60 sm:mt-48 md:mt-16"
      >
        {/* Supporting Proposition: Bottom-left corner */}
        <div className="max-w-xl">
          <p className="font-archivo text-xl sm:text-2xl md:text-3xl font-bold uppercase text-[#edebd6]/85 tracking-tight leading-snug">
            The next big possibility{' '}
            <span className="text-[#52bfe0] underline decoration-[#52bfe0]/40 decoration-2 underline-offset-4">
              will start with you
            </span>
          </p>
        </div>

        {/* Narrative bio paragraph */}
        <div className="max-w-md">
          <p className="font-inter text-base sm:text-lg text-[#edebd6]/80 font-normal leading-relaxed">
            We craft real-time 3D worlds, cinematic websites and interactive installations for brands that refuse to be ordinary.
          </p>
        </div>
      </motion.div>
    </section>
  );
};
