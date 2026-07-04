import type { Message } from '@/types/chat';
import CodeBlock from './ui/CodeBlock';

interface ChatMessageProps {
  message: Message;
}

export default function ChatMessage({ message }: ChatMessageProps) {
  const isUser = message.role === 'user';
  const isSystem = message.role === 'system';

  if (isSystem) {
    return (
      <div className="flex justify-center px-4 py-3">
        <div className="flex items-center gap-2.5 rounded-2xl bg-white/[0.03] px-5 py-2.5 text-center">
          <svg className="h-4 w-4 shrink-0 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
          <span className="text-xs leading-relaxed text-white/50">{message.content}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex px-4 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`max-w-[88%] ${isUser ? 'items-end' : 'items-start'} flex flex-col`}>
        {/* AI Avatar */}
        {!isUser && (
          <div className="mb-1.5 flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-gradient-to-br from-accent-500 to-accent-700 shadow-lg shadow-accent-500/20">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="text-white">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </div>
            <span className="text-[11px] font-medium text-white/30">Tehran 3D AI</span>
          </div>
        )}

        {/* Message Bubble */}
        <div
          className={`w-full ${
            isUser
              ? 'rounded-2xl rounded-tr-md bg-accent-500/15 px-4 py-2.5'
              : 'rounded-2xl rounded-tl-md px-4 py-2.5'
          }`}
        >
          {/* Content with markdown-like rendering */}
          <div className={`text-sm leading-relaxed ${isUser ? 'text-white/90' : 'text-white/80'}`}>
            {message.isStreaming ? (
              <div className="streaming-cursor">
                {renderContent(message.content)}
              </div>
            ) : (
              renderContent(message.content)
            )}
          </div>

          {/* Code Block */}
          {message.code && !message.isStreaming && (
            <CodeBlock code={message.code} language={message.codeLanguage} />
          )}
        </div>

        {/* Timestamp */}
        {!isUser && !message.isStreaming && message.code && (
          <div className="mt-0.5 px-1">
            <span className="text-[10px] text-white/15">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function renderContent(content: string): React.ReactNode {
  if (!content) return null;

  // Simple markdown-like parsing
  const lines = content.split('\n');
  
  return lines.map((line, i) => {
    // Headers
    if (line.startsWith('### ')) {
      return <h3 key={i} className="mt-2 mb-1 text-base font-semibold text-white">{line.replace('### ', '')}</h3>;
    }
    if (line.startsWith('## ')) {
      return <h2 key={i} className="mt-2 mb-1 text-lg font-bold text-white">{line.replace('## ', '')}</h2>;
    }
    if (line.startsWith('# ')) {
      return <h1 key={i} className="mt-2 mb-1 text-xl font-bold text-white">{line.replace('# ', '')}</h1>;
    }

    // Bullet points
    if (line.trimStart().startsWith('• ')) {
      const text = line.trimStart().replace('• ', '');
      return <div key={i} className="flex items-start gap-2 py-0.5">
        <span className="mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full bg-accent-400" />
        <span>{renderInline(text)}</span>
      </div>;
    }

    // Blockquotes
    if (line.trimStart().startsWith('> ')) {
      return <div key={i} className="my-1 rounded-lg border-l-2 border-accent-500/40 bg-white/[0.03] px-3 py-1.5 text-sm italic text-white/60">
        {renderInline(line.trimStart().replace('> ', ''))}
      </div>;
    }

    // Empty line
    if (line.trim() === '') {
      return <div key={i} className="h-1.5" />;
    }

    // Normal text
    return <p key={i} className="py-0.5">{renderInline(line)}</p>;
  });
}

function renderInline(text: string): React.ReactNode {
  // Bold: **text**
  const boldParts = text.split(/(\*\*[^*]+\*\*)/g);
  return boldParts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}
