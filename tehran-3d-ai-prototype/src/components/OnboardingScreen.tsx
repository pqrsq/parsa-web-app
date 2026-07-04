import { useState } from 'react';
import { useApp } from '@/context/AppContext';

const slides = [
  {
    title: 'AI-Powered 3D Modeling',
    subtitle: 'Describe any object and let AI generate parametric OpenSCAD code instantly.',
    gradient: 'from-accent-500 via-accent-400 to-emerald-400',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
  {
    title: 'Interactive 3D Preview',
    subtitle: 'Rotate, zoom, and pan your model in real-time before exporting.',
    gradient: 'from-emerald-400 via-accent-400 to-rose-400',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z" />
      </svg>
    ),
  },
  {
    title: 'Export Any Format',
    subtitle: 'Download your model in STL, STEP, 3MF, OBJ, or SCAD for any workflow.',
    gradient: 'from-rose-400 via-accent-400 to-amber-400',
    icon: (
      <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" y1="15" x2="12" y2="3" />
      </svg>
    ),
  },
];

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { completeOnboarding } = useApp();
  const slide = slides[currentSlide];

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(prev => prev + 1);
      if (navigator.vibrate) navigator.vibrate(10);
    } else {
      completeOnboarding();
      if (navigator.vibrate) navigator.vibrate(20);
    }
  };

  return (
    <div className="flex h-full flex-col bg-dark-bg">
      {/* Skip button */}
      <div className="flex justify-end px-6 pt-14">
        <button
          onClick={completeOnboarding}
          className="rounded-xl px-4 py-2 text-sm font-medium text-white/30 transition-all hover:bg-white/5 hover:text-white/60"
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center justify-center px-8">
        {/* Animated illustration area */}
        <div className="relative mb-12">
          {/* Glow behind icon */}
          <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} rounded-full blur-3xl opacity-20`} />
          
          {/* Icon container */}
          <div className={`relative flex h-32 w-32 items-center justify-center rounded-3xl bg-gradient-to-br ${slide.gradient} shadow-2xl transition-all duration-500`}>
            <div className="text-white">
              {slide.icon}
            </div>
          </div>
        </div>

        {/* Dots */}
        <div className="mb-8 flex gap-2">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === currentSlide 
                  ? 'w-8 bg-accent-500' 
                  : 'w-1.5 bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* Text */}
        <h1 className="mb-3 text-center text-2xl font-bold tracking-tight text-white">
          {slide.title}
        </h1>
        <p className="text-center text-sm leading-relaxed text-white/40">
          {slide.subtitle}
        </p>
      </div>

      {/* Bottom buttons */}
      <div className="px-6 pb-[calc(env(safe-area-inset-bottom,16px)+24px)]">
        <button
          onClick={handleNext}
          className="w-full rounded-2xl bg-accent-600 py-4 text-base font-semibold text-white shadow-lg shadow-accent-500/25 transition-all hover:bg-accent-500 active:scale-[0.98]"
        >
          {currentSlide < slides.length - 1 ? 'Continue' : 'Get Started'}
        </button>
      </div>
    </div>
  );
}
