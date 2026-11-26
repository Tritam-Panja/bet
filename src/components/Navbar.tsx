import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Studio', href: '#studio' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
    { label: 'Directors', href: '#directors' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 sm:px-8 py-4 sm:py-6 pointer-events-none">
      <div className="w-full max-w-[1600px] flex items-center justify-between pointer-events-auto">
        {/* Brand */}
        <a
          href="#"
          className="flex items-center gap-4 ml-0 sm:ml-6 md:ml-8 mt-0 sm:mt-2 group transition-opacity duration-300 hover:opacity-85"
        >
          <img
            src="/bet-logo-navbar.png"
            alt="Bramha Evolving Techinfra Logo"
            className="h-11 sm:h-24 md:h-28 w-auto object-contain drop-shadow-[0_0_14px_rgba(177,115,240,0.35)] transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Right side Menu Toggle & Expandable Links */}
        <div className="relative flex items-center">
          <div
            className={`flex items-center rounded-full transition-all duration-300 ${
              isOpen
                ? 'p-1.5 bg-[#16161a]/85 backdrop-blur-md border border-white/10 shadow-2xl'
                : 'bg-transparent border border-transparent'
            }`}
          >
            {/* Desktop Slide-out Nav Links */}
            <AnimatePresence>
              {isOpen && (
                <motion.nav
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 'auto', opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="hidden md:flex items-center overflow-hidden pr-2"
                >
                  <div className="flex items-center gap-1.5 whitespace-nowrap pl-2">
                    {navLinks.map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className="px-4 py-2 rounded-full text-xs font-mono-code tracking-wider uppercase text-[#edebd6]/70 hover:text-[#0a0a0c] hover:bg-[#B173F0] transition-all duration-300"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>

            {/* Custom Logo Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="group relative flex items-center justify-center bg-transparent transition-opacity duration-300 hover:opacity-85 cursor-pointer"
            >
              <img
                src="/brand-logo.png"
                alt="Menu"
                className={`h-6 sm:h-10 md:h-12 w-auto object-contain mix-blend-screen drop-shadow-[0_0_12px_rgba(177,115,240,0.35)] transition-all duration-300 group-hover:scale-105 ${
                  isOpen ? 'opacity-0 scale-75' : 'opacity-100 scale-100'
                }`}
              />
              <span
                className={`absolute font-mono-code text-sm font-bold tracking-widest text-[#edebd6] group-hover:text-[#B173F0] uppercase transition-all duration-300 ${
                  isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-75 pointer-events-none'
                }`}
              >
                ✕
              </span>
            </button>
          </div>

          {/* Mobile Drawer (When screen width < md) */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -15, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -15, scale: 0.96 }}
                transition={{ duration: 0.25 }}
                className="md:hidden absolute right-0 top-14 w-64 p-5 rounded-2xl bg-[#16161a]/95 backdrop-blur-xl border border-white/10 flex flex-col gap-2 shadow-2xl pointer-events-auto"
              >
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="font-inter text-lg font-semibold py-2.5 px-3 rounded-lg text-[#edebd6] hover:text-[#0a0a0c] hover:bg-[#B173F0] transition-all duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
};
