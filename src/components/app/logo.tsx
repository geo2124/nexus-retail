export function NexusMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 40" className={className} aria-hidden="true">
      <path d="M30 14 A11 11 0 1 0 30 26" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" className="text-primary" />
      <path d="M34 14 A11 11 0 1 1 34 26" fill="none" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" className="text-primary" />
      <circle cx="32" cy="20" r="3.6" fill="currentColor" className="text-ink-foreground" />
    </svg>
  );
}

export function NexusLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <NexusMark className="h-7 w-11 shrink-0" />
      {!compact && (
        <span className="font-display text-[15px] font-extrabold tracking-wide text-sidebar-accent-foreground">
          VESCIO <span className="text-sidebar-primary">NEXUS</span>
        </span>
      )}
    </div>
  );
}
