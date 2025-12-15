
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SKILLS } from '../constants';
import { SkillData } from '../types';
import { Code2, FileCode2, Palette, Server, Terminal, Database, Sparkles, Box, Layers, ChevronLeft, ChevronRight } from 'lucide-react';

const getSkillIcon = (skillName: string) => {
  switch (skillName) {
    case 'React/Next.js': return <Code2 className="w-6 h-6" />;
    case 'TypeScript': return <FileCode2 className="w-6 h-6" />;
    case 'Tailwind CSS': return <Palette className="w-6 h-6" />;
    case 'Node.js': return <Server className="w-6 h-6" />;
    case 'Python': return <Terminal className="w-6 h-6" />;
    case 'PostgreSQL': return <Database className="w-6 h-6" />;
    case 'Gemini API': return <Sparkles className="w-6 h-6" />;
    case 'Docker': return <Box className="w-6 h-6" />;
    default: return <Layers className="w-6 h-6" />;
  }
};

const SkillCard: React.FC<{ skill: SkillData; className?: string }> = ({ skill, className = "" }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`relative group h-full ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`p-6 rounded-3xl transition-all duration-300 h-full flex flex-col justify-between ${isHovered
        ? 'bg-green-dark text-cream transform -translate-y-2 shadow-xl shadow-green-dark/20'
        : 'bg-white text-green-dark shadow-sm border border-green-dark/5'
        }`}>
        <div>
          <div className="flex justify-between items-start mb-6">
            <div className={`p-3 rounded-2xl transition-colors duration-300 ${isHovered ? 'bg-white/10 text-accent' : 'bg-green-dark/5 text-accent'}`}>
              {getSkillIcon(skill.name)}
            </div>
            <span className={`text-sm font-bold opacity-80 ${isHovered ? 'text-accent' : 'text-green-dark/60'}`}>
              {skill.level}%
            </span>
          </div>

          <h3 className={`font-serif text-xl font-medium mb-3 ${isHovered ? 'text-cream' : 'text-green-dark'}`}>
            {skill.name}
          </h3>
        </div>

        <div>
          <div className="h-2 w-full bg-cream/20 rounded-full overflow-hidden mb-4">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-out ${isHovered ? 'bg-accent' : 'bg-green-dark'
                }`}
              style={{ width: `${skill.level}%` }}
            />
          </div>

          <div className={`text-xs font-medium uppercase tracking-wider ${isHovered ? 'text-cream/60' : 'text-green-dark/40'}`}>
            {skill.category}
          </div>
        </div>
      </div>
    </div>
  );
};

const Skills: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1280) {
        setItemsPerPage(4);
      } else if (window.innerWidth >= 1024) {
        setItemsPerPage(3);
      } else if (window.innerWidth >= 640) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const maxIndex = Math.max(0, SKILLS.length - itemsPerPage);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 4000);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current - touchEndX.current > 50) {
      nextSlide();
    }
    if (touchStartX.current - touchEndX.current < -50) {
      prevSlide();
    }
    setIsPaused(false);
  };

  return (
    <section id="skills" className="py-24 bg-cream/50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-serif text-green-dark">
            Expertise & <span className="text-accent italic">Skills</span>
          </h2>
          <p className="text-green-dark/60 max-w-2xl mx-auto text-lg font-light">
            A comprehensive overview of the technologies and tools I've mastered.
          </p>
        </div>

        <div
          className="relative group px-4 sm:px-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white border border-green-dark/10 text-green-dark shadow-lg hover:bg-green-dark hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-30 -translate-x-2 lg:-translate-x-4 hover:scale-110"
            aria-label="Previous skill"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white border border-green-dark/10 text-green-dark shadow-lg hover:bg-green-dark hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-30 translate-x-2 lg:translate-x-4 hover:scale-110"
            aria-label="Next skill"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slider Track */}
          <div
            className="overflow-hidden w-full -mx-3 py-4"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
            >
              {SKILLS.map((skill, index) => (
                <div
                  key={skill.name}
                  className="flex-shrink-0 px-3"
                  style={{ width: `${100 / itemsPerPage}%` }}
                >
                  <SkillCard skill={skill} index={index} />
                </div>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-8 gap-2">
            {Array.from({ length: SKILLS.length - itemsPerPage + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIndex(idx)}
                className={`transition-all duration-300 rounded-full h-1.5 ${currentIndex === idx
                    ? 'w-8 bg-green-dark'
                    : 'w-1.5 bg-green-dark/20 hover:bg-green-dark/40'
                  }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;