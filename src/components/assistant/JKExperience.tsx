import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'framer-motion';
import {
  Mic,
  MicOff,
  Square,
  Volume2,
  VolumeX,
  Send,
  ArrowUpRight,
  RotateCcw,
  Trash2,
  AlertCircle,
  Sparkles,
  FolderKanban,
  Briefcase,
  Mail,
  FileText,
  Calendar,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { assistantConfig } from '@/data/assistantConfig';
import { useAssistant } from '@/hooks/useAssistant';
import { JKOrb } from '@/components/assistant/JKOrb';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

interface JKExperienceProps {
  variant?: 'section' | 'page';
  initialPrompt?: string | null;
}

const PORTFOLIO_SHORTCUTS = [
  { label: 'Featured Projects', to: '/projects', icon: FolderKanban },
  { label: 'Career Timeline', to: '/experience', icon: Briefcase },
  { label: 'Resume / CV', to: '/resume', icon: FileText },
  { label: 'Book a Consultation', to: '/book', icon: Calendar },
  { label: 'Contact & Inquiry', to: '/contact', icon: Mail },
];

export function JKExperience({ initialPrompt }: JKExperienceProps) {
  const navigate = useNavigate();
  const prefersReduced = useReducedMotion();
  const {
    messages,
    isThinking,
    errorMessage,
    lastQuery,
    visualState,
    statusLabel,
    sttSupported,
    ttsSupported,
    isListening,
    isSpeaking,
    voiceRepliesEnabled,
    voiceError,
    permissionDenied,
    toggleVoiceReplies,
    stopListening,
    stopSpeaking,
    handleAsk,
    handleRetry,
    handlePrimaryVoiceAction,
    clearError,
    clearSession,
  } = useAssistant();

  const [textInput, setTextInput] = useState('');
  const [mobilePanelOpen, setMobilePanelOpen] = useState(false);

  const inputRef = useRef<HTMLInputElement | null>(null);
  const feedRef = useRef<HTMLDivElement | null>(null);
  const shouldAutoScrollRef = useRef(true);
  const initialPromptHandledRef = useRef<string | null>(null);

  useEffect(() => {
    if (initialPrompt && initialPrompt !== initialPromptHandledRef.current) {
      initialPromptHandledRef.current = initialPrompt;
      shouldAutoScrollRef.current = true;
      void handleAsk(initialPrompt);
    }
  }, [initialPrompt, handleAsk]);

  const handleFeedScroll = () => {
    const el = feedRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    shouldAutoScrollRef.current = distanceFromBottom < 56;
  };

  useEffect(() => {
    const el = feedRef.current;
    if (el && shouldAutoScrollRef.current) {
      el.scrollTo({ top: el.scrollHeight, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [messages, isThinking, prefersReduced]);

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed || isThinking) return;
    setTextInput('');
    shouldAutoScrollRef.current = true;
    void handleAsk(trimmed);
  };

  const hasError = Boolean(errorMessage || voiceError);

  return (
    <div className="grid gap-6 lg:grid-cols-12 items-start">
      {/* Left / Top Column: Voice Interaction Studio Panel */}
      <aside className="lg:col-span-4 space-y-5">
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-6 shadow-[var(--shadow-card)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_60%_60%_at_50%_0%,var(--accent-glow),transparent_75%)]"
          />

          <div className="relative flex flex-col items-center text-center">
            {/* Live Status Pill */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--nested)] px-3.5 py-1 text-[11px] font-mono tracking-[0.14em]">
              <span
                className={cn(
                  'h-2 w-2 rounded-full',
                  visualState === 'error'
                    ? 'bg-rose-500'
                    : visualState === 'permission-denied'
                      ? 'bg-amber-500'
                      : visualState === 'disconnected' || visualState === 'muted'
                        ? 'bg-[var(--text-muted)]'
                        : 'bg-[var(--accent)]',
                  (isListening || isSpeaking || isThinking) && 'animate-pulse motion-reduce:animate-none'
                )}
              />
              <span
                role="status"
                aria-live="polite"
                className={cn(
                  visualState === 'error'
                    ? 'text-rose-600 dark:text-rose-400'
                    : visualState === 'permission-denied'
                      ? 'text-amber-600 dark:text-amber-400'
                      : visualState === 'disconnected' || visualState === 'muted'
                        ? 'text-[var(--text-muted)]'
                        : 'text-[var(--accent)]'
                )}
              >
                {statusLabel}
              </span>
            </div>

            {/* Large State-Driven Orb */}
            <div className="my-6 flex flex-col items-center">
              <button
                type="button"
                disabled={isThinking}
                onClick={() => handlePrimaryVoiceAction(() => inputRef.current?.focus())}
                aria-label={
                  isListening
                    ? 'Stop listening'
                    : isSpeaking
                      ? 'Stop JK from speaking'
                      : sttSupported
                        ? 'Talk to JK using microphone'
                        : 'Type a question for JK'
                }
                className="rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.98] disabled:cursor-wait"
              >
                <JKOrb state={visualState} size="xl" />
              </button>

              {/* State Feedback Line */}
              <div className="mt-4 min-h-[1.5rem] flex items-center justify-center">
                {isListening || isSpeaking ? (
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                      <span
                        key={i}
                        className="w-1 rounded-full bg-[var(--accent)] animate-jko-wave"
                        style={{
                          height: i % 2 === 0 ? '14px' : '22px',
                          animationDelay: `${i * 80}ms`,
                          animationDuration: isListening ? '0.8s' : '1.05s',
                        }}
                      />
                    ))}
                  </div>
                ) : isThinking ? (
                  <p className="font-mono text-xs tracking-wider text-[var(--accent)]">
                    Processing your question...
                  </p>
                ) : permissionDenied ? (
                  <p className="text-xs text-amber-600 dark:text-amber-400">
                    Microphone access blocked — text chat is active.
                  </p>
                ) : visualState === 'error' ? (
                  <p className="text-xs text-rose-600 dark:text-rose-400">
                    Request interrupted — retry or type another question.
                  </p>
                ) : visualState === 'disconnected' ? (
                  <p className="text-xs text-[var(--text-muted)]">
                    Offline — reconnect or continue browsing the portfolio.
                  </p>
                ) : visualState === 'muted' ? (
                  <p className="text-xs text-[var(--text-muted)]">
                    Voice replies muted — tap Voice On to enable audio output.
                  </p>
                ) : (
                  <p className="text-xs text-[var(--text-muted)]">
                    {sttSupported
                      ? 'Click Talk to JK to speak, or type in the workspace.'
                      : 'Voice input is unavailable in this browser. Text chat is ready.'}
                  </p>
                )}
              </div>
            </div>

            {/* Voice Action Buttons */}
            <div className="flex w-full flex-wrap items-center justify-center gap-2.5">
              {isListening ? (
                <Button variant="primary" size="md" onClick={stopListening} className="flex-1 min-w-[9rem]">
                  <MicOff className="h-4 w-4" />
                  Stop Listening
                </Button>
              ) : isSpeaking ? (
                <Button variant="primary" size="md" onClick={stopSpeaking} className="flex-1 min-w-[9rem]">
                  <Square className="h-3.5 w-3.5 fill-current" />
                  Stop Speaking
                </Button>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  disabled={isThinking}
                  onClick={() => handlePrimaryVoiceAction(() => inputRef.current?.focus())}
                  className="flex-1 min-w-[9rem]"
                >
                  <Mic className="h-4 w-4" />
                  {sttSupported ? 'Talk to JK' : 'Type Question'}
                </Button>
              )}

              {ttsSupported && (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={toggleVoiceReplies}
                  aria-pressed={voiceRepliesEnabled}
                  aria-label={voiceRepliesEnabled ? 'Mute spoken replies' : 'Unmute spoken replies'}
                  title={voiceRepliesEnabled ? 'Spoken replies on' : 'Spoken replies muted'}
                >
                  {voiceRepliesEnabled ? (
                    <>
                      <Volume2 className="h-4 w-4 text-[var(--accent)]" />
                      <span>Voice On</span>
                    </>
                  ) : (
                    <>
                      <VolumeX className="h-4 w-4" />
                      <span>Muted</span>
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Contextual Panel (Collapsible on mobile, always visible on lg+) */}
        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] p-5 shadow-[var(--shadow-card)]">
          <button
            type="button"
            onClick={() => setMobilePanelOpen((p) => !p)}
            aria-expanded={mobilePanelOpen}
            aria-controls="jk-topics-panel"
            className="flex w-full items-center justify-between text-left lg:hidden cursor-pointer"
          >
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Suggested Topics &amp; Shortcuts
            </span>
            <span className="text-[var(--text-muted)]">
              {mobilePanelOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </span>
          </button>

          <div className="hidden lg:flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Suggested Topics &amp; Shortcuts</span>
          </div>

          <div id="jk-topics-panel" className={cn('mt-4 space-y-5', !mobilePanelOpen && 'hidden lg:block')}>
            <div className="space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Ask JK
              </p>
              <div className="flex flex-col gap-1.5">
                {assistantConfig.suggestedQuestions.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    disabled={isThinking}
                    onClick={() => {
                      shouldAutoScrollRef.current = true;
                      void handleAsk(prompt);
                    }}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] px-3 py-2 text-left text-xs text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors disabled:opacity-50 cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-4 border-t border-[var(--border-subtle)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                Portfolio Shortcuts
              </p>
              <div className="flex flex-col gap-1.5">
                {PORTFOLIO_SHORTCUTS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.to}
                      to={item.to}
                      className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] px-3 py-2 text-xs font-medium text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors"
                    >
                      <span className="inline-flex items-center gap-2">
                        <Icon className="h-3.5 w-3.5 text-[var(--accent)]" />
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Right Column: Main Conversation Workspace */}
      <div className="lg:col-span-8 flex flex-col rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[var(--shadow-card)] overflow-hidden min-h-[34rem] lg:h-[42rem]">
        {/* Workspace Header */}
        <div className="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--nested)]/60 px-5 py-4">
          <div className="min-w-0">
            <h2 className="text-sm font-semibold text-[var(--text-primary)]">
              {assistantConfig.displayName} Conversation
            </h2>
            <p className="text-xs text-[var(--text-muted)] truncate">
              {messages.length === 0
                ? 'Ready for voice or text questions'
                : `${Math.ceil(messages.length / 2)} exchange${Math.ceil(messages.length / 2) === 1 ? '' : 's'} in current session`}
            </p>
          </div>

          {messages.length > 0 && (
            <Button variant="ghost" size="sm" onClick={clearSession} aria-label="Start new conversation">
              <Trash2 className="h-3.5 w-3.5" />
              New Chat
            </Button>
          )}
        </div>

        {/* Error / Permission Banner */}
        {hasError && (
          <div
            role="alert"
            className={cn(
              'mx-5 mt-4 flex flex-col gap-2.5 rounded-xl border p-3.5 text-xs sm:flex-row sm:items-center sm:justify-between',
              permissionDenied
                ? 'border-amber-500/35 bg-amber-500/10 text-[var(--text-primary)]'
                : 'border-rose-500/35 bg-rose-500/10 text-[var(--text-primary)]'
            )}
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle
                aria-hidden="true"
                className={cn(
                  'h-4 w-4 shrink-0 mt-0.5',
                  permissionDenied
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-rose-600 dark:text-rose-400'
                )}
              />
              <span>{errorMessage || voiceError}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {lastQuery && errorMessage && (
                <Button variant="outline" size="sm" onClick={() => void handleRetry()}>
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry
                </Button>
              )}
              <Button variant="secondary" size="sm" onClick={clearError}>
                Dismiss
              </Button>
            </div>
          </div>
        )}

        {/* Scrollable Message History */}
        <div
          ref={feedRef}
          onScroll={handleFeedScroll}
          aria-live="polite"
          className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-4"
        >
          {/* Welcome Greeting */}
          <div className="max-w-[92%] rounded-2xl rounded-tl-md border border-[var(--border-subtle)] bg-[var(--nested)] p-4 sm:p-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mb-1.5">
              {assistantConfig.displayName} · System Ready
            </p>
            <p className="text-sm sm:text-[15px] leading-relaxed text-[var(--text-primary)]">
              {assistantConfig.greeting}
            </p>
          </div>

          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                'flex flex-col',
                msg.role === 'user' ? 'items-end' : 'items-start'
              )}
            >
              <div
                className={cn(
                  'max-w-[90%] rounded-2xl border p-4 sm:p-5',
                  msg.role === 'user'
                    ? 'rounded-tr-md border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'rounded-tl-md border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-primary)]'
                )}
              >
                <div className="flex items-center justify-between gap-4 mb-1.5">
                  <span
                    className={cn(
                      'font-mono text-[10px] uppercase tracking-[0.14em]',
                      msg.role === 'user' ? 'text-[var(--text-secondary)]' : 'text-[var(--accent)]'
                    )}
                  >
                    {msg.role === 'user' ? 'You' : assistantConfig.displayName}
                  </span>
                  <span className="font-mono text-[10px] text-[var(--text-muted)]">
                    {msg.timestamp}
                  </span>
                </div>

                <p className="text-sm sm:text-[15px] leading-relaxed whitespace-pre-line">
                  {msg.content}
                </p>

                {msg.role === 'assistant' && msg.actions && msg.actions.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[var(--border-subtle)]">
                    {msg.actions.map((action) => (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => navigate(action.route)}
                        className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-border)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors cursor-pointer"
                      >
                        {action.label}
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}

          {isThinking && (
            <div className="max-w-[78%] rounded-2xl rounded-tl-md border border-[var(--border-subtle)] bg-[var(--nested)] p-4 sm:p-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                {assistantConfig.displayName} · Processing
              </p>
              <div className="space-y-2 animate-pulse motion-reduce:animate-none">
                <div className="h-3.5 w-3/4 rounded bg-[var(--elevated)]" />
                <div className="h-3.5 w-1/2 rounded bg-[var(--elevated)]" />
              </div>
            </div>
          )}
        </div>

        {/* Bottom Text Composer */}
        <form
          onSubmit={handleTextSubmit}
          className="border-t border-[var(--border-subtle)] bg-[var(--nested)]/60 p-4 sm:p-5"
        >
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 focus-within:border-[var(--accent)] transition-colors">
            <input
              ref={inputRef}
              type="text"
              value={textInput}
              maxLength={assistantConfig.maxMessageLength}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Ask JK about John Kyle's experience, projects, tech stack, or services..."
              aria-label="Type a message to JK"
              className="min-w-0 flex-1 bg-transparent py-1 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <Button
              type="submit"
              size="sm"
              disabled={!textInput.trim() || isThinking}
              aria-label="Send message"
            >
              <Send className="h-3.5 w-3.5" />
              Send
            </Button>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-[var(--text-muted)]">
            <span>Press Enter to send · Voice activates only when clicked</span>
            <span>
              {textInput.length}/{assistantConfig.maxMessageLength}
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
