export function Logo({ dark = false }: { dark?: boolean }) {
  const leaf = dark ? "var(--paper)" : "var(--forest)";
  const stem = dark ? "var(--sage)" : "var(--cedar)";
  return (
    <span style={{ display: "flex", alignItems: "center", gap: 11 }}>
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
        {/* leaf */}
        <path d="M16 27C9 24 6 18 6 11c0-2 .5-4 1-5 5 0 12 2 14 8 1.6 4.4.2 9.5-5 13Z" fill={leaf} />
        <path d="M16 27c0-7 2-12 6-15" stroke={stem} strokeWidth="1.6" strokeLinecap="round" />
      </svg>
      <span style={{ lineHeight: 1.05 }}>
        <span className="font-display" style={{ display: "block", fontSize: 17, fontWeight: 600, color: dark ? "var(--paper)" : "var(--forest)" }}>Affordable</span>
        <span style={{ display: "block", fontSize: 9.5, letterSpacing: "0.22em", textTransform: "uppercase", color: dark ? "var(--sage)" : "var(--faint)", fontWeight: 600 }}>Fencing &amp; Landscaping</span>
      </span>
    </span>
  );
}
