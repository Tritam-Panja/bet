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
      className="relative min-h-[100dvh] w-full flex flex-col justify-between pt-20 sm:pt-24 pb-8 sm:pb-10 px-6 sm:px-12 md:px-16 max-w-[1600px] mx-auto overflow-hidden"
    >
      {/* Main Massive Headline */}
      <div className="relative z-10 select-none pointer-events-none mt-4 sm:mt-6 max-w-6xl">
        {/* Subtle Brand Tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-3 sm:mb-4"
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
            className="font-archivo text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[74px] font-black uppercase text-[#edebd6] drop-shadow-2xl"
          >
            Bramha Evolving
          </motion.h1>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isEntered ? { opacity: 0.92, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="font-archivo text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[74px] font-black uppercase text-[#edebd6]/90"
          >
            Techinfra
          </motion.h1>
        </div>
      </div>

      {/* Relative Center 3D Interactive CrystalizedBall (adapts proportionally to any viewport width & height) */}
      <motion.div
        data-framer-name="Hero Sculpture"
        initial={{ opacity: 0, y: 40, scale: 0.85 }}
        animate={
          isEntered
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 40, scale: 0.85 }
        }
        transition={{
          duration: 1.0,
          delay: 0.05,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="relative z-0 flex-1 w-full flex items-center justify-center -mt-3 sm:-mt-6 mb-3 sm:mb-6 pointer-events-auto"
      >
        <div className="relative w-[min(74vw,38dvh)] sm:w-[min(56vw,44dvh)] md:w-[min(48vw,48dvh)] lg:w-[min(42vw,52dvh)] max-w-[560px] min-w-[220px] aspect-square flex items-center justify-center">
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

      {/* Hero Bottom Bar */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={isEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
        transition={{ duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex flex-col md:flex-row items-start md:items-end justify-between gap-4 sm:gap-6 md:gap-8 pt-5 sm:pt-6 border-t border-white/10"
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
