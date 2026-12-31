export function ChopsticksSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 360 44"
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-visible drop-shadow-[0_6px_8px_rgba(16,20,28,0.28)] ${className}`}
    >
      <defs>
        <linearGradient id="nami-chopstick-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#8d1d11" />
          <stop offset="22%" stopColor="#b82a1a" />
          <stop offset="24%" stopColor="#5c3119" />
          <stop offset="76%" stopColor="#7c4724" />
          <stop offset="100%" stopColor="#9a6035" />
        </linearGradient>
      </defs>
      {/* Upper chopstick */}
      <g>
        <polygon points="4,4 356,15 356,20 4,16" fill="url(#nami-chopstick-grad)" />
        <rect x="46" y="6" width="3.2" height="11" fill="#f8ebce" />
        <rect x="54" y="6.3" width="3.2" height="10.8" fill="#f8ebce" />
        <rect x="62" y="6.6" width="3.2" height="10.6" fill="#f8ebce" />
        <line x1="8" y1="6.5" x2="352" y2="16.5" stroke="rgba(255,236,204,0.32)" strokeWidth="1" />
      </g>
      {/* Lower chopstick */}
      <g>
        <polygon points="4,28 356,24 356,29 4,40" fill="url(#nami-chopstick-grad)" />
        <rect x="46" y="27.5" width="3.2" height="11" fill="#f8ebce" />
        <rect x="54" y="27.2" width="3.2" height="10.8" fill="#f8ebce" />
        <rect x="62" y="26.9" width="3.2" height="10.6" fill="#f8ebce" />
        <line x1="8" y1="30.5" x2="352" y2="25.5" stroke="rgba(255,236,204,0.28)" strokeWidth="1" />
      </g>
    </svg>
  );
}
