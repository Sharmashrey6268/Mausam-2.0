import React, { useState, useEffect } from 'react';
import { Cloud, Thermometer } from 'lucide-react';

const Navbar = ({ unit, onToggleUnit }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      scrolled ? 'py-3' : 'py-5'
    }`}>
      <div className={`mx-4 md:mx-8 rounded-2xl transition-all duration-500 ${
        scrolled
          ? 'glass-card px-6 py-3'
          : 'px-6 py-2'
      }`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="relative w-9 h-9">
              <div className="absolute inset-0 bg-lavender-faint rounded-xl flex items-center justify-center border border-lavender/20">
                <Cloud className="w-5 h-5 text-lavender-light" strokeWidth={1.5} />
              </div>
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-peach rounded-full border border-night" />
            </div>
            <div>
              <span className="font-display font-700 text-lg tracking-tight text-frost">
                Mausam
              </span>
              <span className="font-display font-400 text-lg tracking-tight text-frost-dim ml-1">
                2.0
              </span>
            </div>
          </div>

      
          {/* <div className="flex items-center gap-2">
            <Thermometer className="w-4 h-4 text-frost-dim" strokeWidth={1.5} />
            <button
              onClick={onToggleUnit}
              className="relative w-16 h-8 rounded-full border border-glass-border bg-glass transition-all duration-300 hover:border-lavender/40 group"
              title="Toggle temperature unit"
            >
              <div className={`absolute top-1 w-6 h-6 rounded-full transition-all duration-300 flex items-center justify-center text-xs font-mono font-400 ${
                unit === 'C'
                  ? 'left-1 bg-lavender text-white shadow-glow-lavender'
                  : 'left-9 bg-peach text-night shadow-glow-peach'
              }`}>
                °{unit}
              </div>
            </button>
          </div> */}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
