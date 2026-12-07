import { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { motion, AnimatePresence } from 'framer-motion';
import { RingField } from './components/RingField';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StudioSection } from './components/StudioSection';
import { WorkSection } from './components/WorkSection';
import { ServicesSection } from './components/ServicesSection';
import { ClientTicker } from './components/ClientTicker';
import { ContactFooter } from './components/ContactFooter';
import { Preloader } from './components/Preloader';

function App() {
  const [introStage, setIntroStage] = useState<'preloader' | 'video' | 'moving' | 'entered'>('preloader');
  const [isMuted, setIsMuted] = useState(false);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768
      : false
  );
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const hasEntered = introStage === 'entered';
  const showScene = introStage === 'moving' || introStage === 'entered';

  useEffect(() => {
    const check = () =>
      setIsMobile(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || window.innerWidth < 768);
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const handleEnter = () => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
    setIntroStage('video');
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => setIntroStage('moving'));
      }
    }
    if (audioRef.current) {
      audioRef.current.volume = 0.45;
      audioRef.current.muted = false;
      audioRef.current.play().catch(() => {});
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (audioRef.current) {
        audioRef.current.muted = next;
        if (!next && audioRef.current.paused) {
          audioRef.current.play().catch(() => {});
        }
      }
      return next;
    });
  };

  const handleVideoComplete = () => {
    setIntroStage('moving');
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    // Detect iOS (iPhone / iPad / iPod) or touch devices where native momentum scroll is superior
    const isTouchOrIOS =
      typeof window !== 'undefined' &&
      (('ontouchstart' in window) ||
        navigator.maxTouchPoints > 0 ||
        /iPad|iPhone|iPod/.test(navigator.userAgent));

    if (isTouchOrIOS) {
      // Allow iOS Safari native elastic momentum scrolling (prevents scroll locking)
      return;
    }

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    let animId = 0;
    function raf(time: number) {
      lenis.raf(time);
      animId = requestAnimationFrame(raf);
    }

    animId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen w-full bg-transparent text-[#edebd6] overflow-x-hidden selection:bg-[#52bfe0] selection:text-[#0a0a0c]">
      {/* Global Looping Background Audio */}
      <audio ref={audioRef} src="/bg-audio.mpeg" loop preload="auto" />

      {/* Intro Preloader with Cipher Text Reveal & Enter button */}
      {introStage === 'preloader' && (
        <Preloader onEnter={handleEnter} />
      )}

      {/* Preloaded Intro Video (hidden during preloader so it buffers smoothly, shown on click) */}
      <AnimatePresence>
        {(introStage === 'preloader' || introStage === 'video') && (
          <motion.div
            key="intro-video"
            initial={false}
            animate={{ opacity: introStage === 'video' ? 1 : 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className={`fixed inset-0 bg-black flex items-center justify-center overflow-hidden ${
              introStage === 'video' ? 'z-50 pointer-events-auto' : '-z-10 pointer-events-none'
            }`}
          >
            <video
              ref={videoRef}
              src={isMobile ? '/intro-animation-mobile.mp4' : '/intro-animation.mp4'}
              preload="auto"
              muted
              playsInline
              disablePictureInPicture
              controls={false}
              onEnded={handleVideoComplete}
              className={`w-full h-full ${isMobile ? 'object-cover' : 'object-contain'}`}
            />
            {introStage === 'video' && (
              <button
                type="button"
                onClick={handleVideoComplete}
                className="absolute bottom-6 right-6 px-4 py-2 rounded-lg bg-white/10 hover:bg-[#52bfe0] text-[#edebd6] hover:text-[#0a0a0c] font-mono-code text-xs transition-colors duration-200 cursor-pointer"
              >
                Skip →
              </button>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Center Logo Moving Upwards to Navbar Center (GPU transform-only for 60fps) */}
      {introStage === 'moving' && (
        <motion.img
          src="/center-logo.png"
          alt="Bramha Evolving Techinfra"
          initial={{ y: '42vh', scale: 2.0, opacity: 1 }}
          animate={{ y: 0, scale: 1, opacity: 1 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          onAnimationComplete={() => setIntroStage('entered')}
          style={{ willChange: 'transform' }}
          className="fixed top-3 sm:top-4 left-1/2 -translate-x-1/2 z-50 h-10 sm:h-14 md:h-16 max-w-[60vw] sm:max-w-none w-auto object-contain pointer-events-none"
        />
      )}

      {/* Ring Field Ambient Particle Background (deferred until intro video finishes) */}
      {showScene && (
        <RingField
          innerColor="#52bfe0"
          outerColor="#7ec8dd"
          backgroundColor="#08080a"
          ringCount={7}
          speed={0.8}
          waveIntensity={1.2}
          particleCount={160}
          grain={0.3}
          interactive={true}
        />
      )}

      {/* Adaptive Custom Cursor */}
      <CustomCursor
        color="rgb(82, 191, 224)"
        dotSize={8}
        ringSize={36}
        linkSize={64}
        bubbleSize={110}
        ringColor="rgba(237, 235, 230, 0.45)"
        labelColor="rgb(10, 10, 12)"
        viewLabel="View"
        exploreLabel="Explore"
        trail={0.2}
      />

      {/* Top Navbar */}
      {hasEntered && (
        <Navbar
          showCenterLogo={introStage === 'entered'}
          isMuted={isMuted}
          onToggleMute={handleToggleMute}
        />
      )}

      {/* Main Content Sections: deferred until video finishes so playback stays 60fps */}
      {showScene && (
        <main className="relative z-10 w-full flex flex-col">
          <HeroSection isEntered={hasEntered} />
          
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={hasEntered ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col w-full"
          >
            <StudioSection />
            <ServicesSection />
            <WorkSection />
            <ClientTicker />
            <ContactFooter />
          </motion.div>
        </main>
      )}
    </div>
  );
}

export default App;
