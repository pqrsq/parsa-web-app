import { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';

export default function ChatInput() {
  const [input, setInput] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { sendMessage, isGenerating } = useApp();

  const handleSubmit = () => {
    const trimmed = input.trim();
    if (!trimmed || isGenerating) return;
    sendMessage(trimmed);
    setInput('');
    if (navigator.vibrate) navigator.vibrate(15);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const newHeight = Math.min(textareaRef.current.scrollHeight, 120);
      textareaRef.current.style.height = `${newHeight}px`;
    }
  }, [input]);

  return (
    <div className="border-t border-white/[0.04] bg-dark-bg/95 backdrop-blur-xl">
      <div className="mx-auto max-w-3xl px-4 pb-[calc(env(safe-area-inset-bottom,16px)+12px)] pt-3">
        <div className="relative flex items-end gap-2 rounded-2xl border border-white/[0.06] bg-dark-elevated/80 pl-4 pr-2 py-2 transition-all duration-200 focus-within:border-accent-500/30 focus-within:shadow-lg focus-within:shadow-accent-500/5">
          <textarea
            ref={textareaRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isGenerating ? "Tehran 3D AI is generating..." : "Describe your 3D model..."}
            disabled={isGenerating}
            rows={1}
            className="max-h-[120px] min-h-[24px] flex-1 resize-none bg-transparent text-sm text-white/80 placeholder-white/20 outline-none scrollbar-none disabled:opacity-40"
          />

          {/* Action buttons */}
          <div className="flex items-center gap-1">
            {/* Attach */}
            <button className="flex h-9 w-9 items-center justify-center rounded-xl text-white/20 transition-all hover:bg-white/5 hover:text-white/40 active:scale-90 disabled:opacity-20" disabled={isGenerating}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
              </svg>
            </button>

            {/* Send */}
            <button
              onClick={handleSubmit}
              disabled={!input.trim() || isGenerating}
              className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-600 text-white shadow-lg shadow-accent-500/20 transition-all hover:bg-accent-500 active:scale-90 disabled:opacity-30 disabled:shadow-none"
            >
              {isGenerating ? (
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" opacity="0.2" />
                  <path d="M12 2a10 10 0 019.95 9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="22" y1="2" x2="11" y2="13" />
                  <polygon points="22 2 15 22 11 13 2 9 22 2" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-2 text-center text-[10px] text-white/10">
          Tehran 3D AI may produce unexpected results. Verify designs before printing.
        </p>
      </div>
    </div>
  );
}
