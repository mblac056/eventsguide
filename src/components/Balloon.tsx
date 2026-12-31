/** The site's little mascot: marks "you are here" on anything live. */
export function Balloon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 34" width="20" height="34" aria-hidden>
      <path d="M10 22c-2 3 2 5 0 12" fill="none" stroke="currentColor" strokeWidth="1" />
      <path d="M10 1c5 0 8.5 3.7 8.5 8.6 0 5-4.3 9.7-8.5 11.400C5.8 19.3 1.5 14.6 1.5 9.6 1.5 4.7 5 1 10 1Z" fill="var(--balloon, #fa5a01)" />
      <path d="m10 20.5-2 2.500h4Z" fill="var(--balloon, #fa5a01)" />
      <path d="M5 9c0-2.5 1.5-4.2 3.5-4.7" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity=".75" />
    </svg>
  );
}
