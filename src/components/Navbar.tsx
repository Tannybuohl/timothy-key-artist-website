import React, { useState, useEffect } from 'react';
import { Menu, X, Music, Radio, Heart, Compass } from 'lucide-react';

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
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 lg:px-12 py-4 ${
          scrolled
            ? 'bg-[#FFF8F5]/90 backdrop-blur-md shadow-sm border-b border-[#FFB958]/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center gap-3 text-left group cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB958] to-[#7B4400] flex items-center justify-center text-white font-serif font-bold text-xl shadow-md group-hover:scale-105 transition-transform">
              TK
            </div>
            <div>
              <span className="font-serif font-bold text-xl tracking-tight text-[#7B4400] block group-hover:text-[#845400] transition-colors">
                Timothy Key
              </span>
              <span className="text-[11px] font-mono text-[#325769] tracking-wider uppercase block">
                Puyallup, WA
              </span>
            </div>
          </button>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative text-sm font-medium tracking-wide transition-colors py-1 cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-[#7B4400] font-bold'
                      : 'text-[#432E14]/80 hover:text-[#7B4400]'
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#FFB958] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Primary Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <a
              href="https://www.bandlab.com/timothy733"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#FFB958] to-[#845400] text-white font-medium text-sm shadow-md hover:shadow-lg hover:from-[#f3ab46] hover:to-[#734700] transition-all transform hover:-translate-y-0.5 whitespace-nowrap"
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
                    active ? 'text-[#7B4400] font-bold underline decoration-[#FFB958] underline-offset-8' : 'text-[#432E14]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <div className="pt-6">
              <a
                href="https://www.bandlab.com/timothy733"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#FFB958] to-[#845400] text-white font-medium text-base shadow-lg"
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
