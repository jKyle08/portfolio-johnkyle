import React, { createContext, useContext, useState, useRef, useCallback, useEffect, useMemo } from 'react';
import { assistantConfig } from '@/data/assistantConfig';
import { useVoiceAssistant } from '@/hooks/useVoiceAssistant';
import { sendAssistantMessage } from '@/services/assistantService';
import type { AssistantMessage, AssistantVisualState } from '@/types/portfolio';

interface AssistantContextValue {
  messages: AssistantMessage[];
  isThinking: boolean;
  errorMessage: string | null;
  lastQuery: string | null;
  isOnline: boolean;
  visualState: AssistantVisualState;
  statusLabel: string;
  sttSupported: boolean;
  ttsSupported: boolean;
  isListening: boolean;
  isSpeaking: boolean;
  voiceRepliesEnabled: boolean;
  voiceError: string | null;
  permissionDenied: boolean;
  setVoiceRepliesEnabled: (enabled: boolean) => void;
  toggleVoiceReplies: () => void;
  startListening: () => void;
  stopListening: () => void;
  stopSpeaking: () => void;
  handleAsk: (rawText: string) => Promise<void>;
  handleRetry: () => Promise<void>;
  handlePrimaryVoiceAction: (onFallbackToTyping?: () => void) => void;
  clearError: () => void;
  clearSession: () => void;
}

const AssistantContext = createContext<AssistantContextValue | undefined>(undefined);

export function AssistantProvider({ children }: { children: React.ReactNode }) {
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [isThinking, setIsThinking] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [lastQuery, setLastQuery] = useState<string | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  const messagesRef = useRef<AssistantMessage[]>(messages);
  messagesRef.current = messages;

  const isThinkingRef = useRef(isThinking);
  isThinkingRef.current = isThinking;

  const speakRef = useRef<(text: string) => void>(() => {});
  const stopVoiceRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
    };
  }, []);

  const handleAsk = useCallback(async (rawText: string) => {
    const text = rawText.trim();
    if (!text || isThinkingRef.current) return;

    stopVoiceRef.current();
    setErrorMessage(null);
    setLastQuery(text);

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
        'JK could not complete that request right now. You can retry or continue with text input.'
      );
    } finally {
      setIsThinking(false);
    }
  }, []);

  const voice = useVoiceAssistant((transcript) => {
    void handleAsk(transcript);
  });

  speakRef.current = voice.speak;
  stopVoiceRef.current = () => {
    voice.stopListening();
    voice.stopSpeaking();
  };

  const clearError = useCallback(() => {
    setErrorMessage(null);
    voice.clearVoiceError();
  }, [voice]);

  const handleRetry = useCallback(async () => {
    if (!lastQuery) return;
    await handleAsk(lastQuery);
  }, [lastQuery, handleAsk]);

  const handlePrimaryVoiceAction = useCallback(
    (onFallbackToTyping?: () => void) => {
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
        onFallbackToTyping?.();
        return;
      }
      voice.startListening();
    },
    [voice]
  );

  const toggleVoiceReplies = useCallback(() => {
    if (voice.isSpeaking) {
      voice.stopSpeaking();
    }
    voice.setVoiceRepliesEnabled(!voice.voiceRepliesEnabled);
  }, [voice]);

  const clearSession = useCallback(() => {
    voice.stopSpeaking();
    voice.stopListening();
    voice.clearVoiceError();
    setErrorMessage(null);
    setLastQuery(null);
    setMessages([]);
  }, [voice]);

  const visualState: AssistantVisualState = !isOnline
    ? 'disconnected'
    : voice.permissionDenied
      ? 'permission-denied'
      : Boolean(errorMessage || voice.voiceError)
        ? 'error'
        : voice.isListening
          ? 'listening'
          : isThinking
            ? 'thinking'
            : voice.isSpeaking
              ? 'speaking'
              : !voice.voiceRepliesEnabled
                ? 'muted'
                : 'idle';

  const statusLabel =
    visualState === 'disconnected'
      ? 'OFFLINE'
      : visualState === 'permission-denied'
        ? 'MIC BLOCKED'
        : visualState === 'error'
          ? 'ERROR'
          : visualState === 'listening'
            ? 'LISTENING'
            : visualState === 'thinking'
              ? 'PROCESSING'
              : visualState === 'speaking'
                ? 'SPEAKING'
                : visualState === 'muted'
                  ? 'VOICE MUTED'
                  : assistantConfig.status;

  const value = useMemo<AssistantContextValue>(
    () => ({
      messages,
      isThinking,
      errorMessage,
      lastQuery,
      isOnline,
      visualState,
      statusLabel,
      sttSupported: voice.sttSupported,
      ttsSupported: voice.ttsSupported,
      isListening: voice.isListening,
      isSpeaking: voice.isSpeaking,
      voiceRepliesEnabled: voice.voiceRepliesEnabled,
      voiceError: voice.voiceError,
      permissionDenied: voice.permissionDenied,
      setVoiceRepliesEnabled: voice.setVoiceRepliesEnabled,
      toggleVoiceReplies,
      startListening: voice.startListening,
      stopListening: voice.stopListening,
      stopSpeaking: voice.stopSpeaking,
      handleAsk,
      handleRetry,
      handlePrimaryVoiceAction,
      clearError,
      clearSession,
    }),
    [
      messages,
      isThinking,
      errorMessage,
      lastQuery,
      isOnline,
      visualState,
      statusLabel,
      voice.sttSupported,
      voice.ttsSupported,
      voice.isListening,
      voice.isSpeaking,
      voice.voiceRepliesEnabled,
      voice.voiceError,
      voice.permissionDenied,
      voice.setVoiceRepliesEnabled,
      voice.startListening,
      voice.stopListening,
      voice.stopSpeaking,
      toggleVoiceReplies,
      handleAsk,
      handleRetry,
      handlePrimaryVoiceAction,
      clearError,
      clearSession,
    ]
  );

  return <AssistantContext.Provider value={value}>{children}</AssistantContext.Provider>;
}

export function useAssistant(): AssistantContextValue {
  const ctx = useContext(AssistantContext);
  if (!ctx) throw new Error('useAssistant must be used within AssistantProvider');
  return ctx;
}
