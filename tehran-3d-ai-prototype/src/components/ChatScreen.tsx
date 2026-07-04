import { useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import LoadingIndicator from './LoadingIndicator';
import EmptyState from './EmptyState';
import StatusBar from './ui/StatusBar';

export default function ChatScreen() {
  const { messages, isGenerating, setScreen } = useApp();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages, isGenerating]);

  // Find if we have a code block in the last assistant message
  const lastAssistantMsg = [...messages].reverse().find(m => m.role === 'assistant' && m.code);
  const hasCode = !!lastAssistantMsg;

  return (
    <div className="flex h-full flex-col bg-dark-bg">
      {/* Header */}
      <header className="shrink-0 border-b border-white/[0.04] bg-dark-bg/80 backdrop-blur-xl">
        <StatusBar />
        <div className="flex items-center justify-between px-4 pb-3">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-accent-500 to-accent-700 shadow-lg shadow-accent-500/20">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <div>
              <h1 className="text-sm font-semibold text-white">Tehran 3D AI</h1>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                <span className="text-[10px] font-medium text-emerald-400/60">Ready</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <button className="flex h-9 w-9 items-center justify-center rounded-xl text-white/20 transition-all hover:bg-white/5 hover:text-white/40 active:scale-90">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="1" />
                <circle cx="19" cy="12" r="1" />
                <circle cx="5" cy="12" r="1" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Messages Area */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto py-4 scroll-smooth">
        {messages.length === 1 && !isGenerating ? (
          <EmptyState />
        ) : (
          <div className="mx-auto max-w-3xl space-y-3">
            {messages.map(msg => (
              <ChatMessage key={msg.id} message={msg} />
            ))}
            {isGenerating && <LoadingIndicator />}
          </div>
        )}
      </div>

      {/* Floating 3D Preview Button */}
      {hasCode && !isGenerating && (
        <div className="px-4 pb-2">
          <button
            onClick={() => {
              setScreen('viewer');
              if (navigator.vibrate) navigator.vibrate(15);
            }}
            className="glow-pulse group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-accent-600 to-accent-500 px-5 py-3.5 text-sm font-semibold text-white shadow-xl shadow-accent-500/30 transition-all hover:from-accent-500 hover:to-accent-400 active:scale-[0.98]"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
            <div className="relative flex items-center justify-center gap-2.5">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5" />
                <path d="M2 12l10 5 10-5" />
              </svg>
              <span>View 3D Preview</span>
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </div>
          </button>
        </div>
      )}

      {/* Input */}
      <ChatInput />
    </div>
  );
}
