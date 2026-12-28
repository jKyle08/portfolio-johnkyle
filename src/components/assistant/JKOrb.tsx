import { MicOff, VolumeX, WifiOff, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { AssistantVisualState } from '@/types/portfolio';

interface JKOrbProps {
  state?: AssistantVisualState;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeMap = {
  sm: 'h-9 w-9',
  md: 'h-12 w-12',
  lg: 'h-28 w-28 sm:h-32 sm:w-32',
  xl: 'h-36 w-36 sm:h-44 sm:w-44',
};

const coreSizeMap = {
  sm: 'h-6 w-6',
  md: 'h-8 w-8',
  lg: 'h-[4.75rem] w-[4.75rem] sm:h-20 sm:w-20',
  xl: 'h-24 w-24 sm:h-28 sm:w-28',
};

const nodeSizeMap = {
  sm: 'h-2 w-2',
  md: 'h-2.5 w-2.5',
  lg: 'h-4 w-4',
  xl: 'h-5 w-5',
};

export function JKOrb({ state = 'idle', size = 'md', className }: JKOrbProps) {
  const isError = state === 'error';
  const isPermissionDenied = state === 'permission-denied';
  const isDisconnected = state === 'disconnected';
  const isMuted = state === 'muted';
  const isListening = state === 'listening';
  const isThinking = state === 'thinking';
  const isSpeaking = state === 'speaking';
  const isAlert = isError || isPermissionDenied;
  const isInactive = isDisconnected || isMuted;

  const ringStroke = isError
    ? '#f43f5e'
    : isPermissionDenied
      ? '#f59e0b'
      : isInactive
        ? 'var(--text-muted)'
        : 'var(--accent)';

  return (
    <div
      className={cn(
        'relative inline-flex items-center justify-center rounded-full select-none shrink-0',
        sizeMap[size],
        className
      )}
      aria-hidden="true"
    >
      {/* Subtle outer pulse rings strictly for real active listening / speaking */}
      {(isListening || isSpeaking) && (
        <>
          <span
            className={cn(
              'absolute inset-0 rounded-full border animate-orb-ring',
              isListening ? 'border-[var(--accent)]' : 'border-[var(--accent)]/65'
            )}
          />
          <span
            className={cn(
              'absolute inset-2 rounded-full border animate-orb-ring [animation-delay:0.55s]',
              isListening ? 'border-[var(--accent)]/70' : 'border-[var(--accent)]/45'
            )}
          />
        </>
      )}

      {/* Controlled ambient halo */}
      <span
        className={cn(
          'absolute inset-2 rounded-full blur-xl transition-opacity duration-300',
          isError
            ? 'bg-rose-500/25 opacity-90'
            : isPermissionDenied
              ? 'bg-amber-500/25 opacity-90'
              : isInactive
                ? 'bg-[var(--text-muted)]/10 opacity-40'
                : isListening || isSpeaking
                  ? 'bg-[var(--accent)]/28 opacity-95'
                  : 'bg-[var(--accent)]/18 opacity-75'
        )}
      />

      {/* Precision orbital geometry */}
      <svg
        viewBox="0 0 120 120"
        className={cn(
          'absolute inset-0 h-full w-full',
          isThinking
            ? 'animate-orb-spin-fast'
            : !isInactive && !isAlert && 'animate-orb-spin'
        )}
      >
        <circle
          cx="60"
          cy="60"
          r="56"
          fill="none"
          stroke={ringStroke}
          strokeOpacity={isThinking || isListening ? '0.72' : isInactive ? '0.28' : '0.38'}
          strokeWidth="1.35"
          strokeDasharray={isThinking ? '24 14' : isInactive ? '8 10' : '54 26 14 22'}
          strokeLinecap="round"
        />
        <circle
          cx="60"
          cy="60"
          r="46"
          fill="none"
          stroke={ringStroke}
          strokeOpacity={isInactive ? '0.12' : '0.2'}
          strokeWidth="1"
        />
      </svg>

      {/* Core intelligence sphere */}
      <span
        className={cn(
          'relative flex items-center justify-center rounded-full border transition-all duration-300',
          coreSizeMap[size],
          !isAlert && !isInactive && 'animate-orb-breathe',
          isError
            ? 'border-rose-400/50 bg-gradient-to-br from-rose-500/25 via-[var(--elevated)] to-[var(--surface)]'
            : isPermissionDenied
              ? 'border-amber-400/50 bg-gradient-to-br from-amber-500/25 via-[var(--elevated)] to-[var(--surface)]'
              : isInactive
                ? 'border-[var(--border-strong)] bg-gradient-to-br from-[var(--elevated)] to-[var(--surface)]'
                : 'border-[var(--accent-border)] bg-gradient-to-br from-[var(--accent)]/25 via-[var(--elevated)] to-[var(--surface)]'
        )}
      >
        {/* Inner state indicator */}
        {(size === 'lg' || size === 'xl') && (isListening || isSpeaking) ? (
          <span className="flex items-center gap-1 h-7">
            {[0, 1, 2, 3, 4].map((bar) => (
              <span
                key={bar}
                className="w-1 rounded-full bg-[var(--accent)] animate-jko-wave"
                style={{
                  height: bar === 2 ? '26px' : bar === 1 || bar === 3 ? '20px' : '13px',
                  animationDelay: `${bar * 110}ms`,
                  animationDuration: isListening ? '0.85s' : '1.15s',
                }}
              />
            ))}
          </span>
        ) : (size === 'lg' || size === 'xl') && isPermissionDenied ? (
          <MicOff className="h-6 w-6 text-amber-600 dark:text-amber-400" />
        ) : (size === 'lg' || size === 'xl') && isDisconnected ? (
          <WifiOff className="h-6 w-6 text-[var(--text-muted)]" />
        ) : (size === 'lg' || size === 'xl') && isMuted ? (
          <VolumeX className="h-6 w-6 text-[var(--text-muted)]" />
        ) : (size === 'lg' || size === 'xl') && isError ? (
          <AlertTriangle className="h-6 w-6 text-rose-600 dark:text-rose-400" />
        ) : (
          <span
            className={cn(
              'rounded-full transition-all duration-300',
              nodeSizeMap[size],
              isError
                ? 'bg-rose-500'
                : isPermissionDenied
                  ? 'bg-amber-500'
                  : isInactive
                    ? 'bg-[var(--text-muted)]'
                    : 'bg-[var(--accent)]',
              isThinking && 'opacity-85 scale-90'
            )}
          />
        )}
      </span>
    </div>
  );
}
