import React from 'react';
import { Volume2, Pause, Play, Square, SkipBack, SkipForward } from 'lucide-react';
import { Language } from '../types';
import { UITranslations } from '../data/translations';
import { EXTRA_TRANSLATIONS } from '../data/extraTranslations';

interface ActiveAudioBannerProps {
  language: Language;
  t: UITranslations;
  isPlaying: boolean;
  isPaused: boolean;
  activeTrackLabel: string;
  activeSentenceIndex: number | null;
  totalSentences: number;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onStep: (delta: number) => void;
}

export const ActiveAudioBanner: React.FC<ActiveAudioBannerProps> = ({
  language,
  t,
  isPlaying,
  isPaused,
  activeTrackLabel,
  activeSentenceIndex,
  totalSentences,
  onPause,
  onResume,
  onStop,
  onStep,
}) => {
  if (!isPlaying && !isPaused) return null;

  const ext = EXTRA_TRANSLATIONS[language];
  const currentLine = activeSentenceIndex !== null ? activeSentenceIndex + 1 : 1;

  return (
    <aside
      aria-label="Audio playback controls"
      className="fixed bottom-4 end-4 z-40 flex items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)]/95 px-4 py-2.5 shadow-lg backdrop-blur-sm max-w-[92vw]"
    >
      <Volume2 className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
      <div className="min-w-0 max-w-[180px] sm:max-w-[240px]">
        <p className="truncate text-xs font-semibold text-[var(--text-primary)]">
          {activeTrackLabel || t.brandName}
        </p>
        <p className="text-[11px] font-mono-tabular text-[var(--text-secondary)]">
          {isPlaying ? ext.audioBar.playingLabel : ext.audioBar.pausedLabel} ·{' '}
          {ext.audioBar.sentenceProgress} {currentLine}/{Math.max(1, totalSentences)}
        </p>
      </div>

      <div className="flex items-center gap-1 shrink-0">
        {totalSentences > 1 && (
          <button
            type="button"
            onClick={() => onStep(-1)}
            aria-label={t.workspace.prevSentence}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
          >
            <SkipBack className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        {isPlaying ? (
          <button
            type="button"
            onClick={onPause}
            aria-label={t.workspace.pauseAudio}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white hover:bg-blue-800"
          >
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onResume}
            aria-label={t.workspace.resumeAudio}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-blue-700 text-white hover:bg-blue-800"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        {totalSentences > 1 && (
          <button
            type="button"
            onClick={() => onStep(1)}
            aria-label={t.workspace.nextSentence}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]"
          >
            <SkipForward className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        )}

        <button
          type="button"
          onClick={onStop}
          aria-label={t.workspace.stopAudio}
          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        >
          <Square className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </aside>
  );
};
