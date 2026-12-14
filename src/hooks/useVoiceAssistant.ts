import { useState, useRef, useCallback, useEffect } from 'react';

interface SpeechRecognitionEventLike {
  results: {
    [index: number]: {
      [index: number]: { transcript: string };
      isFinal: boolean;
    };
    length: number;
  };
}

interface SpeechRecognitionErrorEventLike {
  error: string;
}

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onstart: (() => void) | null;
  onend: (() => void) | null;
  onerror: ((event: SpeechRecognitionErrorEventLike) => void) | null;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
}

type SpeechRecognitionCtor = new () => SpeechRecognitionLike;

function getSpeechRecognitionCtor(): SpeechRecognitionCtor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionCtor;
    webkitSpeechRecognition?: SpeechRecognitionCtor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

export function useVoiceAssistant(onTranscript: (text: string) => void) {
  const [sttSupported] = useState<boolean>(() => Boolean(getSpeechRecognitionCtor()));
  const [ttsSupported] = useState<boolean>(
    () => typeof window !== 'undefined' && 'speechSynthesis' in window
  );
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceRepliesEnabled, setVoiceRepliesEnabled] = useState(true);
  const [voiceError, setVoiceError] = useState<string | null>(null);
  const [permissionDenied, setPermissionDenied] = useState(false);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const activeUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const onTranscriptRef = useRef(onTranscript);
  onTranscriptRef.current = onTranscript;

  const stopSpeaking = useCallback(() => {
    activeUtteranceRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speak = useCallback(
    (text: string) => {
      if (!ttsSupported || !voiceRepliesEnabled) return;
      try {
        activeUtteranceRef.current = null;
        window.speechSynthesis.cancel();
        const cleaned = text.replace(/[•*#`]/g, '').replace(/\n+/g, '. ');
        const utterance = new SpeechSynthesisUtterance(cleaned);
        utterance.rate = 1.02;
        utterance.pitch = 1.0;
        activeUtteranceRef.current = utterance;
        utterance.onstart = () => {
          if (activeUtteranceRef.current === utterance) setIsSpeaking(true);
        };
        utterance.onend = () => {
          if (activeUtteranceRef.current === utterance) {
            activeUtteranceRef.current = null;
            setIsSpeaking(false);
          }
        };
        utterance.onerror = () => {
          if (activeUtteranceRef.current === utterance) {
            activeUtteranceRef.current = null;
            setIsSpeaking(false);
          }
        };
        window.speechSynthesis.speak(utterance);
      } catch {
        activeUtteranceRef.current = null;
        setIsSpeaking(false);
      }
    },
    [ttsSupported, voiceRepliesEnabled]
  );

  const stopListening = useCallback(() => {
    const active = recognitionRef.current;
    recognitionRef.current = null;
    if (active) {
      try {
        active.stop();
      } catch {
        // Ignore stop errors
      }
    }
    setIsListening(false);
  }, []);

  const startListening = useCallback(() => {
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setVoiceError('Voice input is not supported in this browser. You can type your question instead.');
      return;
    }

    // Cleanly abort any prior recognition session to prevent duplicate handlers
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch {
        // Ignore abort errors
      }
      recognitionRef.current = null;
    }

    stopSpeaking();
    setVoiceError(null);
    setPermissionDenied(false);

    try {
      const recognition = new Ctor();
      recognition.lang = 'en-US';
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      recognition.onstart = () => {
        if (recognitionRef.current === recognition) {
          setIsListening(true);
        }
      };

      recognition.onresult = (event) => {
        if (recognitionRef.current !== recognition) return;
        const lastIdx = event.results.length - 1;
        const transcript = event.results[lastIdx]?.[0]?.transcript?.trim();
        if (transcript) {
          onTranscriptRef.current(transcript);
        }
      };

      recognition.onerror = (event) => {
        if (recognitionRef.current !== recognition) return;
        if (event.error === 'not-allowed' || event.error === 'service-not-allowed') {
          setPermissionDenied(true);
          setVoiceError('Microphone permission was denied. Enable microphone access in your browser settings, or continue with text chat.');
        } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
          setVoiceError('Could not capture voice input. Please try again or type your message.');
        }
        setIsListening(false);
      };

      recognition.onend = () => {
        if (recognitionRef.current === recognition) {
          recognitionRef.current = null;
          setIsListening(false);
        }
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      recognitionRef.current = null;
      setVoiceError('Unable to start microphone input.');
      setIsListening(false);
    }
  }, [stopSpeaking]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch {
          // Ignore cleanup errors
        }
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    sttSupported,
    ttsSupported,
    isListening,
    isSpeaking,
    voiceRepliesEnabled,
    setVoiceRepliesEnabled,
    voiceError,
    permissionDenied,
    clearVoiceError: () => {
      setVoiceError(null);
      setPermissionDenied(false);
    },
    startListening,
    stopListening,
    speak,
    stopSpeaking,
  };
}
