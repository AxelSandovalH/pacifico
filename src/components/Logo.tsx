export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="pacifico-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--color-accent)" />
          <stop offset="100%" stopColor="var(--color-accent-2)" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="45" height="45" rx="13" fill="url(#pacifico-grad)" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M15 10h11a10 10 0 0 1 0 20h-5.5v8H15V10Zm5.5 5v10H26a5 5 0 0 0 0-10h-5.5Z"
        fill="#05070d"
      />
      <path
        d="M24.5 16.5c4.5 1 6 6 2.5 11-1-4-2.8-6.6-6-8.3 1.1-1.3 2.3-2.1 3.5-2.7Z"
        fill="url(#pacifico-grad)"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-3 ${className ?? ""}`}>
      <LogoMark />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-semibold tracking-tight text-foreground">
          Pac&iacute;fico
        </span>
        <span className="hidden text-[10px] uppercase tracking-[0.25em] text-muted sm:inline">
          Software Consultancy
        </span>
      </span>
    </span>
  );
}
