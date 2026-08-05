import { useState, useEffect } from 'react';

export interface SocialStats {
  youtube:   { label: string; raw: number };
  instagram: { label: string; raw: number };
  facebook:  { label: string; raw: number };
  cached?: boolean;
  source?: string;
}

const FALLBACK: SocialStats = {
  youtube:   { label: '124K+', raw: 124000 },
  instagram: { label: '6.7K+', raw: 6700   },
  facebook:  { label: '105K+', raw: 105000 },
};

// Cache in module scope so multiple components share it
let moduleCache: SocialStats | null = null;
let moduleCacheTime = 0;
const CACHE_TTL = 60 * 60 * 1000; // 1 hour client-side

export function useSocialStats() {
  const [stats, setStats] = useState<SocialStats>(moduleCache || FALLBACK);
  const [loading, setLoading] = useState(!moduleCache);

  useEffect(() => {
    // Still fresh? Skip fetch
    if (moduleCache && Date.now() - moduleCacheTime < CACHE_TTL) {
      setStats(moduleCache);
      setLoading(false);
      return;
    }

    // Detect whether server is running (local dev) or we're on Vercel
    const apiBase =
      typeof window !== 'undefined' && window.location.port === '5173'
        ? 'http://localhost:5000'       // vite dev → express server
        : window.location.port === '5174'
        ? 'http://localhost:5000'
        : '';                           // production: same origin

    fetch(`${apiBase}/api/social-stats`)
      .then(r => r.json())
      .then((data: SocialStats) => {
        moduleCache = data;
        moduleCacheTime = Date.now();
        setStats(data);
        setLoading(false);
      })
      .catch(() => {
        // Silently fall back to static numbers
        setStats(FALLBACK);
        setLoading(false);
      });
  }, []);

  return { stats, loading };
}
