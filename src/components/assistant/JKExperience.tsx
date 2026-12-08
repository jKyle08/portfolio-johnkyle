import React, { useState, useRef, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mic,
  MicOff,
  Square,
  Volume2,
  VolumeX,
  Keyboard,
  Send,
  ChevronDown,
  ChevronUp,
  ArrowUpRight,
  RotateCcw,
  Trash2,
  AlertCircle,
} from 'lucide-react';
import { assistantConfig } from '@/data/assistantConfig';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import { sendAssistantMessage } from '@/services/assistantService';
import { JKOrb } from '@/components/assistant/JKOrb';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';
import type { AssistantMessage, AssistantVisualState } from '@/types/portfolio';

interface JKExperienceProps {
  variant?: 'section' | 'page';
  initialPrompt?: string | null;
}

export function JKExperience({ variant = 'section', initialPrompt }: JKExperienceProps) {
  const navigate = useNavigate();
  const isPage = variant === 'page';

  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastQuery, setLastQuery] = useState<string | null>(null);

  const [showTyping, setShowTyping] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [textInput, setTextInput] = useState('');

  const inputRef = useRef<HTMLInputElement | null>(null);
  const messagesRef = useRef<AssistantMessage[]>(messages);
  messagesRef.current = messages;
  const initialPromptHandledRef = useRef<string | null>(null);

  const handleAsk = useCallback(
    async (rawText: string) => {
      const text = rawText.trim();
      if (!text || isThinking) return;

      setErrorMessage(null);
      setLastQuery(text);
      setTextInput('');

      const userMsg: AssistantMessage = {
        id: `user-${Date.now()}`,
        role: 'user',
        content: text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      const nextHistory = [...messagesRef.current, userMsg];
      setMessages(nextHistory);
      setIsThinking(true);

      try {
        const result = await sendAssistantMessage(text, nextHistory);
        const assistantMsg: AssistantMessage = {
          id: `jk-${Date.now()}`,
          role: 'assistant',
          content: result.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          actions: result.actions,
          source: result.source,
        };
        setMessages((prev) => [...prev, assistantMsg]);
        speakRef.current(result.reply);
      } catch {
        setErrorMessage(
          'JK could not complete that request right now. You can retry or switch to typing below.'
        );
      } finally {
        setIsThinking(false);
      }
    },
    [isThinking]
  );

  const voice = useVoiceAssistant((transcript) => {
    void handleAsk(transcript);
  });

  const speakRef = useRef(voice.speak);
  speakRef.current = voice.speak;

  // Handle optional ?prompt=... when navigated from another page
  useEffect(() => {
    if (initialPrompt && initialPrompt !== initialPromptHandledRef.current) {
      initialPromptHandledRef.current = initialPrompt;
      void handleAsk(initialPrompt);
    }
  }, [initialPrompt, handleAsk]);

  // Focus text input when "Prefer typing?" is toggled on
  useEffect(() => {
    if (showTyping) {
      const id = window.setTimeout(() => inputRef.current?.focus(), 40);
      return () => window.clearTimeout(id);
    }
  }, [showTyping]);

  // Auto-reveal text input if voice is not supported or microphone permission fails
  useEffect(() => {
    if (voice.voiceError) {
      setShowTyping(true);
    }
  }, [voice.voiceError]);

  const hasError = Boolean(errorMessage || voice.voiceError);
  const orbState: AssistantVisualState = hasError
    ? 'error'
    : voice.isListening
      ? 'listening'
      : isThinking
        ? 'thinking'
        : voice.isSpeaking
          ? 'speaking'
          : 'idle';

  const statusText =
    orbState === 'listening'
      ? 'LISTENING'
      : orbState === 'thinking'
        ? 'THINKING'
        : orbState === 'speaking'
          ? 'SPEAKING'
          : orbState === 'error'
            ? 'ERROR'
            : assistantConfig.status;

  const latestUserMessage = [...messages].reverse().find((m) => m.role === 'user');
  const latestAssistantMessage = [...messages].reverse().find((m) => m.role === 'assistant');

  const handlePrimaryVoiceAction = () => {
    setErrorMessage(null);
    voice.clearVoiceError();

    if (voice.isListening) {
      voice.stopListening();
      return;
    }
    if (voice.isSpeaking) {
      voice.stopSpeaking();
      return;
    }
    if (!voice.sttSupported) {
      setShowTyping(true);
      return;
    }
    voice.startListening();
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void handleAsk(textInput);
  };

  const handleClearSession = () => {
    voice.stopSpeaking();
    voice.stopListening();
    voice.clearVoiceError();
    setErrorMessage(null);
    setLastQuery(null);
    setMessages([]);
    setShowTranscript(false);
  };

  const suggestedPrompts = isPage
    ? assistantConfig.suggestedQuestions
    : assistantConfig.suggestedQuestions.slice(0, 5);

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--surface)] shadow-[var(--shadow-card)]',
        isPage ? 'p-6 sm:p-10 lg:p-12' : 'p-6 sm:p-10'
      )}
    >
      {/* Subtle ambient light behind orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_50%_60%_at_50%_0%,var(--accent-glow),transparent_75%)]"
      />

      <div className="relative flex flex-col items-center text-center">
        {/* Identity & Live Status */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--nested)] px-3.5 py-1 text-[11px] font-mono tracking-[0.14em]">
          <span
            className={cn(
              'h-2 w-2 rounded-full transition-colors',
              orbState === 'error'
                ? 'bg-rose-400'
                : orbState === 'listening' || orbState === 'speaking'
                  ? 'bg-[var(--accent)] animate-pulse'
                  : 'bg-[var(--accent)]'
            )}
          />
          <span className="text-[var(--text-muted)]">{assistantConfig.designation}</span>
          <span className="text-[var(--border-strong)]">·</span>
          <span
            role="status"
            aria-live="polite"
            className={orbState === 'error' ? 'text-rose-400' : 'text-[var(--accent)]'}
          >
            {statusText}
          </span>
        </div>

        {/* Central Animated AI Orb */}
        <div className={cn('flex flex-col items-center', isPage ? 'my-8' : 'my-6')}>
          <button
            type="button"
            onClick={handlePrimaryVoiceAction}
            aria-label={
              voice.isListening
                ? 'Stop listening'
                : voice.isSpeaking
                  ? 'Stop JK from speaking'
                  : voice.sttSupported
                    ? 'Talk to JK using voice'
                    : 'Type a question for JK'
            }
            className="rounded-full p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] cursor-pointer transition-transform hover:scale-[1.02] active:scale-[0.99]"
          >
            <JKOrb state={orbState} size={isPage ? 'xl' : 'lg'} />
          </button>

          {/* Waveform / State Indicator Bar */}
          <div className="mt-4 h-5 flex items-center justify-center">
            {voice.isListening ? (
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {[0, 1, 2, 3, 4, 5, 6].map((i) => (
                  <span
                    key={i}
                    className="w-1 rounded-full bg-[var(--accent)] animate-jko-wave"
                    style={{
                      height: i % 2 === 0 ? '14px' : '20px',
                      animationDelay: `${i * 85}ms`,
                      animationDuration: '0.8s',
                    }}
                  />
                ))}
              </div>
            ) : isThinking ? (
              <p className="font-mono text-xs tracking-wider text-[var(--accent)]">
                Processing your question...
              </p>
            ) : voice.isSpeaking ? (
              <p className="font-mono text-xs tracking-wider text-[var(--accent)]">
                JK is speaking...
              </p>
            ) : (
              <p className="text-xs text-[var(--text-muted)]">
                {voice.sttSupported
                  ? 'Click Talk to JK to speak, or select a prompt below.'
                  : 'Voice input is unavailable in this browser — use typing or a prompt below.'}
              </p>
            )}
          </div>
        </div>

        {/* Primary Voice Controls */}
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          {voice.isListening ? (
            <Button
              variant="primary"
              size="lg"
              onClick={voice.stopListening}
              aria-label="Stop listening"
            >
              <MicOff className="h-4 w-4" />
              Stop Listening
            </Button>
          ) : voice.isSpeaking ? (
            <Button
              variant="primary"
              size="lg"
              onClick={voice.stopSpeaking}
              aria-label="Stop JK speaking"
            >
              <Square className="h-3.5 w-3.5 fill-current" />
              Stop Speaking
            </Button>
          ) : (
            <Button
              variant="primary"
              size="lg"
              onClick={handlePrimaryVoiceAction}
              disabled={isThinking}
              aria-label={voice.sttSupported ? 'Talk to JK' : 'Ask JK by typing'}
            >
              <Mic className="h-4 w-4" />
              {voice.sttSupported ? 'Talk to JK' : 'Ask JK'}
            </Button>
          )}

          {voice.ttsSupported && (
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                if (voice.isSpeaking) voice.stopSpeaking();
                voice.setVoiceRepliesEnabled(!voice.voiceRepliesEnabled);
              }}
              aria-label={voice.voiceRepliesEnabled ? 'Mute spoken replies' : 'Enable spoken replies'}
              title={voice.voiceRepliesEnabled ? 'Spoken replies on' : 'Spoken replies muted'}
            >
              {voice.voiceRepliesEnabled ? (
                <>
                  <Volume2 className="h-4 w-4 text-[var(--accent)]" />
                  <span className="hidden sm:inline">Voice On</span>
                </>
              ) : (
                <>
                  <VolumeX className="h-4 w-4" />
                  <span className="hidden sm:inline">Voice Muted</span>
                </>
              )}
            </Button>
          )}

          <Button
            variant="ghost"
            size="lg"
            onClick={() => setShowTyping((prev) => !prev)}
            aria-expanded={showTyping}
          >
            <Keyboard className="h-4 w-4" />
            Prefer typing?
          </Button>
        </div>

        {/* Error Banner with Retry & Text Fallback */}
        {(errorMessage || voice.voiceError) && (
          <div
            role="alert"
            className="mt-5 flex w-full max-w-2xl flex-col gap-3 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-left text-xs text-rose-300 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="h-4 w-4 text-rose-400 shrink-0 mt-0.5" />
              <span>{errorMessage || voice.voiceError}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {lastQuery && errorMessage && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => void handleAsk(lastQuery)}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Retry
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                  setErrorMessage(null);
                  voice.clearVoiceError();
                  setShowTyping(true);
                }}
              >
                Use Text
              </Button>
            </div>
          </div>
        )}

        {/* Optional Compact Text Input (Hidden by default unless toggled) */}
        {showTyping && (
          <form
            onSubmit={handleTextSubmit}
            className="mt-5 w-full max-w-xl"
          >
            <div className="flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--nested)] px-3 py-1.5 focus-within:border-[var(--accent-border)]">
              <input
                ref={inputRef}
                type="text"
                value={textInput}
                maxLength={assistantConfig.maxMessageLength}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Ask JK about John Kyle's experience, projects, or services..."
                aria-label="Type a question for JK"
                className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
              />
              <Button
                type="submit"
                size="sm"
                disabled={!textInput.trim() || isThinking}
                aria-label="Send question to JK"
              >
                <Send className="h-3.5 w-3.5" />
                Ask
              </Button>
            </div>
          </form>
        )}

        {/* Clean On-Screen Response Area (No Messenger Bubbles) */}
        <div
          aria-live="polite"
          className="mt-7 w-full max-w-2xl rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)]/90 p-5 sm:p-6 text-left transition-all"
        >
          {latestUserMessage && (
            <div className="mb-3 pb-3 border-b border-[var(--border-subtle)]">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--text-muted)]">
                You asked
              </p>
              <p className="mt-1 text-sm text-[var(--text-secondary)]">
                &ldquo;{latestUserMessage.content}&rdquo;
              </p>
            </div>
          )}

          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent)]">
              JK Response
            </span>
            {latestAssistantMessage && (
              <span className="font-mono text-[10px] text-[var(--text-muted)]">
                {latestAssistantMessage.timestamp}
              </span>
            )}
          </div>

          {isThinking ? (
            <div className="space-y-2 py-1 animate-pulse">
              <div className="h-3.5 w-3/4 rounded bg-[var(--elevated)]" />
              <div className="h-3.5 w-1/2 rounded bg-[var(--elevated)]" />
            </div>
          ) : (
            <p className="text-sm sm:text-base leading-relaxed text-[var(--text-primary)] whitespace-pre-line">
              {latestAssistantMessage ? latestAssistantMessage.content : assistantConfig.greeting}
            </p>
          )}

          {/* Validated Internal Navigation Actions */}
          {!isThinking && latestAssistantMessage?.actions && latestAssistantMessage.actions.length > 0 && (
            <div className="mt-4 flex flex-wrap gap-2 pt-3 border-t border-[var(--border-subtle)]">
              {latestAssistantMessage.actions.map((action) => (
                <button
                  key={action.id}
                  type="button"
                  onClick={() => navigate(action.route)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[var(--accent-border)] bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors cursor-pointer"
                >
                  {action.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Suggested Voice Commands */}
        <div className="mt-6 w-full max-w-2xl space-y-2.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
            Try asking JK
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            {suggestedPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={isThinking}
                onClick={() => void handleAsk(prompt)}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--nested)] px-3 py-1.5 text-xs text-[var(--text-secondary)] hover:border-[var(--accent-border)] hover:text-[var(--text-primary)] transition-colors disabled:opacity-50 cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Optional Collapsible Session Transcript (Secondary) */}
        {messages.length > 0 && (
          <div className="mt-6 w-full max-w-2xl border-t border-[var(--border-subtle)] pt-4">
            <div className="flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setShowTranscript((prev) => !prev)}
                aria-expanded={showTranscript}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                {showTranscript ? (
                  <ChevronUp className="h-3.5 w-3.5" />
                ) : (
                  <ChevronDown className="h-3.5 w-3.5" />
                )}
                Session Transcript ({Math.ceil(messages.length / 2)})
              </button>

              <button
                type="button"
                onClick={handleClearSession}
                className="inline-flex items-center gap-1 text-xs text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Clear
              </button>
            </div>

            {showTranscript && (
              <div className="mt-3 max-h-64 overflow-y-auto space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--nested)] p-4 text-left">
                {messages.map((msg) => (
                  <div key={msg.id} className="space-y-0.5 text-xs">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                      {msg.role === 'user' ? 'Visitor' : assistantConfig.name} · {msg.timestamp}
                    </p>
                    <p
                      className={cn(
                        'leading-relaxed whitespace-pre-line',
                        msg.role === 'user'
                          ? 'text-[var(--text-secondary)]'
                          : 'text-[var(--text-primary)]'
                      )}
                    >
                      {msg.content}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
