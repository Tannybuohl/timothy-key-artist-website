export interface Song {
  id: number;
  title: string;
  plays: number | string;
  duration: string;
  postedDate: string;
  revisionId?: string;
  slug?: string;
  coverUrl: string;
  note: string;
  isPlayable: boolean;
  likes?: number;
  comments?: number;
}

export const PROFILE_IMAGE = "https://bl-prod-images.azureedge.net/v1.0/users/5a429407-6ea7-4741-a6db-f9a9832f009c/";

export const SONGS: Song[] = [
  {
    id: 1,
    title: "The Vessel",
    plays: 5896,
    duration: "6:12",
    postedDate: "12 Nov 2026",
    revisionId: "53b224a9-4fb6-4a16-95ac-cc37aca2d072",
    slug: "untitled-nov-11-2026-452-pm-6c611fb1",
    coverUrl: PROFILE_IMAGE,
    note: "Flagship track — 47 likes",
    isPlayable: true,
    likes: 47,
  },
  {
    id: 2,
    title: "Sunlit Reflections",
    plays: 2005,
    duration: "2:18",
    postedDate: "18 Sep 2025",
    revisionId: "b084b354-e694-f011-b482-00224843cc3b",
    slug: "untitled-sep-18-2025-422-pm-436249e2",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/2debe8d7-dd12-4424-bbc5-8204bf95bfc4/",
    note: "Most liked (52 likes) & most commented (14 comments)",
    isPlayable: true,
    likes: 52,
    comments: 14,
  },
  {
    id: 3,
    title: "Heavier",
    plays: 1223,
    duration: "1:43",
    postedDate: "2 Dec 2026",
    revisionId: "2949a3d5-35d7-4c45-8762-6056efd4f800",
    slug: "untitled-dec-2-2026-0229-pm-18c51db0",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/9115525c-301a-4283-9208-50e545c40584/",
    note: "Fastest-growing. 'Heavy is the hammer that strikes the nail.'",
    isPlayable: true,
  },
  {
    id: 4,
    title: "I FantasizE",
    plays: 1135,
    duration: "3:23",
    postedDate: "13 Apr 2025",
    revisionId: "91aba213-ab18-f011-aaa7-0022484892d6",
    slug: "untitled-apr-12-2025-605-pm-61b0de0a",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/67148625-21a1-47c0-bdaa-ffdbee6820d2/",
    note: "",
    isPlayable: true,
  },
  {
    id: 5,
    title: "Save A Wretch",
    plays: 674,
    duration: "2:58",
    postedDate: "29 Jul 2025",
    revisionId: "963e4c53-ce6c-f011-8dc9-0022484a380f",
    slug: "untitled-jul-29-2025-349-pm-0ae3c3d9",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/21b15740-f0b0-4ad1-a795-ad9acad75afe/",
    note: "Faith song, 'Praise Jesus'",
    isPlayable: true,
  },
  {
    id: 6,
    title: "Angel Wings",
    plays: 268,
    duration: "2:16",
    postedDate: "12 Aug 2025",
    revisionId: "b3454a45-2877-f011-b480-000d3aa44c65",
    slug: "untitled-aug-11-2025-758-pm-655ffe9f",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/b7fd3111-e919-4743-b9e6-edb339ab6985/",
    note: "'Angel Wings, original by Me.'",
    isPlayable: true,
  },
  {
    id: 7,
    title: "Calloused Hands, Open Heart",
    plays: 168,
    duration: "2:13",
    postedDate: "12 Aug 2025",
    revisionId: "89c0faef-c277-f011-b480-000d3aa44c65",
    slug: "untitled-aug-12-2025-225-pm-45aff245",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/3d5cf4a9-2277-4e1c-966a-6e1fff864c1f/",
    note: "'Original by Timothy Scott Key #singer&songwriter #blessed #I play my instruments'",
    isPlayable: true,
  },
  {
    id: 8,
    title: "Ivory Clouds (Prod. 4lexf, Doni Morales, Feat. Yours truly)",
    plays: 25,
    duration: "5:06",
    postedDate: "15 Apr 2025",
    revisionId: "7c23d50e-f91a-f011-8b3d-000d3aa44618",
    slug: "untitled-apr-15-2025-350-pm-898632b4",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/9a98fbed-98d7-4b2c-9c6f-64f16e4cc0ea/",
    note: "Produced by 4lexf, with Doni Morales. Timothy is featured, not the main artist.",
    isPlayable: true,
  },
  {
    id: 9,
    title: "Redemption",
    plays: 18,
    duration: "3:02",
    postedDate: "12 Sep 2025",
    revisionId: "785902f5-6d8f-f011-b480-6045bd35f0e2",
    slug: "untitled-sep-11-2025-518-pm-9c35eda6",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/1e60d23c-b234-4fe3-8a35-28ba6b83a9f6/",
    note: "'I pray for the innocent lives lost all over the World.'",
    isPlayable: true,
  },
  {
    id: 10,
    title: "Hurricane Riptide",
    plays: 17,
    duration: "4:32",
    postedDate: "1 Sep 2025",
    revisionId: "fd4695c2-4287-f011-b480-6045bd35f0e2",
    slug: "untitled-sep-1-2025-748-am-3e8c88eb",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/3cc9140a-2f44-470e-bae1-b0b25ce8e20b/",
    note: "",
    isPlayable: true,
  },
  {
    id: 11,
    title: "My Prayer",
    plays: 13,
    duration: "3:00",
    postedDate: "25 Aug 2025",
    revisionId: "f3e68798-0582-f011-b480-000d3aa44c65",
    slug: "untitled-aug-25-2025-348-pm-31351b9b",
    coverUrl: PROFILE_IMAGE,
    note: "'My Prayer. Original acoustic written by Timothy Scott Key'",
    isPlayable: true,
  },
  {
    id: 12,
    title: "Dance Eternal",
    plays: 11,
    duration: "4:25",
    postedDate: "28 Aug 2025",
    revisionId: "56bdb2c4-6a84-f011-b480-6045bd35f0e2",
    slug: "untitled-aug-28-2025-457-pm-fc3051d2",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/e807c131-626c-498e-8fc7-e7a3d97ccb17/",
    note: "Lyrics in poem form written by Brandon Key.",
    isPlayable: true,
  },
  {
    id: 13,
    title: "Sonnet 33",
    plays: 10,
    duration: "3:42",
    postedDate: "10 Oct 2025",
    revisionId: "0e787e51-c6a5-f011-8e64-6045bd354e91",
    slug: "untitled-oct-10-2025-345-am-05cb0b83",
    coverUrl: "https://bl-prod-images.azureedge.net/v1.0/songs/17b1a563-d001-41fe-8d71-d88c4708713c/",
    note: "'Original song, Sonnet 33, hope you enjoy'",
    isPlayable: true,
  },
  {
    id: 14,
    title: "Ivory Clouds - EDIT (Prod. 4lexf, Feat. Timothy)",
    plays: "—",
    duration: "—",
    postedDate: "15 Apr 2025",
    revisionId: "",
    slug: "help-me-out-ab11c1a1",
    coverUrl: "",
    note: "Not streaming here — hear it on BandLab",
    isPlayable: false,
  }
];

export const APPLE_MUSIC_SINGLES = [
  {
    title: "Sonnet 33",
    releaseDate: "10 Oct 2025",
    duration: "3:42",
    link: "https://music.apple.com/us/artist/timothy-scott-key/1845548486"
  },
  {
    title: "Sunlit Reflections",
    releaseDate: "18 Sep 2025",
    duration: "2:18",
    link: "https://music.apple.com/us/artist/timothy-scott-key/1845548486"
  },
  {
    title: "Dance Eternal",
    releaseDate: "28 Aug 2025",
    duration: "4:25",
    link: "https://music.apple.com/us/artist/timothy-scott-key/1845548486"
  },
  {
    title: "Struggle To Relent",
    releaseDate: "4 Nov 2025",
    duration: "3:28",
    link: "https://music.apple.com/us/album/struggle-to-relent/1850191121?i=1850191122&uo=4"
  }
];

export const THEMES = [
  { title: "Prayer", desc: "Acoustic conversations grounded in sincere devotion." },
  { title: "Redemption", desc: "Songs of grace, healing, and spiritual renewal." },
  { title: "Praise", desc: "Lifting up gratitude through timeless melodies." },
  { title: "Gratitude", desc: "Finding profound joy in simple everyday moments." },
  { title: "Family", desc: "Honoring roots, kin, and shared poetic bonds." },
  { title: "Working Hands", desc: "The honest craft of calloused hands and true dedication." },
  { title: "Open Heart", desc: "Vulnerable storytelling from Puyallup, Washington." }
];

export const QUOTES = [
  "Heavy is the hammer that strikes the nail.",
  "I pray for the innocent lives lost all over the World.",
  "Original by Timothy Scott Key #singer&songwriter #blessed #I play my instruments"
];
