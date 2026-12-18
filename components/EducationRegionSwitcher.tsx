import { useRouter } from 'next/router';
import type { Region } from '../lib/educationRegion';

// Visible country switcher for the /education page. The default is geo-routed by
// middleware (x-vercel-ip-country); this lets a visitor override when the guess
// is wrong (VPN, traveller, multi-region institution). The choice is persisted in
// a strictly-functional cookie that middleware honours on future visits.
const TARGET: Record<Region, { label: string; flag: string; href: string }> = {
  uk: { label: 'UK', flag: '🇬🇧', href: '/education' },
  us: { label: 'US', flag: '🇺🇸', href: '/education/us' },
};

export default function EducationRegionSwitcher({ region }: { region: Region }) {
  const router = useRouter();

  function choose(next: Region) {
    if (next === region) return;
    // 1-year functional cookie; lets middleware respect the override on /education.
    document.cookie = `edu_region=${next}; path=/; max-age=31536000; samesite=lax`;
    router.push(TARGET[next].href);
  }

  return (
    <div className="region-switcher" role="group" aria-label="Choose your region">
      {(['uk', 'us'] as Region[]).map((r) => (
        <button
          key={r}
          type="button"
          className={`region-btn${r === region ? ' is-active' : ''}`}
          aria-pressed={r === region}
          onClick={() => choose(r)}
        >
          <span aria-hidden="true">{TARGET[r].flag}</span> {TARGET[r].label}
        </button>
      ))}

      <style jsx>{`
        .region-switcher {
          display: flex;
          justify-content: center;
          gap: 6px;
          padding: 10px 16px 0;
          background: #1a1d2b;
        }
        .region-btn {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 14px;
          font-size: 14px;
          font-weight: 600;
          color: rgba(255, 255, 255, 0.6);
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.18);
          border-radius: 999px;
          cursor: pointer;
          transition: color 0.15s, border-color 0.15s, background 0.15s;
        }
        .region-btn:hover {
          color: #fff;
          border-color: rgba(255, 255, 255, 0.4);
        }
        .region-btn.is-active {
          color: #1a1d2b;
          background: #fff;
          border-color: #fff;
        }
        .region-btn:focus-visible {
          outline: 2px solid #ff7a6f;
          outline-offset: 2px;
        }
      `}</style>
    </div>
  );
}
