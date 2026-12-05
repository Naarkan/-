import React, { useEffect, useRef, useState } from 'react';
import { MessageCircle, RotateCcw, Send, X } from 'lucide-react';
import { LanguageCode } from '../types/cms';
import { TranslationDict } from '../data/translations';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface ChatbotWidgetProps {
  t: TranslationDict;
  language: LanguageCode;
  hidden?: boolean;
}

export const ChatbotWidget: React.FC<ChatbotWidgetProps> = ({
  t,
  language,
  hidden = false,
}) => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (open) {
      listEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [open, messages, loading, error]);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [open]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyPayload = messages.map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          language,
          history: historyPayload,
        }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (!res.ok || !data.reply) {
        setError(data.error || t.chatbot.errorGeneric);
        return;
      }

      const modelMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch {
      setError(t.chatbot.errorGeneric);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
    setInput('');
  };

  if (hidden && !open) {
    return null;
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={t.chatbot.openLabel}
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 bg-[#0F4C3A] hover:bg-[#0B3327] text-white px-4 py-3 rounded-xl shadow-lg border border-[#D4A853]/35 transition-colors"
        >
          <MessageCircle className="w-5 h-5 text-[#D4A853]" />
          <span className="text-sm font-semibold tracking-wide">{t.chatbot.openLabel}</span>
        </button>
      )}

      {open && (
        <section
          aria-label={t.chatbot.title}
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[400px] h-[min(560px,calc(100vh-5rem))] z-50 bg-[#FAFAF7] border border-[#0F4C3A]/20 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="bg-[#0F4C3A] text-white px-4 py-3.5 flex items-center justify-between gap-3 border-b border-white/10">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#D4A853] shrink-0" />
                <h2 className="font-editorial text-lg font-semibold text-white leading-tight truncate">
                  {t.chatbot.title}
                </h2>
              </div>
              <p className="text-xs text-white/75 truncate mt-0.5">{t.chatbot.subtitle}</p>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleClear}
                  title={t.chatbot.clearChat}
                  aria-label={t.chatbot.clearChat}
                  className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                title={t.chatbot.closeLabel}
                aria-label={t.chatbot.closeLabel}
                className="p-2 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 bg-[#FAFAF7]">
            <div className="bg-white border border-[#11221B]/10 text-[#11221B] rounded-xl rounded-bl-sm px-3.5 py-2.5 text-sm leading-relaxed">
              {t.chatbot.greeting}
            </div>

            {messages.length === 0 && (
              <div className="space-y-2 pt-1">
                {t.chatbot.quickQuestions.map((question, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => void sendMessage(question)}
                    disabled={loading}
                    className="w-full text-left text-xs leading-snug px-3 py-2.5 rounded-xl border border-[#0F4C3A]/15 bg-white hover:border-[#0F4C3A]/45 hover:bg-[#F2F4F0] text-[#11221B] transition-colors disabled:opacity-50"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={
                    msg.role === 'user'
                      ? 'bg-[#0F4C3A] text-white rounded-xl rounded-br-sm px-3.5 py-2.5 text-sm leading-relaxed max-w-[85%] whitespace-pre-wrap'
                      : 'bg-white border border-[#11221B]/10 text-[#11221B] rounded-xl rounded-bl-sm px-3.5 py-2.5 text-sm leading-relaxed max-w-[88%] whitespace-pre-wrap'
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border border-[#11221B]/10 text-[#11221B]/70 rounded-xl rounded-bl-sm px-3.5 py-2 text-xs">
                  {t.chatbot.sending}
                </div>
              </div>
            )}

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-800 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed">
                {error}
              </div>
            )}

            <div ref={listEndRef} />
          </div>

          {/* Input */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#11221B]/10 flex items-end gap-2"
          >
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.chatbot.placeholder}
              disabled={loading}
              maxLength={2000}
              className="flex-1 resize-none rounded-xl border border-[#11221B]/15 bg-[#FAFAF7] px-3 py-2.5 text-sm text-[#11221B] placeholder:text-[#11221B]/45 focus:outline-none focus:border-[#0F4C3A] max-h-28"
            />
            <button
              type="submit"
              disabled={!input.trim() || loading}
              aria-label={t.chatbot.send}
              className="shrink-0 inline-flex items-center justify-center bg-[#0F4C3A] hover:bg-[#0B3327] disabled:opacity-40 text-white p-2.5 rounded-xl transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}
    </>
  );
};
