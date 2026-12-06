import React from 'react';
import { ExternalLink, Disc, Sparkles } from 'lucide-react';
import { ALBUM, APPLE_MUSIC_ARTIST_URL, DEEZER_ALBUM_URL } from '../data/songs';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#FFF5DF] border-t-2 border-[#FFB958]/40 pt-16 pb-12 px-6 lg:px-12 text-[#432E14] relative overflow-hidden">
      {/* Decorative gradient glow line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-500 via-rose-500 to-teal-500" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
        {/* Col 1: Bio & Location */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#FFB958] via-orange-500 to-[#7B4400] flex items-center justify-center text-white font-serif font-bold text-sm tracking-tight shadow-md shrink-0">
              TSK
            </div>
            <div>
              <span className="font-serif font-bold text-2xl text-[#7B4400] block">
                Timothy Scott Key
              </span>
              <span className="text-xs font-mono text-[#325769]">
                Puyallup, Washington, USA
              </span>
            </div>
          </div>
          <p className="text-sm text-[#432E14]/85 leading-relaxed max-w-md">
            Solo singer-songwriter, guitarist, vocalist, and songwriter from Puyallup, Washington. New progressive-rock album <strong>'Caliber .37'</strong> — Released 5 December 2026 via DistroKid — now streaming on Spotify, Apple Music and Deezer (8 tracks).
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-amber-100 text-amber-900 border border-amber-300">
              <Disc size={12} className="text-orange-600" />
              <span>Caliber .37 • Out Now</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-teal-100 text-teal-900 border border-teal-300">
              <span>Account since March 2025</span>
            </span>
          </div>
        </div>

        {/* Col 2: Navigation Links */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-lg text-[#7B4400] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-rose-500" />
            Navigation
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <button onClick={() => { onNavigate('home'); window.scrollTo(0, 0); }} className="hover:text-[#7B4400] transition-colors cursor-pointer hover:translate-x-1 duration-150 inline-block">
                Home
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('music'); window.scrollTo(0, 0); }} className="hover:text-[#7B4400] transition-colors cursor-pointer hover:translate-x-1 duration-150 inline-block">
                Music & Caliber .37
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('about'); window.scrollTo(0, 0); }} className="hover:text-[#7B4400] transition-colors cursor-pointer hover:translate-x-1 duration-150 inline-block">
                About Timothy
              </button>
            </li>
            <li>
              <button onClick={() => { onNavigate('connect'); window.scrollTo(0, 0); }} className="hover:text-[#7B4400] transition-colors cursor-pointer hover:translate-x-1 duration-150 inline-block">
                Connect & Platforms
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Official Links */}
        <div className="space-y-3">
          <h4 className="font-serif font-bold text-lg text-[#7B4400] flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal-500" />
            Official Profiles
          </h4>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={ALBUM.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-orange-700 font-bold hover:text-orange-900 transition-colors"
              >
                <span>'Caliber .37' on Spotify</span>
                <ExternalLink size={14} />
              </a>
            </li>
            <li>
              <a
                href={DEEZER_ALBUM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#7B4400] transition-colors"
              >
                <span>'Caliber .37' on Deezer</span>
                <ExternalLink size={14} />
              </a>
            </li>
            <li>
              <a
                href="https://www.bandlab.com/timothyscottkey733"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#7B4400] transition-colors"
              >
                <span>BandLab Artist Profile</span>
                <ExternalLink size={14} />
              </a>
            </li>
            <li>
              <a
                href={APPLE_MUSIC_ARTIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-[#7B4400] transition-colors"
              >
                <span>Apple Music Artist Page</span>
                <ExternalLink size={14} />
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar: Exact required lines */}
      <div className="max-w-7xl mx-auto pt-8 border-t border-[#FFB958]/30 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#432E14]/80">
        <div>
          Timothy Scott Key — Puyallup, Washington
        </div>
        <div>
          © 2026 Timothy Scott Key
        </div>
        <div>
          <a
            href="https://www.bandlab.com/timothyscottkey733"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#7B4400] hover:text-orange-700 hover:underline inline-flex items-center gap-1 font-bold"
          >
            https://www.bandlab.com/timothyscottkey733 <ExternalLink size={12} />
          </a>
        </div>
      </div>
    </footer>
  );
};
