export function HeroStaticFallback() {
  return (
    <div
      className="relative w-full h-full flex items-center justify-center p-8 select-none"
      aria-hidden="true"
    >
      <div className="relative w-52 h-52 sm:w-60 sm:h-60 md:w-64 md:h-64 rounded-full border border-[var(--border-strong)] grid place-items-center">
        <div className="absolute inset-4 rounded-full border border-[var(--border-hairline)]" />
        <div className="w-28 h-28 sm:w-32 sm:h-32 md:w-36 md:h-36 rotate-45 border border-[var(--accent-blue-edge)] bg-[var(--bg-elevated)] grid place-items-center">
          <div className="w-14 h-14 md:w-16 md:h-16 border border-[var(--border-strong)] bg-[var(--bg-obsidian)]" />
        </div>
        <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[var(--accent-blue-bright)]" />
        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-1.5 h-1.5 rounded-full bg-[var(--ink-silver-muted)]" />
      </div>
    </div>
  );
}
