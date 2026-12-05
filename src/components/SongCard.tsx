import React, { useState, useEffect, useRef } from 'react';
import { Song } from '../data/songs';
import { Play, Heart, MessageCircle, Clock, Calendar, ExternalLink } from 'lucide-react';

interface SongCardProps {
  song: Song;
  index: number;
}

export const SongCard: React.FC<SongCardProps> = ({ song, index }) => {
  const [imgError, setImgError] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [animatedPlays, setAnimatedPlays] = useState<number | string>(0);
  const cardRef = useRef<HTMLDivElement>(null);

  // Count up plays animation
  useEffect(() => {
    if (typeof song.plays === 'number') {
      let start = 0;
      const end = song.plays;
      const duration = 1200;
      const stepTime = Math.abs(Math.floor(duration / end)) || 10;
      const timer = setInterval(() => {
        start += Math.ceil(end / 30);
        if (start >= end) {
          setAnimatedPlays(end);
          clearInterval(timer);
        } else {
          setAnimatedPlays(start);
        }
      }, stepTime);
      return () => clearInterval(timer);
    } else {
      setAnimatedPlays(song.plays);
    }
  }, [song.plays]);

  return (
    <div
      ref={cardRef}
      className="bg-[#FFF7E8] rounded-[24px] border border-[#FFB958]/30 shadow-md hover:shadow-xl transition-all duration-300 p-6 flex flex-col justify-between group overflow-hidden relative"
    >
      {/* Decorative gold frame accent */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#FFB958]/15 to-transparent rounded-bl-full pointer-events-none" />

      <div>
        {/* Top meta row */}
        <div className="flex items-center justify-between gap-2 mb-4 text-xs font-mono text-[#325769]">
          <div className="flex items-center gap-1.5">
            <Calendar size={13} />
            <span>{song.postedDate}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1">
              <Clock size={13} />
              {song.duration}
            </span>
            {song.isPlayable && (
              <span className="bg-[#FFB958]/20 text-[#7B4400] px-2 py-0.5 rounded-full font-bold">
                {animatedPlays} plays
              </span>
            )}
          </div>
        </div>

        {/* Title & Note */}
        <div className="flex items-start gap-4 mb-4">
          <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0 border border-[#FFB958]/40 bg-[#FFF5DF] shadow-sm relative group-hover:scale-105 transition-transform">
            {!imgError && song.coverUrl ? (
              <img
                src={song.coverUrl}
                alt={song.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#FFB958] to-[#7B4400] text-white font-serif font-bold text-xl">
                TK
              </div>
            )}
          </div>
          <div>
            <h3 className="font-serif font-bold text-xl text-[#7B4400] leading-snug group-hover:text-[#845400] transition-colors">
              {song.title}
            </h3>
            <p className="text-sm text-[#432E14]/80 mt-1 italic">
              {song.note || "Original acoustic song by Timothy Scott Key"}
            </p>
          </div>
        </div>

        {/* Engagement stats (likes / comments) if any */}
        {(song.likes || song.comments) && (
          <div className="flex items-center gap-4 text-xs font-mono text-[#7B4400] mb-4 bg-[#FFF5DF] px-3 py-1.5 rounded-xl border border-[#FFB958]/20">
            {song.likes && (
              <span className="flex items-center gap-1">
                <Heart size={14} className="text-[#D99A36] fill-[#D99A36]" />
                {song.likes} likes
              </span>
            )}
            {song.comments && (
              <span className="flex items-center gap-1">
                <MessageCircle size={14} className="text-[#325769]" />
                {song.comments} comments
              </span>
            )}
          </div>
        )}
      </div>

      {/* Embedded Player or External Link */}
      <div className="mt-4 pt-4 border-t border-[#FFB958]/20">
        {song.isPlayable && song.revisionId ? (
          <div className="rounded-xl overflow-hidden shadow-sm bg-white/50">
            <iframe
              src={`https://www.bandlab.com/embed/?id=${song.revisionId}`}
              width="100%"
              height="202"
              frameBorder="0"
              allowFullScreen
              title={song.title}
              className="w-full rounded-xl"
            />
          </div>
        ) : (
          <div className="p-4 bg-[#FFF5DF] rounded-2xl border border-[#FFB958]/30 flex flex-col items-center text-center gap-2">
            <p className="text-xs text-[#432E14]">
              Not streaming here — hear it on BandLab
            </p>
            <a
              href={`https://www.bandlab.com/timothy733/${song.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#7B4400] text-white text-xs font-medium hover:bg-[#845400] transition-colors"
            >
              <span>Listen on BandLab</span>
              <ExternalLink size={13} />
            </a>
          </div>
        )}

        {/* Track Page Link */}
        {song.slug && song.isPlayable && (
          <div className="mt-3 flex justify-end">
            <a
              href={`https://www.bandlab.com/timothy733/${song.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-mono text-[#325769] hover:text-[#7B4400] inline-flex items-center gap-1 transition-colors"
            >
              <span>View BandLab track source</span>
              <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
