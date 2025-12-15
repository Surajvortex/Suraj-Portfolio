import React from 'react';
import { ArrowRight, Github, Linkedin, Mail, Code, Rocket } from 'lucide-react';
import { HERO_DATA } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen pt-24 flex flex-col justify-between bg-cream overflow-hidden">

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-grow flex flex-col justify-center pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

          {/* Left Column: Text */}
          <div className="space-y-10 animate-fade-in-up text-center lg:text-left z-10">
            <div className="space-y-6">
              <p className="text-green-dark font-medium tracking-wide uppercase text-sm sm:text-base bg-green-dark/10 inline-block px-4 py-1.5 rounded-full border border-green-dark/20">
                Hello, World! I am
              </p>
              <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif text-green-dark leading-[1.1]">
                {HERO_DATA.name}
              </h1>
              <h2 className="text-2xl sm:text-4xl font-medium text-accent">
                {HERO_DATA.role}
              </h2>
              <p className="text-green-dark/70 text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 font-light leading-relaxed">
                {HERO_DATA.tagline}
              </p>
            </div>

            {/* CTA Buttons (Replacing Search Bar design) */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center">
              <a
                href="#projects"
                className="flex items-center gap-2 bg-green-dark text-white px-8 py-3.5 rounded-full font-semibold hover:bg-green-dark/90 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1"
              >
                {HERO_DATA.cta}
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold text-green-dark border-2 border-green-dark/10 hover:border-green-dark/30 hover:bg-green-dark/5 transition-all"
              >
                Contact Me
              </a>
            </div>

            {/* Social Links (Replacing Trust Badges) */}
            {/* Social Links */}
            <div className="flex justify-center lg:justify-start gap-4 pt-4 flex-wrap">
              <a href="https://github.com/surajixcp" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-dark shadow-md hover:shadow-lg hover:-translate-y-1 transition-all border border-green-dark/5" aria-label="GitHub">
                <Github className="w-6 h-6" />
              </a>
              <a href="https://www.linkedin.com/in/suraj-giri-913829291" target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-dark shadow-md hover:shadow-lg hover:-translate-y-1 transition-all border border-green-dark/5" aria-label="LinkedIn">
                <Linkedin className="w-6 h-6" />
              </a>
              <a href="mailto:surajgiri2002x@gmail.com" className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-green-dark shadow-md hover:shadow-lg hover:-translate-y-1 transition-all border border-green-dark/5" aria-label="Email">
                <Mail className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Right Column: Image & Card */}
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="relative rounded-[3rem] overflow-hidden aspect-[4/5] shadow-2xl shadow-green-dark/20 group">
              <img
                src={HERO_DATA.profileImage}
                alt={HERO_DATA.name}
                className="w-full h-full object-cover object-top transform transition-transform duration-700 group-hover:scale-105"
              />

              {/* Floating Glass Card - Tech Stack */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-3xl text-white shadow-xl">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-sm font-medium tracking-wide uppercase text-white/80">Tech Stack</span>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <Code className="w-5 h-5" />
                  </div>
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center backdrop-blur-sm">
                    <div className="font-bold text-xs">TS</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Decorative Wave Bottom - Replaced Service Bar which had irrelevant content */}
      <div className="absolute bottom-0 left-0 w-full z-0 opacity-20 pointer-events-none">
        <svg className="waves w-full h-[15vh] min-h-[100px]" xmlns="http://www.w3.org/2000/svg" xmlnsXlink="http://www.w3.org/1999/xlink" viewBox="0 24 150 28" preserveAspectRatio="none" shapeRendering="auto">
          <defs>
            <path id="gentle-wave" d="M-160 44c30 0 58-18 88-18s 58 18 88 18 58-18 88-18 58 18 88 18 v44h-352z" />
          </defs>
          <g className="parallax">
            <use xlinkHref="#gentle-wave" x="48" y="0" className="text-green-dark fill-current" />
            <use xlinkHref="#gentle-wave" x="48" y="3" className="text-accent fill-current" />
            <use xlinkHref="#gentle-wave" x="48" y="5" className="text-green-dark fill-current" />
          </g>
        </svg>
      </div>

    </section>
  );
};

export default Hero;