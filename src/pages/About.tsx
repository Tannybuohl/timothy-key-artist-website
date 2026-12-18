import React, { useEffect, useRef } from 'react';
import { PROFILE_IMAGE, QUOTES, ALBUM } from '../data/songs';
import { MapPin, User, Disc, Sparkles } from 'lucide-react';
import gsap from 'gsap';
import { useLiveFollowers } from '../hooks/useLiveFollowers';

export const About: React.FC = () => {
  const followers = useLiveFollowers();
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
      {/* 1. HERO */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/15 via-rose-500/15 to-teal-500/15 border border-amber-400/50 px-4 py-1.5 rounded-full text-xs font-mono text-[#7B4400] shadow-sm">
            <User size={14} className="text-orange-600" />
            <span className="font-bold">Artist Biography • Puyallup, WA</span>
          </div>

          <h1 className="font-serif font-bold text-4xl lg:text-6xl text-[#7B4400] tracking-tight">
            About Timothy Scott Key
          </h1>

          <p className="text-xl text-[#325769] font-medium">
            Solo singer-songwriter, guitarist, vocalist, songwriter from Puyallup, Washington.
          </p>

          <p className="text-[#432E14]/85 text-lg leading-relaxed">
            Born in Lafayette, Louisiana and raised in Westlake, Louisiana, Timothy Scott Key is a solo singer-songwriter now based in Puyallup, Washington. He joined the United States Navy at 19 and served five years aboard the USS Nevada (SSBN-733). His account began in March 2025, he has {followers} followers on BandLab, and faith, gratitude and family are central themes in his songs.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-amber-100 text-amber-900 border border-amber-300">
              Guitar, vocals, songwriting
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-teal-100 text-teal-900 border border-teal-300">
              He plays his own instruments
            </span>
            <span className="px-3.5 py-1 rounded-full text-xs font-mono bg-rose-100 text-rose-900 border border-rose-300">
              Album 'Caliber .37' Out Now
            </span>
          </div>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md rounded-[28px] overflow-hidden border-4 border-amber-400 shadow-xl bg-[#FFF5DF]">
            <img
              src={PROFILE_IMAGE}
              alt="Timothy Scott Key portrait"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="w-full h-[420px] object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#7B4400] via-[#7B4400]/50 to-transparent p-6 text-white">
              <div className="font-serif text-xl font-bold">Timothy Scott Key</div>
              <p className="text-xs font-mono text-amber-200 mt-0.5">Puyallup, Washington, USA</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. WHO HE IS */}
      <div className="scroll-reveal bg-gradient-to-br from-[#FFF5DF] via-[#FFF8F0] to-[#FFEFE4] rounded-[32px] p-8 lg:p-12 border-2 border-amber-300/60 shadow-lg space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs font-mono text-orange-800 uppercase tracking-wider block mb-1">
            Artistic Identity
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Solo Artist & Musician
          </h2>
          <p className="text-[#432E14]/85 text-base mt-2 leading-relaxed">
            There is no backing band. Timothy writes his own songs, and plays his own instruments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FFFDF9] p-6 rounded-2xl border-2 border-amber-200 shadow-sm space-y-2 hover:border-amber-400 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold font-mono">
              01
            </div>
            <h3 className="font-serif font-bold text-xl text-[#7B4400]">Guitarist</h3>
            <p className="text-xs text-[#432E14]/80 leading-relaxed">
              Playing acoustic and progressive electric guitar lines across original compositions.
            </p>
          </div>

          <div className="bg-[#FFFDF9] p-6 rounded-2xl border-2 border-teal-200 shadow-sm space-y-2 hover:border-teal-400 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-900 flex items-center justify-center font-bold font-mono">
              02
            </div>
            <h3 className="font-serif font-bold text-xl text-[#7B4400]">Vocalist</h3>
            <p className="text-xs text-[#432E14]/80 leading-relaxed">
              Performing sincere vocal melodies with personal lyrical phrasing and devotion.
            </p>
          </div>

          <div className="bg-[#FFFDF9] p-6 rounded-2xl border-2 border-rose-200 shadow-sm space-y-2 hover:border-rose-400 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-900 flex items-center justify-center font-bold font-mono">
              03
            </div>
            <h3 className="font-serif font-bold text-xl text-[#7B4400]">Songwriter</h3>
            <p className="text-xs text-[#432E14]/80 leading-relaxed">
              Writing his own songs, arranging progressive chord progressions and thematic albums.
            </p>
          </div>
        </div>
      </div>

      {/* 3. SERVICE & BACKGROUND */}
      <div className="scroll-reveal bg-gradient-to-br from-[#EFF6FB] via-[#FFF8F0] to-[#FFF5DF] rounded-[32px] p-8 lg:p-12 border-2 border-[#325769]/30 shadow-lg space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs font-mono text-[#325769] uppercase tracking-wider block mb-1">
            Background
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Service & Background
          </h2>
          <p className="text-[#432E14]/85 text-base mt-2 leading-relaxed">
            Born in Lafayette, Louisiana and raised in Westlake, Louisiana, Timothy joined the United States Navy at 19 and served five years aboard the USS Nevada (SSBN-733), a nuclear-powered submarine, as an A-Ganger (Auxiliary Machinist Mate) — reaching the rank of E5 in five years and discharged honorably.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#FFFDF9] p-5 rounded-2xl border-2 border-[#325769]/25 shadow-sm space-y-1.5">
            <div className="text-xs font-mono font-bold text-[#325769] uppercase">Service</div>
            <p className="text-sm text-[#432E14]/85 leading-relaxed">
              United States Navy — 5 years aboard USS Nevada (SSBN-733), nuclear-powered submarine.
            </p>
          </div>
          <div className="bg-[#FFFDF9] p-5 rounded-2xl border-2 border-[#325769]/25 shadow-sm space-y-1.5">
            <div className="text-xs font-mono font-bold text-[#325769] uppercase">Role & Rank</div>
            <p className="text-sm text-[#432E14]/85 leading-relaxed">
              A-Ganger (Auxiliary Machinist Mate) — obtained the rank of E5 in five years.
            </p>
          </div>
          <div className="bg-[#FFFDF9] p-5 rounded-2xl border-2 border-[#325769]/25 shadow-sm space-y-1.5">
            <div className="text-xs font-mono font-bold text-[#325769] uppercase">Motto</div>
            <p className="text-sm text-[#432E14]/85 leading-relaxed">
              SSBN-733 motto: “Silent Sentry.”
            </p>
          </div>
          <div className="bg-[#FFFDF9] p-5 rounded-2xl border-2 border-[#325769]/25 shadow-sm space-y-1.5">
            <div className="text-xs font-mono font-bold text-[#325769] uppercase">Trade</div>
            <p className="text-sm text-[#432E14]/85 leading-relaxed">
              Journeyman machinist — completed a 4-year apprenticeship through PSNS Naval Shipyard in Bremerton, WA.
            </p>
          </div>
        </div>

        <p className="text-sm text-[#432E14]/80 leading-relaxed">
          Discharged honorably after five years of service.
        </p>
      </div>

      {/* 3. PUYALLUP, WASHINGTON */}
      <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFF7E8] rounded-[32px] p-8 lg:p-12 border-2 border-amber-300/50">
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-teal-800 bg-teal-50 px-3 py-1 rounded-full border border-teal-200">
            <MapPin size={15} className="text-teal-600" />
            <span>Puyallup, Washington, USA</span>
          </div>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Puyallup, Washington, USA
          </h2>
          <p className="text-[#432E14]/85 leading-relaxed">
            Puyallup, Washington, USA.
          </p>
        </div>
        <div className="lg:col-span-6 bg-[#FFFDF9] p-6 rounded-2xl border border-amber-300 space-y-3 shadow-xs">
          <div className="font-serif font-bold text-lg text-[#7B4400]">BandLab Community</div>
          <p className="text-xs text-[#432E14]/85 leading-relaxed">
            Timothy is a solo singer-songwriter from Puyallup, Washington; his account began in March 2025; he has {followers} followers on BandLab; faith, gratitude and family are central themes in his songs.
          </p>
        </div>
      </div>

      {/* 4. FAITH & FAMILY THEMES */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Central Themes
          </h2>
          <p className="text-sm text-[#432E14]/80 mt-2">
            Faith, gratitude and family are central themes in his songs.
          </p>
        </div>

        <div className="bg-[#FFFDF9] rounded-[28px] p-8 border-2 border-amber-300/40 grid grid-cols-1 md:grid-cols-2 gap-8 shadow-sm">
          <div className="space-y-3 p-4 rounded-2xl bg-amber-50/60 border border-amber-200">
            <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Faith & Grace</h3>
            <p className="text-sm text-[#432E14]/85 leading-relaxed">
              "We're all Earthen vessels of the potter's hand, be wary of what you put in your vessel." Scripture, devotion, and gratitude remain central pillars throughout his compositions.
            </p>
          </div>
          <div className="space-y-3 p-4 rounded-2xl bg-teal-50/60 border border-teal-200">
            <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Family & Craft</h3>
            <p className="text-sm text-[#432E14]/85 leading-relaxed">
              Honoring familial bonds, personal reflections on life's evolving chapters, and dedicated work with his own hands and instruments.
            </p>
          </div>
        </div>
      </div>

      {/* 5. IN HIS OWN WORDS */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center">
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            In His Own Words
          </h2>
          <p className="text-sm text-[#432E14]/80 mt-1">
            Authentic quotes from Timothy's track notes and verified descriptions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {QUOTES.map((quote, idx) => {
            const quoteBorders = ['border-amber-300', 'border-teal-300', 'border-rose-300'];
            return (
              <div
                key={idx}
                className={`bg-[#FFFDF9] p-6 rounded-[24px] border-2 ${quoteBorders[idx % quoteBorders.length]} shadow-sm flex flex-col justify-between space-y-4 relative`}
              >
                <div className="text-orange-400 font-serif text-4xl">“</div>
                <p className="font-serif italic text-lg text-[#7B4400] leading-snug">
                  {quote}
                </p>
                <div className="text-xs font-mono text-[#325769] pt-2 border-t border-amber-100">
                  — Timothy Scott Key
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. TIMELINE / CHRONOLOGY */}
      <div className="scroll-reveal space-y-8">
        <div>
          <span className="text-xs font-mono text-purple-900 uppercase tracking-wider block mb-1">
            Verified Milestones
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Chronology & Releases
          </h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#FFFDF9] p-6 rounded-2xl border-2 border-teal-200 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="text-xs font-mono text-teal-800 font-bold">March 2025</span>
              <h3 className="font-serif font-bold text-xl text-[#7B4400] mt-1">Account Creation</h3>
              <p className="text-xs text-[#432E14]/85 mt-1">Timothy Scott Key joined BandLab in March 2025 as a solo singer-songwriter.</p>
            </div>
            <span className="bg-teal-100 text-teal-900 border border-teal-300 px-3 py-1 rounded-full text-xs font-mono whitespace-nowrap">
              Account Started
            </span>
          </div>

          <div className="bg-[#FFFDF9] p-6 rounded-2xl border-2 border-amber-300 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
            <div>
              <span className="text-xs font-mono text-amber-800 font-bold">5 December 2026</span>
              <h3 className="font-serif font-bold text-xl text-[#7B4400] mt-1">Album Release: 'Caliber .37'</h3>
              <p className="text-xs text-[#432E14]/85 mt-1">Released his 8-track progressive-rock album 'Caliber .37' via DistroKid — now streaming on Spotify, Apple Music and Deezer (about 38:21 total duration).</p>
            </div>
            <span className="bg-amber-100 text-amber-900 border border-amber-400 px-3 py-1 rounded-full text-xs font-mono whitespace-nowrap font-bold">
              New Album Out Now
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
