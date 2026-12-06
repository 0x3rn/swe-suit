export function SuiteMark({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2.5" y="3" width="19" height="18" rx="3.5" stroke="currentColor" strokeWidth="1.75" />
      <path d="M9.5 3V21" stroke="currentColor" strokeWidth="1.5" />
      <path d="M13 9.5L15.5 12L13 14.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16.5 14.5H18.5" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
    </svg>
  );
}
