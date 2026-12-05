import { useEffect, useRef, useState, type FormEvent } from 'react';
import { MessageCircle, Send, Sparkles, X } from 'lucide-react';
import { COMPANY_CONFIG, type Lang } from '../config/asylTourConfig';
import type { TranslationBundle } from '../data/translations';
import { getLocalKnowledgeReply } from '../utils/localAssistant';
import { BrandLogo } from './BrandLogo';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  source?: 'gemini' | 'local';
  notice?: string;
}

interface AiAssistantWidgetProps {
  lang: Lang;
  t: TranslationBundle;
  isOpen: boolean;
  onToggle: (open: boolean) => void;
  onOpenBookingFromChat: () => void;
}

export function AiAssistantWidget({
  lang,
  t,
  isOpen,
  onToggle,
  onOpenBookingFromChat,
}: AiAssistantWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'welcome', role: 'model', text: t.aiChat.welcomeMsg, source: 'local' },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) => (m.id === 'welcome' ? { ...m, text: t.aiChat.welcomeMsg } : m)),
    );
  }, [t.aiChat.welcomeMsg]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isLoading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg]
      .filter((m) => m.id !== 'welcome')
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          lang,
          history: nextHistory.slice(0, -1),
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        reply?: string;
        error?: string;
      };

      if (response.ok && data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: data.reply as string,
            source: 'gemini',
          },
        ]);
      } else {
        const localText = getLocalKnowledgeReply(trimmed, lang);
        setMessages((prev) => [
          ...prev,
          {
            id: `m-${Date.now()}`,
            role: 'model',
            text: localText,
            source: 'local',
            notice: data.error || `HTTP ${response.status}`,
          },
        ]);
      }
    } catch (err) {
      const localText = getLocalKnowledgeReply(trimmed, lang);
      const errMsg = err instanceof Error ? err.message : 'Network error';
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: localText,
          source: 'local',
          notice: errMsg,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end">
      {/* Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={t.aiChat.headerTitle}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[410px] h-[540px] max-h-[75vh] bg-white border border-slate-200 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header with Company Logo Avatar */}
          <div className="bg-slate-900 text-white px-4 py-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <BrandLogo sizeClass="w-10 h-10" />
              <div className="min-w-0">
                <div className="text-sm font-bold truncate flex items-center gap-2">
                  <span>{t.aiChat.headerTitle}</span>
                  <span className="text-[11px] font-medium text-cyan-300">
                    · {t.aiChat.statusOnline}
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 truncate">{t.aiChat.headerSubtitle}</div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onToggle(false)}
              aria-label={t.reels.close}
              className="w-8 h-8 rounded-lg hover:bg-slate-800 inline-flex items-center justify-center text-slate-300 cursor-pointer shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-slate-50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className="flex items-end gap-2 max-w-[92%]">
                  {msg.role === 'model' && (
                    <BrandLogo sizeClass="w-7 h-7" />
                  )}
                  <div
                    className={`rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-cyan-800 text-white rounded-br-sm'
                        : 'bg-white border border-slate-200 text-slate-800 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>

                {msg.role === 'model' && msg.id !== 'welcome' && (
                  <div className="mt-1 pl-9 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500">
                    {msg.source === 'gemini' ? (
                      <span className="inline-flex items-center gap-1 font-medium text-cyan-800">
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        {t.aiChat.geminiBadge}
                      </span>
                    ) : (
                      <span className="font-medium text-amber-800">
                        {t.aiChat.localBadge}
                        {msg.notice ? ` (${msg.notice})` : ''}
                      </span>
                    )}
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2">
                <BrandLogo sizeClass="w-7 h-7" />
                <div className="bg-white border border-slate-200 rounded-2xl px-3.5 py-2.5 text-xs text-slate-500">
                  {t.aiChat.thinking}
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Chips + Booking Bar */}
          <div className="bg-white border-t border-slate-200 px-3 pt-2.5 pb-1.5 space-y-2">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {t.aiChat.quickChips.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => void sendMessage(chip)}
                  className="px-2.5 py-1 text-xs font-medium text-cyan-900 bg-cyan-50 hover:bg-cyan-100 border border-cyan-200 rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 text-[11px] pb-1">
              <button
                type="button"
                onClick={onOpenBookingFromChat}
                className="font-semibold text-cyan-800 hover:underline cursor-pointer"
              >
                {t.aiChat.bookFromChat}
              </button>
              <a
                href={COMPANY_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-slate-600 hover:text-slate-900"
              >
                <MessageCircle className="w-3 h-3 text-cyan-700" aria-hidden="true" />
                <span>{t.aiChat.openWhatsapp}</span>
              </a>
            </div>
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleFormSubmit}
            className="bg-white border-t border-slate-200 p-2.5 flex items-center gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t.aiChat.inputPlaceholder}
              className="flex-1 h-10 px-3 text-sm bg-slate-50 border border-slate-300 rounded-xl text-slate-900 focus:outline-none focus:border-cyan-700"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              aria-label={t.aiChat.sendBtn}
              className="w-10 h-10 rounded-xl bg-cyan-800 hover:bg-cyan-900 disabled:opacity-40 text-white inline-flex items-center justify-center cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button with Brand Logo */}
      <button
        type="button"
        onClick={() => onToggle(!isOpen)}
        className="inline-flex items-center gap-2.5 pl-2.5 pr-4 py-2 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white shadow-lg border border-slate-700 transition-transform active:scale-[0.98] cursor-pointer"
      >
        <BrandLogo sizeClass="w-8 h-8" />
        <span className="text-sm font-semibold whitespace-nowrap">{t.aiChat.floatingTitle}</span>
        <span className="text-xs font-medium text-cyan-300 border-l border-slate-700 pl-2 whitespace-nowrap">
          {t.aiChat.statusOnline}
        </span>
      </button>
    </div>
  );
}
