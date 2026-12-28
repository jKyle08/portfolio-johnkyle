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
  AlertCircle,
  Maximize2,
  Trash2,
} from 'lucide-react';
import { assistantConfig } from '@/data/assistantConfig';
import { useAssistant } from '@/hooks/useAssistant';
import { JKOrb } from '@/components/assistant/JKOrb';
import { Button, buttonClasses } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const PREVIEW_STARTERS = [
  'Tell me about his experience.',
  'What enterprise systems has he developed?',
  'What technologies does John Kyle work with?',
  'How can I contact him?',
];

export function JKHomePreview() {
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
  const inputRef = useRef<HTMLInputElement | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const shouldAutoScrollRef = useRef(true);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    shouldAutoScrollRef.current = distanceFromBottom < 48;
  };

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el && shouldAutoScrollRef.current) {
      el.scrollTo({ top: el.scrollHeight, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [messages, isThinking, prefersReduced]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed || isThinking) return;
    setTextInput('');
    shouldAutoScrollRef.current = true;
    void handleAsk(trimmed);
  };

  const recentMessages = messages.slice(-6);
  const hasError = Boolean(errorMessage || voiceError);

  return (
    <div className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[var(--shadow-elevated)]">
      {/* Ambient top glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-[radial-gradient(ellipse_50%_60%_at_25%_0%,var(--accent-glow),transparent_75%)]"
      />

      <div className="relative grid lg:grid-cols-12">
        {/* Left: Voice Visualizer & Controls */}
        <div className="flex flex-col items-center justify-between border-b border-[var(--border-subtle)] p-6 sm:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
          <div className="flex w-full items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--nested)] px-3 py-1 text-[11px] font-mono tracking-[0.12em]">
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
                  (isListening || isSpeaking) && 'animate-pulse'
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

            {ttsSupported && (
              <button
                type="button"
                onClick={toggleVoiceReplies}
                aria-label={voiceRepliesEnabled ? 'Mute spoken replies' : 'Enable spoken replies'}
                title={voiceRepliesEnabled ? 'Spoken replies on' : 'Spoken replies muted'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                {voiceRepliesEnabled ? (
                  <Volume2 className="h-4 w-4 text-[var(--accent)]" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </button>
            )}
          </div>

          {/* Interactive Orb */}
          <div className="my-6 flex flex-col items-center text-center">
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
                      ? 'Talk to JK using voice'
                      : 'Focus text input to ask JK'
              }
              className="rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              <JKOrb state={visualState} size="lg" />
            </button>

            <div className="mt-4 min-h-[1.25rem] flex items-center justify-center">
              {isListening ? (
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                    <span
                      key={i}
                      className="w-1 rounded-full bg-[var(--accent)] animate-jko-wave"
                      style={{
                        height: i % 2 === 0 ? '13px' : '19px',
                        animationDelay: `${i * 80}ms`,
                        animationDuration: '0.8s',
                      }}
                    />
                  ))}
                </div>
              ) : isThinking ? (
                <p className="font-mono text-xs tracking-wider text-[var(--accent)]">
                  Processing your question...
                </p>
              ) : isSpeaking ? (
                <p className="font-mono text-xs tracking-wider text-[var(--accent)]">
                  JK is speaking...
                </p>
              ) : (
                <p className="text-xs text-[var(--text-muted)] max-w-[16rem]">
                  {sttSupported
                    ? 'Tap the orb or Talk to JK to use voice, or type on the right.'
                    : 'Voice input is unavailable in this browser — text conversation is ready.'}
                </p>
              )}
            </div>
          </div>

          {/* Primary Voice Control & Full Page Link */}
          <div className="flex w-full flex-wrap items-center justify-center gap-2.5">
            {isListening ? (
              <Button variant="primary" size="md" onClick={stopListening} aria-label="Stop listening">
                <MicOff className="h-4 w-4" />
                Stop Listening
              </Button>
            ) : isSpeaking ? (
              <Button variant="primary" size="md" onClick={stopSpeaking} aria-label="Stop speaking">
                <Square className="h-3.5 w-3.5 fill-current" />
                Stop Speaking
              </Button>
            ) : (
              <Button
                variant="primary"
                size="md"
                onClick={() => handlePrimaryVoiceAction(() => inputRef.current?.focus())}
                disabled={isThinking}
                aria-label={sttSupported ? 'Talk to JK with microphone' : 'Ask JK by typing'}
              >
                <Mic className="h-4 w-4" />
                {sttSupported ? 'Talk to JK' : 'Ask JK'}
              </Button>
            )}

            <Link to="/ai" className={buttonClasses('outline', 'md')}>
              <Maximize2 className="h-3.5 w-3.5" />
              Full AI Workspace
            </Link>
          </div>
        </div>

        {/* Right: Live Conversation Preview & Text Composer */}
        <div className="flex flex-col p-6 sm:p-8 lg:col-span-7">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent)]">
                {assistantConfig.designation}
              </p>
              <p className="text-xs text-[var(--text-muted)]">
                Grounded in verified JKO Tech portfolio data
              </p>
            </div>
            {messages.length > 0 && (
              <button
                type="button"
                onClick={clearSession}
                aria-label="Clear conversation"
                className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs text-[var(--text-muted)] hover:bg-[var(--nested)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
            )}
          </div>

          {/* Error / Permission Denied Notice */}
          {hasError && (
            <div
              role="alert"
              className={cn(
                'mt-4 flex flex-col gap-2.5 rounded-xl border p-3.5 text-xs sm:flex-row sm:items-center sm:justify-between',
                permissionDenied
                  ? 'border-amber-500/35 bg-amber-500/10 text-[var(--text-primary)]'
                  : 'border-rose-500/35 bg-rose-500/10 text-[var(--text-primary)]'
              )}
            >
              <div className="flex items-start gap-2">
                <AlertCircle
                  className={cn(
                    'h-4 w-4 shrink-0 mt-0.5',
                    permissionDenied ? 'text-amber-500' : 'text-rose-500'
                  )}
                />
                <span>{errorMessage || voiceError}</span>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {lastQuery && errorMessage && (
                  <Button variant="outline" size="sm" onClick={() => void handleRetry()}>
                    <RotateCcw className="h-3 w-3" />
                    Retry
                  </Button>
                )}
                <Button variant="secondary" size="sm" onClick={clearError}>
                  Dismiss
                </Button>
              </div>
            </div>
          )}

          {/* Conversation Feed */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            aria-live="polite"
            className="mt-4 flex-1 space-y-3 overflow-y-auto max-h-72 min-h-[11rem] pr-1"
          >
            {recentMessages.length === 0 ? (
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mb-1.5">
                  {assistantConfig.displayName}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-primary)]">
                  {assistantConfig.greeting}
                </p>
              </div>
            ) : (
              recentMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    'rounded-xl border p-3.5 text-sm',
                    msg.role === 'user'
                      ? 'ml-6 border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                      : 'mr-2 border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-primary)]'
                  )}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span
                      className={cn(
                        'font-mono text-[10px] uppercase tracking-[0.14em]',
                        msg.role === 'user' ? 'text-[var(--text-secondary)]' : 'text-[var(--accent)]'
                      )}
                    >
                      {msg.role === 'user' ? 'You' : assistantConfig.name}
                    </span>
                    <span className="font-mono text-[10px] text-[var(--text-muted)]">
                      {msg.timestamp}
                    </span>
                  </div>
                  <p className="leading-relaxed whitespace-pre-line">{msg.content}</p>
                  {msg.role === 'assistant' && msg.actions && msg.actions.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-1.5 pt-2.5 border-t border-[var(--border-subtle)]">
                      {msg.actions.map((action) => (
                        <button
                          key={action.id}
                          type="button"
                          onClick={() => navigate(action.route)}
                          className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-border)] bg-[var(--surface)] px-2.5 py-1 text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors cursor-pointer"
                        >
                          {action.label}
                          <ArrowUpRight className="h-3 w-3" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))
            )}

            {isThinking && (
              <div className="mr-6 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-3.5">
                <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                  JK is thinking
                </p>
                <div className="space-y-2 animate-pulse">
                  <div className="h-3 w-3/4 rounded bg-[var(--elevated)]" />
                  <div className="h-3 w-1/2 rounded bg-[var(--elevated)]" />
                </div>
              </div>
            )}
          </div>

          {/* Conversation Starters */}
          <div className="mt-4 pt-3 border-t border-[var(--border-subtle)]">
            <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
              Suggested Prompts
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PREVIEW_STARTERS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  disabled={isThinking}
                  onClick={() => {
                    shouldAutoScrollRef.current = true;
                    void handleAsk(prompt);
                  }}
                  className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-2.5 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors disabled:opacity-50 cursor-pointer text-left"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Text Composer */}
          <form onSubmit={handleSubmit} className="mt-4">
            <div className="flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--nested)] px-3 py-1.5 focus-within:border-[var(--accent)] transition-colors">
              <input
                ref={inputRef}
                type="text"
                value={textInput}
                maxLength={assistantConfig.maxMessageLength}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Ask JK about projects, tech stack, or experience..."
                aria-label="Type a question for JK"
                className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <Button
                type="submit"
                size="sm"
                disabled={!textInput.trim() || isThinking}
                aria-label="Send message to JK"
              >
                <Send className="h-3.5 w-3.5" />
                Send
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
