export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 py-2 text-[11px] font-medium text-white/40 select-none">
      <span>9:41</span>
      <div className="flex items-center gap-1.5">
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <rect x="0.5" y="0.5" width="10" height="11" rx="1.5" stroke="currentColor" opacity="0.5"/>
          <rect x="12" y="2.5" width="3.5" height="7" rx="1" fill="currentColor" opacity="0.5"/>
        </svg>
        <svg width="14" height="12" viewBox="0 0 14 12" fill="none">
          <path d="M1 6.5l3 3L12.5 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
        </svg>
      </div>
    </div>
  );
}
