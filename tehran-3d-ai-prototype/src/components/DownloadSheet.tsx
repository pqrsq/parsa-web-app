import { useApp } from '@/context/AppContext';
import type { FileFormat, DownloadOption } from '@/types/chat';

const downloadOptions: DownloadOption[] = [
  { format: 'STL', icon: 'cube', description: 'Standard tessellation language — ideal for 3D printing', size: '2.4 MB' },
  { format: 'STEP', icon: 'layers', description: 'ISO standard for CAD exchange — preserves geometry', size: '1.8 MB' },
  { format: '3MF', icon: 'box', description: 'Modern 3D manufacturing format — includes metadata', size: '1.2 MB' },
  { format: 'OBJ', icon: 'file-text', description: 'Wavefront OBJ — compatible with most 3D software', size: '3.1 MB' },
  { format: 'SCAD', icon: 'code', description: 'OpenSCAD source — editable parametric design', size: '12 KB' },
];

const iconMap: Record<string, React.ReactNode> = {
  'cube': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  'layers': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 17 12 22 22 17" />
      <polyline points="2 12 12 17 22 12" />
    </svg>
  ),
  'box': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 8v8a2 2 0 01-2 2H5a2 2 0 01-2-2V8" />
      <polyline points="7 3 12 8 17 3" />
      <line x1="12" y1="8" x2="12" y2="21" />
    </svg>
  ),
  'file-text': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
    </svg>
  ),
  'code': (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  ),
};

export default function DownloadSheet() {
  const { setShowDownloadSheet, downloadModel } = useApp();

  const handleDownload = (format: FileFormat) => {
    downloadModel(format);
    if (navigator.vibrate) navigator.vibrate(20);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bottom-sheet-overlay bg-black/50 backdrop-blur-sm"
        onClick={() => setShowDownloadSheet(false)}
      />

      {/* Sheet */}
      <div className="bottom-sheet relative w-full max-w-md rounded-t-3xl bg-dark-surface border-t border-white/[0.06] pb-[calc(env(safe-area-inset-bottom,16px)+8px)]">
        {/* Handle */}
        <div className="flex justify-center pt-3 pb-2">
          <div className="h-1 w-10 rounded-full bg-white/10" />
        </div>

        {/* Header */}
        <div className="px-6 pb-4">
          <h2 className="text-lg font-bold text-white">Export Model</h2>
          <p className="mt-1 text-sm text-white/30">Choose a file format for download</p>
        </div>

        {/* Options */}
        <div className="px-4 space-y-1">
          {downloadOptions.map((option) => (
            <button
              key={option.format}
              onClick={() => handleDownload(option.format)}
              className="group flex w-full items-center gap-4 rounded-2xl px-4 py-3.5 transition-all hover:bg-white/[0.04] active:scale-[0.99]"
            >
              {/* Icon */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-500/10 text-accent-400 transition-all group-hover:bg-accent-500/15">
                {iconMap[option.icon]}
              </div>

              {/* Info */}
              <div className="flex-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-white">{option.format}</span>
                  <span className="rounded-md bg-white/[0.04] px-1.5 py-0.5 text-[10px] font-medium text-white/20">{option.size}</span>
                </div>
                <p className="mt-0.5 text-xs text-white/30">{option.description}</p>
              </div>

              {/* Arrow */}
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-white/20 transition-all group-hover:text-white/40 group-hover:translate-x-0.5">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
