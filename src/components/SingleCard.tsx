import React, { useState } from 'react';
import { Single } from '../data/songs';
import { Clock, Calendar, Disc, ExternalLink } from 'lucide-react';

interface SingleCardProps {
  single: Single;
  index: number;
}

export const SingleCard: React.FC<SingleCardProps> = ({ single, index }) => {
  const [imgError, setImgError] = useState(false);

  const colorBorders = [
    'from-amber-500 via-orange-400 to-amber-600',
    'from-teal-500 via-emerald-400 to-teal-600',
    'from-rose-500 via-pink-400 to-rose-600',
    'from-purple-500 via-violet-400 to-purple-600',
  ];

  const badgeStyles = [
    'bg-amber-100 text-amber-900 border-amber-300',
    'bg-teal-100 text-teal-900 border-teal-300',
    'bg-rose-100 text-rose-900 border-rose-300',
    'bg-purple-100 text-purple-900 border-purple-300',
  ];

  const topStripe = colorBorders[index % colorBorders.length];
  const badgeStyle = badgeStyles[index % badgeStyles.length];

  return (
    <div className="bg-[#FFFDF9] rounded-[24px] border border-[#FFB958]/35 shadow-md hover:shadow-2xl transition-all duration-300 p-6 flex flex-col justify-between group overflow-hidden relative hover:-translate-y-1">
      {/* Top gradient accent stripe matching SongCard */}
      <div className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${topStripe}`} />

      {/* Subtle ambient glow matching SongCard */}
      <div className="absolute -top-12 -right-12 w-36 h-36 bg-gradient-to-br from-[#FFB958]/20 via-rose-400/10 to-teal-400/10 rounded-full blur-2xl pointer-events-none group-hover:scale-125 transition-transform" />

      <div className="space-y-4 relative z-10">
        {/* Top metadata row: Single badge + Duration + Label */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full font-bold border text-[11px] ${badgeStyle}`}>
              Single 0{single.number}
            </span>
            <span className="text-[#325769] font-medium flex items-center gap-1">
              <Clock size={12} className="text-[#845400]" />
              {single.duration}
            </span>
          </div>

          <span className="bg-[#FFF5DF] border border-[#FFB958]/30 text-[#7B4400] font-bold px-2.5 py-0.5 rounded-md text-[11px]">
            {single.label}
          </span>
        </div>

        {/* Cover + Details */}
        <div className="flex flex-col sm:flex-row items-start gap-4">
          <div className="w-[140px] h-[140px] sm:w-[160px] sm:h-[160px] rounded-2xl overflow-hidden shrink-0 border-2 border-[#FFB958]/50 bg-[#FFF5DF] shadow-md relative group-hover:scale-105 transition-transform duration-500">
            {!imgError && single.coverUrl ? (
              <img
                src={single.coverUrl}
                alt={`${single.title} single cover`}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#FFB958] via-rose-400 to-[#7B4400] text-white p-2 text-center">
                <Disc size={22} className="mb-1" />
                <span className="font-serif font-bold text-xs leading-tight line-clamp-2">{single.title}</span>
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0 space-y-2">
            <div>
              <h3 className="font-serif font-bold text-2xl text-[#7B4400] leading-snug group-hover:text-[#845400] transition-colors">
                {single.title}
              </h3>
              <p className="text-xs font-mono text-[#432E14]/75 mt-0.5">
                {single.artist}
              </p>
            </div>

            <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#432E14]/85 bg-[#FFF8F0] px-3 py-1.5 rounded-xl border border-[#FFB958]/25">
              <Calendar size={12} className="text-orange-700 shrink-0" />
              <span>Released {single.releaseDate}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Streaming platform buttons: Apple Music, Deezer, Spotify */}
      <div className="mt-5 pt-4 border-t border-[#FFB958]/25 flex flex-wrap gap-2.5 relative z-10">
        <a
          href={single.appleMusicUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[115px] px-3.5 py-2 rounded-full bg-[#325769] text-white text-xs font-medium hover:bg-[#233d4a] transition-colors shadow-sm inline-flex items-center justify-center gap-1.5"
        >
          <span>Apple Music</span>
          <ExternalLink size={12} />
        </a>
        <a
          href={single.deezerUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[100px] px-3.5 py-2 rounded-full bg-purple-900 text-white text-xs font-medium hover:bg-purple-950 transition-colors shadow-sm inline-flex items-center justify-center gap-1.5"
        >
          <span>Deezer</span>
          <ExternalLink size={12} />
        </a>
        <a
          href={single.spotifyUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 min-w-[100px] px-3.5 py-2 rounded-full bg-[#7B4400] text-white text-xs font-medium hover:bg-orange-800 transition-colors shadow-sm inline-flex items-center justify-center gap-1.5"
        >
          <span>Spotify</span>
          <ExternalLink size={12} />
        </a>
      </div>
    </div>
  );
};
