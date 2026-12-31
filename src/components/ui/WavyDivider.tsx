export function WavyDivider({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1000 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`w-full h-4 text-ink/35 ${className}`}
    >
      <path
        d="M0 8 Q 25 2, 50 8 T 100 8 T 150 8 T 200 8 T 250 8 T 300 8 T 350 8 T 400 8 T 450 8 T 500 8 T 550 8 T 600 8 T 650 8 T 700 8 T 750 8 T 800 8 T 850 8 T 900 8 T 950 8 T 1000 8"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
      />
    </svg>
  );
}
