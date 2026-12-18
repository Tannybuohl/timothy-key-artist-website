import { useEffect, useState } from "react";

// BandLab public API — live follower count for Timothy Scott Key.
// Falls back to last-known 356 if API unavailable. Refreshes every minute.
const URL = "https://www.bandlab.com/api/v1.3/users/timothyscottkeymusic";
export function useLiveFollowers(fallback = 356): number {
  const [count, setCount] = useState(fallback);
  useEffect(() => {
    let cancelled = false;
    const load = async () => {
      try {
        const r = await fetch(URL);
        const d = await r.json();
        const n = d?.counters?.followers;
        if (!cancelled && typeof n === "number") setCount(n);
      } catch {}
    };
    load();
    const id = setInterval(load, 60000);
    return () => { cancelled = true; clearInterval(id); };
  }, []);
  return count;
}
