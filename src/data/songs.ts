export interface Track {
  trackNumber: number;
  title: string;
  plays: number;
  duration: string;
  revisionId: string;
  coverUrl: string;
  note: string;
  accentColor?: string;
  badgeBg?: string;
}

export const PROFILE_IMAGE = "https://bl-prod-images.azureedge.net/v1.0/users/5a429407-6ea7-4741-a6db-f9a9832f009c/";

export const ALBUM = {
  title: "Caliber .37",
  artist: "Timothy Key",
  releaseDate: "5 December 2026",
  platform: "BandLab",
  trackCount: 8,
  totalDuration: "about 38:21",
  genre: "progressive-rock",
  albumUrl: "https://www.bandlab.com/timothy733/albums/55a3f671-fff0-f111-b1a1-000d3a42e277",
  coverUrl: "https://bl-prod-images.azureedge.net/v1.3/albums/789823c2-b988-45d9-8eb5-93023b464cf3/",
  leadStory: "Caliber .37 — OUT NOW on BandLab, 8 tracks",
  distroKidNote: "DistroKid upload is pending. Currently streaming exclusively on BandLab.",
};

export const TRACKS: Track[] = [
  {
    trackNumber: 1,
    title: "Earthen Vessel",
    plays: 358,
    duration: "6:13",
    revisionId: "23e616f6-5898-46d5-a600-eaa99e707942",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/74227645-efdc-4516-829e-98daa7c3187a/",
    note: "We're all Earthen vessels of the potter's hand, be wary of what you put in your vessel.",
    accentColor: "border-amber-500/40 hover:border-amber-500",
    badgeBg: "bg-amber-100 text-amber-900",
  },
  {
    trackNumber: 2,
    title: "WUTB",
    plays: 1,
    duration: "4:17",
    revisionId: "ab432aa2-2df1-4723-9929-f891e6349c78",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/5b6c1679-e37b-4477-b6cd-93d28c89450f/",
    note: "What is it in life truly?? Water Under Th3 Bridge",
    accentColor: "border-teal-500/40 hover:border-teal-500",
    badgeBg: "bg-teal-100 text-teal-900",
  },
  {
    trackNumber: 3,
    title: "Heavier",
    plays: 356,
    duration: "1:43",
    revisionId: "4ff0492e-183f-498c-a5cb-5f238000db83",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/9b5a651f-9961-481f-9de6-1662f52e3e0c/",
    note: "Heavy is the hammer that strikes the nail.",
    accentColor: "border-orange-500/40 hover:border-orange-500",
    badgeBg: "bg-orange-100 text-orange-900",
  },
  {
    trackNumber: 4,
    title: "OD@AT",
    plays: 5,
    duration: "4:24",
    revisionId: "6cb8dfad-b045-4ed2-838a-472e09a45537",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/16471808-de15-4b18-95c8-3731381665ee/",
    note: "Going through life, One Day @ A Time",
    accentColor: "border-rose-500/40 hover:border-rose-500",
    badgeBg: "bg-rose-100 text-rose-900",
  },
  {
    trackNumber: 5,
    title: "Fragment Memories",
    plays: 5,
    duration: "5:11",
    revisionId: "05cecc9a-f294-4bb7-89e4-4c1774b4817c",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/b86d77eb-49ec-4746-b3b0-156a610a7704/",
    note: "What a time to be alive…. Memento Mori",
    accentColor: "border-purple-500/40 hover:border-purple-500",
    badgeBg: "bg-purple-100 text-purple-900",
  },
  {
    trackNumber: 6,
    title: "The Seeker",
    plays: 2,
    duration: "5:22",
    revisionId: "c4bddda9-f782-4b71-85b4-c5344b1aabf8",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/1ef23fa3-033e-4403-9133-cfde87ad6bee/",
    note: "Seek ye first the kingdom of God and all these things will be added unto you.",
    accentColor: "border-sky-500/40 hover:border-sky-500",
    badgeBg: "bg-sky-100 text-sky-900",
  },
  {
    trackNumber: 7,
    title: "Pages of Time",
    plays: 2,
    duration: "4:59",
    revisionId: "6def74ad-bf08-4835-a0da-3e641dd7869d",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/2b92c3b7-5659-4544-a708-b71f0ed84465/",
    note: "Some chapters close so new ones can open. Seeing it ahead of time is the conundrum.",
    accentColor: "border-violet-500/40 hover:border-violet-500",
    badgeBg: "bg-violet-100 text-violet-900",
  },
  {
    trackNumber: 8,
    title: "Eyes Full Of Grace",
    plays: 1,
    duration: "6:11",
    revisionId: "f62e3951-5246-4d78-8bb3-6a6b003ab808",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.3/tracks/b2c90f9e-fe19-42c1-a456-cc90a953fb13/",
    note: "Full of Grace and Truth. #Jesus Christ the Righteous",
    accentColor: "border-amber-600/40 hover:border-amber-600",
    badgeBg: "bg-amber-100 text-amber-950",
  },
];

// Preserving verified Apple Music artist link strictly for older singles catalog reference
export const APPLE_MUSIC_ARTIST_URL = "https://music.apple.com/us/artist/timothy-scott-key/1845548486";

export const THEMES = [
  { title: "Faith & Grace", desc: "Scripture, spiritual reflection, and praise grounded in timeless truth." },
  { title: "Time & Chapters", desc: "Reflections on closing chapters, opening new paths, and living one day at a time." },
  { title: "Working Hands", desc: "Authentic musicianship — guitar, vocals, and songwriting recorded by his own hands." },
  { title: "Puyallup Roots", desc: "Independent music written, arranged, and performed in Puyallup, Washington." },
];

export const QUOTES = [
  "Heavy is the hammer that strikes the nail.",
  "We're all Earthen vessels of the potter's hand, be wary of what you put in your vessel.",
  "Original by Timothy Scott Key #singer&songwriter #blessed #I play my instruments",
];
