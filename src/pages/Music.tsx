import React, { useEffect, useRef } from 'react';
import { ALBUM, SINGLES, APPLE_MUSIC_ARTIST_URL, DEEZER_ALBUM_URL } from '../data/songs';
import { useLiveTracks } from '../hooks/useLiveTracks';
import { SongCard } from '../components/SongCard';
import { SingleCard } from '../components/SingleCard';
import { SpotifyLogo, DeezerLogo, BandLabLogo } from '../components/PlatformLogos';
import { Disc, ExternalLink, Clock, Sparkles, Music as MusicIcon, Info } from 'lucide-react';
import gsap from 'gsap';

export const Music: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const tracks = useLiveTracks();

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

  return (
    <div ref={containerRef} className="pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-20">
      {/* 1. HERO / INTRO */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/20 via-rose-500/15 to-teal-500/20 border border-amber-400/50 px-4 py-1.5 rounded-full text-xs font-mono text-[#7B4400] shadow-sm">
          <Disc size={14} className="text-orange-600 animate-spin" />
          <span className="font-bold text-orange-900">{ALBUM.leadStory}</span>
        </div>
        <h1 className="font-serif font-bold text-4xl lg:text-6xl text-[#7B4400] tracking-tight">
          Music & Recordings
        </h1>
        <p className="text-xl text-[#325769] font-medium">
          Every song plays right here — press play on any track.
        </p>
        <p className="text-sm text-[#432E14]/85 leading-relaxed max-w-2xl mx-auto">
          Explore Timothy Scott Key's new progressive-rock album 'Caliber .37' alongside his musical journey. All 8 tracks feature full inline Spotify embed players below.
        </p>
      </div>

      {/* 2. LARGE ALBUM SHOWCASE */}
      <div className="scroll-reveal bg-gradient-to-br from-[#FFF5DF] via-[#FFF8F2] to-[#FFEFE8] rounded-[32px] p-8 lg:p-12 border-2 border-amber-300 shadow-xl relative overflow-hidden">
        {/* Colorful ambient accents */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-orange-300/20 via-rose-300/10 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-teal-300/20 via-sky-300/10 to-transparent rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Large Album Cover linked to BandLab */}
          <div className="lg:col-span-5 flex justify-center">
            <a
              href={ALBUM.albumUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative rounded-[28px] overflow-hidden shadow-2xl border-4 border-amber-400/80 max-w-md hover:scale-[1.02] transition-transform duration-300"
            >
              <img
                src={ALBUM.coverUrl}
                alt="Caliber .37 Album Cover"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full aspect-square object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 text-white">
                <span className="font-serif text-2xl font-bold">Caliber .37</span>
                <span className="font-mono text-xs text-amber-300 mt-1">Open Album on Spotify ↗</span>
              </div>
            </a>
          </div>

          {/* Album Info Details */}
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-100 text-amber-900 border border-amber-300">
              <span>Official Album Release</span>
            </div>

            <h2 className="font-serif font-bold text-4xl lg:text-5xl text-[#7B4400]">
              <a
                href={ALBUM.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-orange-800 transition-colors inline-flex items-center gap-2"
              >
                <span>Caliber .37</span>
                <ExternalLink size={24} className="text-orange-600" />
              </a>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono pt-1">
              <div className="p-2.5 rounded-xl bg-amber-100/80 text-amber-900 border border-amber-300/60">
                <span className="block text-[10px] text-amber-700 uppercase">Released</span>
                <strong className="text-xs">5 Dec 2026</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-teal-100/80 text-teal-900 border border-teal-300/60">
                <span className="block text-[10px] text-teal-700 uppercase">Genre</span>
                <strong className="text-xs">progressive-rock</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-100/80 text-rose-900 border border-rose-300/60">
                <span className="block text-[10px] text-rose-700 uppercase">Tracks</span>
                <strong className="text-xs">8 Tracks</strong>
              </div>
              <div className="p-2.5 rounded-xl bg-purple-100/80 text-purple-900 border border-purple-300/60">
                <span className="block text-[10px] text-purple-700 uppercase">Duration</span>
                <strong className="text-xs">about 38:21</strong>
              </div>
            </div>

            <p className="text-sm text-[#432E14]/85 leading-relaxed">
              'Caliber .37' represents a bold sonic evolution into progressive-rock, featuring interconnected tracks ranging from heavy acoustic drive to contemplative, lyrical prayers. Every track was written, arranged, and performed by Timothy Scott Key.
            </p>

            {/* DistroKid Release Notice */}
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-300 flex items-start gap-3 text-xs text-[#432E14]/80">
              <Info size={16} className="text-amber-700 shrink-0 mt-0.5" />
              <div>
                <strong>Streaming Platform Status:</strong> Released 5 December 2026 via DistroKid — now streaming on Spotify, Apple Music and Deezer.
              </div>
            </div>

            <div className="pt-2">
              <a
                href={ALBUM.albumUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-amber-500 via-orange-600 to-[#7B4400] text-white text-sm font-medium hover:from-amber-600 hover:to-orange-700 shadow-md transition-all inline-flex items-center gap-2"
              >
                <span>Listen to Album on Spotify</span>
                <ExternalLink size={16} />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* 3. FULL CATALOGUE (ALL 8 PLAYABLE TRACKS) */}
      <div className="scroll-reveal space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#FFB958]/30 pb-3">
          <div>
            <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
              The 8 Album Tracks
            </h2>
            <p className="text-sm text-[#432E14]/80 mt-1">
              Album track order. Every track has an inline Spotify player, duration, real cover, and play count.
            </p>
          </div>
          <div className="text-xs font-mono text-teal-800 font-bold bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            8 of 8 Tracks Playing Inline
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tracks.map((track, index) => (
            <SongCard key={track.trackNumber} track={track} index={index} />
          ))}
        </div>
      </div>

      {/* 4. TRACKLIST NOTES & CHAPTERS */}
      <div className="scroll-reveal bg-[#FFFDF9] rounded-[32px] p-8 lg:p-10 border border-[#FFB958]/35 shadow-md space-y-6">
        <div className="flex items-center gap-2">
          <Sparkles size={20} className="text-orange-600" />
          <h3 className="font-serif font-bold text-2xl text-[#7B4400]">
            Track Notes & Storylines
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {tracks.map((t, idx) => (
            <div
              key={t.trackNumber}
              className="p-4 rounded-2xl bg-[#FFF8F0] border border-amber-200/70 space-y-2 flex flex-col justify-between"
            >
              <div>
                <span className="text-[11px] font-mono font-bold text-orange-800 block">
                  Track 0{t.trackNumber} • {t.duration}
                </span>
                <h4 className="font-serif font-bold text-lg text-[#7B4400] mt-0.5">
                  {t.title}
                </h4>
                <p className="text-xs text-[#432E14]/80 italic mt-1 leading-relaxed">
                  "{t.note}"
                </p>
              </div>
              <div className="text-[11px] font-mono text-[#325769] pt-2 border-t border-amber-200/50">
                {t.plays} {t.plays === 1 ? 'play' : 'plays'}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 5. SINGLES */}
      <div className="scroll-reveal space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#FFB958]/30 pb-3">
          <div>
            <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
              Singles
            </h2>
            <p className="text-sm text-[#432E14]/80 mt-1">
              Four 2025 singles by Timothy Scott Key on GospelRecords — listen on Apple Music, Deezer and Spotify.
            </p>
          </div>
          <div className="text-xs font-mono text-amber-900 font-bold bg-amber-100 px-3 py-1 rounded-full border border-amber-300">
            4 Singles • 2025
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SINGLES.map((single, index) => (
            <SingleCard key={single.number} single={single} index={index} />
          ))}
        </div>
      </div>

      {/* 6. APPLE MUSIC ARTIST PROFILE */}
      <div className="scroll-reveal bg-[#FFF5DF] rounded-[32px] p-8 lg:p-10 border border-[#FFB958]/30 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-mono text-purple-900 font-bold uppercase tracking-wider block mb-1">
              Streaming Platforms
            </span>
            <h3 className="font-serif font-bold text-2xl text-[#7B4400]">
              Streaming on Apple Music
            </h3>
            <p className="text-sm text-[#432E14]/80 mt-1 max-w-xl">
              Timothy Scott Key's Apple Music artist profile — 'Caliber .37' (released 5 December 2026 via DistroKid) and his earlier singles are streaming on Apple Music.
            </p>
          </div>
          <a
            href={APPLE_MUSIC_ARTIST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-[#325769] text-white text-sm font-medium hover:bg-[#233d4a] transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0 shadow-sm"
          >
            <span>Apple Music Artist Page</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* 6. LISTEN ELSEWHERE / SPOTIFY, DEEZER & BANDLAB */}
      <div className="scroll-reveal grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-[24px] border-2 border-amber-300 text-center space-y-3 flex flex-col justify-between items-center">
          <div className="space-y-3 flex flex-col items-center">
            <SpotifyLogo />
            <h4 className="font-serif font-bold text-xl text-[#7B4400]">'Caliber .37' on Spotify</h4>
            <p className="text-xs text-[#432E14]/80 max-w-sm mx-auto">
              Released 5 December 2026 via DistroKid — now streaming on Spotify, Apple Music and Deezer.
            </p>
          </div>
          <a
            href={ALBUM.albumUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2.5 rounded-full bg-[#7B4400] text-white text-xs font-medium hover:bg-orange-800 transition-colors shadow-sm"
          >
            Open Album on Spotify
          </a>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-rose-50 p-6 rounded-[24px] border-2 border-purple-300 text-center space-y-3 flex flex-col justify-between items-center">
          <div className="space-y-3 flex flex-col items-center">
            <DeezerLogo />
            <h4 className="font-serif font-bold text-xl text-[#7B4400]">'Caliber .37' on Deezer</h4>
            <p className="text-xs text-[#432E14]/80 max-w-sm mx-auto">
              All 8 tracks of 'Caliber .37' by Timothy Scott Key streaming live on Deezer.
            </p>
          </div>
          <a
            href={DEEZER_ALBUM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2.5 rounded-full bg-purple-900 text-white text-xs font-medium hover:bg-purple-950 transition-colors shadow-sm"
          >
            Open Album on Deezer
          </a>
        </div>

        <div className="bg-gradient-to-br from-teal-50 to-sky-50 p-6 rounded-[24px] border-2 border-teal-300 text-center space-y-3 flex flex-col justify-between items-center">
          <div className="space-y-3 flex flex-col items-center">
            <BandLabLogo />
            <h4 className="font-serif font-bold text-xl text-[#7B4400]">Timothy Scott Key BandLab Profile</h4>
            <p className="text-xs text-[#432E14]/80 max-w-sm mx-auto">
              Connect directly with Timothy, leave comments on tracks, and follow his musical creations.
            </p>
          </div>
          <a
            href="https://www.bandlab.com/timothyscottkey733"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-6 py-2.5 rounded-full bg-teal-800 text-white text-xs font-medium hover:bg-teal-900 transition-colors shadow-sm"
          >
            Visit Artist Profile
          </a>
        </div>
      </div>
    </div>
  );
};
