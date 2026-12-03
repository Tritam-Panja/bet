import React, { useState, useRef } from 'react';
import DecryptedText from './DecryptedText';
import AccordionGallery from './AccordionGallery';

export interface Project {
  id: string;
  client: string;
  year: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  aspect?: string;
}

const PROJECTS: Project[] = [
  {
    id: 'neural-lattice',
    client: 'Aurelle',
    year: '2026',
    title: 'Neural Lattice',
    description: 'A real-time WebGL & 3D refractive sculpture reacting dynamically to pointer physics and spatial audio.',
    tags: ['WebGL & 3D', 'Art Direction'],
    image: '/case-studies/webgl-3d.jpg',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'kinetic-pavilion',
    client: 'Halden & Co',
    year: '2026',
    title: 'Kinetic Light Pavilion',
    description: 'An interactive architectural light and laser installation responding to visitor movement in real time.',
    tags: ['Installations', 'WebGL & 3D'],
    image: '/case-studies/installation.jpg',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'obsidian-monolith',
    client: 'Orbis',
    year: '2025',
    title: 'Obsidian Monolith',
    description: 'Dark editorial art direction and sculptural brand identity crafted with basalt forms and violet rim light.',
    tags: ['Art Direction'],
    image: '/case-studies/art-direction.jpg',
    aspect: 'aspect-[16/9]',
  },
  {
    id: 'spatial-robotics',
    client: 'Bramha Labs',
    year: '2026',
    title: 'Spatial Robotics Cell',
    description: 'A holographic 3D telemetry interface paired with a precision robotics installation for automated prototyping.',
    tags: ['Installations', 'WebGL & 3D'],
    image: '/case-studies/spatial-robotics.jpg',
    aspect: 'aspect-[16/10]',
  },
];

const CATEGORIES = ['All', 'WebGL & 3D', 'Installations', 'Art Direction'];

export const WorkSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [mobileIndex, setMobileIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.some(t => t.toLowerCase().includes(activeCategory.toLowerCase().slice(0, 4))));

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat);
    setMobileIndex(0);
  };

  const safeIndex = Math.min(mobileIndex, Math.max(filteredProjects.length - 1, 0));
  const goPrev = () =>
    setMobileIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  const goNext = () =>
    setMobileIndex((prev) => (prev + 1) % filteredProjects.length);

  return (
    <section id="work" className="relative w-full py-28 sm:py-36 px-6 sm:px-12 md:px-16 max-w-[1600px] mx-auto border-t border-white/10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-24">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-widest text-[#52bfe0] block mb-3">
            (03) — Selected work
          </span>
          <h2 className="font-archivo text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-[#edebd6]">
            <DecryptedText
              text="Future Works"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              revealDirection="start"
              speed={45}
              maxIterations={12}
              hoverRadius={80}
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

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono-code uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#52bfe0] text-[#0a0a0c] font-bold'
                  : 'bg-white/5 text-[#edebd6]/60 hover:text-[#edebd6] hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Carousel (phones only) */}
      <div className="md:hidden w-full">
        <div
          className="relative w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0a0713]"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null || filteredProjects.length <= 1) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (dx > 40) goPrev();
            else if (dx < -40) goNext();
            touchStartX.current = null;
          }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${safeIndex * 100}%)` }}
          >
            {filteredProjects.map((project) => (
              <a
                key={project.id}
                href="#contact"
                className="relative w-full flex-none block aspect-[4/3] overflow-hidden"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(180deg, transparent 35%, rgba(6, 0, 16, 0.88) 100%)',
                  }}
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3">
                  <span
                    className="h-6 w-[3px] flex-none rounded-full bg-[#52bfe0]"
                    style={{ boxShadow: '0 0 12px rgba(82, 191, 224,0.65)' }}
                  />
                  <div className="min-w-0">
                    <div className="font-mono-code text-[10px] uppercase tracking-widest text-[#52bfe0]">
                      {project.client} — {project.year}
                    </div>
                    <div className="font-archivo text-lg font-bold text-[#edebd6] truncate">
                      {project.title}
                    </div>
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Carousel Controls */}
        {filteredProjects.length > 1 && (
          <div className="mt-4 flex items-center justify-between px-1">
            <div className="flex items-center gap-2">
              {filteredProjects.map((project, idx) => (
                <button
                  key={project.id}
                  type="button"
                  aria-label={`Go to ${project.title}`}
                  onClick={() => setMobileIndex(idx)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === safeIndex ? 'w-6 bg-[#52bfe0]' : 'w-2 bg-white/25'
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous project"
                onClick={goPrev}
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 text-[#edebd6] flex items-center justify-center text-sm active:scale-95 transition-transform"
              >
                ←
              </button>
              <button
                type="button"
                aria-label="Next project"
                onClick={goNext}
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 text-[#edebd6] flex items-center justify-center text-sm active:scale-95 transition-transform"
              >
                →
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Desktop Projects Accordion Gallery (unchanged) */}
      <div className="hidden md:block w-full" data-cursor-zone="view">
        <AccordionGallery
          key={activeCategory}
          items={filteredProjects.map((project) => ({
            image: project.image,
            label: `${project.title} — ${project.client} (${project.year})`,
            link: '#contact',
            alt: project.title,
          }))}
          defaultIndex={Math.min(1, filteredProjects.length - 1)}
          expandRatio={0.52}
          trigger="hover"
          accentColor="#52bfe0"
          overlayColor="#060010"
          textColor="#edebd6"
          grayscale
          showLabels
          duration={0.6}
          ease="power3.out"
          parallax={0.5}
          tilt={8}
          stagger={0.06}
          height={460}
          gap={10}
          radius={16}
          orientation="horizontal"
        />
      </div>
    </section>
  );
};

