import React from 'react';

interface IconProps {
  className?: string;
}

export const SpotifyLogo: React.FC<IconProps> = ({ className = '' }) => (
  <div
    className={`w-[72px] h-[72px] rounded-2xl bg-[#FFF5DF] border border-[#FFB958]/45 flex items-center justify-center shrink-0 ${className}`}
  >
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-14 h-14"
      aria-label="Spotify"
      role="img"
    >
      <circle cx="28" cy="28" r="19" stroke="#8a5a1e" strokeWidth="1.8" />
      <path
        d="M18.5 23.5C24.5 21.5 31.8 21.9 37.5 25"
        stroke="#8a5a1e"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M20 28.8C25 27.2 31 27.6 35.5 30"
        stroke="#8a5a1e"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M21.5 33.8C25.5 32.5 30.2 32.8 33.6 34.8"
        stroke="#8a5a1e"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

export const AppleMusicLogo: React.FC<IconProps> = ({ className = '' }) => (
  <div
    className={`w-[72px] h-[72px] rounded-2xl bg-[#FFF5DF] border border-[#FFB958]/45 flex items-center justify-center shrink-0 ${className}`}
  >
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-14 h-14"
      aria-label="Apple Music"
      role="img"
    >
      {/* Leaf on top */}
      <path
        d="M29.8 14.5C28.7 15.8 27.1 16.5 25.5 16.4C25.3 14.7 26.2 13.1 27.3 11.9C28.4 10.7 30.1 10 31.6 9.9C31.8 11.6 31.0 13.2 29.8 14.5Z"
        stroke="#8a5a1e"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Apple silhouette with bite on the right */}
      <path
        d="M28 18.8C30.3 18.8 32.1 17.4 34.8 17.5C37.2 17.6 39.8 18.8 41.2 20.9C38.4 22.6 37.9 26.2 39.4 28.9C40.1 30.2 41.3 31.1 42.6 31.6C41.7 34.4 40.3 37.4 38.6 39.8C37.2 41.7 35.7 43.7 33.4 43.7C31.4 43.7 30.4 42.4 28 42.4C25.6 42.4 24.4 43.7 22.6 43.7C20.3 43.7 18.7 41.6 17.3 39.6C14.6 35.6 12.8 29.2 14.9 24.1C16.3 20.6 19.6 17.6 23.2 17.5C25.5 17.4 26.6 18.8 28 18.8Z"
        stroke="#8a5a1e"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Beamed music note inside the apple */}
      <circle cx="23.2" cy="34.6" r="2.2" stroke="#8a5a1e" strokeWidth="1.8" />
      <circle cx="32.2" cy="32.6" r="2.2" stroke="#8a5a1e" strokeWidth="1.8" />
      <path
        d="M25.4 34.6V24.8L34.4 22.8V32.6"
        stroke="#8a5a1e"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </div>
);

export const BandLabLogo: React.FC<IconProps> = ({ className = '' }) => (
  <div
    className={`w-[72px] h-[72px] rounded-2xl bg-[#FFF5DF] border border-[#FFB958]/45 flex items-center justify-center shrink-0 ${className}`}
  >
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-14 h-14"
      aria-label="BandLab"
      role="img"
    >
      {/* BandLab stylised B / sound-wave mark */}
      <path
        d="M17.5 16.5C17.5 13.7 20.4 12 24.8 12.2C31.2 12.5 35.5 15.8 35.5 20.4C35.5 23.4 33.4 25.4 30.2 26.3C35.2 27.3 38.8 30.3 38.8 35.2C38.8 40.4 34.2 44 27.2 44C21.2 44 17.5 40.7 17.5 36.2V16.5Z"
        stroke="#8a5a1e"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Inner upper sound-wave curve & lower loop */}
      <path
        d="M22.5 22.2C24.2 20.2 27.5 20.2 29.2 22.2C30.3 23.5 29.6 25.4 27.4 25.8L17.5 27.2"
        stroke="#8a5a1e"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="27.6" cy="34.8" r="4.3" stroke="#8a5a1e" strokeWidth="1.8" />
    </svg>
  </div>
);

export const DeezerLogo: React.FC<IconProps> = ({ className = '' }) => (
  <div
    className={`w-[72px] h-[72px] rounded-2xl bg-[#FFF5DF] border border-[#FFB958]/45 flex items-center justify-center shrink-0 ${className}`}
  >
    <svg
      viewBox="0 0 56 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-14 h-14"
      aria-label="Deezer"
      role="img"
    >
      {/* Current Deezer equalizer-heart mark: two taller lobes, deep top-centre dip, tapered bottom tip */}
      <line x1="12" y1="20" x2="12" y2="28" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="16" y1="15" x2="16" y2="33.5" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="20" y1="13.5" x2="20" y2="37.5" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="24" y1="17.5" x2="24" y2="41" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="28" y1="22.5" x2="28" y2="44.5" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="32" y1="17.5" x2="32" y2="41" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="36" y1="13.5" x2="36" y2="37.5" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="40" y1="15" x2="40" y2="33.5" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="44" y1="20" x2="44" y2="28" stroke="#8a5a1e" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  </div>
);
