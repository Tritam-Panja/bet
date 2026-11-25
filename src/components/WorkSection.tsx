import React, { useState } from 'react';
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
    id: 'solaris-atelier',
    client: 'Aurelle',
    year: '2026',
    title: 'Solaris Atelier',
    description: 'A WebGL journey through a sunlit atelier, revealing a luxury collection piece by piece.',
    tags: ['WebGL', 'Real-time 3D'],
    image: 'https://framerusercontent.com/images/uEiLPmcP80MZIr2OU85yoFTDP2c.jpg?width=2000&height=1250',
    aspect: 'aspect-[16/10]',
  },
  {
    id: 'tidal-archive',
    client: 'Halden & Co',
    year: '2025',
    title: 'Tidal Archive',
    description: "An interactive ocean of stories where each wave unfolds a chapter of the brand's history.",
    tags: ['Real-time 3D', 'WebGL'],
    image: 'https://framerusercontent.com/images/d9uoZEJmxU59JlNtIrPAFJgfA.jpg?width=1440&height=1800',
    aspect: 'aspect-[4/5]',
  },
  {
    id: 'verdant-pavilion',
    client: 'Orbis',
    year: '2025',
    title: 'Verdant Pavilion',
    description: 'A living digital garden for a physical installation, growing with every visitor.',
    tags: ['Real-time 3D', 'Art Direction'],
    image: 'https://framerusercontent.com/images/X92zu4qBY5P6NapQZE2qhrqDI.jpg?width=2000&height=1125',
    aspect: 'aspect-[16/9]',
  },
];

const CATEGORIES = ['All', 'WebGL & 3D', 'Installations', 'Art Direction'];

export const WorkSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.some(t => t.toLowerCase().includes(activeCategory.toLowerCase().slice(0, 4))));

  return (
    <section id="work" className="relative w-full py-28 sm:py-36 px-6 sm:px-12 md:px-16 max-w-[1600px] mx-auto border-t border-white/10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-24">
        <div>
          <span className="font-mono-code text-xs uppercase tracking-widest text-[#B173F0] block mb-3">
            (03) — Selected work
          </span>
          <h2 className="font-archivo text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase tracking-tight text-[#edebd6]">
            <DecryptedText
              text="Case studies 2025 — 2026"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              revealDirection="start"
              speed={45}
              maxIterations={12}
              hoverRadius={80}
              scrambleColor="#B173F0"
              loop={false}
              useOriginalCharsOnly={false}
              characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
              className="text-[#edebd6]"
              encryptedClassName="text-[#B173F0]/70 font-mono-code"
              clickMode="once"
            />
          </h2>
        </div>

        {/* Filter buttons */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-mono-code uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-[#B173F0] text-[#0a0a0c] font-bold'
                  : 'bg-white/5 text-[#edebd6]/60 hover:text-[#edebd6] hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Accordion Gallery */}
      <div className="w-full" data-cursor-zone="view">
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
          accentColor="#B173F0"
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

