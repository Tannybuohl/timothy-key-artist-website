import React, { useEffect, useRef } from 'react';
import { SONGS } from '../data/songs';
import { SongCard } from '../components/SongCard';
import { Radio, ExternalLink, MessageSquare, Sparkles, MapPin, Calendar, HelpCircle } from 'lucide-react';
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

  const latestSongs = SONGS.slice(0, 2);

  return (
    <div ref={containerRef} className="pt-28 pb-20 px-6 lg:px-12 max-w-7xl mx-auto space-y-20">
      {/* 1. HERO */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 bg-[#FFF5DF] border border-[#FFB958]/40 px-4 py-1.5 rounded-full text-xs font-mono text-[#7B4400]">
          <Radio size={14} className="text-[#D99A36]" />
          <span>Official Channels & Contact</span>
        </div>
        <h1 className="font-serif font-bold text-4xl lg:text-6xl text-[#7B4400] tracking-tight">
          Connect with Timothy Key
        </h1>
        <p className="text-lg text-[#325769] font-medium">
          Follow official profiles, stream original music, or reach out directly.
        </p>
        <p className="text-sm text-[#432E14]/80 leading-relaxed max-w-2xl mx-auto">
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

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* BandLab Card */}
          <div className="bg-[#FFF5DF] rounded-[28px] p-8 border border-[#FFB958]/30 shadow-md flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#FFB958] to-[#7B4400] text-white flex items-center justify-center font-bold text-xl shadow-sm">
                BL
              </div>
              <h3 className="font-serif font-bold text-2xl text-[#7B4400]">BandLab</h3>
              <p className="text-xs text-[#432E14]/80 leading-relaxed">
                Primary home for all 14 songs, playlists ('cool songs'), comments, direct messaging, and 233 followers.
              </p>
            </div>
            <a
              href="https://www.bandlab.com/timothy733"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#7B4400] text-white text-sm font-medium hover:bg-[#845400] transition-colors"
            >
              <span>Visit BandLab Profile</span>
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Apple Music Card */}
          <div className="bg-[#FFF5DF] rounded-[28px] p-8 border border-[#FFB958]/30 shadow-md flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#325769] to-[#1e3540] text-white flex items-center justify-center font-bold text-xl shadow-sm">
                AM
              </div>
              <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Apple Music</h3>
              <p className="text-xs text-[#432E14]/80 leading-relaxed">
                Artist page for Timothy Scott Key featuring 4 official singles streaming for subscribers worldwide.
              </p>
            </div>
            <a
              href="https://music.apple.com/us/artist/timothy-scott-key/1845548486"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#325769] text-white text-sm font-medium hover:bg-[#25414e] transition-colors"
            >
              <span>Open Apple Music Artist Page</span>
              <ExternalLink size={16} />
            </a>
          </div>

          {/* Anghami Card */}
          <div className="bg-[#FFF5DF] rounded-[28px] p-8 border border-[#FFB958]/30 shadow-md flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#D99A36] to-[#7B4400] text-white flex items-center justify-center font-bold text-xl shadow-sm">
                AN
              </div>
              <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Anghami</h3>
              <p className="text-xs text-[#432E14]/80 leading-relaxed">
                Stream community favorite 'Sunlit Reflections' (52 likes, 14 comments) directly on Anghami.
              </p>
            </div>
            <a
              href="https://play.anghami.com/song/1234296345"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 rounded-full bg-[#7B4400] text-white text-sm font-medium hover:bg-[#845400] transition-colors"
            >
              <span>Listen on Anghami</span>
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* 3. CONTACT NOTE */}
      <div className="scroll-reveal bg-[#FFF7E8] rounded-[32px] p-8 lg:p-10 border border-[#FFB958]/30 shadow-sm max-w-3xl mx-auto space-y-4 text-center">
        <div className="w-12 h-12 rounded-full bg-[#FFB958]/20 text-[#7B4400] mx-auto flex items-center justify-center">
          <MessageSquare size={24} />
        </div>
        <h3 className="font-serif font-bold text-2xl text-[#7B4400]">How to Reach Timothy</h3>
        <p className="text-sm text-[#432E14]/80 leading-relaxed max-w-xl mx-auto">
          Reach him via BandLab DM or iMessage. There is no public email address and no phone number is published.
        </p>
        <div className="pt-2">
          <a
            href="https://www.bandlab.com/timothy733"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#7B4400] text-white text-sm font-medium hover:bg-[#845400] transition-colors"
          >
            <span>Send BandLab DM</span>
            <ExternalLink size={16} />
          </a>
        </div>
      </div>

      {/* 4. LATEST MUSIC ROW */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center">
          <span className="text-xs font-mono text-[#325769] uppercase tracking-wider block mb-1">
            Featured Streaming
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Latest Songs
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {latestSongs.map((song, idx) => (
            <SongCard key={song.id} song={song} index={idx} />
          ))}
        </div>
      </div>

      {/* 5. HIS OWN WORDS QUOTE STRIP */}
      <div className="scroll-reveal bg-gradient-to-r from-[#7B4400] to-[#593100] text-white rounded-[32px] p-10 lg:p-14 text-center shadow-xl relative overflow-hidden">
        <div className="max-w-2xl mx-auto space-y-4 relative z-10">
          <blockquote className="font-serif italic text-2xl lg:text-3xl text-[#FFF5DF] leading-relaxed">
            "Original by Timothy Scott Key #singer&songwriter #blessed #I play my instruments"
          </blockquote>
          <div className="font-mono text-xs text-[#FFB958] uppercase tracking-widest">
            Puyallup, Washington, USA
          </div>
        </div>
      </div>

      {/* 6. FAQ-STYLE NOTE (NO TOUR DATES, NO MERCH) */}
      <div className="scroll-reveal bg-[#FFF5DF] rounded-[32px] p-8 lg:p-10 border border-[#FFB958]/30 shadow-md max-w-3xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <HelpCircle size={24} className="text-[#D99A36]" />
          <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Frequently Asked Questions</h3>
        </div>

        <div className="space-y-4 text-sm text-[#432E14]/80">
          <div className="bg-[#FFF8F5] p-5 rounded-2xl border border-[#FFB958]/20 space-y-1">
            <h4 className="font-serif font-bold text-lg text-[#7B4400]">Are there any tour dates or live shows scheduled?</h4>
            <p className="text-xs leading-relaxed">No tour dates are listed.</p>
          </div>

          <div className="bg-[#FFF5DF] p-5 rounded-2xl border border-[#FFB958]/20 space-y-1">
            <h4 className="font-serif font-bold text-lg text-[#7B4400]">Is official merchandise available for purchase?</h4>
            <p className="text-xs leading-relaxed">No. There is no merch store, pricing, or physical merchandise available.</p>
          </div>

          <div className="bg-[#FFF8F5] p-5 rounded-2xl border border-[#FFB958]/20 space-y-1">
            <h4 className="font-serif font-bold text-lg text-[#7B4400]">Where can I listen to the songs?</h4>
            <p className="text-xs leading-relaxed">13 songs stream right here with embedded BandLab players. Ivory Clouds - EDIT has no player here and links out to BandLab.</p>
          </div>
        </div>
      </div>
    </div>
  );
};
