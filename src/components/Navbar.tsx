import React, { useState, useEffect } from 'react';
import { Menu, X, Music, Radio, Heart, Compass, Disc } from 'lucide-react';
import { ALBUM } from '../data/songs';

interface NavbarProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'music', label: 'Music', icon: Music },
    { id: 'about', label: 'About', icon: Heart },
    { id: 'connect', label: 'Connect', icon: Radio },
  ];

  const handleNavClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12 py-3.5 ${
          scrolled
            ? 'bg-[#FFF8F5]/95 backdrop-blur-md shadow-md border-b border-[#FFB958]/30'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB958] via-orange-500 to-[#7B4400] flex items-center justify-center text-white font-serif font-bold text-sm tracking-tight shadow-md group-hover:scale-105 group-hover:shadow-orange-300 transition-all shrink-0">
              TSK
            </div>
            <div>
              <span className="font-serif font-bold text-lg sm:text-xl tracking-tight text-[#7B4400] block group-hover:text-orange-800 transition-colors whitespace-nowrap">
                Timothy Scott Key
              </span>
              <span className="text-[11px] font-mono text-[#325769] tracking-wider uppercase block">
                Puyallup, WA
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-7">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-sm font-medium tracking-wide transition-all py-1 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#7B4400] font-bold'
                      : 'text-[#432E14]/80 hover:text-orange-700'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 via-rose-500 to-teal-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Primary Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://www.bandlab.com/timothyscottkey733"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-600 to-[#7B4400] text-white font-medium text-sm shadow-md hover:shadow-lg hover:from-amber-600 hover:to-orange-700 transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
            >
              Listen on BandLab
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-xl text-[#7B4400] hover:bg-[#FFF5DF] transition-colors focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FFF8F5]/98 backdrop-blur-xl flex flex-col justify-center px-8 py-16 md:hidden animate-fade-in">
          <div className="flex flex-col gap-6 text-center">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-2xl font-serif py-3 transition-colors ${
                    active ? 'text-[#7B4400] font-bold underline decoration-orange-500 underline-offset-8' : 'text-[#432E14]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-6">
              <a
                href="https://www.bandlab.com/timothyscottkey733"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-amber-500 via-orange-600 to-[#7B4400] text-white font-medium text-base shadow-lg"
              >
                Listen on BandLab
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
