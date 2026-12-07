import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import DecryptedText from './DecryptedText';
import { DirectorsSection } from './DirectorsSection';

export const ContactFooter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
  }, []);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubscribed(true);
  };

  return (
    <footer id="contact" className="relative w-full pt-28 sm:pt-36 pb-12 px-6 sm:px-12 md:px-16 max-w-[1600px] mx-auto border-t border-white/10">
      {/* Contact Section Header */}
      <div className="flex items-center justify-between mb-16">
        <span className="font-mono-code text-xs uppercase tracking-widest text-[#52bfe0]">
          (03) — Start a project
        </span>
        <span className="font-mono-code text-xs uppercase tracking-widest text-white/40">
          Available Q2 2026
        </span>
      </div>

      {/* Got a bold idea? Main Call to Action */}
      <div className="mb-24 sm:mb-36">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col"
        >
          <h2 className="font-archivo text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-extrabold uppercase text-[#edebd6] leading-[0.9]">
            <DecryptedText
              text="Got a bold idea?"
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
        </motion.div>

        <div className="mt-12 sm:mt-16">
          <a
            href={
              isMobile
                ? 'mailto:bramha030405@gmail.com'
                : 'https://mail.google.com/mail/?view=cm&fs=1&to=bramha030405@gmail.com'
            }
            target={isMobile ? undefined : '_blank'}
            rel={isMobile ? undefined : 'noopener noreferrer'}
            className="group inline-flex items-center gap-3 sm:gap-4 text-lg sm:text-4xl md:text-5xl font-mono-code uppercase text-[#52bfe0] hover:text-[#edebd6] transition-colors duration-300 break-all"
          >
            <span className="underline decoration-[#52bfe0]/40 underline-offset-8">
              bramha030405@gmail.com
            </span>
            <span className="inline-block flex-none transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300">
              ↗
            </span>
          </a>
        </div>
      </div>

      {/* Directors Section (right after Start a project CTA) */}
      <DirectorsSection embedded />

      {/* Grid: Studio details, Socials, Newsletter */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pt-16 border-t border-white/10">
        {/* Studio Info */}
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono-code text-xs uppercase tracking-widest text-[#52bfe0]">
            Studio
          </span>
          <p className="font-inter text-sm sm:text-base text-[#edebd6]/80 leading-relaxed font-light">
            103 Upper, Andheri Industrial Estate,<br />
            Off Veera Desai Road, Near Yash Raj Films, Opp Chitrakoot Banquets,<br />
            Andheri West, Mumbai 400053<br />
            <a href="tel:+918169173447" className="hover:text-[#52bfe0] transition-colors duration-200 inline-block mt-1">
              +91 816 917 3447
            </a>
          </p>
        </div>

        {/* Social Links */}
        <div className="md:col-span-4 flex flex-col gap-3">
          <span className="font-mono-code text-xs uppercase tracking-widest text-[#52bfe0]">
            Follow
          </span>
          <div className="flex flex-col gap-2 font-mono-code text-sm text-[#edebd6]/80">
            <a
              href="https://www.instagram.com/bramhaevolvingtechinfra?utm_source=ig_web_button_share_sheet&cnvx=ZDNlZDc0MzIxNw=="
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#52bfe0] transition-colors duration-200"
            >
              Instagram ↗
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#52bfe0] transition-colors duration-200"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://wa.me/918169173447?text=Hey!%20I've%20got%20a%20bold%20idea%20!!"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#52bfe0] transition-colors duration-200"
            >
              WhatsApp ↗
            </a>
          </div>
        </div>

        {/* Newsletter Form */}
        <div className="md:col-span-4 min-w-0 flex flex-col gap-3">
          <span className="font-mono-code text-xs uppercase tracking-widest text-[#52bfe0]">
            Newsletter
          </span>
          <p className="font-inter text-sm text-[#edebd6]/70 font-light">
            Studio notes, once a month. No spam.
          </p>

          {subscribed ? (
            <div className="p-4 rounded-xl bg-[#52bfe0]/10 border border-[#52bfe0]/30 text-[#52bfe0] font-mono-code text-xs">
              Thank you for subscribing to our studio notes.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-2.5 mt-2 w-full">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full min-w-0 sm:flex-1 h-12 px-5 py-3 rounded-full bg-white/5 border border-white/10 text-sm font-mono-code text-[#edebd6] placeholder:text-white/35 focus:outline-none focus:border-[#52bfe0] transition-colors duration-200"
              />
              <button
                type="submit"
                className="w-full sm:w-auto flex-none h-12 px-7 rounded-full bg-[#52bfe0] hover:bg-[#edebd6] text-[#0a0a0c] font-mono-code text-xs font-bold uppercase tracking-wider transition-colors duration-300 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Massive Brand Symbol Watermark Display */}
      <div className="pt-24 sm:pt-36 pb-12 select-none overflow-hidden flex items-center justify-center">
        <img
          src="/footer-logo.png"
          alt="BET"
          style={{
            filter:
              'drop-shadow(0 0 10px rgba(255, 255, 255, 0.85)) drop-shadow(0 0 26px rgba(255, 255, 255, 0.45))',
          }}
          className="w-full h-auto object-contain opacity-45 pointer-events-none select-none"
        />
      </div>

      {/* Copyright & Meta Bottom bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5 font-mono-code text-xs text-white/40">
        <div>© 2026 BET. All rights reserved.</div>
        <div className="flex items-center gap-6">
          <span>WebGL • Three • Framer Motion</span>
          <span>Crafted with Precision</span>
        </div>
      </div>
    </footer>
  );
};

