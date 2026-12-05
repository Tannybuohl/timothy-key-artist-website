import React, { useEffect, useRef } from 'react';
import { SONGS, PROFILE_IMAGE, THEMES } from '../data/songs';
import { SongCard } from '../components/SongCard';
import { Play, ExternalLink, Heart, Sparkles, MapPin, Calendar, Users, Music as MusicIcon, Award } from 'lucide-react';
import gsap from 'gsap';

interface HomeProps {
  onNavigate: (page: string) => void;
}

export const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const sectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // GSAP Hero Entrance
    if (heroRef.current) {
      gsap.fromTo(
        heroRef.current.querySelectorAll('.hero-anim'),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.15, ease: 'power3.out' }
      );
    }

    // Section Scroll Reveals
    const sections = document.querySelectorAll('.scroll-reveal');
    sections.forEach((sec) => {
      gsap.fromTo(
        sec,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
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

  const theVessel = SONGS[0];
  const heavier = SONGS[2];
  const sunlit = SONGS[1];
  const latestSongs = SONGS.slice(3, 7);

  return (
    <div className="pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-24">
      {/* 1. HERO SECTION */}
      <div ref={heroRef} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="hero-anim inline-flex items-center gap-2 bg-[#FFF5DF] border border-[#FFB958]/40 px-4 py-1.5 rounded-full text-xs font-mono text-[#7B4400]">
            <MapPin size={14} className="text-[#D99A36]" />
            <span>Puyallup, Washington, USA</span>
            <span className="text-[#FFB958]">•</span>
            <span>Account since March 2025</span>
          </div>

          <h1 className="hero-anim font-serif font-bold text-5xl lg:text-7xl text-[#7B4400] tracking-tight leading-[1.1]">
            TIMOTHY KEY
          </h1>

          <p className="hero-anim text-xl lg:text-2xl text-[#325769] font-medium">
            Solo Singer-Songwriter • Guitarist, Vocalist, Songwriter
          </p>

          <p className="hero-anim text-[#432E14]/80 text-lg leading-relaxed max-w-xl">
            Solo singer-songwriter from Puyallup, Washington. Guitar, vocals, songwriting — he plays his own instruments.
          </p>

          <div className="hero-anim flex flex-wrap items-center gap-4 pt-2">
            <a
              href="https://www.bandlab.com/timothy733"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 rounded-full bg-gradient-to-r from-[#FFB958] to-[#845400] text-white font-medium text-base shadow-lg hover:shadow-xl hover:from-[#f3ab46] hover:to-[#734700] transition-all transform hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              <span>Listen on BandLab</span>
              <ExternalLink size={18} />
            </a>
            <button
              onClick={() => onNavigate('music')}
              className="px-8 py-4 rounded-full bg-[#FFF5DF] border border-[#FFB958]/40 text-[#7B4400] font-medium text-base hover:bg-[#ffeed3] transition-colors cursor-pointer"
            >
              Explore Music
            </button>
          </div>

          {/* Quick Stats Strip */}
          <div className="hero-anim grid grid-cols-3 gap-4 pt-6 border-t border-[#FFB958]/30 max-w-lg">
            <div className="bg-[#FFF5DF]/60 p-3 rounded-2xl border border-[#FFB958]/20">
              <div className="font-serif font-bold text-2xl text-[#7B4400]">233</div>
              <div className="text-xs text-[#325769] uppercase font-mono">Followers</div>
            </div>
            <div className="bg-[#FFF5DF]/60 p-3 rounded-2xl border border-[#FFB958]/20">
              <div className="font-serif font-bold text-2xl text-[#7B4400]">Mar 2025</div>
              <div className="text-xs text-[#325769] uppercase font-mono">Active Since</div>
            </div>
            <div className="bg-[#FFF5DF]/60 p-3 rounded-2xl border border-[#FFB958]/20">
              <div className="font-serif font-bold text-2xl text-[#7B4400]">13</div>
              <div className="text-xs text-[#325769] uppercase font-mono">Streaming Here</div>
            </div>
          </div>
        </div>

        {/* Hero Image / Sun-Glow Frame */}
        <div className="lg:col-span-5 relative flex justify-center">
          <div className="absolute -inset-4 bg-gradient-to-tr from-[#FFB958]/30 via-[#FFF5DF] to-[#325769]/20 rounded-[36px] blur-xl opacity-70" />
          <div className="relative w-full max-w-md rounded-[28px] overflow-hidden border-4 border-[#FFB958] shadow-2xl bg-[#FFF5DF]">
            <img
              src={PROFILE_IMAGE}
              alt="Timothy Key"
              referrerPolicy="no-referrer"
              className="w-full h-[460px] object-cover hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#7B4400]/90 via-[#7B4400]/40 to-transparent p-6 text-white">
              <div className="font-serif text-2xl font-bold">Timothy Scott Key</div>
              <p className="text-xs font-mono text-[#FFF5DF] opacity-90 mt-1">
                "Heavy is the hammer that strikes the nail."
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. FEATURED: THE VESSEL */}
      <div className="scroll-reveal bg-[#FFF5DF] rounded-[32px] p-8 lg:p-12 border border-[#FFB958]/40 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFB958]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-8">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FFB958]/20 text-[#7B4400] px-3.5 py-1 rounded-full text-xs font-mono font-bold mb-3">
              <Sparkles size={14} />
              <span>Flagship Track — 47 likes</span>
            </div>
            <h2 className="font-serif font-bold text-3xl lg:text-4xl text-[#7B4400]">
              Featured Track: The Vessel
            </h2>
            <p className="text-sm text-[#432E14]/80 mt-1">
              Timothy's acoustic track with 47 likes and 5,896 plays.
            </p>
          </div>
          <button
            onClick={() => onNavigate('music')}
            className="px-6 py-3 rounded-full bg-[#7B4400] text-white text-sm font-medium hover:bg-[#845400] transition-colors cursor-pointer whitespace-nowrap"
          >
            View All Catalogue →
          </button>
        </div>

        <div className="max-w-4xl mx-auto">
          <SongCard song={theVessel} index={0} />
        </div>
      </div>

      {/* 3. NEW MUSIC ROW: THE VESSEL + HEAVIER */}
      <div className="scroll-reveal space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-[#325769] uppercase tracking-wider block mb-1">
              Fresh Releases
            </span>
            <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
              New Music
            </h2>
          </div>
          <p className="text-sm text-[#432E14]/70 max-w-md">
            The latest creations fresh from the studio in Puyallup, Washington.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SongCard song={theVessel} index={0} />
          <SongCard song={heavier} index={1} />
        </div>
      </div>

      {/* 4. MOST LOVED: SUNLIT REFLECTIONS */}
      <div className="scroll-reveal bg-gradient-to-r from-[#FFF5DF] via-[#FFF8F5] to-[#FFF5DF] rounded-[32px] p-8 lg:p-10 border border-[#FFB958]/30 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-[#D99A36]/20 text-[#7B4400] px-3 py-1 rounded-full text-xs font-mono font-bold">
              <Heart size={14} className="fill-[#7B4400]" />
              <span>Community Favorite • 52 Likes • 14 Comments</span>
            </div>
            <h3 className="font-serif font-bold text-3xl text-[#7B4400]">
              Sunlit Reflections
            </h3>
            <p className="text-[#432E14]/80 text-sm leading-relaxed">
              Released in September 2025 with 2,005 plays, 52 likes, and 14 comments. Also streaming on Anghami.
            </p>
            <div className="pt-2">
              <a
                href="https://play.anghami.com/song/1234296345"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#325769] text-white text-sm font-medium hover:bg-[#25414e] transition-colors"
              >
                <span>Listen on Anghami</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
          <div className="lg:col-span-7">
            <SongCard song={sunlit} index={2} />
          </div>
        </div>
      </div>

      {/* 5. FAITH + FAMILY THEMES STRIP */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-xs font-mono text-[#325769] uppercase tracking-wider block mb-1">
            Core Inspiration
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Faith & Family Themes
          </h2>
          <p className="text-sm text-[#432E14]/80 mt-2">
            The guiding pillars behind every acoustic chord and poetic lyric.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {THEMES.map((theme, idx) => (
            <div
              key={idx}
              className="bg-[#FFF5DF] p-6 rounded-[24px] border border-[#FFB958]/30 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 rounded-full bg-[#FFB958]/20 flex items-center justify-center text-[#7B4400] font-serif font-bold text-sm mb-3">
                  0{idx + 1}
                </div>
                <h3 className="font-serif font-bold text-xl text-[#7B4400] mb-2">
                  {theme.title}
                </h3>
                <p className="text-xs text-[#432E14]/80 leading-relaxed">
                  {theme.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. LATEST SONGS ROW */}
      <div className="scroll-reveal space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-[#325769] uppercase tracking-wider block mb-1">
              Catalog Highlight
            </span>
            <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
              More Original Songs
            </h2>
          </div>
          <button
            onClick={() => onNavigate('music')}
            className="text-sm font-medium text-[#7B4400] hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            <span>Browse all 14 tracks</span>
            <ExternalLink size={14} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {latestSongs.map((song, idx) => (
            <SongCard key={song.id} song={song} index={idx} />
          ))}
        </div>
      </div>

      {/* 7. QUOTE STRIP */}
      <div className="scroll-reveal bg-gradient-to-r from-[#7B4400] to-[#593100] text-white rounded-[32px] p-10 lg:p-14 text-center shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#FFB958_1px,transparent_1px)] [background-size:16px_16px] opacity-10 pointer-events-none" />
        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <div className="w-12 h-12 rounded-full bg-[#FFB958]/20 mx-auto flex items-center justify-center text-[#FFB958]">
            <Sparkles size={24} />
          </div>
          <blockquote className="font-serif italic text-2xl lg:text-3xl text-[#FFF5DF] leading-relaxed">
            "Heavy is the hammer that strikes the nail."
          </blockquote>
          <div className="font-mono text-xs text-[#FFB958] uppercase tracking-widest">
            Timothy Scott Key • Puyallup, Washington
          </div>
        </div>
      </div>
    </div>
  );
};
