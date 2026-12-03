import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';

interface NavbarProps {
  showCenterLogo?: boolean;
  isMuted?: boolean;
  onToggleMute?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  showCenterLogo = true,
  isMuted = false,
  onToggleMute,
}) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { label: 'Studio', href: '#studio' },
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Contact', href: '#contact' },
    { label: 'Directors', href: '#directors' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-3 sm:px-5 py-3 sm:py-4 pointer-events-none">
      <div className="w-full max-w-[1600px] flex items-center justify-end pointer-events-auto">
        {/* Center Logo (glides here after intro video) */}
        {showCenterLogo && (
          <a
            href="#"
            className="absolute left-1/2 -translate-x-1/2 top-3 sm:top-4 pointer-events-auto mix-blend-screen"
          >
            <img
              src="/center-logo.png"
              alt="Bramha Evolving Techinfra"
              className="h-10 sm:h-14 md:h-16 max-w-[60vw] sm:max-w-none w-auto object-contain brightness-110 contrast-125 mix-blend-screen"
            />
          </a>
        )}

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
                        className="px-4 py-2 rounded-full text-xs font-mono-code tracking-wider uppercase text-[#edebd6]/70 hover:text-[#0a0a0c] hover:bg-[#52bfe0] transition-all duration-300"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </motion.nav>
              )}
            </AnimatePresence>

            {/* Background Audio Toggle */}
            {onToggleMute && (
              <button
                type="button"
                onClick={onToggleMute}
                aria-label={isMuted ? 'Unmute background audio' : 'Mute background audio'}
                className="flex items-center justify-center w-9 h-9 mr-2 rounded-lg bg-[#111114]/90 border border-white/[0.08] hover:border-[#52bfe0]/50 text-[#edebd6]/80 hover:text-[#52bfe0] transition-colors duration-200 cursor-pointer"
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            )}

            {/* Clean Menu Toggle Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation menu"
              className="group relative flex items-center justify-center px-3.5 py-2 rounded-lg bg-[#111114]/90 border border-white/[0.08] hover:border-[#52bfe0]/50 text-xs font-mono-code text-[#edebd6] hover:text-[#52bfe0] transition-colors duration-200 cursor-pointer"
            >
              <span>{isOpen ? '✕' : 'Menu'}</span>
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
                    className="font-inter text-lg font-semibold py-2.5 px-3 rounded-lg text-[#edebd6] hover:text-[#0a0a0c] hover:bg-[#52bfe0] transition-all duration-200"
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
