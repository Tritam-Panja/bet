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
}

const DIRECTORS: Director[] = [
  {
    id: 'chirag-godse',
    firstName: 'Chirag',
    lastName: 'Godse',
    designation: 'Founder, Director & CEO',
    bio: 'I’m Chirag Godse, Founder, Director and CEO of Bramha Evolving Techinfra. My team and I are working on future technologies, including renewable energy and robotics, with a vision to create practical innovations that make the world a better place. Today, we also help businesses through web and software development and AI automation.',
    image: '/directors/chirag-godse.webp',
  },
  {
    id: 'ujas-shah',
    firstName: 'Ujas',
    lastName: 'Shah',
    designation: 'Founder & Director',
    bio: 'I’m Ujas Shah, Founder and Director of Bramha Evolving Techinfra. I work on the company’s AI and software solutions, while also contributing to our future-focused projects. Together, we aim to create practical technologies that help businesses and make a positive difference in the world.',
    image: '/directors/ujas-shah.jpg',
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
      className={`relative w-full py-24 sm:py-32 border-t border-white/10 ${
        embedded
          ? ''
          : 'px-6 sm:px-12 md:px-16 max-w-[1600px] mx-auto'
      }`}
    >
      {/* Section Header */}
      <div className="flex items-center justify-between mb-16 sm:mb-20">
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Name, Divider, Designation & Bio */}
        <div className="lg:col-span-6 flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={director.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              {/* Stacked Bold Name */}
              <h2 className="font-archivo text-5xl sm:text-6xl md:text-7xl xl:text-[84px] font-black uppercase tracking-tight text-[#B173F0] leading-[0.94] select-none">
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
              <span className="mt-5 font-mono-code text-xs sm:text-sm uppercase tracking-[0.22em] text-[#B173F0]">
                {director.designation}
              </span>

              {/* Signature Horizontal Divider Line */}
              <div className="w-28 h-[1px] bg-[#B173F0]/60 my-6 sm:my-7" />

              {/* Bio Copy */}
              <p className="font-inter text-base sm:text-lg text-[#edebd6]/80 font-light leading-relaxed max-w-xl">
                {director.bio}
              </p>
            </motion.div>
          </AnimatePresence>

          {/* Director Switcher Controls */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              {DIRECTORS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className={`px-4 py-2 rounded-full font-mono-code text-xs uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                    idx === activeIndex
                      ? 'bg-[#B173F0] text-[#0a0a0c] font-bold shadow-[0_0_20px_rgba(177,115,240,0.4)]'
                      : 'bg-white/5 text-[#edebd6]/60 hover:text-[#edebd6] hover:bg-white/10 border border-white/10'
                  }`}
                >
                  0{idx + 1} · {item.firstName}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 ml-auto sm:ml-2">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous director"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-[#B173F0] hover:text-[#B173F0] text-[#edebd6] flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                ←
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next director"
                className="w-10 h-10 rounded-full border border-white/15 bg-white/5 hover:border-[#B173F0] hover:text-[#B173F0] text-[#edebd6] flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                →
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Framed Portrait (matching reference composition) */}
        <div className="lg:col-span-5 flex items-center justify-center">
          <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] pt-4 pl-4 sm:pt-6 sm:pl-6">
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
                  className="w-full h-full object-cover object-top grayscale-[20%] contrast-105 hover:grayscale-0 transition-all duration-500"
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
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                idx === activeIndex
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
