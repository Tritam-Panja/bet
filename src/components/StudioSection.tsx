import React, { Suspense, lazy, useRef } from 'react';
import { motion } from 'framer-motion';
import DecryptedText from './DecryptedText';

const RoboticArmScene = lazy(() =>
  import('./RoboticArmScene').then((m) => ({ default: m.RoboticArmScene }))
);

export const StudioSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);

  return (
    <section
      id="studio"
      ref={sectionRef}
      className="relative w-full py-32 sm:py-44 px-6 sm:px-12 md:px-16 max-w-[1600px] mx-auto border-t border-white/10"
    >
      {/* Section Tag */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.8 }}
        className="flex items-center justify-between mb-16 sm:mb-24"
      >
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#52bfe0] animate-ping" />
          <span className="font-mono-code text-xs uppercase tracking-widest text-[#52bfe0]">
            (01) — The studio
          </span>
        </div>
        <span className="font-mono-code text-xs uppercase tracking-widest text-white/40">
          Bramha Evolving Techinfra
        </span>
      </motion.div>

      {/* Main Manifesto & 3D Robotic Arm Cell */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Reduced Text */}
        <div className="lg:col-span-6 flex flex-col gap-8 sm:gap-10">
          {/* Headline with DecryptedText Animation */}
          <div>
            <h2 className="font-archivo text-3xl sm:text-4xl md:text-[44px] xl:text-[52px] font-black uppercase tracking-tight text-[#edebd6] leading-[1.06] select-none">
              <DecryptedText
                text="IT OFTEN STARTS WITH A SIMPLE QUESTION: COULD THIS WORK BETTER?"
                animateOn="inViewHover"
                effect="scramble"
                sequential
                revealDirection="start"
                speed={45}
                maxIterations={12}
                hoverRadius={100}
                scrambleColor="#52bfe0"
                loop={false}
                useOriginalCharsOnly={false}
                characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
                className="text-[#edebd6]"
                encryptedClassName="text-[#52bfe0]/70 font-mono-code"
                clickMode="once"
              />
            </h2>
          </div>

          {/* Paragraph 1 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="font-inter text-base sm:text-lg md:text-xl text-[#edebd6]/85 font-light leading-relaxed">
              <span className="text-[#52bfe0] font-normal underline decoration-[#52bfe0]/40 decoration-1 underline-offset-4">
                <DecryptedText
                  text="Bramha Evolving Techinfra"
                  animateOn="inViewHover"
                  effect="scramble"
                  sequential
                  revealDirection="start"
                  speed={40}
                  maxIterations={10}
                  hoverRadius={80}
                  scrambleColor="#52bfe0"
                  loop={false}
                  useOriginalCharsOnly={false}
                  characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
                  className="text-[#edebd6] font-normal"
                  encryptedClassName="text-[#52bfe0]"
                  clickMode="once"
                />
              </span>{' '}
              turns that curiosity into websites, software and AI tools for businesses, and explores renewable energy, robotics and other future technologies.
            </p>
          </motion.div>

          {/* Paragraph 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="pt-8 border-t border-white/10"
          >
            <p className="font-inter text-sm sm:text-base text-[#edebd6]/70 font-light leading-relaxed">
              We aim to make useful ideas real and help people and businesses move forward. If that vision speaks to you, we welcome like-minded people and collaborators to connect with us.
            </p>

            <div className="mt-6 flex items-center gap-4">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 font-mono-code text-xs uppercase tracking-widest text-[#52bfe0] hover:text-[#edebd6] transition-colors duration-200"
              >
                <span>Connect with us</span>
                <span className="transform group-hover:translate-x-1.5 transition-transform duration-200">
                  →
                </span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Interactive 3D Robotic Arm Cell */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: false, amount: 0.2 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 w-full"
        >
          <Suspense
            fallback={
              <div className="w-full aspect-[16/10] rounded-2xl border border-white/[0.08] bg-[#07040f]" />
            }
          >
            <RoboticArmScene />
          </Suspense>
        </motion.div>
      </div>
    </section>
  );
};
