export default function EmptyState() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 py-12">
      {/* Logo mark */}
      <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-accent-500 to-accent-700 shadow-2xl shadow-accent-500/20">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>

      <h2 className="mb-2 text-xl font-bold text-white">Tehran 3D AI</h2>
      <p className="mb-8 text-center text-sm leading-relaxed text-white/30 max-w-xs">
        Describe any 3D model you want to create, and I'll generate the OpenSCAD code for you.
      </p>

      {/* Suggested prompts */}
      <div className="w-full max-w-sm space-y-2">
        <SuggestionCard
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 01-2.83 2.83l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
            </svg>
          }
          text="Parametric gear box with rounded corners and mounting holes"
        />
        <SuggestionCard
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="4" width="16" height="16" rx="2" />
              <path d="M9 8h6" />
              <path d="M9 12h6" />
              <path d="M9 16h4" />
            </svg>
          }
          text="Custom smartphone stand with cable management"
        />
        <SuggestionCard
          icon={
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z" />
              <line x1="7" y1="7" x2="7.01" y2="7" />
            </svg>
          }
          text="Mechanical bracket with reinforcement ribs"
        />
      </div>
    </div>
  );
}

function SuggestionCard({ icon, text }: { icon: React.ReactNode; text: string }) {
  return (
    <div className="flex cursor-pointer items-center gap-3 rounded-xl border border-white/[0.04] bg-dark-card/50 px-4 py-3 transition-all hover:border-white/10 hover:bg-dark-card hover:shadow-lg active:scale-[0.98]">
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-500/10 text-accent-400">
        {icon}
      </div>
      <span className="text-sm leading-snug text-white/50">{text}</span>
    </div>
  );
}
