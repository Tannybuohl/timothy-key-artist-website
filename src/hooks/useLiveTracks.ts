import { useEffect, useState } from "react";
import { TRACKS, type Track } from "../data/songs";

// BandLab public API v1.3 — the Caliber .37 album read. It is public and
// returns live per-track play counts (posts[].counters.plays) keyed by each
// track's revision id, with no sign-in required.
const BANDLAB_ALBUM_URL =
  "https://www.bandlab.com/api/v1.3/albums/55a3f671-fff0-f111-b1a1-000d3a42e277";

// Re-check BandLab every minute so the counts keep moving while a page is open.
const REFRESH_MS = 60_000;

interface BandLabAlbumResponse {
  posts?: Array<{
    revisionId?: string;
    counters?: { plays?: number };
  }>;
}

async function fetchLivePlays(): Promise<Record<string, number>> {
  const response = await fetch(BANDLAB_ALBUM_URL);
  if (!response.ok) return {};
  const data = (await response.json()) as BandLabAlbumResponse;
  const plays: Record<string, number> = {};
  for (const post of data.posts ?? []) {
    const count = post.counters?.plays;
    if (
      post.revisionId &&
      typeof count === "number" &&
      Number.isFinite(count) &&
      count > 0
    ) {
      plays[post.revisionId] = count;
    }
  }
  return plays;
}

/**
 * The album tracks with live BandLab play counts. The last-known snapshot in
 * TRACKS is shown first, so counts are never blank or 0 while the live fetch
 * is running, and any track the live fetch does not report keeps its snapshot.
 */
export function useLiveTracks(): Track[] {
  const [livePlays, setLivePlays] = useState<Record<string, number>>({});

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const plays = await fetchLivePlays();
        if (!cancelled && Object.keys(plays).length > 0) {
          setLivePlays(plays);
        }
      } catch {
        // Keep the last-known snapshot counts on any failure.
      }
    };

    void load();
    const timer = window.setInterval(load, REFRESH_MS);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  return TRACKS.map((track) => {
    const live = livePlays[track.revisionId];
    return typeof live === "number" ? { ...track, plays: live } : track;
  });
}
