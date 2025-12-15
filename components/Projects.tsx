
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { PROJECTS } from '../constants';
import { ExternalLink, Github, ChevronLeft, ChevronRight, Code } from 'lucide-react';
import { Project } from '../types';

const ProjectCard: React.FC<{ project: Project; className?: string }> = ({ project, className = "" }) => {
  return (
    <div className={`group relative bg-white rounded-[2rem] overflow-hidden border border-green-dark/5 shadow-md hover:shadow-xl hover:shadow-green-dark/10 transition-all duration-500 h-full flex flex-col hover:-translate-y-2 ${className}`}>
      {/* Image Container */}
      <div className="relative h-60 overflow-hidden flex-shrink-0">
        <div className="absolute inset-0 bg-green-dark/10 group-hover:bg-transparent z-10 transition-colors duration-500" />

        {/* Image */}
        <img
          src={project.imageUrl}
          alt={project.title}
          className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-all duration-700 ease-out"
        />

        {/* Overlay Links */}
        <div className="absolute top-4 right-4 z-20 flex gap-2 translate-y-[-150%] group-hover:translate-y-0 transition-transform duration-300">
          <a href={project.repoUrl} className="p-2.5 bg-white/90 backdrop-blur-md rounded-full text-green-dark shadow-sm hover:bg-green-dark hover:text-white transition-all hover:scale-110" title="View Code">
            <Github className="w-5 h-5" />
          </a>
          <a href={project.demoUrl} className="p-2.5 bg-white/90 backdrop-blur-md rounded-full text-green-dark shadow-sm hover:bg-accent hover:text-white transition-all hover:scale-110" title="Live Demo">
            <ExternalLink className="w-5 h-5" />
          </a>
        </div>
      </div>

      {/* Content */}
      <div className="p-8 pt-6 flex-1 flex flex-col">
        <h3 className="text-2xl font-serif text-green-dark mb-3 group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>
        <p className="text-green-dark/70 mb-6 line-clamp-3 flex-1 text-sm leading-relaxed font-light">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2 mt-auto">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-semibold text-green-dark/80 bg-cream rounded-full border border-green-dark/5"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

const Projects: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Responsive items per page
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerPage(3);
      } else if (window.innerWidth >= 768) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(1);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Determine max index
  const maxIndex = Math.max(0, PROJECTS.length - itemsPerPage);

  // Navigation handlers
  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(Math.min(index, maxIndex));
  };

  // Auto-play
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 5000);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  // Touch handlers for mobile swipe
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
    <section id="projects" className="py-24 bg-cream relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-green-dark mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-accent/70 italic">Projects</span>
          </h2>
          <p className="text-green-dark/60 max-w-2xl mx-auto text-lg font-light">
            A selection of recent work demonstrating my technical capabilities and creative solutions.
          </p>
        </div>

        {/* Carousel Container */}
        <div
          className="relative group px-4 sm:px-8 md:px-12"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >

          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white border border-green-dark/10 text-green-dark shadow-lg hover:bg-green-dark hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 disabled:opacity-30 -translate-x-2 sm:-translate-x-4 hover:scale-110"
            aria-label="Previous project"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-white border border-green-dark/10 text-green-dark shadow-lg hover:bg-green-dark hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 disabled:opacity-30 translate-x-2 sm:translate-x-4 hover:scale-110"
            aria-label="Next project"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Viewport */}
          <div
            className="overflow-hidden w-full -mx-4 py-8"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1.0)]"
              style={{ transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)` }}
            >
              {PROJECTS.map((project) => (
                <div
                  key={project.id}
                  className="flex-shrink-0 px-4"
                  style={{ width: `${100 / itemsPerPage}%` }}
                >
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>

          {/* Pagination Dots */}
          <div className="flex justify-center mt-4 gap-3">
            {Array.from({ length: PROJECTS.length - itemsPerPage + 1 }).map((_, idx) => (
              <button
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`transition-all duration-500 rounded-full h-2 ${currentIndex === idx
                    ? 'w-10 bg-green-dark'
                    : 'w-2 bg-green-dark/20 hover:bg-green-dark/40'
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

export default Projects;
