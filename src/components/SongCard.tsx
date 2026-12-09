import React, { useState, useEffect, useRef } from 'react';
import { Track } from '../data/songs';
import { Clock, Play, Disc } from 'lucide-react';

interface SongCardProps {
  track: Track;
  index: number;
}

export const SongCard: React.FC<SongCardProps> = ({ track, index }) => {
  const [imgError, setImgError] = useState(false);
  const [animatedPlays, setAnimatedPlays] = useState<number>(0);
  const cardRef = useRef<HTMLDivElement>(null);

  // Count up plays animation
  useEffect(() => {
    let start = 0;
    const end = track.plays;
    if (end === 0 || end === 1 || end <= 5) {
      setAnimatedPlays(end);
      return;
    }
    const duration = 1000;
    const stepTime = 25;
    const steps = Math.ceil(duration / stepTime);
    const increment = end / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setAnimatedPlays(end);
        clearInterval(timer);
      } else {
        setAnimatedPlays(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [track.plays]);

  // Color accents for the 8 tracks
  const colorBorders = [
    'from-amber-500 via-orange-400 to-amber-600',
    'from-teal-500 via-emerald-400 to-teal-600',
    'from-orange-500 via-rose-500 to-amber-600',
    'from-rose-500 via-pink-400 to-rose-600',
    'from-purple-500 via-violet-400 to-purple-600',
    'from-sky-500 via-cyan-400 to-sky-600',
    'from-violet-500 via-purple-400 to-violet-600',
    'from-amber-600 via-yellow-500 to-orange-500',
  ];

  const pillBgs = [
    'bg-amber-100 text-amber-900 border-amber-300',
    'bg-teal-100 text-teal-900 border-teal-300',
    'bg-orange-100 text-orange-900 border-orange-300',
    'bg-rose-100 text-rose-900 border-rose-300',
    'bg-purple-100 text-purple-900 border-purple-300',
    'bg-sky-100 text-sky-900 border-sky-300',
    'bg-violet-100 text-violet-900 border-violet-300',
    'bg-amber-100 text-amber-950 border-amber-400',
  ];

  const cardGradientBorder = colorBorders[index % colorBorders.length];
  const pillStyle = pillBgs[index % pillBgs.length];

  return (
    <div
      ref={cardRef}
      className="bg-[#FFFDF9] rounded-[24px] border border-[#FFB958]/35 shadow-md hover:shadow-2xl transition-all duration-300 p-6 flex flex-col justify-between group overflow-hidden relative hover:-translate-y-1"
    >
      {/* Colorful top gradient stripe */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${cardGradientBorder}`} />

      {/* Decorative ambient color glow on hover */}
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-gradient-to-br from-[#FFB958]/20 via-rose-400/10 to-teal-400/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />

      <div>
        {/* Header row: Track number + Duration + Plays */}
        <div className="flex items-center justify-between gap-2 mb-4 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full font-bold border text-[11px] ${pillStyle}`}>
              Track 0{track.trackNumber}
            </span>
            <span className="text-[#325769] font-medium flex items-center gap-1">
              <Clock size={12} className="text-[#845400]" />
              {track.duration}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Animated Equalizer VU meter bars */}
            <div className="flex items-end gap-0.5 h-3.5 px-1.5 py-0.5 bg-[#FFF5DF] rounded border border-[#FFB958]/30">
              <span className="w-0.5 bg-gradient-to-t from-orange-500 to-amber-400 rounded-full h-2 animate-pulse" />
              <span className="w-0.5 bg-gradient-to-t from-teal-500 to-emerald-400 rounded-full h-3 animate-pulse [animation-delay:150ms]" />
              <span className="w-0.5 bg-gradient-to-t from-rose-500 to-pink-400 rounded-full h-1.5 animate-pulse [animation-delay:300ms]" />
              <span className="w-0.5 bg-gradient-to-t from-violet-500 to-purple-400 rounded-full h-2.5 animate-pulse [animation-delay:450ms]" />
            </div>

            <span className="bg-[#FFF5DF] border border-[#FFB958]/30 text-[#7B4400] font-bold px-2 py-0.5 rounded-md tabular-nums text-[11px]">
              {animatedPlays} {track.plays === 1 ? 'play' : 'plays'}
            </span>
          </div>
        </div>

        {/* Track Title and Cover */}
        <div className="flex items-start gap-4 mb-3">
          <div className="w-[140px] h-[140px] sm:w-[168px] sm:h-[168px] rounded-2xl overflow-hidden shrink-0 border-2 border-[#FFB958]/50 bg-[#FFF5DF] shadow-md relative group-hover:scale-105 transition-transform duration-500">
            {!imgError && track.coverUrl ? (
              <img
                src={track.coverUrl}
                alt={track.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FFB958] via-rose-400 to-[#7B4400] text-white p-2 text-center">
                <Disc size={20} className="mb-1" />
                <span className="font-serif font-bold text-xs leading-tight line-clamp-2">{track.title}</span>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="font-serif font-bold text-xl sm:text-2xl text-[#7B4400] leading-snug group-hover:text-[#845400] transition-colors truncate">
              {track.title}
            </h3>
            <p className="text-xs sm:text-sm text-[#432E14]/85 mt-1.5 italic line-clamp-3 leading-relaxed bg-[#FFF8F0] p-2 rounded-xl border border-[#FFB958]/20">
              "{track.note}"
            </p>
          </div>
        </div>
      </div>

      {/* Real Spotify Embed Iframe (plays inline) */}
      <div className="mt-4 pt-3 border-t border-[#FFB958]/25">
        <div className="rounded-xl overflow-hidden shadow-sm bg-black/5 border border-[#FFB958]/20">
          <iframe
            style={{ borderRadius: '12px' }}
            src={`https://open.spotify.com/embed/track/${track.spotifyId}?utm_source=generator&theme=0`}
            width="100%"
            height="106"
            frameBorder="0"
            allowFullScreen
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            title={`${track.title} by Timothy Scott Key on Spotify`}
            className="w-full rounded-xl"
          />
        </div>
      </div>
    </div>
  );
};
