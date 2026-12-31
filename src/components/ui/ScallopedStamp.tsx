import { useMemo } from 'react';

export function SteamingBowlIcon({
  className = 'w-10 h-10',
  stroke = 'currentColor',
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      stroke={stroke}
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M12 34h40c0 12-9 18-20 18s-20-6-20-18Z" />
      <path d="M23 52v5h18v-5" />
      <path d="M15 29l36-6" />
      <path d="M22 23c-3-4 3-7 0-11" />
      <path d="M32 21c-3-4 3-7 0-11" />
      <path d="M42 23c-3-4 3-7 0-11" />
    </svg>
  );
}

export function ScallopedStamp({ className = 'w-24 h-24' }: { className?: string }) {
  const pathD = useMemo(() => {
    const lobes = 22;
    const steps = lobes * 6;
    const cx = 60;
    const cy = 60;
    const r = 56;
    const parts: string[] = [];
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const rr = r * (0.94 + Math.cos(a * lobes) * 0.055);
      const x = (cx + Math.cos(a) * rr).toFixed(2);
      const y = (cy + Math.sin(a) * rr).toFixed(2);
      parts.push(`${i === 0 ? 'M' : 'L'}${x} ${y}`);
    }
    return `${parts.join(' ')} Z`;
  }, []);

  return (
    <svg
      viewBox="0 0 120 120"
      aria-hidden="true"
      className={`drop-shadow-[0_4px_10px_rgba(16,35,68,0.22)] -rotate-12 select-none ${className}`}
    >
      <defs>
        <path id="nami-stamp-ring" d="M 60,60 m -41,0 a 41,41 0 1,1 82,0 a 41,41 0 1,1 -82,0" />
      </defs>
      <path d={pathD} fill="#f8ebce" stroke="#c8361e" strokeWidth="2.5" />
      <circle cx="60" cy="60" r="32" fill="none" stroke="#c8361e" strokeWidth="1.6" />
      <text
        fill="#c8361e"
        fontSize="8.3"
        fontWeight="800"
        letterSpacing="1.6"
        className="font-sans uppercase"
      >
        <textPath href="#nami-stamp-ring" startOffset="0%">
          NAMI RAMEN • TOKYO STYLE • NAMI •
        </textPath>
      </text>
      <g
        transform="translate(38, 39) scale(0.68)"
        fill="none"
        stroke="#c8361e"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 34h40c0 12-9 18-20 18s-20-6-20-18Z" />
        <path d="M23 52v5h18v-5" />
        <path d="M15 29l36-6" />
        <path d="M22 23c-3-4 3-7 0-11" />
        <path d="M32 21c-3-4 3-7 0-11" />
        <path d="M42 23c-3-4 3-7 0-11" />
      </g>
    </svg>
  );
}
