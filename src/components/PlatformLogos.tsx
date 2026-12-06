import React from 'react';

interface LogoProps {
  className?: string;
}

export const SpotifyLogo: React.FC<LogoProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Spotify"
    role="img"
  >
    <circle cx="24" cy="24" r="22" fill="#1DB954" />
    <path
      d="M14.2 19.2C20.6 17.3 29.8 17.7 35.1 20.9"
      stroke="#FFFFFF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M15.6 25.1C20.9 23.5 28.4 23.9 32.9 26.6"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <path
      d="M17.1 30.6C21.4 29.3 27.1 29.7 30.8 31.9"
      stroke="#FFFFFF"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
  </svg>
);

export const AppleMusicLogo: React.FC<LogoProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Apple Music"
    role="img"
  >
    <defs>
      <linearGradient id="appleMusicGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FA57C1" />
        <stop offset="100%" stopColor="#FC3C44" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="44" height="44" rx="12" fill="url(#appleMusicGrad)" />
    {/* Minimalist Apple silhouette with music note inside */}
    <path
      d="M28.6 10.2C27.4 11.7 25.6 12.6 23.9 12.4C23.6 10.6 24.6 8.8 25.8 7.5C27 6.2 28.9 5.3 30.5 5.2C30.7 7.1 29.9 8.8 28.6 10.2Z"
      fill="#FFFFFF"
    />
    <path
      d="M34.2 21.8C34.1 18.2 37.1 16.4 37.3 16.3C35.6 13.8 32.9 13.5 32 13.4C29.8 13.2 27.6 14.7 26.5 14.7C25.3 14.7 23.6 13.4 21.7 13.5C19.3 13.5 17 14.9 15.8 17.1C13.2 21.5 15.1 28 17.6 31.6C18.8 33.4 20.3 35.4 22.2 35.3C24 35.2 24.8 34.1 27 34.1C29.2 34.1 29.9 35.3 31.8 35.3C33.8 35.2 35 33.5 36.2 31.7C37.6 29.6 38.2 27.6 38.2 27.5C38.1 27.4 34.3 26 34.2 21.8Z"
      fill="#FFFFFF"
    />
    {/* Cutout music note in brand red/pink */}
    <path
      d="M29.4 18.5V27.4C29.4 28.8 28.1 29.9 26.6 29.9C25.1 29.9 23.9 28.9 23.9 27.6C23.9 26.3 25.1 25.3 26.6 25.3C27.2 25.3 27.7 25.5 28.1 25.8V21.1L22.5 22.4V28.7C22.5 30.1 21.2 31.2 19.7 31.2C18.2 31.2 17 30.2 17 28.9C17 27.6 18.2 26.6 19.7 26.6C20.3 26.6 20.8 26.8 21.2 27.1V20.4L29.4 18.5Z"
      fill="#FC3C44"
    />
  </svg>
);

export const BandLabLogo: React.FC<LogoProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="BandLab"
    role="img"
  >
    <rect x="2" y="2" width="44" height="44" rx="12" fill="#F12C2C" />
    {/* BandLab stylized geometric sound-loop mark */}
    <path
      d="M16 14V34M22 11V37M28 16.5C31.8 16.5 34.5 19.1 34.5 22.5C34.5 25.9 31.8 28.5 28 28.5H22M28.5 28.5C32.2 28.5 35 30.9 35 34.2"
      stroke="#FFFFFF"
      strokeWidth="3.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="16" cy="24" r="2.2" fill="#FFFFFF" />
  </svg>
);

export const DeezerLogo: React.FC<LogoProps> = ({ className = 'w-14 h-14' }) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Deezer"
    role="img"
  >
    <rect x="2" y="2" width="44" height="44" rx="12" fill="#191922" />
    {/* Deezer colorful equalizer-bars mark */}
    {/* Column 1 - Purple / Pink */}
    <rect x="9" y="31" width="5" height="3.2" rx="1" fill="#A238FF" />
    <rect x="9" y="26.5" width="5" height="3.2" rx="1" fill="#FF0092" />
    {/* Column 2 - Pink / Coral */}
    <rect x="15.2" y="31" width="5" height="3.2" rx="1" fill="#FF0092" />
    <rect x="15.2" y="26.5" width="5" height="3.2" rx="1" fill="#FF3A6E" />
    <rect x="15.2" y="22" width="5" height="3.2" rx="1" fill="#FF6E30" />
    {/* Column 3 - Orange / Yellow */}
    <rect x="21.4" y="31" width="5" height="3.2" rx="1" fill="#FF6E30" />
    <rect x="21.4" y="26.5" width="5" height="3.2" rx="1" fill="#FF9E1B" />
    <rect x="21.4" y="22" width="5" height="3.2" rx="1" fill="#FFCC00" />
    <rect x="21.4" y="17.5" width="5" height="3.2" rx="1" fill="#FFE600" />
    {/* Column 4 - Yellow / Green-Cyan */}
    <rect x="27.6" y="31" width="5" height="3.2" rx="1" fill="#FFCC00" />
    <rect x="27.6" y="26.5" width="5" height="3.2" rx="1" fill="#7FD836" />
    <rect x="27.6" y="22" width="5" height="3.2" rx="1" fill="#00C7F2" />
    {/* Column 5 - Cyan / Purple */}
    <rect x="33.8" y="31" width="5" height="3.2" rx="1" fill="#00C7F2" />
    <rect x="33.8" y="26.5" width="5" height="3.2" rx="1" fill="#4672FF" />
    <rect x="33.8" y="22" width="5" height="3.2" rx="1" fill="#A238FF" />
    <rect x="33.8" y="17.5" width="5" height="3.2" rx="1" fill="#D54FFF" />
    <rect x="33.8" y="13" width="5" height="3.2" rx="1" fill="#FF0092" />
  </svg>
);
