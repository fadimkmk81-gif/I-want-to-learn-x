import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  BookOpen,
  Sliders,
  Volume2,
  Waves,
} from 'lucide-react';
import {
  AccommodationSettings,
  AppView,
  Language,
  SectorId,
  StageId,
  StudyProgress,
} from './types';
import { TRANSLATIONS } from './data/translations';
import { EXTRA_TRANSLATIONS } from './data/extraTranslations';
import { ALL_LESSONS } from './data/curriculum';
import { useAudioNarrator } from './hooks/useAudioNarrator';
import { TopBar } from './components/TopBar';
import { ReadingRuler } from './components/ReadingRuler';
import { LessonWorkspace } from './components/LessonWorkspace';
import { AudioAcrossStages } from './components/AudioAcrossStages';
import { ConceptVisualizer } from './components/ConceptVisualizer';
import { DifficultyInTeachingHub } from './components/DifficultyInTeachingHub';
import { ActiveAudioBanner } from './components/ActiveAudioBanner';

const DEFAULT_ACCOMMODATIONS: AccommodationSettings = {
  dyslexiaSpacing: false,
  bionicAnchors: false,
  stepByStepChunking: false,
  calmTint: false,
  readingRuler: false,
  plainLanguage: false,
  slowAudio: false,
};

const DEFAULT_PROGRESS: StudyProgress = {
  completedLessonIds: [],
  quizScores: {},
  bookmarkedLessonIds: [],
  tutorNotes: {},
};

const STORAGE_LANG_KEY = 'alimni_language_v1';
const STORAGE_ACC_KEY = 'alimni_accommodations_v1';
const STORAGE_PROG_KEY = 'alimni_progress_v1';

const LANGUAGE_ORDER: Language[] = ['ar', 'he', 'en', 'fr'];
const STAGE_ORDER: StageId[] = ['elementary', 'middle', 'high', 'university'];

function viewFromHash(hash: string): AppView {
  const clean = hash.replace(/^#\/?/, '').toLowerCase();
  if (clean === 'studies') return 'studies';
  if (clean === 'audio') return 'audio';
  if (clean === 'lab') return 'lab';
  if (clean === 'difficulty-in-teaching' || clean === 'difficulty') return 'difficulty';
  return 'home';
}

function hashFromView(view: AppView): string {
  if (view === 'studies') return '#/studies';
  if (view === 'audio') return '#/audio';
  if (view === 'lab') return '#/lab';
  if (view === 'difficulty') return '#/difficulty-in-teaching';
  return '#/home';
}

export default function App() {
  const [activeView, setActiveView] = useState<AppView>(() =>
    typeof window !== 'undefined' ? viewFromHash(window.location.hash) : 'home'
  );

  const [language, setLanguage] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY) as Language | null;
      return saved && ['en', 'ar', 'he', 'fr'].includes(saved) ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  const [accommodations, setAccommodations] = useState<AccommodationSettings>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_ACC_KEY);
      return raw ? { ...DEFAULT_ACCOMMODATIONS, ...JSON.parse(raw) } : DEFAULT_ACCOMMODATIONS;
    } catch {
      return DEFAULT_ACCOMMODATIONS;
    }
  });

  const [progress, setProgress] = useState<StudyProgress>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_PROG_KEY);
      return raw ? { ...DEFAULT_PROGRESS, ...JSON.parse(raw) } : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  const [selectedStage, setSelectedStage] = useState<StageId>('elementary');
  const [selectedSector, setSelectedSector] = useState<SectorId | 'all'>('all');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('elem-math');
  const [manualSpeed, setManualSpeed] = useState<number>(1.0);

  const narrator = useAudioNarrator();
  const t = TRANSLATIONS[language];
  const ext = EXTRA_TRANSLATIONS[language];
  const isRtl = language === 'ar' || language === 'he';
  const effectiveAudioSpeed = accommodations.slowAudio ? 0.75 : manualSpeed;

  useEffect(() => {
    const onHashChange = () => {
      setActiveView(viewFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((view: AppView) => {
    setActiveView(view);
    const nextHash = hashFromView(view);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, language);
    } catch {
      // Ignore storage failures
    }
  }, [language, isRtl]);

  useEffect(() => {
    document.documentElement.setAttribute(
      'data-calm-tint',
      accommodations.calmTint ? 'true' : 'false'
    );
    try {
      localStorage.setItem(STORAGE_ACC_KEY, JSON.stringify(accommodations));
    } catch {
      // Ignore storage failures
    }
  }, [accommodations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROG_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage failures
    }
  }, [progress]);

  const matchingLessons = useMemo(() => {
    return ALL_LESSONS.filter(
      (l) =>
        l.stage === selectedStage &&
        (selectedSector === 'all' || l.sector === selectedSector)
    );
  }, [selectedStage, selectedSector]);

  useEffect(() => {
    if (
      matchingLessons.length > 0 &&
      !matchingLessons.some((l) => l.id === selectedLessonId)
    ) {
      setSelectedLessonId(matchingLessons[0].id);
    }
  }, [matchingLessons, selectedLessonId]);

  const handleChangeLanguage = (nextLang: Language) => {
    narrator.stop();
    setLanguage(nextLang);
  };

  const handlePlayStageOverview = (stage: StageId) => {
    const stageInfo = t.stages[stage];
    const stageLessons = ALL_LESSONS.filter((l) => l.stage === stage);
    const intro = `${stageInfo.label} (${stageInfo.grades}). ${stageInfo.summary}`;
    const firstLessonHighlight = stageLessons[0]
      ? `${stageLessons[0].title[language]}. ${stageLessons[0].sentences[language][0]}`
      : '';
    narrator.playSequence(
      [intro, firstLessonHighlight].filter(Boolean),
      language,
      effectiveAudioSpeed,
      stageInfo.label
    );
  };

  const handleToggleBookmark = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.bookmarkedLessonIds.includes(lessonId);
      return {
        ...prev,
        bookmarkedLessonIds: exists
          ? prev.bookmarkedLessonIds.filter((id) => id !== lessonId)
          : [...prev.bookmarkedLessonIds, lessonId],
      };
    });
  };

  const handleMarkComplete = (lessonId: string) => {
    setProgress((prev) => {
      const exists = prev.completedLessonIds.includes(lessonId);
      return {
        ...prev,
        completedLessonIds: exists
          ? prev.completedLessonIds.filter((id) => id !== lessonId)
          : [...prev.completedLessonIds, lessonId],
      };
    });
  };

  const handleRecordQuizScore = (lessonId: string, correct: number, total: number) => {
    setProgress((prev) => ({
      ...prev,
      quizScores: {
        ...prev.quizScores,
        [lessonId]: { correct, total },
      },
    }));
  };

  const handleUpdateNote = (lessonId: string, note: string) => {
    setProgress((prev) => ({
      ...prev,
      tutorNotes: {
        ...prev.tutorNotes,
        [lessonId]: note,
      },
    }));
  };

  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;

  return (
    <div id="top" className="min-h-screen flex flex-col">
      <ReadingRuler enabled={accommodations.readingRuler} />

      <TopBar
        language={language}
        onChangeLanguage={handleChangeLanguage}
        activeView={activeView}
        onNavigate={navigateTo}
        t={t}
      />

      <main className="flex-1">
        {/* Compact Non-Sticky Mobile Navigation */}
        <div className="md:hidden border-b border-[var(--border-hairline)] bg-[var(--surface-card)] px-6 py-2.5 overflow-x-auto">
          <div className="flex items-center gap-5 text-xs font-medium text-[var(--text-secondary)]">
            <button
              type="button"
              onClick={() => navigateTo('home')}
              className={`whitespace-nowrap shrink-0 ${
                activeView === 'home' ? 'font-semibold text-[var(--text-primary)] underline underline-offset-4' : ''
              }`}
            >
              {ext.viewLabels.overview}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('studies')}
              className={`whitespace-nowrap shrink-0 ${
                activeView === 'studies' ? 'font-semibold text-[var(--text-primary)] underline underline-offset-4' : ''
              }`}
            >
              {t.nav.studies}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('audio')}
              className={`whitespace-nowrap shrink-0 ${
                activeView === 'audio' ? 'font-semibold text-[var(--text-primary)] underline underline-offset-4' : ''
              }`}
            >
              {t.nav.audioStudio}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('lab')}
              className={`whitespace-nowrap shrink-0 ${
                activeView === 'lab' ? 'font-semibold text-[var(--text-primary)] underline underline-offset-4' : ''
              }`}
            >
              {t.nav.practiceLab}
            </button>
            <button
              type="button"
              onClick={() => navigateTo('difficulty')}
              className={`whitespace-nowrap shrink-0 font-semibold text-blue-700 ${
                activeView === 'difficulty' ? 'underline underline-offset-4' : ''
              }`}
            >
              {t.nav.difficultyInTeaching}
            </button>
          </div>
        </div>

        {/* Sub-view return breadcrumb bar */}
        {activeView !== 'home' && (
          <div className="border-b border-[var(--border-hairline)] bg-[var(--surface-subtle)]/60">
            <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-6 py-2.5 text-xs">
              <button
                type="button"
                onClick={() => navigateTo('home')}
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
              >
                {isRtl ? (
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                <span>{ext.viewLabels.overview}</span>
              </button>

              <div className="flex flex-wrap items-center gap-1.5">
                {LANGUAGE_ORDER.map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => handleChangeLanguage(code)}
                    className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                      language === code
                        ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {t.languageNames[code]}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* HOME OVERVIEW */}
        {activeView === 'home' && (
          <>
            <section className="py-12 sm:py-16">
              <div className="mx-auto max-w-[1200px] px-6">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-6 flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-medium text-[var(--text-secondary)]">
                        {t.hero.kicker}
                      </p>
                      <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold tracking-tight text-[var(--text-primary)] leading-[1.12] text-balance">
                        {t.hero.title}
                      </h1>
                      <p className="mt-4 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)] max-w-xl">
                        {t.hero.subtitle}
                      </p>

                      {/* 1-Click 4-Language Switcher Bar */}
                      <div className="mt-6 inline-flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1">
                        {LANGUAGE_ORDER.map((code) => (
                          <button
                            key={code}
                            type="button"
                            onClick={() => handleChangeLanguage(code)}
                            className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors min-h-[38px] whitespace-nowrap ${
                              language === code
                                ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                            }`}
                          >
                            {t.languageNames[code]}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => navigateTo('difficulty')}
                        className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px] whitespace-nowrap"
                      >
                        <Sliders className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{t.hero.primaryAction}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => navigateTo('studies')}
                        className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-5 py-3 text-sm font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors min-h-[44px] whitespace-nowrap"
                      >
                        <BookOpen className="h-4 w-4 shrink-0 text-blue-700" aria-hidden="true" />
                        <span>{t.hero.secondaryAction}</span>
                        <DirectionalArrow className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
                    <img
                      src="/src/assets/images/hero_private_study_1797177679391.jpg"
                      alt={t.hero.title}
                      referrerPolicy="no-referrer"
                      className="h-64 sm:h-80 lg:h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  </div>
                </div>

                {/* 4-Column Capability Strip */}
                <div className="mt-10 grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-6 lg:grid-cols-4">
                  <div>
                    <p className="font-mono-tabular text-xs text-[var(--text-secondary)]">01</p>
                    <p className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                      {t.hero.stats.stages}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-xs text-[var(--text-secondary)]">02</p>
                    <p className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                      {t.hero.stats.sectors}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-xs text-[var(--text-secondary)]">03</p>
                    <p className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                      {t.hero.stats.languages}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-xs text-[var(--text-secondary)]">04</p>
                    <p className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                      {t.hero.stats.audio}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick Stage Launcher + Workspaces Directory */}
            <section className="border-t border-[var(--border-hairline)] py-12">
              <div className="mx-auto max-w-[1200px] px-6">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
                      {t.workspace.stageHeading}
                    </h2>
                    <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                      {t.audioSection.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateTo('studies')}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline"
                  >
                    <span>{ext.viewLabels.openStageStudies}</span>
                    <DirectionalArrow className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {STAGE_ORDER.map((stageId, idx) => {
                    const info = t.stages[stageId];
                    const stageCount = ALL_LESSONS.filter((l) => l.stage === stageId).length;
                    const doneCount = ALL_LESSONS.filter(
                      (l) =>
                        l.stage === stageId &&
                        progress.completedLessonIds.includes(l.id)
                    ).length;

                    return (
                      <div
                        key={stageId}
                        className="flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-5"
                      >
                        <div>
                          <div className="flex items-center justify-between text-xs text-[var(--text-secondary)]">
                            <span className="font-mono-tabular">0{idx + 1} · {info.grades}</span>
                            <span className="font-mono-tabular">
                              {doneCount}/{stageCount}
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-lg font-semibold text-[var(--text-primary)]">
                            {info.label}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {info.summary}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center gap-2 pt-3 border-t border-[var(--border-hairline)]">
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedStage(stageId);
                              navigateTo('studies');
                            }}
                            className="flex-1 rounded-lg bg-blue-700 px-3 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors min-h-[38px]"
                          >
                            {t.hero.secondaryAction}
                          </button>
                          <button
                            type="button"
                            onClick={() => handlePlayStageOverview(stageId)}
                            aria-label={t.audioSection.playStageOverview}
                            className="inline-flex items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-2 text-blue-700 hover:bg-[var(--surface-subtle)] min-h-[38px] min-w-[38px]"
                          >
                            <Volume2 className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Direct Workspace Cards for Audio Studio, Concept Lab, and Difficulty in Teaching */}
                <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => navigateTo('audio')}
                    className="flex flex-col items-start justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 text-start hover:border-blue-600 transition-colors"
                  >
                    <div>
                      <Volume2 className="h-5 w-5 text-blue-700" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)]">
                        {t.nav.audioStudio}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {t.audioSection.subtitle}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                      <span>{ext.viewLabels.openAudioStudio}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('lab')}
                    className="flex flex-col items-start justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 text-start hover:border-blue-600 transition-colors"
                  >
                    <div>
                      <Waves className="h-5 w-5 text-blue-700" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)]">
                        {t.lab.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {t.lab.subtitle}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                      <span>{ext.viewLabels.openConceptLab}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => navigateTo('difficulty')}
                    className="flex flex-col items-start justify-between rounded-xl border border-blue-600/40 bg-blue-50/40 p-6 text-start hover:border-blue-700 transition-colors"
                  >
                    <div>
                      <Sliders className="h-5 w-5 text-blue-700" aria-hidden="true" />
                      <h3 className="mt-3 font-display text-lg font-semibold text-[var(--text-primary)]">
                        {t.difficultyHub.sectionTitle}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                        {t.difficultyHub.sectionSubtitle}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700">
                      <span>{ext.viewLabels.openDifficultyHub}</span>
                      <DirectionalArrow className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                </div>
              </div>
            </section>
          </>
        )}

        {/* DEDICATED STUDY SECTORS WORKSPACE */}
        {activeView === 'studies' && (
          <LessonWorkspace
            language={language}
            t={t}
            lessons={ALL_LESSONS}
            selectedStage={selectedStage}
            onSelectStage={setSelectedStage}
            selectedSector={selectedSector}
            onSelectSector={setSelectedSector}
            selectedLessonId={selectedLessonId}
            onSelectLessonId={setSelectedLessonId}
            accommodations={accommodations}
            onTogglePlainLanguage={() =>
              setAccommodations((prev) => ({
                ...prev,
                plainLanguage: !prev.plainLanguage,
              }))
            }
            audioSpeed={effectiveAudioSpeed}
            isPlaying={narrator.isPlaying}
            isPaused={narrator.isPaused}
            activeSentenceIndex={narrator.activeSentenceIndex}
            activeTrackLabel={narrator.activeTrackLabel}
            hasNativeVoiceForLang={narrator.hasNativeVoiceForLang}
            onPlayLesson={(sentences, label, startIndex) =>
              narrator.playSequence(
                sentences,
                language,
                effectiveAudioSpeed,
                label,
                startIndex
              )
            }
            onSpeakSingle={(text, label) =>
              narrator.speakSingle(text, language, effectiveAudioSpeed, label)
            }
            onPauseAudio={narrator.pause}
            onResumeAudio={narrator.resume}
            onStopAudio={narrator.stop}
            onStepAudio={narrator.stepSentence}
            onPlayChime={narrator.playChime}
            progress={progress}
            onToggleBookmark={handleToggleBookmark}
            onMarkComplete={handleMarkComplete}
            onRecordQuizScore={handleRecordQuizScore}
            onUpdateNote={handleUpdateNote}
          />
        )}

        {/* DEDICATED AUDIO ACROSS ALL STAGES STUDIO */}
        {activeView === 'audio' && (
          <AudioAcrossStages
            language={language}
            t={t}
            selectedStage={selectedStage}
            onSelectStage={setSelectedStage}
            audioSpeed={effectiveAudioSpeed}
            onChangeSpeed={(spd) => {
              setManualSpeed(spd);
              if (accommodations.slowAudio && spd > 0.8) {
                setAccommodations((prev) => ({ ...prev, slowAudio: false }));
              }
            }}
            isPlaying={narrator.isPlaying}
            isPaused={narrator.isPaused}
            activeTrackLabel={narrator.activeTrackLabel}
            onPlayStageAudio={handlePlayStageOverview}
            onPause={narrator.pause}
            onResume={narrator.resume}
            onStop={narrator.stop}
          />
        )}

        {/* DEDICATED INTERACTIVE VISUAL CONCEPT LAB */}
        {activeView === 'lab' && (
          <ConceptVisualizer
            language={language}
            t={t}
            audioSpeed={effectiveAudioSpeed}
            onSpeakText={(text, label) =>
              narrator.speakSingle(text, language, effectiveAudioSpeed, label)
            }
            onPlayChime={narrator.playChime}
          />
        )}

        {/* DEDICATED DIFFICULTY IN TEACHING STUDIO */}
        {activeView === 'difficulty' && (
          <DifficultyInTeachingHub
            language={language}
            t={t}
            accommodations={accommodations}
            onUpdateAccommodations={setAccommodations}
            onApplyPartialAccommodations={(patch) =>
              setAccommodations((prev) => ({ ...prev, ...patch }))
            }
            onResetAccommodations={() => setAccommodations(DEFAULT_ACCOMMODATIONS)}
            onSpeakSequence={(sentences, label) =>
              narrator.playSequence(sentences, language, effectiveAudioSpeed, label)
            }
            onPlayChime={narrator.playChime}
          />
        )}
      </main>

      <ActiveAudioBanner
        language={language}
        t={t}
        isPlaying={narrator.isPlaying}
        isPaused={narrator.isPaused}
        activeTrackLabel={narrator.activeTrackLabel}
        activeSentenceIndex={narrator.activeSentenceIndex}
        totalSentences={narrator.totalSentences}
        onPause={narrator.pause}
        onResume={narrator.resume}
        onStop={narrator.stop}
        onStep={narrator.stepSentence}
      />

      <footer className="border-t border-[var(--border-hairline)] bg-[var(--surface-card)] py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-6 sm:flex-row sm:items-center sm:justify-between text-xs text-[var(--text-secondary)]">
          <div>
            <p className="font-semibold text-[var(--text-primary)]">{t.footer.tagline}</p>
            <p className="mt-1">{t.footer.stagesNote}</p>
          </div>
          <p className="font-mono-tabular">
            {t.footer.progressSummary}: {progress.completedLessonIds.length} / {ALL_LESSONS.length}
          </p>
        </div>
      </footer>
    </div>
  );
}
