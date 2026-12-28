import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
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
import { Button } from '@/components/ui/Button';
import { MOTION_DURATION, MOTION_EASE } from '@/components/motion/motionTokens';
import { cn } from '@/lib/utils';

const HERO_SUGGESTED_QUESTIONS = [
  'Tell me about his professional experience.',
  'What enterprise systems has he contributed to?',
];

const WAVE_HEIGHTS = [10, 18, 26, 16, 30, 16, 26, 18, 10];

export function JKVoiceHero() {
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
  const feedRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = feedRef.current;
    if (el) {
      el.scrollTo({ top: el.scrollHeight, behavior: prefersReduced ? 'auto' : 'smooth' });
    }
  }, [messages, isThinking, prefersReduced]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = textInput.trim();
    if (!trimmed || isThinking) return;
    setTextInput('');
    void handleAsk(trimmed);
  };

  const hasError = Boolean(errorMessage || voiceError);
  const latestExchange = messages.slice(-2);

  const stateCaption = isListening
    ? 'Listening — speak your question...'
    : isThinking
      ? 'Processing your request...'
      : isSpeaking
        ? 'JK is speaking — tap Stop to interrupt'
        : permissionDenied
          ? 'Microphone access blocked — text input is ready below'
          : visualState === 'disconnected'
            ? 'Offline — reconnect or continue browsing the portfolio'
            : visualState === 'error'
              ? 'Request interrupted — retry or type another question'
              : visualState === 'muted'
                ? 'Voice replies muted — tap speaker to enable audio output'
                : sttSupported
                  ? 'Tap the orb or microphone to speak, or type below'
                  : 'Voice input is unavailable in this browser — text chat is ready';

  return (
    <motion.div
      initial={{
        opacity: prefersReduced ? 1 : 0,
        y: prefersReduced ? 0 : 18,
        scale: prefersReduced ? 1 : 0.985,
      }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: MOTION_DURATION.section, delay: 0.12, ease: MOTION_EASE.out }}
      className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[var(--shadow-elevated)]"
      aria-label="JK AI Voice Assistant"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 jko-bg-grid opacity-45"
      />

      {/* State-reactive ambient radial lighting */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 -top-10 h-60 transition-opacity duration-500',
          visualState === 'error'
            ? 'bg-[radial-gradient(ellipse_60%_65%_at_50%_15%,rgba(244,63,94,0.16),transparent_72%)] opacity-100'
            : visualState === 'permission-denied'
              ? 'bg-[radial-gradient(ellipse_60%_65%_at_50%_15%,rgba(245,158,11,0.16),transparent_72%)] opacity-100'
              : isListening || isSpeaking
                ? 'bg-[radial-gradient(ellipse_65%_70%_at_50%_15%,var(--accent-glow),transparent_70%)] opacity-100'
                : visualState === 'muted' || visualState === 'disconnected'
                  ? 'bg-[radial-gradient(ellipse_55%_60%_at_50%_15%,var(--accent-glow),transparent_70%)] opacity-35'
                  : 'bg-[radial-gradient(ellipse_60%_65%_at_50%_15%,var(--accent-glow),transparent_72%)] opacity-75'
        )}
      />

      <div className="relative flex flex-col p-4 sm:p-5">
        {/* Top Console Header */}
        <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border-subtle)]">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-semibold tracking-tight text-[var(--text-primary)]">
                {assistantConfig.displayName}
              </span>
              <span className="hidden sm:inline font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                // VOICE &amp; TEXT
              </span>
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)] truncate">
              {assistantConfig.designation}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {/* Live Status Indicator */}
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--nested)] px-2.5 py-1 text-[10px] font-mono tracking-[0.12em]">
              <span
                className={cn(
                  'h-1.5 w-1.5 rounded-full',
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

            <Link
              to="/ai"
              aria-label="Open full JK AI workspace"
              title="Open full JK AI workspace"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--accent)] transition-colors"
            >
              <Maximize2 className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        {/* Central Voice Orb & Audio Waveform Stage */}
        <div className="flex flex-col items-center py-3 text-center">
          <button
            type="button"
            onClick={() => handlePrimaryVoiceAction(() => inputRef.current?.focus())}
            disabled={isThinking}
            aria-label={
              isListening
                ? 'Stop listening'
                : isSpeaking
                  ? 'Stop JK from speaking'
                  : sttSupported
                    ? 'Talk to JK using voice'
                    : 'Focus text input to ask JK'
            }
            className="group relative rounded-full p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98] disabled:cursor-wait"
          >
            <JKOrb state={visualState} size="lg" />
          </button>

          {/* Precision Audio Waveform Visualizer */}
          <div
            aria-hidden="true"
            className="mt-2.5 flex h-6 items-center justify-center gap-1.5"
          >
            {WAVE_HEIGHTS.map((height, idx) => {
              const isActiveAudio = isListening || isSpeaking;
              return (
                <span
                  key={idx}
                  className={cn(
                    'w-1 rounded-full transition-all duration-300',
                    visualState === 'error'
                      ? 'bg-rose-500/60'
                      : visualState === 'permission-denied'
                        ? 'bg-amber-500/60'
                        : visualState === 'muted' || visualState === 'disconnected'
                          ? 'bg-[var(--text-muted)]/35'
                          : isActiveAudio
                            ? 'bg-[var(--accent)] animate-jko-wave'
                            : isThinking
                              ? 'bg-[var(--accent)]/70 animate-pulse'
                              : 'bg-[var(--accent)]/35'
                  )}
                  style={{
                    height: isActiveAudio
                      ? `${height}px`
                      : isThinking
                        ? `${Math.max(8, Math.round(height * 0.55))}px`
                        : `${Math.max(5, Math.round(height * 0.28))}px`,
                    animationDelay: `${idx * 75}ms`,
                    animationDuration: isListening ? '0.78s' : '1.05s',
                  }}
                />
              );
            })}
          </div>

          <p className="mt-2 text-xs text-[var(--text-secondary)] max-w-xs">
            {stateCaption}
          </p>

          {/* Primary Voice Action Controls */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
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
                disabled={isThinking}
                onClick={() => handlePrimaryVoiceAction(() => inputRef.current?.focus())}
                aria-label={sttSupported ? 'Talk to JK with microphone' : 'Ask JK by typing'}
              >
                <Mic className="h-4 w-4" />
                {sttSupported ? 'Talk to JK' : 'Ask JK'}
              </Button>
            )}

            {ttsSupported && (
              <Button
                variant="secondary"
                size="md"
                onClick={toggleVoiceReplies}
                aria-pressed={voiceRepliesEnabled}
                aria-label={voiceRepliesEnabled ? 'Mute voice output' : 'Enable voice output'}
              >
                {voiceRepliesEnabled ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[var(--accent)]" />
                    <span>Voice On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5" />
                    <span>Muted</span>
                  </>
                )}
              </Button>
            )}

            {messages.length > 0 && (
              <Button
                variant="ghost"
                size="md"
                onClick={clearSession}
                aria-label="Clear conversation"
              >
                <Trash2 className="h-3.5 w-3.5" />
                <span className="sr-only sm:not-sr-only">Clear</span>
              </Button>
            )}
          </div>
        </div>

        {/* Error / Microphone Permission Banner */}
        {hasError && (
          <div
            role="alert"
            className={cn(
              'mb-3 flex flex-col gap-2 rounded-xl border p-3 text-xs sm:flex-row sm:items-center sm:justify-between',
              permissionDenied
                ? 'border-amber-500/35 bg-amber-500/10 text-[var(--text-primary)]'
                : 'border-rose-500/35 bg-rose-500/10 text-[var(--text-primary)]'
            )}
          >
            <div className="flex items-start gap-2">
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
            <div className="flex items-center gap-1.5 shrink-0">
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

        {/* Live Transcript & Assistant Response Preview */}
        <div
          ref={feedRef}
          aria-live="polite"
          className="space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)]/90 p-3.5 max-h-48 overflow-y-auto"
        >
          {latestExchange.length === 0 ? (
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mb-1">
                {assistantConfig.displayName} · Ready
              </p>
              <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                {assistantConfig.greeting}
              </p>
            </div>
          ) : (
            latestExchange.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  'rounded-lg border p-2.5 text-xs sm:text-sm',
                  msg.role === 'user'
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] bg-[var(--surface)]/80 text-[var(--text-primary)]'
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
                  <div className="mt-2.5 flex flex-wrap gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                    {msg.actions.map((action) => (
                      <button
                        key={action.id}
                        type="button"
                        onClick={() => navigate(action.route)}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--accent-border)] bg-[var(--nested)] px-2 py-0.5 text-[11px] font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors cursor-pointer"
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
            <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--surface)]/80 p-2.5">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)] mb-1.5">
                JK · Processing
              </p>
              <div className="space-y-1.5 animate-pulse motion-reduce:animate-none">
                <div className="h-2.5 w-3/4 rounded bg-[var(--elevated)]" />
                <div className="h-2.5 w-1/2 rounded bg-[var(--elevated)]" />
              </div>
            </div>
          )}
        </div>

        {/* Suggested Prompts (Quick Starters) */}
        {messages.length === 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {HERO_SUGGESTED_QUESTIONS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isThinking}
                onClick={() => void handleAsk(prompt)}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors disabled:opacity-50 cursor-pointer text-left"
              >
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Text Interaction Alternative */}
        <form onSubmit={handleSubmit} className="mt-3">
          <div className="flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--nested)] px-3 py-1.5 focus-within:border-[var(--accent)] transition-colors">
            <input
              ref={inputRef}
              type="text"
              value={textInput}
              maxLength={assistantConfig.maxMessageLength}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Or type a question for JK..."
              aria-label="Type a question for JK"
              className="min-w-0 flex-1 bg-transparent py-1 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <Button
              type="submit"
              size="sm"
              disabled={!textInput.trim() || isThinking}
              aria-label="Send message to JK"
            >
              <Send className="h-3.5 w-3.5" />
              <span>Send</span>
            </Button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
