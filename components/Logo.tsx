export function Logo({className = ""}: { className?: string }) {
    return (
        <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 40 40" className="h-9 w-9 shrink-0" aria-hidden="true">
        <path
            d="M20 34c0-8 5-13 13-13 0 8-5 13-13 13Z"
            className="fill-mint"
        />
        <path d="M20 34c0-8-5-13-13-13 0 8 5 13 13 13Z" className="fill-teal"/>
        <path
            d="M20 20c3.6-2.2 5-6 4.2-10.4C20.4 11 18.4 14.6 20 20Z"
            className="fill-mustard"
        />
        <circle cx="26.5" cy="7.5" r="3.5" className="fill-coral"/>
        <rect x="19" y="20" width="2" height="14" rx="1" className="fill-teal"/>
      </svg>
      <span className="font-display text-2xl font-extrabold tracking-tight text-navy">
        CHIPAAL
      </span>
    </span>
    );
}
