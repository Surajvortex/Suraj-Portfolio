import React, { useState, useEffect } from 'react';
import { Menu, X, Instagram } from 'lucide-react';
import { NAV_LINKS, HERO_DATA } from '../constants';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Standard background effect
      setScrolled(currentScrollY > 20);

      // Hide/Show logic specific to Hobbies page
      if (location.pathname === '/hobbies') {
        if (currentScrollY > lastScrollY && currentScrollY > 100) {
          setIsVisible(false); // Scrolling DOWN -> Hide
        } else {
          setIsVisible(true);  // Scrolling UP -> Show
        }
      } else {
        setIsVisible(true); // Always visible on other pages
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY, location.pathname]);

  const getLinkHref = (href: string) => {
    if (href.startsWith('#')) {
      return location.pathname === '/' ? href : `/${href}`;
    }
    return href;
  };

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 transform ${isVisible ? 'translate-y-0' : '-translate-y-full'
      } ${scrolled ? 'bg-cream/80 backdrop-blur-md shadow-sm border-b border-green-dark/5' : 'bg-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-12">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-green-dark flex items-center justify-center text-white font-bold text-xl">
                S.
              </div>
              <span className="text-2xl font-bold text-green-dark tracking-tight">Suraj<span className="text-accent">.</span></span>
            </Link>

            <div className="hidden md:flex items-center space-x-8">
              {NAV_LINKS.map((link) => (
                link.name === 'Hobbies' ? (
                  <Link
                    key={link.name}
                    to="/hobbies"
                    className="text-green-dark/70 hover:text-green-dark px-1 py-2 text-sm font-medium transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={getLinkHref(link.href)}
                    className="text-green-dark/70 hover:text-green-dark px-1 py-2 text-sm font-medium transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
                  >
                    {link.name}
                  </a>
                )
              ))}
              <Link
                to="/hobbies"
                className="text-green-dark/70 hover:text-green-dark px-1 py-2 text-sm font-medium transition-colors relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full md:hidden lg:block" // Hidden on md if needed or managed via NAV_LINKS check
                style={{ display: NAV_LINKS.find(l => l.name === 'Hobbies') ? 'none' : 'block' }} // Robustness check
              >
                {/* Hobbies Logic handled in map above if present in NAV_LINKS, else manual add if desired, but user said remove from home page, implying it might be in NAV_LINKS */}
              </Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://www.instagram.com/_ssuraajgiri_/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full bg-green-dark/5 flex items-center justify-center text-green-dark hover:bg-accent hover:text-white transition-all duration-300"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 bg-green-dark text-white px-6 py-2.5 rounded-full font-medium hover:bg-accent transition-colors shadow-lg shadow-green-dark/20"
            >
              Contact Me
            </a>
          </div>

          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-cream border-t border-green-dark/5 shadow-xl">
          <div className="px-4 pt-4 pb-6 space-y-2">
            {NAV_LINKS.map((link) => (
              link.name === 'Hobbies' ? (
                <Link
                  key={link.name}
                  to="/hobbies"
                  onClick={() => setIsOpen(false)}
                  className="text-green-dark/80 hover:text-green-dark hover:bg-green-dark/5 block px-4 py-3 rounded-xl text-base font-medium transition-colors"
                >
                  {link.name}
                </Link>
              ) : (
                <a
                  key={link.name}
                  href={getLinkHref(link.href)}
                  onClick={() => setIsOpen(false)}
                  className="text-green-dark/80 hover:text-green-dark hover:bg-green-dark/5 block px-4 py-3 rounded-xl text-base font-medium transition-colors"
                >
                  {link.name}
                </a>
              )
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;