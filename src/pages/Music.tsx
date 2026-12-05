import React, { useEffect, useRef } from 'react';
import { SONGS, APPLE_MUSIC_SINGLES } from '../data/songs';
import { SongCard } from '../components/SongCard';
import { Music as MusicIcon, ExternalLink, Sparkles, Disc, Radio, Heart } from 'lucide-react';
import gsap from 'gsap';

export const Music: React.FC = () => {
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

  return (
    <div ref={containerRef} className="pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-20">
      {/* 1. HERO / INTRO */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#FFF5DF] border border-[#FFB958]/40 px-4 py-1.5 rounded-full text-xs font-mono text-[#7B4400]">
          <Disc size={14} className="text-[#D99A36]" />
          <span>Acoustic Catalogue • 14 Original Tracks</span>
        </div>
        <h1 className="font-serif font-bold text-4xl lg:text-6xl text-[#7B4400] tracking-tight">
          Music & Recordings
        </h1>
        <p className="text-lg text-[#325769] font-medium">
          Every song plays right here — press play on any track.
        </p>
        <p className="text-sm text-[#432E14]/80 leading-relaxed max-w-2xl mx-auto">
          All original songs recorded and performed by Timothy Scott Key in Puyallup, Washington.
        </p>
      </div>

      {/* 2. NEW MUSIC SECTION */}
      <div className="scroll-reveal space-y-6">
        <div className="flex items-center gap-2 border-b border-[#FFB958]/30 pb-3">
          <Sparkles size={20} className="text-[#D99A36]" />
          <h2 className="font-serif font-bold text-2xl text-[#7B4400]">
            Featured New Releases
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <SongCard song={SONGS[0]} index={0} />
          <SongCard song={SONGS[2]} index={1} />
        </div>
      </div>

      {/* 3. FULL CATALOGUE (ALL 14 SONGS) */}
      <div className="scroll-reveal space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#FFB958]/30 pb-3">
          <div>
            <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
              Full Song Catalogue
            </h2>
            <p className="text-sm text-[#432E14]/80 mt-1">
              All 14 original tracks with embedded BandLab players & direct links.
            </p>
          </div>
          <div className="text-xs font-mono text-[#325769]">
            Showing Tracks 1 to 14
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SONGS.map((song, index) => (
            <SongCard key={song.id} song={song} index={index} />
          ))}
        </div>
      </div>

      {/* 4. APPLE MUSIC SINGLES SECTION */}
      <div className="scroll-reveal bg-[#FFF5DF] rounded-[32px] p-8 lg:p-10 border border-[#FFB958]/30 shadow-lg space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#FFB958]/20 text-[#7B4400] px-3.5 py-1 rounded-full text-xs font-mono font-bold mb-2">
              <span>Apple Music Releases</span>
            </div>
            <h3 className="font-serif font-bold text-3xl text-[#7B4400]">
              Singles on Apple Music
            </h3>
            <p className="text-sm text-[#432E14]/80 mt-1">
              Four select singles streaming on Apple Music (Artist page active). No audio embedded for these.
            </p>
          </div>
          <a
            href="https://music.apple.com/us/artist/timothy-scott-key/1845548486"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-full bg-[#7B4400] text-white text-sm font-medium hover:bg-[#845400] transition-colors inline-flex items-center gap-2 whitespace-nowrap"
          >
            <span>View Apple Music Artist Page</span>
            <ExternalLink size={16} />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {APPLE_MUSIC_SINGLES.map((single, idx) => (
            <div
              key={idx}
              className="bg-[#FFF8F5] p-6 rounded-[24px] border border-[#FFB958]/30 shadow-sm flex flex-col justify-between space-y-4"
            >
              <div>
                <span className="text-xs font-mono text-[#325769] block mb-1">
                  Released {single.releaseDate}
                </span>
                <h4 className="font-serif font-bold text-xl text-[#7B4400] mb-2">
                  {single.title}
                </h4>
                <p className="text-xs text-[#432E14]/70">
                  Duration: {single.duration} • Apple Music Single
                </p>
              </div>
              <a
                href={single.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[#7B4400] hover:underline"
              >
                <span>Listen on Apple Music</span>
                <ExternalLink size={13} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* 5. COLLABORATIONS SECTION */}
      <div className="scroll-reveal bg-[#FFF7E8] rounded-[32px] p-8 lg:p-10 border border-[#FFB958]/30 shadow-md space-y-6">
        <div className="flex items-center gap-2">
          <Heart size={20} className="text-[#D99A36]" />
          <h3 className="font-serif font-bold text-2xl text-[#7B4400]">
            Collaborations & Poetry
          </h3>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-[#FFF5DF] p-6 rounded-[24px] border border-[#FFB958]/30 space-y-4">
            <h4 className="font-serif font-bold text-xl text-[#7B4400]">
              Ivory Clouds Collaboration
            </h4>
            <p className="text-sm text-[#432E14]/80 leading-relaxed">
              Produced by 4lexf, with Doni Morales. Timothy is featured, not the main artist.
            </p>
            <div className="text-xs font-mono text-[#325769]">
              Track 8 & 14 in catalogue
            </div>
          </div>

          <div className="bg-[#FFF5DF] p-6 rounded-[24px] border border-[#FFB958]/30 space-y-4">
            <h4 className="font-serif font-bold text-xl text-[#7B4400]">
              Dance Eternal (Poetic Lyrics)
            </h4>
            <p className="text-sm text-[#432E14]/80 leading-relaxed">
              Lyrics in poem form written by Brandon Key.
            </p>
            <div className="text-xs font-mono text-[#325769]">
              Track 12 in catalogue
            </div>
          </div>
        </div>
      </div>

      {/* 6. LISTEN ELSEWHERE */}
      <div className="scroll-reveal grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#FFF5DF] p-6 rounded-[24px] border border-[#FFB958]/30 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#FFB958]/20 text-[#7B4400] mx-auto flex items-center justify-center font-bold">
            BL
          </div>
          <h4 className="font-serif font-bold text-xl text-[#7B4400]">BandLab Hub</h4>
          <p className="text-xs text-[#432E14]/80">
            All 14 tracks, playlists ('cool songs'), comments, and direct community interaction.
          </p>
          <a
            href="https://www.bandlab.com/timothy733"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2 rounded-full bg-[#7B4400] text-white text-xs font-medium hover:bg-[#845400]"
          >
            Visit BandLab Profile
          </a>
        </div>

        <div className="bg-[#FFF5DF] p-6 rounded-[24px] border border-[#FFB958]/30 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#FFB958]/20 text-[#7B4400] mx-auto flex items-center justify-center font-bold">
            AM
          </div>
          <h4 className="font-serif font-bold text-xl text-[#7B4400]">Apple Music</h4>
          <p className="text-xs text-[#432E14]/80">
            Four official singles streaming on Apple Music for subscribers worldwide.
          </p>
          <a
            href="https://music.apple.com/us/artist/timothy-scott-key/1845548486"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2 rounded-full bg-[#7B4400] text-white text-xs font-medium hover:bg-[#845400]"
          >
            Open Apple Music
          </a>
        </div>

        <div className="bg-[#FFF5DF] p-6 rounded-[24px] border border-[#FFB958]/30 text-center space-y-4">
          <div className="w-12 h-12 rounded-full bg-[#FFB958]/20 text-[#7B4400] mx-auto flex items-center justify-center font-bold">
            AN
          </div>
          <h4 className="font-serif font-bold text-xl text-[#7B4400]">Anghami</h4>
          <p className="text-xs text-[#432E14]/80">
            Stream community favorite 'Sunlit Reflections' directly on Anghami.
          </p>
          <a
            href="https://play.anghami.com/song/1234296345"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 py-2 rounded-full bg-[#7B4400] text-white text-xs font-medium hover:bg-[#845400]"
          >
            Listen on Anghami
          </a>
        </div>
      </div>
    </div>
  );
};
