export default function CarPlaceholder({ size = 64 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 16l1.5-5a2 2 0 0 1 1.9-1.4h7.2a2 2 0 0 1 1.9 1.4L19 16" />
      <rect x="3" y="16" width="18" height="4" rx="1" />
      <circle cx="7.5" cy="18" r="0.5" />
      <circle cx="16.5" cy="18" r="0.5" />
    </svg>
  );
}
