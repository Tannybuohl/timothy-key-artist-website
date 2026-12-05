import React from 'react';
import { Heart, ExternalLink, Music } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#FFF5DF] border-t border-[#FFB958]/30 pt-16 pb-12 px-6 lg:px-12 text-[#432E14]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Col 1: Bio & Location */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FFB958] to-[#7B4400] flex items-center justify-center text-white font-serif font-bold text-lg shadow-sm">
              TK
            </div>
            <span className="font-serif font-bold text-2xl text-[#7B4400]">
              Timothy Key
            </span>
          </div>
          <p className="text-sm text-[#432E14]/80 leading-relaxed max-w-md">
            Solo singer-songwriter, guitarist, vocalist, and songwriter crafting original acoustic music straight from Puyallup, Washington. Account active since March 2025.
          </p>
          <div className="text-xs font-mono text-[#325769] uppercase tracking-wider">
            Puyallup, Washington, USA
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-lg text-[#7B4400]">Navigation</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button onClick={() => { onNavigate('home'); window.scrollTo(0, 0); }} className="hover:text-[#7B4400] transition-colors cursor-pointer">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('music'); window.scrollTo(0, 0); }} className="hover:text-[#7B4400] transition-colors cursor-pointer">
                Music Catalogue
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('about'); window.scrollTo(0, 0); }} className="hover:text-[#7B4400] transition-colors cursor-pointer">
                About Timothy
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('connect'); window.scrollTo(0, 0); }} className="hover:text-[#7B4400] transition-colors cursor-pointer">
                Connect & Platforms
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Official Links */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-lg text-[#7B4400]">Streaming & Profiles</h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="https://www.bandlab.com/timothy733"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#7B4400] transition-colors"
              >
                <span>BandLab Profile</span>
                <ExternalLink size={14} />
              </a>
            </li>
            <li>
              <a
                href="https://music.apple.com/us/artist/timothy-scott-key/1845548486"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#7B4400] transition-colors"
              >
                <span>Apple Music Artist Page</span>
                <ExternalLink size={14} />
              </a>
            </li>
            <li>
              <a
                href="https://play.anghami.com/song/1234296345"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#7B4400] transition-colors"
              >
                <span>Anghami (Sunlit Reflections)</span>
                <ExternalLink size={14} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-[#FFB958]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#432E14]/70">
        <div>
          Timothy Key — Puyallup, Washington
        </div>
        <div className="flex items-center gap-1">
          <span>© 2026 Timothy Key. Built with acoustic passion.</span>
        </div>
        <div>
          <a
            href="https://www.bandlab.com/timothy733"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7B4400] hover:underline inline-flex items-center gap-1"
          >
            BandLab Link <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
};
