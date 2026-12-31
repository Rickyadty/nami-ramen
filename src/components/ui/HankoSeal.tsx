export function HankoSeal({
  className = 'w-8 h-8 text-lg',
  char = '波',
}: {
  className?: string;
  char?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`inline-grid place-items-center shrink-0 border-2 border-vermilion bg-paper font-serif font-extrabold leading-none text-vermilion select-none ${className}`}
    >
      {char}
    </span>
  );
}
