import React, { useEffect, useRef } from 'react';
import { PROFILE_IMAGE, ALBUM, THEMES } from '../data/songs';
import { useLiveTracks } from '../hooks/useLiveTracks';
import { useLiveFollowers } from '../hooks/useLiveFollowers';
import { SongCard } from '../components/SongCard';
import { ExternalLink, Sparkles, MapPin, Disc, Radio, Clock, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Hero Entrance
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hero-anim'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out' }
      );

      // Hero photo text: rises in from the bottom, then keeps drifting gently
      const photoText = heroRef.current.querySelector('.hero-photo-text');
      if (photoText) {
        gsap.fromTo(
          photoText,
          { opacity: 0, y: 60 },
          { opacity: 1, y: 0, duration: 1.1, delay: 0.5, ease: 'power3.out' }
        );
        gsap.to(photoText, {
          y: -8,
          duration: 2.6,
          ease: 'sine.inOut',
          yoyo: true,
          repeat: -1,
          delay: 1.8,
        });
      }
    }

    // Section Scroll Reveals
    const sections = document.querySelectorAll('.scroll-reveal');
    sections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 85%',
            toggleActions: 'play none none none',
          },
        }
      );
    });
  }, []);
  const tracks = useLiveTracks();
  const followers = useLiveFollowers();
  const leadTrack = tracks[0]; // Earthen Vessel
  const firstBatch = tracks.slice(1, 4); // WUTB, Heavier, OD@AT
  const secondBatch = tracks.slice(4, 8); // Fragment Memories, The Seeker, Pages of Time, Eyes Full Of Grace

  return (
    <div className="pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-24">
      {/* 1. HERO SECTION */}
      <div ref={heroRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          {/* Lead Story Badge */}
          <div className="hero-anim inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/15 via-rose-500/15 to-teal-500/15 border border-amber-400/50 px-4 py-1.5 rounded-full text-xs font-mono text-[#7B4400] shadow-sm">
            <span className="w-2 h-2 rounded-full bg-orange-600 animate-ping" />
            <span className="font-bold text-orange-900">{ALBUM.leadStory}</span>
          </div>

          <div className="hero-anim space-y-2">
            <h1 className="font-cinzel font-bold text-[clamp(1.85rem,3.5vw,3.35rem)] text-[#7B4400] tracking-tight leading-[1.1] lg:whitespace-nowrap">
              TIMOTHY SCOTT KEY
            </h1>
            <p className="text-xl lg:text-2xl text-[#325769] font-medium">
              Solo Singer-Songwriter • Puyallup, Washington
            </p>
          </div>

          <p className="hero-anim text-[#432E14]/90 text-lg leading-relaxed max-w-xl">
            Solo singer-songwriter from Puyallup, Washington. Guitar, vocals, songwriting — he plays his own instruments.
          </p>

          {/* Action Buttons with warm vibrant colors */}
          <div className="hero-anim flex flex-wrap items-center gap-4 pt-2">
            <a
              href={ALBUM.albumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-orange-600 to-[#7B4400] text-white font-medium text-base shadow-lg hover:shadow-orange-400/40 hover:from-amber-600 hover:to-orange-700 transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <span>Listen to 'Caliber .37'</span>
              <ExternalLink size={18} />
            </a>
            <button
              onClick={() => onNavigate('music')}
              className="px-7 py-3.5 rounded-full bg-[#FFF5DF] border-2 border-[#FFB958]/50 text-[#7B4400] font-medium text-base hover:bg-amber-100 hover:border-amber-400 transition-all cursor-pointer inline-flex items-center gap-2"
            >
              <span>Explore All 8 Tracks</span>
              <ArrowRight size={17} />
            </button>
          </div>

          {/* Verified Stats Strip */}
          <div className="hero-anim grid grid-cols-3 gap-3 pt-6 border-t border-[#FFB958]/30 max-w-lg">
            <div className="bg-[#FFF5DF] p-3 rounded-2xl border border-amber-300/40 shadow-xs">
              <div className="font-serif font-bold text-2xl text-amber-900">{followers}</div>
              <div className="text-[11px] text-[#325769] uppercase font-mono">Followers</div>
            </div>
            <div className="bg-[#FFF5DF] p-3 rounded-2xl border border-teal-300/40 shadow-xs">
              <div className="font-serif font-bold text-2xl text-teal-900">Mar 2025</div>
              <div className="text-[11px] text-[#325769] uppercase font-mono">Account Active</div>
            </div>
            <div className="bg-[#FFF5DF] p-3 rounded-2xl border border-rose-300/40 shadow-xs">
              <div className="font-serif font-bold text-2xl text-rose-900">8 Tracks</div>
              <div className="text-[11px] text-[#325769] uppercase font-mono">Streaming Here</div>
            </div>
          </div>
        </div>

        {/* Hero Profile Photo Frame with Sun-Glow */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="absolute -inset-4 bg-gradient-to-tr from-amber-400/30 via-rose-300/20 to-teal-400/25 rounded-[36px] blur-2xl opacity-75" />
          <div className="relative w-full max-w-md rounded-[28px] overflow-hidden border-4 border-[#FFB958] shadow-2xl bg-[#FFF5DF]">
            <img
              src={PROFILE_IMAGE}
              alt="Timothy Scott Key"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="hero-photo-text absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#7B4400] via-[#7B4400]/60 to-transparent p-6 text-white">
              <div className="font-serif text-2xl font-bold">Timothy Scott Key</div>
              <p className="text-xs font-mono text-amber-200 mt-1">
                "Caliber .37 isn't an album, It's an experience"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. ALBUM SPOTLIGHT: CALIBER .37 */}
      <div className="scroll-reveal bg-gradient-to-br from-[#FFF5DF] via-[#FFF8F0] to-[#FFEFE4] rounded-[32px] p-8 lg:p-12 border-2 border-amber-400/40 shadow-xl relative overflow-hidden">
        {/* Decorative backdrop shapes */}
        <div className="absolute -top-16 -right-16 w-80 h-80 bg-gradient-to-br from-amber-400/20 via-orange-400/15 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-80 h-80 bg-gradient-to-tr from-teal-400/20 via-sky-400/15 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Large Album Cover */}
          <div className="lg:col-span-5 flex justify-center">
            <a
              href={ALBUM.albumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative rounded-[24px] overflow-hidden shadow-2xl border-4 border-amber-300 max-w-sm hover:scale-[1.02] transition-transform duration-300"
            >
              <img
                src={ALBUM.coverUrl}
                alt="Caliber .37 Album Cover"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-6 text-white font-mono text-xs">
                <span>Open Album on Spotify ↗</span>
              </div>
            </a>
          </div>

          {/* Album Information */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300">
              <Disc size={14} className="text-orange-600 animate-spin" />
              <span>Full-Length Album • Released 5 December 2026</span>
            </div>

            <h2 className="font-serif font-bold text-4xl lg:text-5xl text-[#7B4400] leading-tight">
              <a
                href={ALBUM.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-800 transition-colors inline-flex items-center gap-2"
              >
                <span>Caliber .37</span>
                <ExternalLink size={24} className="text-orange-500 shrink-0" />
              </a>
            </h2>

            <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
              <span className="px-3 py-1 bg-amber-100 text-amber-900 rounded-lg border border-amber-200">
                Genre: progressive-rock
              </span>
              <span className="px-3 py-1 bg-teal-100 text-teal-900 rounded-lg border border-teal-200">
                8 Tracks
              </span>
              <span className="px-3 py-1 bg-rose-100 text-rose-900 rounded-lg border border-rose-200">
                {ALBUM.totalDuration}
              </span>
              <span className="px-3 py-1 bg-violet-100 text-violet-900 rounded-lg border border-violet-200">
                Spotify, Apple Music & Deezer
              </span>
            </div>

            <p className="text-[#432E14]/85 text-base leading-relaxed">
              Timothy Scott Key's new progressive-rock album 'Caliber .37' features 8 interconnected original compositions spanning 38 minutes of dynamic guitar work, introspective songwriting, and rich atmospheric arrangements.
            </p>

            <div className="p-3.5 bg-amber-50 rounded-xl border border-amber-200 text-xs text-[#432E14]/80">
              <strong>Release Note:</strong> {ALBUM.distroKidNote}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={ALBUM.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 via-orange-600 to-[#7B4400] text-white text-sm font-medium hover:from-amber-600 hover:to-orange-700 shadow-md transition-all inline-flex items-center gap-2"
              >
                <span>Listen to Album on Spotify</span>
                <ExternalLink size={16} />
              </a>
              <button
                onClick={() => onNavigate('music')}
                className="px-6 py-3 rounded-full bg-white border border-[#FFB958] text-[#7B4400] text-sm font-medium hover:bg-amber-50 transition-colors cursor-pointer"
              >
                Jump to Music Player
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 3. OPENING TRACK SPOTLIGHT: EARTHEN VESSEL */}
      <div className="scroll-reveal space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#FFB958]/30 pb-3">
          <div>
            <span className="text-xs font-mono text-amber-800 uppercase tracking-wider block mb-1">
              Track 01 • Opening Composition
            </span>
            <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
              Earthen Vessel
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#432E14]/75 max-w-md">
            "We're all Earthen vessels of the potter's hand, be wary of what you put in your vessel."
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <SongCard track={leadTrack} index={0} />
        </div>
      </div>

      {/* 4. NEW ALBUM TRACKS (TRACKS 2, 3, 4) */}
      <div className="scroll-reveal space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#FFB958]/30 pb-3">
          <div>
            <span className="text-xs font-mono text-teal-800 uppercase tracking-wider block mb-1">
              Tracks 02 – 04
            </span>
            <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
              From 'Caliber .37'
            </h2>
          </div>
          <p className="text-sm text-[#432E14]/75">
            Press play on any song below to stream directly inline.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {firstBatch.map((track, idx) => (
            <SongCard key={track.trackNumber} track={track} index={idx + 1} />
          ))}
        </div>
      </div>

      {/* 5. THEMES STRIP WITH COLOR ACCENTS */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono text-rose-800 uppercase tracking-wider block mb-1">
            Artistic Pillars
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Themes & Inspiration
          </h2>
          <p className="text-sm text-[#432E14]/80 mt-2">
            Faith, gratitude, and honest craftsmanship woven into progressive-rock movements.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {THEMES.map((theme, idx) => {
            const themeColors = [
              'border-amber-400 bg-amber-50/70 text-amber-900',
              'border-teal-400 bg-teal-50/70 text-teal-900',
              'border-orange-400 bg-orange-50/70 text-orange-900',
              'border-violet-400 bg-violet-50/70 text-violet-900',
            ];
            return (
              <div
                key={idx}
                className={`p-6 rounded-[24px] border shadow-sm hover:shadow-md transition-all flex flex-col justify-between ${themeColors[idx % themeColors.length]}`}
              >
                <div>
                  <div className="w-8 h-8 rounded-full bg-white/80 shadow-xs flex items-center justify-center font-serif font-bold text-sm mb-3">
                    0{idx + 1}
                  </div>
                  <h3 className="font-serif font-bold text-xl text-[#7B4400] mb-2">
                    {theme.title}
                  </h3>
                  <p className="text-xs text-[#432E14]/85 leading-relaxed">
                    {theme.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. MORE ALBUM TRACKS (TRACKS 5, 6, 7, 8) */}
      <div className="scroll-reveal space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#FFB958]/30 pb-3">
          <div>
            <span className="text-xs font-mono text-purple-800 uppercase tracking-wider block mb-1">
              Tracks 05 – 08
            </span>
            <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
              The Journey Continues
            </h2>
          </div>
          <button
            onClick={() => onNavigate('music')}
            className="text-sm font-medium text-orange-800 hover:text-orange-950 inline-flex items-center gap-1 cursor-pointer font-mono"
          >
            <span>View Full Album Catalogue</span>
            <ArrowRight size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {secondBatch.map((track, idx) => (
            <SongCard key={track.trackNumber} track={track} index={idx + 4} />
          ))}
        </div>
      </div>

      {/* 7. QUOTE STRIP */}
      <div className="scroll-reveal bg-gradient-to-r from-[#7B4400] via-orange-900 to-[#593100] text-white rounded-[32px] p-10 lg:p-14 text-center shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#FFB958_1px,transparent_1px)] [background-size:16px_16px] opacity-15 pointer-events-none" />
        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <div className="w-12 h-12 rounded-full bg-amber-400/20 mx-auto flex items-center justify-center text-amber-300">
            <Sparkles size={24} />
          </div>
          <blockquote className="font-serif italic text-2xl lg:text-3xl text-amber-100 leading-relaxed">
            "Heavy is the hammer that strikes the nail."
          </blockquote>
          <div className="font-mono text-xs text-amber-300 uppercase tracking-widest">
            Timothy Scott Key • Puyallup, Washington
          </div>
        </div>
      </div>
    </div>
  );
};
