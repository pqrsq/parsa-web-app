import { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import StatusBar from './ui/StatusBar';

export default function ViewerScreen() {
  const { setScreen, modelInfo, requestRevision, setShowDownloadSheet } = useApp();
  const [isLoading, setIsLoading] = useState(true);
  const [isApproved, setIsApproved] = useState(false);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  const [progress, setProgress] = useState(0);

  // Simulate loading with progress
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsLoading(false);
          return 100;
        }
        return prev + 2;
      });
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStart.x;
    const dy = e.clientY - dragStart.y;
    setRotation(prev => ({
      x: prev.x + dy * 0.5,
      y: prev.y + dx * 0.5,
    }));
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    setZoom(prev => Math.max(0.3, Math.min(3, prev - e.deltaY * 0.001)));
  };

  const handleApprove = () => {
    setIsApproved(true);
    if (navigator.vibrate) navigator.vibrate(20);
  };

  const handleNeedsChanges = () => {
    requestRevision();
    setScreen('chat');
    if (navigator.vibrate) navigator.vibrate(15);
  };

  return (
    <div className="flex h-full flex-col bg-dark-bg">
      {/* Header */}
      <header className="shrink-0 border-b border-white/[0.04] bg-dark-bg/80 backdrop-blur-xl">
        <StatusBar />
        <div className="flex items-center justify-between px-4 pb-3">
          <button
            onClick={() => setScreen('chat')}
            className="flex h-9 w-9 items-center justify-center rounded-xl text-white/30 transition-all hover:bg-white/5 hover:text-white/60 active:scale-90"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <h1 className="text-sm font-semibold text-white">3D Preview</h1>
          <button className="flex h-9 w-9 items-center justify-center rounded-xl text-white/20 transition-all hover:bg-white/5 hover:text-white/40 active:scale-90">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="1" />
              <circle cx="19" cy="12" r="1" />
              <circle cx="5" cy="12" r="1" />
            </svg>
          </button>
        </div>
      </header>

      {/* 3D Viewer Area */}
      <div 
        className="relative flex-1 overflow-hidden"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
      >
        {/* Grid floor */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-dark-surface to-dark-bg">
          {/* Grid pattern */}
          <svg className="absolute inset-0 h-full w-full opacity-[0.03]" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Loading overlay */}
        {isLoading && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-dark-bg/80 backdrop-blur-sm">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-accent-700 shadow-lg">
                <svg className="h-5 w-5 animate-spin text-white" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.2" />
                  <path d="M12 2a10 10 0 019.95 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium text-white">Generating 3D Model</p>
                <p className="text-xs text-white/30">Rendering mesh geometry...</p>
              </div>
            </div>
            {/* Progress bar */}
            <div className="h-1 w-48 overflow-hidden rounded-full bg-white/[0.06]">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-accent-500 to-accent-400 transition-all duration-200 ease-out" 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>
        )}

        {/* 3D Model Placeholder */}
        {!isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Animated 3D shape representation */}
            <div 
              className="transition-transform duration-100 ease-out"
              style={{
                transform: `perspective(800px) rotateX(${rotation.x}deg) rotateY(${rotation.y}deg) scale(${zoom})`,
              }}
            >
              <div className="relative">
                {/* 3D Cube representation */}
                <svg width="200" height="200" viewBox="0 0 200 200" className="drop-shadow-2xl">
                  {/* Top face */}
                  <polygon points="100,20 180,60 100,100 20,60" fill="rgba(109, 111, 247, 0.3)" stroke="rgba(109, 111, 247, 0.6)" strokeWidth="1.5" />
                  {/* Right face */}
                  <polygon points="180,60 180,140 100,180 100,100" fill="rgba(109, 111, 247, 0.15)" stroke="rgba(109, 111, 247, 0.4)" strokeWidth="1.5" />
                  {/* Left face */}
                  <polygon points="20,60 100,100 100,180 20,140" fill="rgba(109, 111, 247, 0.08)" stroke="rgba(109, 111, 247, 0.3)" strokeWidth="1.5" />
                  
                  {/* Glossy highlights */}
                  <polygon points="100,20 180,60 100,100 20,60" fill="url(#gloss)" opacity="0.3" />
                  <defs>
                    <linearGradient id="gloss" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="white" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  
                  {/* Edge highlights */}
                  <line x1="100" y1="20" x2="180" y2="60" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
                  <line x1="100" y1="20" x2="20" y2="60" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                  <line x1="100" y1="100" x2="180" y2="140" stroke="rgba(255,255,255,0.08)" strokeWidth="1" />
                </svg>
              </div>
            </div>

            {/* Controls hint */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2">
              <div className="flex items-center gap-3 rounded-2xl bg-black/40 px-4 py-2 backdrop-blur-md">
                <div className="flex items-center gap-1.5 text-[10px] text-white/20">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 8v8M8 12h8" /></svg>
                  <span>Drag to rotate</span>
                </div>
                <div className="h-3 w-px bg-white/5" />
                <div className="flex items-center gap-1.5 text-[10px] text-white/20">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10" /><path d="M12 2v20M2 12h20" /></svg>
                  <span>Scroll to zoom</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Model Information Card */}
      {!isLoading && (
        <div className="page-transition shrink-0 border-t border-white/[0.04] bg-dark-surface/80 backdrop-blur-xl px-4 pt-4 pb-3">
          <div className="grid grid-cols-2 gap-2.5 mb-3">
            <InfoCard label="Print Size" value={modelInfo.estimatedPrintSize} />
            <InfoCard label="Volume" value={modelInfo.volume} />
            <InfoCard label="Material" value={modelInfo.material} />
            <InfoCard label="Est. Print Time" value={modelInfo.printTime} />
          </div>

          {/* Action buttons */}
          {!isApproved ? (
            <div className="flex gap-2.5">
              <button
                onClick={handleNeedsChanges}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl border border-white/[0.06] bg-dark-card py-3.5 text-sm font-medium text-white/50 transition-all hover:border-white/10 hover:bg-dark-hover hover:text-white/70 active:scale-[0.98]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 3a2.85 2.83 0 114 4L7.5 20.5 2 22l1.5-5.5L17 3z" />
                </svg>
                Needs Changes
              </button>
              <button
                onClick={handleApprove}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-emerald-600/20 py-3.5 text-sm font-medium text-emerald-400 transition-all hover:bg-emerald-600/30 active:scale-[0.98]"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Looks Correct
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                setShowDownloadSheet(true);
                if (navigator.vibrate) navigator.vibrate(15);
              }}
              className="glow-pulse group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-accent-600 to-accent-500 py-3.5 text-sm font-semibold text-white shadow-xl shadow-accent-500/30 transition-all hover:from-accent-500 hover:to-accent-400 active:scale-[0.98]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
              <div className="relative flex items-center justify-center gap-2.5">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                Download Model
              </div>
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/[0.04] bg-dark-card/50 px-3.5 py-2.5">
      <p className="text-[10px] font-medium uppercase tracking-wider text-white/20">{label}</p>
      <p className="mt-0.5 text-sm font-medium text-white/70">{value}</p>
    </div>
  );
}
