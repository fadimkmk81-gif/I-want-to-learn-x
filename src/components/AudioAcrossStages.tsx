import React from 'react';
import { Volume2, Pause, Play, Square, GraduationCap } from 'lucide-react';
import { Language, StageId } from '../types';
import { UITranslations } from '../data/translations';

interface AudioAcrossStagesProps {
  language: Language;
  t: UITranslations;
  selectedStage: StageId;
  onSelectStage: (stage: StageId) => void;
  audioSpeed: number;
  onChangeSpeed: (speed: number) => void;
  isPlaying: boolean;
  isPaused: boolean;
  activeTrackLabel: string;
  onPlayStageAudio: (stage: StageId) => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
}

const STAGE_IDS: StageId[] = ['elementary', 'middle', 'high', 'university'];

const STAGE_IMAGES: Record<StageId, string> = {
  elementary: '/src/assets/images/stage_elementary_learning_1797177676266.jpg',
  middle: '/src/assets/images/hero_private_study_1797177679391.jpg',
  high: '/src/assets/images/stage_advanced_sciences_1797177676798.jpg',
  university: '/src/assets/images/difficulty_teaching_studio_1797177677408.jpg',
};

export const AudioAcrossStages: React.FC<AudioAcrossStagesProps> = ({
  t,
  selectedStage,
  onSelectStage,
  audioSpeed,
  onChangeSpeed,
  isPlaying,
  isPaused,
  activeTrackLabel,
  onPlayStageAudio,
  onPause,
  onResume,
  onStop,
}) => {
  const speedOptions = [0.7, 0.85, 1.0, 1.2];

  return (
    <section
      id="audio-stages"
      className="border-t border-[var(--border-hairline)] py-14"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium text-[var(--text-secondary)]">
              {t.audioSection.allStagesIncluded}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
              {t.audioSection.title}
            </h2>
            <p className="mt-2.5 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.audioSection.subtitle}
            </p>
          </div>

          {/* Unified Audio Speed & Transport Controls */}
          <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-3">
            <span className="text-xs font-medium text-[var(--text-secondary)] whitespace-nowrap">
              {t.workspace.speedLabel}
            </span>
            <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1">
              {speedOptions.map((spd) => (
                <button
                  key={spd}
                  type="button"
                  onClick={() => onChangeSpeed(spd)}
                  className={`rounded-md px-2.5 py-1.5 text-xs font-mono-tabular font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                    Math.abs(audioSpeed - spd) < 0.05
                      ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {spd}×
                </button>
              ))}
            </div>

            {(isPlaying || isPaused) && (
              <div className="flex items-center gap-1.5">
                {isPlaying ? (
                  <button
                    type="button"
                    onClick={onPause}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[36px] whitespace-nowrap"
                  >
                    <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.workspace.pauseAudio}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={onResume}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800 min-h-[36px] whitespace-nowrap"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.workspace.resumeAudio}</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={onStop}
                  aria-label={t.workspace.stopAudio}
                  className="inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] min-h-[36px] min-w-[36px]"
                >
                  <Square className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 4 Stage Audio Cards */}
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STAGE_IDS.map((stageId, index) => {
            const stageMeta = t.stages[stageId];
            const isSelected = selectedStage === stageId;
            const stageTrackPlaying =
              isPlaying && activeTrackLabel === stageMeta.label;

            return (
              <article
                key={stageId}
                className={`flex flex-col overflow-hidden rounded-xl border transition-colors bg-[var(--surface-card)] ${
                  isSelected
                    ? 'border-blue-600 ring-1 ring-blue-600/20'
                    : 'border-[var(--border-hairline)]'
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[var(--surface-subtle)]">
                  <div className="absolute inset-0 flex items-center justify-center text-[var(--text-secondary)]">
                    <GraduationCap className="h-8 w-8 opacity-30" aria-hidden="true" />
                  </div>
                  <img
                    src={STAGE_IMAGES[stageId]}
                    alt={stageMeta.label}
                    referrerPolicy="no-referrer"
                    className="relative h-full w-full object-cover"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-mono-tabular">0{index + 1}</span>
                      <span aria-hidden="true">·</span>
                      <span>{stageMeta.grades}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold text-[var(--text-primary)]">
                      {stageMeta.label}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {stageMeta.summary}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2 pt-3 border-t border-[var(--border-hairline)]">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectStage(stageId);
                        onPlayStageAudio(stageId);
                      }}
                      className={`inline-flex flex-1 items-center justify-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                        stageTrackPlaying
                          ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                          : 'bg-blue-700 text-white hover:bg-blue-800'
                      }`}
                    >
                      <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        {stageTrackPlaying
                          ? t.audioSection.nowPlaying
                          : t.audioSection.playStageOverview}
                      </span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
