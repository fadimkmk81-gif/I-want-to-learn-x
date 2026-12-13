import React, { useEffect, useMemo, useState } from 'react';
import {
  Sliders,
  BookMarked,
  ClipboardCheck,
  Volume2,
  Check,
  Copy,
  RotateCcw,
  Timer,
  Play,
  Pause,
  CheckCircle2,
  XCircle,
  Printer,
} from 'lucide-react';
import { EXTRA_TRANSLATIONS } from '../data/extraTranslations';
import {
  AccommodationSettings,
  ChallengeId,
  DifficultyProfileId,
  Language,
  SectorId,
  StageId,
} from '../types';
import { UITranslations } from '../data/translations';
import {
  DIFFICULTY_PROFILES,
  buildInterventionPlan,
} from '../data/difficultyInTeaching';
import { AdaptiveText } from './AdaptiveText';

interface DifficultyInTeachingHubProps {
  language: Language;
  t: UITranslations;
  accommodations: AccommodationSettings;
  onUpdateAccommodations: (next: AccommodationSettings) => void;
  onApplyPartialAccommodations: (patch: Partial<AccommodationSettings>) => void;
  onResetAccommodations: () => void;
  onSpeakSequence: (sentences: string[], label: string) => void;
  onPlayChime: (kind: 'success' | 'step' | 'timer') => void;
}

type HubTab = 'accommodations' | 'playbooks' | 'planner';

const TOGGLE_KEYS: (keyof AccommodationSettings)[] = [
  'dyslexiaSpacing',
  'bionicAnchors',
  'stepByStepChunking',
  'calmTint',
  'readingRuler',
  'plainLanguage',
  'slowAudio',
];

const STAGES: StageId[] = ['elementary', 'middle', 'high', 'university'];
const SECTORS: SectorId[] = [
  'math',
  'science',
  'languages',
  'humanities',
  'technology',
  'skills',
];
const CHALLENGES: ChallengeId[] = [
  'reading_decoding',
  'number_sense',
  'focus_memory',
  'language_auditory',
  'writing_organization',
  'exam_anxiety',
];

export const DifficultyInTeachingHub: React.FC<DifficultyInTeachingHubProps> = ({
  language,
  t,
  accommodations,
  onUpdateAccommodations,
  onApplyPartialAccommodations,
  onResetAccommodations,
  onSpeakSequence,
  onPlayChime,
}) => {
  const [activeTab, setActiveTab] = useState<HubTab>('accommodations');
  const [selectedProfileId, setSelectedProfileId] =
    useState<DifficultyProfileId>('dyslexia');
  const [appliedProfileBanner, setAppliedProfileBanner] = useState<string | null>(
    null
  );

  // Focus Pacing Timer State
  const [blockMinutes, setBlockMinutes] = useState<number>(10);
  const [secondsLeft, setSecondsLeft] = useState<number>(600);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  // 1-on-1 Diagnostic Planner State
  const [planStage, setPlanStage] = useState<StageId>('elementary');
  const [planSector, setPlanSector] = useState<SectorId>('math');
  const [planChallenge, setPlanChallenge] =
    useState<ChallengeId>('reading_decoding');
  const [copiedPlan, setCopiedPlan] = useState<boolean>(false);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          onPlayChime('timer');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning, onPlayChime]);

  const activeSupportCount = useMemo(
    () => Object.values(accommodations).filter(Boolean).length,
    [accommodations]
  );

  const activeProfile = useMemo(
    () =>
      DIFFICULTY_PROFILES.find((p) => p.id === selectedProfileId) ||
      DIFFICULTY_PROFILES[0],
    [selectedProfileId]
  );

  const generatedPlan = useMemo(
    () => buildInterventionPlan(language, planStage, planSector, planChallenge),
    [language, planStage, planSector, planChallenge]
  );

  const formattedTime = `${String(Math.floor(secondsLeft / 60)).padStart(
    2,
    '0'
  )}:${String(secondsLeft % 60).padStart(2, '0')}`;

  const handleToggle = (key: keyof AccommodationSettings) => {
    onUpdateAccommodations({
      ...accommodations,
      [key]: !accommodations[key],
    });
  };

  const handleCopyPlan = async () => {
    const text = [
      `${t.difficultyHub.sectionTitle} — ${t.stages[planStage].label} · ${t.sectors[planSector]}`,
      `${t.difficultyHub.planOutput.rootInsight}: ${generatedPlan.insight}`,
      `${t.difficultyHub.planOutput.beforeSession}: ${generatedPlan.before}`,
      `${t.difficultyHub.planOutput.duringSession}: ${generatedPlan.during}`,
      `${t.difficultyHub.planOutput.afterSession}: ${generatedPlan.after}`,
    ].join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopiedPlan(true);
      window.setTimeout(() => setCopiedPlan(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <section
      id="difficulty-in-teaching"
      className="border-t border-[var(--border-hairline)] py-16"
    >
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Studio Header Split with Editorial Photograph */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold text-blue-700">
                {t.difficultyHub.activeCountLabel}:{' '}
                <span className="font-mono-tabular">{activeSupportCount} / 7</span>
              </p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
                {t.difficultyHub.sectionTitle}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] max-w-2xl">
                {t.difficultyHub.sectionSubtitle}
              </p>
            </div>

            {/* 3 Primary Studio Tabs */}
            <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)] p-1.5 w-fit">
              <button
                type="button"
                onClick={() => setActiveTab('accommodations')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                  activeTab === 'accommodations'
                    ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <Sliders className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.difficultyHub.tabs.accommodations}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('playbooks')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                  activeTab === 'playbooks'
                    ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <BookMarked className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.difficultyHub.tabs.playbooks}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('planner')}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                  activeTab === 'planner'
                    ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                }`}
              >
                <ClipboardCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.difficultyHub.tabs.planner}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-subtle)]">
            <img
              src="/src/assets/images/difficulty_teaching_studio_1797177677408.jpg"
              alt={t.difficultyHub.sectionTitle}
              referrerPolicy="no-referrer"
              className="h-56 lg:h-full w-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
          </div>
        </div>

        {/* TAB 1: LIVE CLASSROOM ACCOMMODATIONS + FOCUS TIMER */}
        {activeTab === 'accommodations' && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
                <div>
                  <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                    {t.difficultyHub.accommodationsTitle}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--text-secondary)]">
                    {t.difficultyHub.accommodationsSubtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onResetAccommodations}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[40px] whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{t.difficultyHub.resetAll}</span>
                </button>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {TOGGLE_KEYS.map((key) => {
                  const enabled = accommodations[key];
                  const copy = t.difficultyHub.toggles[key];
                  return (
                    <button
                      key={key}
                      type="button"
                      role="switch"
                      aria-checked={enabled}
                      onClick={() => handleToggle(key)}
                      className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-start transition-colors min-h-[44px] ${
                        enabled
                          ? 'border-blue-600 bg-blue-50/70'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-canvas)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      <div>
                        <p className="text-sm font-semibold text-[var(--text-primary)]">
                          {copy.title}
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                          {copy.desc}
                        </p>
                      </div>
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                          enabled ? 'bg-blue-700 justify-end' : 'bg-slate-300 justify-start'
                        }`}
                      >
                        <span className="h-5 w-5 rounded-full bg-white shadow-sm" />
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Live Typography Preview */}
              <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-semibold text-[var(--text-secondary)]">
                    {t.difficultyHub.previewTitle}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onSpeakSequence(
                        [t.difficultyHub.previewSentence],
                        t.difficultyHub.previewTitle
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[36px]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                    <span>{t.workspace.hearLesson}</span>
                  </button>
                </div>
                <p className="mt-3 rounded-xl bg-[var(--surface-subtle)] p-4 text-base leading-relaxed text-[var(--text-primary)]">
                  <AdaptiveText
                    text={t.difficultyHub.previewSentence}
                    bionic={accommodations.bionicAnchors}
                    dyslexiaSpacing={accommodations.dyslexiaSpacing}
                  />
                </p>
              </div>
            </div>

            {/* Focus Pacing Timer Card */}
            <div className="lg:col-span-4 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <Timer className="h-4 w-4 text-blue-700 shrink-0" aria-hidden="true" />
                <span>{t.difficultyHub.timer.title}</span>
              </div>

              <div className="mt-5 rounded-xl bg-[var(--surface-subtle)] p-6 text-center">
                <p className="font-mono-tabular text-4xl font-semibold tracking-tight text-[var(--text-primary)]">
                  {formattedTime}
                </p>
                <p className="mt-1.5 text-xs text-[var(--text-secondary)]">
                  {timerRunning
                    ? t.difficultyHub.timer.focusRunning
                    : t.difficultyHub.timer.focusReady}
                </p>
              </div>

              <div className="mt-5">
                <p className="text-xs font-medium text-[var(--text-secondary)]">
                  {t.difficultyHub.timer.minutesLabel}
                </p>
                <div className="mt-2 grid grid-cols-4 gap-1.5">
                  {[5, 10, 15, 20].map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => {
                        setTimerRunning(false);
                        setBlockMinutes(mins);
                        setSecondsLeft(mins * 60);
                      }}
                      className={`rounded-lg border py-2 text-xs font-mono-tabular font-semibold transition-colors min-h-[38px] ${
                        blockMinutes === mins
                          ? 'border-blue-700 bg-blue-50 text-blue-800'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-canvas)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      {mins}m
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTimerRunning((prev) => !prev)}
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-800 min-h-[42px]"
                >
                  {timerRunning ? (
                    <>
                      <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.difficultyHub.timer.pause}</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.difficultyHub.timer.start}</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTimerRunning(false);
                    setSecondsLeft(blockMinutes * 60);
                  }}
                  className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-2.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[42px]"
                >
                  {t.difficultyHub.timer.reset}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: 6 SPECIALIZED TEACHING DIFFICULTY PLAYBOOKS */}
        {activeTab === 'playbooks' && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-4 space-y-2.5">
              {DIFFICULTY_PROFILES.map((profile, idx) => {
                const active = profile.id === selectedProfileId;
                return (
                  <button
                    key={profile.id}
                    type="button"
                    onClick={() => setSelectedProfileId(profile.id)}
                    className={`w-full rounded-xl border p-4 text-start transition-colors ${
                      active
                        ? 'border-blue-600 bg-[var(--surface-card)] ring-1 ring-blue-600/20'
                        : 'border-[var(--border-hairline)] bg-[var(--surface-card)] hover:bg-[var(--surface-subtle)]'
                    }`}
                  >
                    <p className="font-mono-tabular text-xs text-[var(--text-secondary)]">
                      0{idx + 1}
                    </p>
                    <h3 className="mt-1 font-display text-base font-semibold text-[var(--text-primary)]">
                      {profile.title[language]}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {profile.subtitle[language]}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-[var(--border-hairline)]">
                <div className="max-w-xl">
                  <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                    {activeProfile.title[language]}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--text-secondary)]">
                    {activeProfile.subtitle[language]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSpeakSequence(
                        [
                          activeProfile.title[language],
                          ...activeProfile.multisensorySteps[language],
                        ],
                        activeProfile.title[language]
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[40px]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                    <span>{t.difficultyHub.hearPlaybook}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onApplyPartialAccommodations(activeProfile.recommendedSettings);
                      setAppliedProfileBanner(activeProfile.id);
                      window.setTimeout(() => setAppliedProfileBanner(null), 2600);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-blue-700 px-4 py-2 text-xs font-semibold text-white hover:bg-blue-800 transition-colors min-h-[40px]"
                  >
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {appliedProfileBanner === activeProfile.id
                        ? t.difficultyHub.appliedConfirmation
                        : t.difficultyHub.applyRecommended}
                    </span>
                  </button>
                </div>
              </div>

              {/* Stage-by-Stage Signs */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.difficultyHub.stageObservationLabel}
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {STAGES.map((stg) => (
                    <div
                      key={stg}
                      className="rounded-xl bg-[var(--surface-subtle)] p-4"
                    >
                      <p className="text-xs font-semibold text-blue-800">
                        {t.stages[stg].label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                        {activeProfile.observedSigns[stg][language]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Multisensory Steps */}
              <div className="mt-6 pt-6 border-t border-[var(--border-hairline)]">
                <h4 className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.difficultyHub.multisensoryLabel}
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {activeProfile.multisensorySteps[language].map((step, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-primary)]"
                    >
                      <span className="font-mono-tabular text-xs font-semibold text-blue-700 mt-1">
                        0{idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Do vs Avoid */}
              <div className="mt-6 grid grid-cols-1 gap-4 pt-6 border-t border-[var(--border-hairline)] md:grid-cols-2">
                <div className="rounded-xl bg-emerald-50/70 border border-emerald-600/20 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-900">
                    <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                    <span>{t.difficultyHub.doLabel}</span>
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-emerald-950">
                    {activeProfile.doPractices[language].map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl bg-red-50/70 border border-red-600/20 p-4">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-red-900">
                    <XCircle className="h-4 w-4 text-red-700 shrink-0" aria-hidden="true" />
                    <span>{t.difficultyHub.avoidLabel}</span>
                  </p>
                  <ul className="mt-2.5 space-y-2 text-sm text-red-950">
                    {activeProfile.avoidPractices[language].map((item, i) => (
                      <li key={i}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: 1-ON-1 DIAGNOSTIC & INTERVENTION PLANNER */}
        {activeTab === 'planner' && (
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 space-y-5">
              <div>
                <h3 className="font-display text-xl font-semibold text-[var(--text-primary)]">
                  {t.difficultyHub.plannerTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {t.difficultyHub.plannerSubtitle}
                </p>
              </div>

              <div>
                <label
                  htmlFor="planner-stage"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {t.difficultyHub.selectStage}
                </label>
                <select
                  id="planner-stage"
                  value={planStage}
                  onChange={(e) => setPlanStage(e.target.value as StageId)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] min-h-[44px]"
                >
                  {STAGES.map((s) => (
                    <option key={s} value={s}>
                      {t.stages[s].label} ({t.stages[s].grades})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="planner-sector"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {t.difficultyHub.selectSector}
                </label>
                <select
                  id="planner-sector"
                  value={planSector}
                  onChange={(e) => setPlanSector(e.target.value as SectorId)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] min-h-[44px]"
                >
                  {SECTORS.map((sec) => (
                    <option key={sec} value={sec}>
                      {t.sectors[sec]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="planner-challenge"
                  className="block text-xs font-semibold text-[var(--text-secondary)]"
                >
                  {t.difficultyHub.selectChallenge}
                </label>
                <select
                  id="planner-challenge"
                  value={planChallenge}
                  onChange={(e) => setPlanChallenge(e.target.value as ChallengeId)}
                  className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3 py-2.5 text-sm font-medium text-[var(--text-primary)] min-h-[44px]"
                >
                  {CHALLENGES.map((ch) => (
                    <option key={ch} value={ch}>
                      {t.difficultyHub.challenges[ch]}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-hairline)]">
                <div className="text-xs font-medium text-[var(--text-secondary)]">
                  <span>{t.stages[planStage].label}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{t.sectors[planSector]}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSpeakSequence(
                        [
                          generatedPlan.insight,
                          generatedPlan.before,
                          generatedPlan.during,
                          generatedPlan.after,
                        ],
                        t.difficultyHub.plannerTitle
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[38px]"
                  >
                    <Volume2 className="h-3.5 w-3.5 text-blue-700" aria-hidden="true" />
                    <span>{t.difficultyHub.planOutput.hearPlan}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyPlan}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[38px]"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {copiedPlan
                        ? t.difficultyHub.planOutput.copied
                        : t.difficultyHub.planOutput.copyPlan}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-card)] px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[38px]"
                  >
                    <Printer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{EXTRA_TRANSLATIONS[language].searchAndFilter.printWorksheet}</span>
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="rounded-xl bg-[var(--surface-subtle)] p-4">
                  <p className="text-xs font-semibold text-blue-800">
                    {t.difficultyHub.planOutput.rootInsight}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-primary)]">
                    {generatedPlan.insight}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-xl border border-[var(--border-hairline)] p-4">
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      01 · {t.difficultyHub.planOutput.beforeSession}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {generatedPlan.before}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-hairline)] p-4">
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      02 · {t.difficultyHub.planOutput.duringSession}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {generatedPlan.during}
                    </p>
                  </div>

                  <div className="rounded-xl border border-[var(--border-hairline)] p-4">
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      03 · {t.difficultyHub.planOutput.afterSession}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-primary)]">
                      {generatedPlan.after}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    onApplyPartialAccommodations(generatedPlan.recommendedSettings);
                    onPlayChime('success');
                    setActiveTab('accommodations');
                  }}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
                >
                  <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{t.difficultyHub.planOutput.applyPlanSettings}</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
