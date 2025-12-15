
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SERVICES } from '../constants';
import { Globe, Smartphone, Bot, Palette, Terminal, ArrowRight, Sparkles, ChevronLeft, ChevronRight } from 'lucide-react';
import { ServiceData } from '../types';

const ServiceCard: React.FC<{ service: ServiceData; className?: string }> = ({ service, className = "" }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'web': return <Globe className="w-6 h-6 text-white" />;
      case 'mobile': return <Smartphone className="w-6 h-6 text-white" />;
      case 'bot': return <Bot className="w-6 h-6 text-white" />;
      case 'design': return <Palette className="w-6 h-6 text-white" />;
      case 'code': return <Terminal className="w-6 h-6 text-white" />;
      default: return <Sparkles className="w-6 h-6 text-white" />;
    }
  };

  return (
    <div className={`group h-full ${className}`}>
      <div className="h-full bg-white rounded-3xl border border-green-dark/5 hover border-transparent hover:border-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-green-dark/5 hover:-translate-y-1 flex flex-col relative overflow-hidden">

        {/* Image Section */}
        <div className="h-48 w-full relative overflow-hidden shrink-0">
          <div className="absolute inset-0 bg-green-dark/20 group-hover:bg-green-dark/0 transition-colors duration-500 z-10" />
          <img
            src={service.imageUrl}
            alt={service.title}
            className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out grayscale group-hover:grayscale-0"
          />
        </div>

        {/* Content Section */}
        <div className="p-8 pt-0 flex-1 flex flex-col relative z-20">
          {/* Icon - Overlapping */}
          <div className="relative -mt-8 mb-6">
            <div className="w-16 h-16 rounded-2xl bg-green-dark flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300 relative z-20 hover:bg-accent text-white">
              {getIcon(service.icon)}
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <h3 className="text-2xl font-serif text-green-dark mb-4 group-hover:text-accent transition-colors">
              {service.title}
            </h3>

            <p className="text-green-dark/70 mb-8 leading-relaxed flex-1 font-light">
              {service.description}
            </p>

            <div className="flex items-center text-sm font-bold text-green-dark group-hover:text-accent transition-colors mt-auto uppercase tracking-wide">
              <span>Explore Service</span>
              <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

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

  const maxIndex = Math.max(0, SERVICES.length - itemsPerPage);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
  };

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(nextSlide, 5000);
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
    <section id="services" className="py-24 relative overflow-hidden bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="flex justify-center mb-6">
            <span className="px-4 py-1.5 rounded-full border border-green-dark/10 text-green-dark/60 text-sm font-medium uppercase tracking-wider bg-white">
              What I Offer
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif text-green-dark tracking-tight">
            Specialized <span className="italic text-accent">Services</span>
          </h2>
          <p className="text-green-dark/60 max-w-2xl mx-auto text-lg font-light">
            Tailored digital solutions designed to elevate your business presence and operational efficiency.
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
            aria-label="Previous service"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-white border border-green-dark/10 text-green-dark shadow-lg hover:bg-green-dark hover:text-white transition-all duration-300 opacity-0 group-hover:opacity-100 disabled:opacity-30 translate-x-2 lg:translate-x-4 hover:scale-110"
            aria-label="Next service"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Slider Track */}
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
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="flex-shrink-0 px-4"
                  style={{ width: `${100 / itemsPerPage}%` }}
                >
                  <ServiceCard service={service} />
                </div>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <div className="flex justify-center mt-6 gap-2">
            {Array.from({ length: SERVICES.length - itemsPerPage + 1 }).map((_, idx) => (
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

export default Services;
