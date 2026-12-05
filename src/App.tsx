import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Music } from './pages/Music';
import { About } from './pages/About';
import { Connect } from './pages/Connect';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  // Sync hash routing on load and hash change
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      if (['home', 'music', 'about', 'connect'].includes(hash)) {
        setCurrentPage(hash);
      }
    };

    if (window.location.hash) {
      handleHashChange();
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (totalScroll > 0) {
        const currentProgress = (window.scrollY / totalScroll) * 100;
        setScrollProgress(currentProgress);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFF8F5] text-[#432E14] font-sans selection:bg-[#FFB958]/30 selection:text-[#7B4400] relative">
      {/* Gold Scroll Progress Bar at very top */}
      <div className="fixed top-0 left-0 right-0 h-1.5 z-50 bg-[#FFF5DF]">
        <div
          className="h-full bg-gradient-to-r from-amber-400 via-rose-500 to-teal-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Sticky Top Navigation */}
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

      {/* Page Content */}
      <main className="min-h-[80vh]">
        {currentPage === 'home' && <Home onNavigate={handleNavigate} />}
        {currentPage === 'music' && <Music />}
        {currentPage === 'about' && <About />}
        {currentPage === 'connect' && <Connect />}
      </main>

      {/* Footer on EVERY page */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
