import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DecryptedText from './DecryptedText';

interface Director {
  id: string;
  firstName: string;
  lastName: string;
  designation: string;
  bio: string;
  image: string;
  imagePosition?: string;
  imageFit?: 'cover' | 'contain';
  imageBgClass?: string;
}

const DIRECTORS: Director[] = [
  {
    id: 'chirag-godse',
    firstName: 'Chirag',
    lastName: 'Godse',
    designation: 'Founder, Director & CEO',
    bio: `I'm Chirag Godse, Founder, Director and CEO of Bramha Evolving Techinfra. My team and I are working on future technologies, including renewable energy and robotics, with a vision to create practical innovations that make the world a better place. Today, we also help businesses through web and software development and AI automation.`,
    image: '/directors/chirag-godse.png',
    imageFit: 'contain',
    imagePosition: 'center center',
    imageBgClass: 'bg-white p-2',
  },
  {
    id: 'ujas-shah',
    firstName: 'Ujas',
    lastName: 'Shah',
    designation: 'Founder & Director',
    bio: `I'm Ujas Shah, an entrepreneur and technology enthusiast passionate about innovation and emerging technologies. As the Founder & Director of Bramha Evolving Techinfra Pvt. Ltd., I lead the vision of transforming ideas into impactful solutions through AI, software development, automation, and product engineering. My mission is to build technology that solves real-world challenges, drives innovation, and creates lasting value.`,
    image: '/directors/ujas-shah.jpeg',
    imagePosition: 'center 15%',
  },
];

interface DirectorsSectionProps {
  embedded?: boolean;
}

export const DirectorsSection: React.FC<DirectorsSectionProps> = ({ embedded = false }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const director = DIRECTORS[activeIndex];

  const handleNext = () => setActiveIndex((prev) => (prev + 1) % DIRECTORS.length);
  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + DIRECTORS.length) % DIRECTORS.length);

  return (
    <section
      id="directors"
      className={`relative w-full py-16 sm:py-24 lg:py-32 border-t border-white/10 overflow-hidden ${embedded
          ? ''
          : 'px-6 sm:px-12 md:px-16 max-w-[1600px] mx-auto'
        }`}
    >
      {/* Section Header */}
      <div className="flex items-center justify-between mb-10 sm:mb-16 lg:mb-20">
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#B173F0] animate-ping" />
          <span className="font-mono-code text-xs uppercase tracking-widest text-[#B173F0]">
            (04) — Leadership
          </span>
        </div>
        <span className="font-mono-code text-xs uppercase tracking-widest text-white/40">
          Directors
        </span>
      </div>

      {/* Main Director Showcase (Reference layout adapted to site design language) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-10 items-center">
        {/* Left Column on Desktop, Below Portrait on Mobile: Name, Divider, Designation & Bio */}
        <div className="lg:col-span-6 min-w-0 order-2 lg:order-1 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={director.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col min-w-0"
            >
              {/* Stacked Bold Name */}
              <h2 className="font-archivo text-4xl sm:text-6xl md:text-7xl xl:text-[84px] font-black uppercase tracking-tight text-[#B173F0] leading-[0.94] select-none break-words">
                <span className="block">
                  <DecryptedText
                    text={director.firstName}
                    animateOn="view"
                    effect="scramble"
                    sequential
                    revealDirection="start"
                    speed={35}
                    maxIterations={10}
                    scrambleColor="#edebd6"
                    className="text-[#B173F0]"
                    encryptedClassName="text-[#edebd6]/60 font-mono-code"
                  />
                </span>
                <span className="block text-[#edebd6] mt-1">
                  <DecryptedText
                    text={director.lastName}
                    animateOn="view"
                    effect="scramble"
                    sequential
                    revealDirection="start"
                    speed={35}
                    maxIterations={10}
                    scrambleColor="#B173F0"
                    className="text-[#edebd6]"
                    encryptedClassName="text-[#B173F0]/70 font-mono-code"
                  />
                </span>
              </h2>

              {/* Designation */}
              <span className="mt-3 sm:mt-5 font-mono-code text-[11px] sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#B173F0]">
                {director.designation}
              </span>

              {/* Signature Horizontal Divider Line */}
              <div className="w-20 sm:w-28 h-[1px] bg-[#B173F0]/60 my-4 sm:my-7" />

              {/* Bio Copy */}
              <p className="font-inter text-sm sm:text-lg text-[#edebd6]/80 font-light leading-relaxed max-w-xl text-pretty">
                {director.bio}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Director Switcher Controls */}
          <div className="mt-7 sm:mt-10 flex flex-wrap items-center justify-between lg:justify-start gap-3 sm:gap-4">
            <div className="flex items-center gap-2">
              {DIRECTORS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-full font-mono-code text-[11px] sm:text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${idx === activeIndex
                      ? 'bg-[#B173F0] text-[#0a0a0c] font-bold shadow-[0_0_20px_rgba(177,115,240,0.4)]'
                      : 'bg-white/5 text-[#edebd6]/60 hover:text-[#edebd6] hover:bg-white/10 border border-white/10'
                    }`}
                >
                  0{idx + 1} · {item.firstName}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 lg:ml-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous director"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-white/5 hover:border-[#B173F0] hover:text-[#B173F0] text-[#edebd6] flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next director"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/15 bg-white/5 hover:border-[#B173F0] hover:text-[#B173F0] text-[#edebd6] flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Right Column on Desktop, Top on Mobile: Framed Portrait */}
        <div className="lg:col-span-5 min-w-0 order-1 lg:order-2 flex items-center justify-center">
          <div className="relative w-full max-w-[260px] sm:max-w-[360px] lg:max-w-[420px] aspect-[4/5] pt-3 pl-3 sm:pt-6 sm:pl-6">
            {/* Accent Rectangular Frame behind/offset around portrait */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-6 bottom-6 border border-[#B173F0]/65 pointer-events-none"
            />

            {/* Portrait Container */}
            <div className="relative w-full h-full overflow-hidden bg-[#121216] border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.65)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={director.id}
                  src={director.image}
                  alt={`${director.firstName} ${director.lastName} — ${director.designation}`}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  style={{ objectPosition: director.imagePosition ?? 'center top' }}
                  className={`w-full h-full ${director.imageFit === 'contain' ? 'object-contain' : 'object-cover'} ${director.imageBgClass ?? ''} grayscale-[20%] contrast-105 hover:grayscale-0 transition-all duration-500`}
                />
              </AnimatePresence>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c]/70 via-transparent to-transparent pointer-events-none"
              />
            </div>
          </div>
        </div>

        {/* Far-Right Vertical Pagination Dots (matching reference) */}
        <div className="hidden lg:flex lg:col-span-1 flex-col items-end justify-center gap-4">
          {DIRECTORS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Select ${item.firstName} ${item.lastName}`}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${idx === activeIndex
                  ? 'bg-[#B173F0] scale-125 shadow-[0_0_12px_rgba(177,115,240,0.85)]'
                  : 'bg-white/25 hover:bg-white/60'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
