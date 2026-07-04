export default function LoadingIndicator() {
  return (
    <div className="flex items-center gap-1.5 px-6 py-3">
      <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-accent-700">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      </div>
      <div className="flex items-center gap-1 px-2">
        <span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-white/40" />
        <span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-white/40" />
        <span className="typing-dot inline-block h-1.5 w-1.5 rounded-full bg-white/40" />
      </div>
    </div>
  );
}
