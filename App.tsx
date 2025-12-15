

import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import AIChat from './components/AIChat';
import Services from './components/Services';
import Hobbies from './components/Hobbies';
import WhatsAppButton from './components/WhatsAppButton';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Services />
      <Experience />
      <Projects />
      <Contact />
    </>
  );
};

const App: React.FC = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.substring(1));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [hash]);

  const isHobbiesPage = pathname === '/hobbies';

  return (
    <div className="min-h-screen bg-cream text-green-dark font-sans selection:bg-accent/30">
      {!isHobbiesPage && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/hobbies" element={<Hobbies />} />
        </Routes>
      </main>

      {/* Footer */}
      {!isHobbiesPage && (
        <footer className="py-8 bg-green-dark text-center text-cream/60 text-sm border-t border-white/5">
          <p>© {new Date().getFullYear()} Suraj. Built with React, Tailwind & Gemini API.</p>
        </footer>
      )}

      {!isHobbiesPage && <WhatsAppButton />}
      {!isHobbiesPage && <AIChat />}
    </div >
  );
};

export default App;