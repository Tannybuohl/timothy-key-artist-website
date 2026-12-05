import React, { useEffect, useRef } from 'react';
import { PROFILE_IMAGE, QUOTES } from '../data/songs';
import { MapPin, Calendar, Heart, Music, Sparkles, User, Award, CheckCircle } from 'lucide-react';
import gsap from 'gsap';

export const About: React.FC = () => {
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
          <div className="inline-flex items-center gap-2 bg-[#FFF5DF] border border-[#FFB958]/40 px-4 py-1.5 rounded-full text-xs font-mono text-[#7B4400]">
            <User size={14} className="text-[#D99A36]" />
            <span>Artist Biography & Journey</span>
          </div>

          <h1 className="font-serif font-bold text-4xl lg:text-6xl text-[#7B4400] tracking-tight">
            About Timothy Key
          </h1>

          <p className="text-xl text-[#325769] font-medium">
            Solo singer-songwriter, guitarist, vocalist, songwriter from Puyallup, Washington.
          </p>

          <p className="text-[#432E14]/80 text-lg leading-relaxed">
            Timothy Key is a solo singer-songwriter from Puyallup, Washington. His account began in March 2025, he has 233 followers on BandLab, and faith, gratitude, and family are central themes in his songs.
          </p>
        </div>

        <div className="lg:col-span-5 flex justify-center">
          <div className="relative w-full max-w-md rounded-[28px] overflow-hidden border-4 border-[#FFB958] shadow-xl bg-[#FFF5DF]">
            <img
              src={PROFILE_IMAGE}
              alt="Timothy Key portrait"
              referrerPolicy="no-referrer"
              className="w-full h-[420px] object-cover"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#7B4400] via-[#7B4400]/40 to-transparent p-6 text-white">
              <div className="font-serif text-xl font-bold">Timothy Scott Key</div>
              <p className="text-xs font-mono text-[#FFF5DF] mt-0.5">Puyallup, Washington, USA</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. WHO HE IS */}
      <div className="scroll-reveal bg-[#FFF5DF] rounded-[32px] p-8 lg:p-12 border border-[#FFB958]/30 shadow-lg space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs font-mono text-[#325769] uppercase tracking-wider block mb-1">
            Artistic Identity
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Solo Artist & Guitarist, Vocalist, Songwriter
          </h2>
          <p className="text-[#432E14]/80 text-base mt-2 leading-relaxed">
            There is no backing band. Timothy writes his own songs, and plays his own instruments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FFF8F5] p-6 rounded-2xl border border-[#FFB958]/20 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FFB958]/20 flex items-center justify-center text-[#7B4400] font-bold">
              01
            </div>
            <h3 className="font-serif font-bold text-xl text-[#7B4400]">Guitarist</h3>
            <p className="text-xs text-[#432E14]/80">
              Playing acoustic guitar and instrumental arrangements.
            </p>
          </div>

          <div className="bg-[#FFF8F5] p-6 rounded-2xl border border-[#FFB958]/20 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FFB958]/20 flex items-center justify-center text-[#7B4400] font-bold">
              02
            </div>
            <h3 className="font-serif font-bold text-xl text-[#7B4400]">Vocalist</h3>
            <p className="text-xs text-[#432E14]/80">
              Performing original vocal lines across acoustic recordings.
            </p>
          </div>

          <div className="bg-[#FFF8F5] p-6 rounded-2xl border border-[#FFB958]/20 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#FFB958]/20 flex items-center justify-center text-[#7B4400] font-bold">
              03
            </div>
            <h3 className="font-serif font-bold text-xl text-[#7B4400]">Songwriter</h3>
            <p className="text-xs text-[#432E14]/80">
              Writing his own songs and recording independently.
            </p>
          </div>
        </div>
      </div>

      {/* 3. PUYALLUP, WASHINGTON */}
      <div className="scroll-reveal grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FFF7E8] rounded-[32px] p-8 lg:p-12 border border-[#FFB958]/30">
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#325769]">
            <MapPin size={16} className="text-[#D99A36]" />
            <span>Washington Roots</span>
          </div>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Puyallup, Washington, USA
          </h2>
          <p className="text-[#432E14]/80 leading-relaxed">
            Puyallup, Washington, USA.
          </p>
        </div>
        <div className="lg:col-span-6 bg-[#FFF5DF] p-6 rounded-2xl border border-[#FFB958]/30 space-y-3">
          <div className="font-serif font-bold text-lg text-[#7B4400]">Community & Connection</div>
          <p className="text-xs text-[#432E14]/80 leading-relaxed">
            Timothy is a solo singer-songwriter from Puyallup, Washington; his account began in March 2025; he has 233 followers on BandLab; faith, gratitude and family are central themes in his songs.
          </p>
        </div>
      </div>

      {/* 4. FAITH + FAMILY THEMES */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            Faith & Family Values
          </h2>
          <p className="text-sm text-[#432E14]/80 mt-2">
            Faith, gratitude and family are central themes in his songs.
          </p>
        </div>

        <div className="bg-[#FFF5DF] rounded-[28px] p-8 border border-[#FFB958]/30 grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="space-y-3">
            <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Faith & Devotion</h3>
            <p className="text-sm text-[#432E14]/80 leading-relaxed">
              "I pray for the innocent lives lost all over the World." Timothy's music frequently reflects sincere prayer and praise.
            </p>
          </div>
          <div className="space-y-3">
            <h3 className="font-serif font-bold text-2xl text-[#7B4400]">Family & Craft</h3>
            <p className="text-sm text-[#432E14]/80 leading-relaxed">
              Honoring familial ties—such as poetic lyric contributions from Brandon Key—and valuing honest work and open heart.
            </p>
          </div>
        </div>
      </div>

      {/* 5. HIS OWN WORDS (QUOTES) */}
      <div className="scroll-reveal space-y-6">
        <div className="text-center">
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            In His Own Words
          </h2>
          <p className="text-sm text-[#432E14]/80 mt-1">
            Authentic quotes from Timothy's track notes and profile descriptions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {QUOTES.map((quote, idx) => (
            <div
              key={idx}
              className="bg-[#FFF5DF] p-6 rounded-[24px] border border-[#FFB958]/30 shadow-sm flex flex-col justify-between space-y-4 relative"
            >
              <div className="text-[#FFB958] font-serif text-4xl">“</div>
              <p className="font-serif italic text-lg text-[#7B4400]">
                {quote}
              </p>
              <div className="text-xs font-mono text-[#325769] pt-2 border-t border-[#FFB958]/20">
                — Timothy Scott Key
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 6. COLLABORATORS */}
      <div className="scroll-reveal bg-[#FFF5DF] rounded-[32px] p-8 lg:p-10 border border-[#FFB958]/30 shadow-md space-y-6">
        <h2 className="font-serif font-bold text-2xl text-[#7B4400]">
          Collaborators & Supporters
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#FFF8F5] p-6 rounded-2xl border border-[#FFB958]/20 space-y-2">
            <div className="font-serif font-bold text-xl text-[#7B4400]">Brandon Key</div>
            <p className="text-xs text-[#432E14]/80">
              Lyrics in poem form written by Brandon Key.
            </p>
          </div>
          <div className="bg-[#FFF8F5] p-6 rounded-2xl border border-[#FFB958]/20 space-y-2">
            <div className="font-serif font-bold text-xl text-[#7B4400]">4lexf</div>
            <p className="text-xs text-[#432E14]/80">
              Produced by 4lexf, with Doni Morales. Timothy is featured, not the main artist.
            </p>
          </div>
          <div className="bg-[#FFF8F5] p-6 rounded-2xl border border-[#FFB958]/20 space-y-2">
            <div className="font-serif font-bold text-xl text-[#7B4400]">Doni Morales</div>
            <p className="text-xs text-[#432E14]/80">
              Produced by 4lexf, with Doni Morales. Timothy is featured, not the main artist.
            </p>
          </div>
        </div>
      </div>

      {/* 7. THE JOURNEY SINCE MARCH 2025 (TIMELINE) */}
      <div className="scroll-reveal space-y-8">
        <div>
          <span className="text-xs font-mono text-[#325769] uppercase tracking-wider block mb-1">
            Chronology
          </span>
          <h2 className="font-serif font-bold text-3xl text-[#7B4400]">
            The Journey Since March 2025
          </h2>
        </div>

        <div className="space-y-4">
          <div className="bg-[#FFF5DF] p-6 rounded-2xl border border-[#FFB958]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#325769] font-bold">March 2025</span>
              <h3 className="font-serif font-bold text-xl text-[#7B4400] mt-1">Account Creation & Early Songs</h3>
              <p className="text-xs text-[#432E14]/80 mt-1">Timothy Key joined BandLab in March 2025.</p>
            </div>
            <span className="bg-[#FFB958]/20 text-[#7B4400] px-3 py-1 rounded-full text-xs font-mono">Milestone</span>
          </div>

          <div className="bg-[#FFF5DF] p-6 rounded-2xl border border-[#FFB958]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#325769] font-bold">August — September 2025</span>
              <h3 className="font-serif font-bold text-xl text-[#7B4400] mt-1">Acoustic Releases</h3>
              <p className="text-xs text-[#432E14]/80 mt-1">Released tracks such as "Save A Wretch", "Sunlit Reflections", and "Calloused Hands, Open Heart".</p>
            </div>
            <span className="bg-[#FFB958]/20 text-[#7B4400] px-3 py-1 rounded-full text-xs font-mono">Releases</span>
          </div>

          <div className="bg-[#FFF5DF] p-6 rounded-2xl border border-[#FFB958]/30 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-[#325769] font-bold">November — December 2026</span>
              <h3 className="font-serif font-bold text-xl text-[#7B4400] mt-1">Recent Releases</h3>
              <p className="text-xs text-[#432E14]/80 mt-1">Released "The Vessel" and "Heavier".</p>
            </div>
            <span className="bg-[#FFB958]/20 text-[#7B4400] px-3 py-1 rounded-full text-xs font-mono">Recent</span>
          </div>
        </div>
      </div>
    </div>
  );
};
