import React, { useEffect, useRef } from 'react';
import { TRACKS, ALBUM, APPLE_MUSIC_ARTIST_URL, DEEZER_ALBUM_URL } from '../data/songs';
import { SongCard } from '../components/SongCard';
import { SpotifyLogo, AppleMusicLogo, BandLabLogo, DeezerLogo } from '../components/PlatformLogos';
import { Radio, ExternalLink, MessageSquare, HelpCircle } from 'lucide-react';
import gsap from 'gsap';

export const Connect: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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

  // Spotlight latest tracks from Caliber .37
  const featuredTracks = [TRACKS[0], TRACKS[2]]; // Earthen Vessel, Heavier

  return (
    <div ref={containerRef} className="pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-20">
      {/* 1. HERO */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 via-rose-500/15 to-teal-500/20 border border-amber-400/50 px-4 py-1.5 rounded-full text-xs font-mono text-[#7B4400] shadow-sm">
          <Radio size={14} className="text-orange-600" />
          <span className="font-bold">Official Channels & Contact</span>
        </div>
        <h1 className="font-serif font-bold text-4xl lg:text-6xl text-[#7B4400] tracking-tight">
          Connect with Timothy Key
        </h1>
        <p className="text-xl text-[#325769] font-medium">
          Follow official profiles, stream 'Caliber .37', or reach out directly.
        </p>
        <p className="text-sm text-[#432E14]/85 leading-relaxed max-w-2xl mx-auto">
          Reach him via BandLab DM or iMessage. There is no public email address and no phone number is published.
        </p>
      </div>

      {/* 2. FOLLOW HIM CARDS */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center">
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Official Artist Profiles
          </h2>
          <p className="text-sm text-[#432E14]/80 mt-1">
            Official artist profiles across the web.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Spotify Card */}
          <div className="bg-[#FFFDF9] rounded-[28px] p-8 border-2 border-amber-300 shadow-md flex flex-col justify-between space-y-6 hover:border-amber-500 transition-colors">
            <div className="space-y-3">
              <SpotifyLogo className="w-14 h-14 shadow-md rounded-full" />
              <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Spotify</h3>
              <p className="text-xs text-[#432E14]/80 leading-relaxed">
                Stream the new progressive-rock album 'Caliber .37' by Timothy Scott Key — released 5 December 2026 via DistroKid — now streaming on Spotify, Apple Music and Deezer.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={ALBUM.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-gradient-to-r from-amber-500 via-orange-600 to-[#7B4400] text-white text-sm font-medium hover:from-amber-600 hover:to-orange-700 shadow-sm transition-all"
              >
                <span>Listen to 'Caliber .37' on Spotify</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Apple Music Card */}
          <div className="bg-[#FFFDF9] rounded-[28px] p-8 border-2 border-teal-300 shadow-md flex flex-col justify-between space-y-6 hover:border-teal-500 transition-colors">
            <div className="space-y-3">
              <AppleMusicLogo className="w-14 h-14 shadow-md rounded-2xl" />
              <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Apple Music</h3>
              <p className="text-xs text-[#432E14]/80 leading-relaxed">
                Artist page for Timothy Scott Key — 'Caliber .37' (released 5 December 2026 via DistroKid) and his earlier singles are streaming on Apple Music.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={APPLE_MUSIC_ARTIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#325769] text-white text-sm font-medium hover:bg-[#25414e] shadow-sm transition-colors"
              >
                <span>Open Apple Music Artist Page</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* Deezer Card */}
          <div className="bg-[#FFFDF9] rounded-[28px] p-8 border-2 border-purple-300 shadow-md flex flex-col justify-between space-y-6 hover:border-purple-500 transition-colors">
            <div className="space-y-3">
              <DeezerLogo className="w-14 h-14 shadow-md rounded-2xl" />
              <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Deezer</h3>
              <p className="text-xs text-[#432E14]/80 leading-relaxed">
                Stream 'Caliber .37' (8 tracks) by Timothy Scott Key live on Deezer.
              </p>
            </div>
            <div className="pt-2">
              <a
                href={DEEZER_ALBUM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-purple-900 text-white text-sm font-medium hover:bg-purple-950 shadow-sm transition-colors"
              >
                <span>Listen to 'Caliber .37' on Deezer</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>

          {/* BandLab Card */}
          <div className="bg-[#FFFDF9] rounded-[28px] p-8 border-2 border-rose-300 shadow-md flex flex-col justify-between space-y-6 hover:border-rose-500 transition-colors">
            <div className="space-y-3">
              <BandLabLogo className="w-14 h-14 shadow-md rounded-2xl" />
              <h3 className="font-serif font-bold text-2xl text-[#7B4400]">BandLab</h3>
              <p className="text-xs text-[#432E14]/80 leading-relaxed">
                Official BandLab profile for Timothy Key, artist playlist 'cool songs', community comments, direct messaging, and 233 followers.
              </p>
            </div>
            <div className="pt-2">
              <a
                href="https://www.bandlab.com/timothy733"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#7B4400] text-white text-sm font-medium hover:bg-orange-800 shadow-sm transition-colors"
              >
                <span>Visit BandLab Artist Profile</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3. CONTACT NOTE */}
      <div className="scroll-reveal bg-[#FFFDF9] rounded-[32px] p-8 lg:p-10 border-2 border-amber-300/70 shadow-sm max-w-3xl mx-auto space-y-4 text-center">
        <div className="w-12 h-12 rounded-full bg-amber-100 text-[#7B4400] mx-auto flex items-center justify-center shadow-xs">
          <MessageSquare size={24} className="text-orange-600" />
        </div>
        <h3 className="font-serif font-bold text-2xl text-[#7B4400]">How to Reach Timothy</h3>
        <p className="text-sm text-[#432E14]/85 leading-relaxed max-w-xl mx-auto">
          Reach him via BandLab DM or iMessage. There is no public email address and no phone number is published.
        </p>
        <div className="pt-2">
          <a
            href="https://www.bandlab.com/timothy733"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#7B4400] text-white text-sm font-medium hover:bg-[#845400] shadow-sm transition-colors"
          >
            <span>Send BandLab DM</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* 4. LATEST MUSIC ROW */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center">
          <span className="text-xs font-mono text-orange-800 uppercase tracking-wider block mb-1">
            Featured Album Streaming
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            From 'Caliber .37'
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {featuredTracks.map((track, idx) => (
            <SongCard key={track.trackNumber} track={track} index={idx} />
          ))}
        </div>
      </div>

      {/* 5. QUOTE STRIP */}
      <div className="scroll-reveal bg-gradient-to-r from-[#7B4400] via-orange-950 to-[#593100] text-white rounded-[32px] p-10 lg:p-14 text-center shadow-xl relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <blockquote className="font-serif italic text-2xl lg:text-3xl text-amber-100 leading-relaxed">
            "Original by Timothy Scott Key #singer&songwriter #blessed #I play my instruments"
          </blockquote>
          <div className="font-mono text-xs text-amber-300 uppercase tracking-widest">
            Puyallup, Washington, USA
          </div>
        </div>
      </div>

      {/* 6. FAQ-STYLE NOTE */}
      <div className="scroll-reveal bg-[#FFFDF9] rounded-[32px] p-8 lg:p-10 border-2 border-amber-300/70 shadow-md max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <HelpCircle size={24} className="text-orange-600" />
          <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-4 text-sm text-[#432E14]/85">
          <div className="bg-[#FFF8F0] p-5 rounded-2xl border border-amber-200/80 space-y-1">
            <h4 className="font-serif font-bold text-lg text-[#7B4400]">Are there any tour dates or live shows scheduled?</h4>
            <p className="text-xs leading-relaxed text-[#432E14]/80">No tour dates are listed.</p>
          </div>

          <div className="bg-[#FFF8F0] p-5 rounded-2xl border border-teal-200/80 space-y-1">
            <h4 className="font-serif font-bold text-lg text-[#7B4400]">Is official merchandise available for purchase?</h4>
            <p className="text-xs leading-relaxed text-[#432E14]/80">No. There is no merch store, pricing, or physical merchandise available.</p>
          </div>

          <div className="bg-[#FFF8F0] p-5 rounded-2xl border border-rose-200/80 space-y-1">
            <h4 className="font-serif font-bold text-lg text-[#7B4400]">Where can I stream the songs?</h4>
            <p className="text-xs leading-relaxed text-[#432E14]/80">
              8 tracks from 'Caliber .37' stream right here with embedded Spotify players.
            </p>
          </div>

          <div className="bg-[#FFF8F0] p-5 rounded-2xl border border-purple-200/80 space-y-1">
            <h4 className="font-serif font-bold text-lg text-[#7B4400]">Where is 'Caliber .37' available to stream?</h4>
            <p className="text-xs leading-relaxed text-[#432E14]/80">
              Released 5 December 2026 via DistroKid — now streaming on Spotify, Apple Music and Deezer.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
