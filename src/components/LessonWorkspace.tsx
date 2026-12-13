import React, { useEffect, useMemo, useState } from 'react';
import {
  Volume2,
  Pause,
  Play,
  Square,
  SkipBack,
  SkipForward,
  Bookmark,
  CheckCircle2,
  Lightbulb,
  AlertCircle,
  BookOpen,
  Search,
  Printer,
} from 'lucide-react';
import {
  AccommodationSettings,
  Language,
  Lesson,
  SectorId,
  StageId,
  StudyProgress,
} from '../types';
import { UITranslations } from '../data/translations';
import { EXTRA_TRANSLATIONS } from '../data/extraTranslations';
import { AdaptiveText } from './AdaptiveText';

interface LessonWorkspaceProps {
  language: Language;
  t: UITranslations;
  lessons: Lesson[];
  selectedStage: StageId;
  onSelectStage: (stage: StageId) => void;
  selectedSector: SectorId | 'all';
  onSelectSector: (sector: SectorId | 'all') => void;
  selectedLessonId: string;
  onSelectLessonId: (id: string) => void;
  accommodations: AccommodationSettings;
  onTogglePlainLanguage: () => void;
  audioSpeed: number;
  isPlaying: boolean;
  isPaused: boolean;
  activeSentenceIndex: number | null;
  activeTrackLabel: string;
  hasNativeVoiceForLang: boolean;
  onPlayLesson: (sentences: string[], label: string, startIndex?: number) => void;
  onSpeakSingle: (text: string, label: string) => void;
  onPauseAudio: () => void;
  onResumeAudio: () => void;
  onStopAudio: () => void;
  onStepAudio: (delta: number) => void;
  onPlayChime: (kind: 'success' | 'step' | 'timer') => void;
  progress: StudyProgress;
  onToggleBookmark: (lessonId: string) => void;
  onMarkComplete: (lessonId: string) => void;
  onRecordQuizScore: (lessonId: string, correct: number, total: number) => void;
  onUpdateNote: (lessonId: string, note: string) => void;
}

const STAGES: StageId[] = ['elementary', 'middle', 'high', 'university'];
const SECTORS: (SectorId | 'all')[] = [
  'all',
  'math',
  'science',
  'languages',
  'humanities',
  'technology',
  'skills',
];

export const LessonWorkspace: React.FC<LessonWorkspaceProps> = ({
  language,
  t,
  lessons,
  selectedStage,
  onSelectStage,
  selectedSector,
  onSelectSector,
  selectedLessonId,
  onSelectLessonId,
  accommodations,
  onTogglePlainLanguage,
  isPlaying,
  isPaused,
  activeSentenceIndex,
  activeTrackLabel,
  hasNativeVoiceForLang,
  onPlayLesson,
  onSpeakSingle,
  onPauseAudio,
  onResumeAudio,
  onStopAudio,
  onStepAudio,
  onPlayChime,
  progress,
  onToggleBookmark,
  onMarkComplete,
  onRecordQuizScore,
  onUpdateNote,
}) => {
  const ext = EXTRA_TRANSLATIONS[language];
  const [searchQuery, setSearchQuery] = useState('');
  const [savedOnly, setSavedOnly] = useState(false);

  const stageLessons = useMemo(
    () => lessons.filter((l) => l.stage === selectedStage),
    [lessons, selectedStage]
  );

  const stageCompletedCount = useMemo(
    () =>
      stageLessons.filter((l) => progress.completedLessonIds.includes(l.id))
        .length,
    [stageLessons, progress.completedLessonIds]
  );

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return stageLessons.filter((l) => {
      if (selectedSector !== 'all' && l.sector !== selectedSector) return false;
      if (savedOnly && !progress.bookmarkedLessonIds.includes(l.id)) return false;
      if (!q) return true;
      const haystack = `${l.title[language]} ${l.summary[language]} ${l.keyConcept[language]}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [
    stageLessons,
    selectedSector,
    savedOnly,
    progress.bookmarkedLessonIds,
    searchQuery,
    language,
  ]);

  const activeLesson = useMemo(() => {
    return (
      filteredLessons.find((l) => l.id === selectedLessonId) ||
      filteredLessons[0] ||
      null
    );
  }, [filteredLessons, selectedLessonId]);

  const [stepIndex, setStepIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [checkedQuestions, setCheckedQuestions] = useState<Record<string, boolean>>({});
  const [visibleHints, setVisibleHints] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setStepIndex(0);
  }, [activeLesson?.id, accommodations.stepByStepChunking, accommodations.plainLanguage]);

  const activeAccommodationLabels: string[] = [];
  if (accommodations.dyslexiaSpacing) activeAccommodationLabels.push(t.difficultyHub.toggles.dyslexiaSpacing.title);
  if (accommodations.bionicAnchors) activeAccommodationLabels.push(t.difficultyHub.toggles.bionicAnchors.title);
  if (accommodations.stepByStepChunking) activeAccommodationLabels.push(t.difficultyHub.toggles.stepByStepChunking.title);
  if (accommodations.calmTint) activeAccommodationLabels.push(t.difficultyHub.toggles.calmTint.title);
  if (accommodations.readingRuler) activeAccommodationLabels.push(t.difficultyHub.toggles.readingRuler.title);
  if (accommodations.plainLanguage) activeAccommodationLabels.push(t.difficultyHub.toggles.plainLanguage.title);
  if (accommodations.slowAudio) activeAccommodationLabels.push(t.difficultyHub.toggles.slowAudio.title);

  const handleCheckAnswer = (lesson: Lesson, qId: string, correctIndex: number) => {
    const chosen = selectedAnswers[qId];
    if (chosen === undefined) return;
    setCheckedQuestions((prev) => ({ ...prev, [qId]: true }));
    if (chosen === correctIndex) {
      onPlayChime('success');
      const total = lesson.quiz.length;
      const correctCount = lesson.quiz.reduce((acc, q) => {
        const ans = q.id === qId ? chosen : selectedAnswers[q.id];
        return acc + (ans === q.correctIndex ? 1 : 0);
      }, 0);
      onRecordQuizScore(lesson.id, correctCount, total);
      if (correctCount === total && !progress.completedLessonIds.includes(lesson.id)) {
        onMarkComplete(lesson.id);
      }
    }
  };

  return (
    <section
      id="study-workspace"
      className="py-10 sm:py-14"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Stage & Sector Filter Controls */}
        <div className="space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[var(--text-secondary)]">
                {t.workspace.stageHeading}
              </p>
            </div>
            <p className="text-xs font-mono-tabular text-[var(--text-secondary)]">
              {ext.searchAndFilter.stageMastery}:{' '}
              <strong className="text-[var(--text-primary)]">
                {stageCompletedCount} / {stageLessons.length}
              </strong>
            </p>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {STAGES.map((stage) => {
              const active = selectedStage === stage;
              const info = t.stages[stage];
              return (
                <button
                  key={stage}
                  type="button"
                  onClick={() => onSelectStage(stage)}
                  className={`flex flex-col items-start rounded-xl border px-4 py-3 text-start transition-colors min-h-[44px] ${
                    active
                      ? 'border-blue-700 bg-blue-700 text-white'
                      : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                  }`}
                >
                  <span className="font-display text-sm font-semibold whitespace-nowrap">
                    {info.label}
                  </span>
                  <span
                    className={`mt-0.5 text-xs ${
                      active ? 'text-blue-100' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {info.grades}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sector Tabs + Search + Saved Filter */}
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1">
              {SECTORS.map((sec) => {
                const active = selectedSector === sec;
                return (
                  <button
                    key={sec}
                    type="button"
                    onClick={() => onSelectSector(sec)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap min-h-[36px] ${
                      active
                        ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {t.sectors[sec]}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 sm:w-64 sm:flex-none">
                <Search
                  className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[var(--text-secondary)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={ext.searchAndFilter.searchPlaceholder}
                  aria-label={ext.searchAndFilter.searchPlaceholder}
                  className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] ps-8 pe-3 py-2 text-xs text-[var(--text-primary)] min-h-[38px] focus-visible:outline-2 focus-visible:outline-blue-600"
                />
              </div>

              <button
                type="button"
                onClick={() => setSavedOnly((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors min-h-[38px] whitespace-nowrap ${
                  savedOnly
                    ? 'border-amber-600/40 bg-amber-50 text-amber-800'
                    : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                }`}
              >
                <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{ext.searchAndFilter.savedOnly}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State if Search/Saved Filter has 0 matches */}
        {filteredLessons.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-10 text-center">
            <p className="text-base font-medium text-[var(--text-primary)]">
              {ext.searchAndFilter.noMatches}
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSavedOnly(false);
                onSelectSector('all');
              }}
              className="mt-4 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 min-h-[40px]"
            >
              {ext.searchAndFilter.clearFilters}
            </button>
          </div>
        ) : activeLesson ? (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            {/* Left Column: Lessons in Selected Stage & Sector */}
            <div className="lg:col-span-4 space-y-2.5">
              <p className="text-xs font-mono-tabular text-[var(--text-secondary)] pb-1">
                {filteredLessons.length} {t.workspace.lessonsAvailable}
              </p>

              {filteredLessons.map((lesson, idx) => {
                const isCurrent = lesson.id === activeLesson.id;
                const done = progress.completedLessonIds.includes(lesson.id);
                const saved = progress.bookmarkedLessonIds.includes(lesson.id);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    onClick={() => {
                      onSelectLessonId(lesson.id);
                      onStopAudio();
                    }}
                    className={`w-full rounded-xl border p-4 text-start transition-colors ${
                      isCurrent
                        ? 'border-blue-600 bg-[var(--surface-card)] ring-1 ring-blue-600/20'
                        : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[var(--text-secondary)]">
                      <span>
                        <span className="font-mono-tabular">0{idx + 1}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span>{t.sectors[lesson.sector]}</span>
                        <span className="mx-1.5" aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{lesson.durationMinutes} min</span>
                      </span>
                      <span className="flex items-center gap-1.5 shrink-0">
                        {saved && (
                          <Bookmark className="h-3.5 w-3.5 text-amber-600 fill-amber-600" aria-label={t.workspace.bookmarked} />
                        )}
                        {done && (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" aria-label={t.workspace.completedLabel} />
                        )}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-[var(--text-primary)]">
                      {lesson.title[language]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                      {lesson.summary[language]}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Lesson Study Stage */}
            <div className="lg:col-span-8 space-y-6">
              {(() => {
                const currentSentences = accommodations.plainLanguage
                  ? activeLesson.simplifiedSentences[language]
                  : activeLesson.sentences[language];
                const lessonTitle = activeLesson.title[language];
                const isThisLessonPlaying =
                  (isPlaying || isPaused) && activeTrackLabel === lessonTitle;
                const isCompleted = progress.completedLessonIds.includes(activeLesson.id);
                const isBookmarked = progress.bookmarkedLessonIds.includes(activeLesson.id);

                return (
                  <>
                    <article className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8">
                      {/* Lesson Header */}
                      <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
                        <div className="max-w-xl">
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                            <span>{t.stages[activeLesson.stage].label}</span>
                            <span aria-hidden="true">·</span>
                            <span>{t.sectors[activeLesson.sector]}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono-tabular">{activeLesson.durationMinutes} min</span>
                          </div>
                          <h3 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)] text-balance">
                            {lessonTitle}
                          </h3>
                          <p className="mt-2 text-base text-[var(--text-secondary)]">
                            <AdaptiveText
                              text={activeLesson.summary[language]}
                              bionic={accommodations.bionicAnchors}
                              dyslexiaSpacing={accommodations.dyslexiaSpacing}
                            />
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[40px] whitespace-nowrap"
                          >
                            <Printer className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{ext.searchAndFilter.printWorksheet}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onToggleBookmark(activeLesson.id)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                              isBookmarked
                                ? 'border-amber-600/40 bg-amber-50 text-amber-800'
                                : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{isBookmarked ? t.workspace.bookmarked : t.workspace.bookmarkLesson}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onMarkComplete(activeLesson.id)}
                            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                              isCompleted
                                ? 'border-emerald-700/40 bg-emerald-50 text-emerald-800'
                                : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{isCompleted ? t.workspace.completedLabel : t.workspace.markComplete}</span>
                          </button>
                        </div>
                      </div>

                      {activeAccommodationLabels.length > 0 && (
                        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-blue-800">
                          <span className="font-semibold">{t.workspace.activeAccommodationsNote}:</span>
                          <span>{activeAccommodationLabels.join(' · ')}</span>
                        </div>
                      )}

                      {/* Embedded Audio & Reading Mode Controls */}
                      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-[var(--surface-subtle)] p-3.5">
                        <div className="flex flex-wrap items-center gap-2">
                          {!isThisLessonPlaying ? (
                            <button
                              type="button"
                              onClick={() =>
                                onPlayLesson(
                                  currentSentences,
                                  lessonTitle,
                                  accommodations.stepByStepChunking ? stepIndex : 0
                                )
                              }
                              className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors min-h-[40px] whitespace-nowrap"
                            >
                              <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                              <span>{t.workspace.hearLesson}</span>
                            </button>
                          ) : (
                            <>
                              {isPlaying ? (
                                <button
                                  type="button"
                                  onClick={onPauseAudio}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 min-h-[40px] whitespace-nowrap"
                                >
                                  <Pause className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{t.workspace.pauseAudio}</span>
                                </button>
                              ) : (
                                <button
                                  type="button"
                                  onClick={onResumeAudio}
                                  className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-blue-800 min-h-[40px] whitespace-nowrap"
                                >
                                  <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                                  <span>{t.workspace.resumeAudio}</span>
                                </button>
                              )}

                              <button
                                type="button"
                                onClick={() => onStepAudio(-1)}
                                aria-label={t.workspace.prevSentence}
                                className="inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-2 text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[40px] min-w-[40px]"
                              >
                                <SkipBack className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onStepAudio(1)}
                                aria-label={t.workspace.nextSentence}
                                className="inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-2 text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[40px] min-w-[40px]"
                              >
                                <SkipForward className="h-4 w-4" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={onStopAudio}
                                aria-label={t.workspace.stopAudio}
                                className="inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] p-2 text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[40px] min-w-[40px]"
                              >
                                <Square className="h-4 w-4" aria-hidden="true" />
                              </button>
                            </>
                          )}

                          {isThisLessonPlaying && (
                            <span className="text-xs text-[var(--text-secondary)]">
                              {hasNativeVoiceForLang
                                ? t.workspace.audioVoiceNotice
                                : t.workspace.audioVisualSyncNotice}
                            </span>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={onTogglePlainLanguage}
                          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                            accommodations.plainLanguage
                              ? 'border-blue-600 bg-blue-50 text-blue-800'
                              : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                          }`}
                        >
                          <BookOpen className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span>
                            {accommodations.plainLanguage
                              ? t.workspace.plainLanguageToggle
                              : t.workspace.standardTextToggle}
                          </span>
                        </button>
                      </div>

                      {/* Lesson Sentences */}
                      {accommodations.stepByStepChunking ? (
                        <div className="mt-6 space-y-4">
                          <div className="flex items-center justify-between text-xs font-mono-tabular text-[var(--text-secondary)]">
                            <span>
                              {t.workspace.stepModeOf} {stepIndex + 1} / {currentSentences.length}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {currentSentences.map((_, idx) => (
                                <button
                                  key={idx}
                                  type="button"
                                  onClick={() => setStepIndex(idx)}
                                  aria-label={`${t.workspace.stepModeOf} ${idx + 1}`}
                                  className={`h-2.5 w-6 rounded-full transition-colors ${
                                    idx === stepIndex ? 'bg-blue-700' : 'bg-[var(--border-hairline)]'
                                  }`}
                                />
                              ))}
                            </div>
                          </div>

                          <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-6">
                            <p className="text-lg leading-relaxed text-[var(--text-primary)]">
                              <AdaptiveText
                                text={currentSentences[stepIndex] || ''}
                                bionic={accommodations.bionicAnchors}
                                dyslexiaSpacing={accommodations.dyslexiaSpacing}
                              />
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-3">
                            <button
                              type="button"
                              disabled={stepIndex === 0}
                              onClick={() => setStepIndex((prev) => Math.max(0, prev - 1))}
                              className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] disabled:opacity-40 min-h-[40px]"
                            >
                              {t.workspace.prevStep}
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onSpeakSingle(currentSentences[stepIndex] || '', lessonTitle)
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-blue-600/30 bg-blue-50 px-3.5 py-2 text-xs font-semibold text-blue-800 min-h-[40px]"
                            >
                              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.workspace.hearLesson}</span>
                            </button>
                            <button
                              type="button"
                              disabled={stepIndex >= currentSentences.length - 1}
                              onClick={() =>
                                setStepIndex((prev) =>
                                  Math.min(currentSentences.length - 1, prev + 1)
                                )
                              }
                              className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 min-h-[40px]"
                            >
                              {t.workspace.nextStep}
                            </button>
                          </div>
                        </div>
                      ) : (
                        <ol className="mt-6 space-y-3.5">
                          {currentSentences.map((sentence, idx) => {
                            const isSpoken =
                              isThisLessonPlaying && activeSentenceIndex === idx;
                            return (
                              <li
                                key={idx}
                                onClick={() => onPlayLesson(currentSentences, lessonTitle, idx)}
                                className={`cursor-pointer rounded-xl border p-4 transition-colors ${
                                  isSpoken
                                    ? 'border-blue-600 bg-blue-50/70'
                                    : 'border-transparent hover:border-[var(--border-hairline)] hover:bg-[var(--surface-canvas)]'
                                }`}
                              >
                                <div className="flex items-start gap-3">
                                  <span className="mt-0.5 font-mono-tabular text-xs font-semibold text-[var(--text-secondary)] shrink-0">
                                    0{idx + 1}.
                                  </span>
                                  <p className="text-base leading-relaxed text-[var(--text-primary)]">
                                    <AdaptiveText
                                      text={sentence}
                                      bionic={accommodations.bionicAnchors}
                                      dyslexiaSpacing={accommodations.dyslexiaSpacing}
                                    />
                                  </p>
                                </div>
                              </li>
                            );
                          })}
                        </ol>
                      )}

                      {/* Core Anchor & Private Tutor Tip */}
                      <div className="mt-8 grid grid-cols-1 gap-4 pt-6 border-t border-[var(--border-hairline)] md:grid-cols-2">
                        <div className="rounded-xl bg-[var(--surface-subtle)] p-4">
                          <p className="text-xs font-semibold text-[var(--text-secondary)]">
                            {t.workspace.keyConceptTitle}
                          </p>
                          <p className="mt-2 font-mono-tabular text-sm font-medium text-[var(--text-primary)]">
                            {activeLesson.keyConcept[language]}
                          </p>
                        </div>

                        <div className="rounded-xl bg-[var(--surface-subtle)] p-4">
                          <p className="text-xs font-semibold text-[var(--text-secondary)]">
                            {t.workspace.tutorTipTitle}
                          </p>
                          <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                            <AdaptiveText
                              text={activeLesson.tutorTip[language]}
                              bionic={accommodations.bionicAnchors}
                              dyslexiaSpacing={accommodations.dyslexiaSpacing}
                            />
                          </p>
                        </div>
                      </div>

                      {/* Private Notes Box */}
                      <div className="mt-6 pt-6 border-t border-[var(--border-hairline)]">
                        <div className="flex items-center justify-between gap-2">
                          <label
                            htmlFor="lesson-notes"
                            className="text-sm font-semibold text-[var(--text-primary)]"
                          >
                            {t.workspace.privateNotesTitle}
                          </label>
                          <span className="text-xs text-[var(--text-secondary)]">
                            {t.workspace.notesSaved}
                          </span>
                        </div>
                        <textarea
                          id="lesson-notes"
                          rows={2}
                          value={progress.tutorNotes[activeLesson.id] || ''}
                          onChange={(e) => onUpdateNote(activeLesson.id, e.target.value)}
                          placeholder={t.workspace.privateNotesPlaceholder}
                          className="mt-2 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-blue-600"
                        />
                      </div>
                    </article>

                    {/* Interactive Quiz Card */}
                    <section className="rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8">
                      <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                        {t.workspace.quizTitle}
                      </h3>

                      <div className="mt-5 space-y-6">
                        {activeLesson.quiz.map((q, qIdx) => {
                          const chosen = selectedAnswers[q.id];
                          const checked = checkedQuestions[q.id];
                          const isCorrect = checked && chosen === q.correctIndex;
                          const showHint = visibleHints[q.id];

                          return (
                            <div
                              key={q.id}
                              className="pt-5 border-t border-[var(--border-hairline)] first:pt-0 first:border-t-0"
                            >
                              <div className="flex flex-wrap items-start justify-between gap-3">
                                <p className="text-base font-semibold text-[var(--text-primary)] max-w-xl">
                                  <span className="font-mono-tabular text-[var(--text-secondary)] me-2">
                                    {qIdx + 1}.
                                  </span>
                                  <AdaptiveText
                                    text={q.question[language]}
                                    bionic={accommodations.bionicAnchors}
                                    dyslexiaSpacing={accommodations.dyslexiaSpacing}
                                  />
                                </p>

                                <button
                                  type="button"
                                  onClick={() =>
                                    onSpeakSingle(
                                      `${q.question[language]}. ${q.options[language].join(', ')}`,
                                      lessonTitle
                                    )
                                  }
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[36px] whitespace-nowrap"
                                >
                                  <Volume2 className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                                  <span>{t.workspace.hearQuestion}</span>
                                </button>
                              </div>

                              <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {q.options[language].map((opt, optIdx) => {
                                  const selected = chosen === optIdx;
                                  return (
                                    <button
                                      key={optIdx}
                                      type="button"
                                      onClick={() => {
                                        setSelectedAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                                        setCheckedQuestions((prev) => ({ ...prev, [q.id]: false }));
                                      }}
                                      className={`rounded-lg border px-4 py-3 text-start text-sm font-medium transition-colors min-h-[44px] ${
                                        selected
                                          ? 'border-blue-700 bg-blue-50 text-blue-900'
                                          : 'border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                                      }`}
                                    >
                                      <AdaptiveText
                                        text={opt}
                                        bionic={accommodations.bionicAnchors}
                                        dyslexiaSpacing={accommodations.dyslexiaSpacing}
                                      />
                                    </button>
                                  );
                                })}
                              </div>

                              <div className="mt-4 flex flex-wrap items-center gap-3">
                                <button
                                  type="button"
                                  disabled={chosen === undefined}
                                  onClick={() => handleCheckAnswer(activeLesson, q.id, q.correctIndex)}
                                  className="rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 disabled:opacity-40 transition-colors min-h-[40px]"
                                >
                                  {t.workspace.checkAnswer}
                                </button>

                                <button
                                  type="button"
                                  onClick={() =>
                                    setVisibleHints((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                                  }
                                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[40px]"
                                >
                                  <Lightbulb className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                                  <span>{showHint ? t.workspace.hideHint : t.workspace.showHint}</span>
                                </button>
                              </div>

                              {showHint && (
                                <p className="mt-3 rounded-lg bg-amber-50/80 border border-amber-600/25 px-4 py-2.5 text-sm text-amber-950">
                                  {q.hint[language]}
                                </p>
                              )}

                              {checked && (
                                <div
                                  className={`mt-3 flex items-start gap-2.5 rounded-lg border px-4 py-3 text-sm ${
                                    isCorrect
                                      ? 'border-emerald-600/30 bg-emerald-50 text-emerald-950'
                                      : 'border-red-600/30 bg-red-50 text-red-950'
                                  }`}
                                >
                                  {isCorrect ? (
                                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
                                  ) : (
                                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                                  )}
                                  <div>
                                    <p className="font-semibold">
                                      {isCorrect
                                        ? t.workspace.correctFeedback
                                        : t.workspace.tryAgainFeedback}
                                    </p>
                                    {isCorrect && (
                                      <p className="mt-1 text-xs leading-relaxed">
                                        {q.explanation[language]}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </section>
                  </>
                );
              })()}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
};
