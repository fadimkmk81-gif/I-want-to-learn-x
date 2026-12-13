import React, { useMemo, useState } from 'react';
import {
  Volume2,
  Calculator,
  Waves,
  Type,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
} from 'lucide-react';
import { Language } from '../types';
import { UITranslations } from '../data/translations';
import { EXTRA_TRANSLATIONS } from '../data/extraTranslations';

interface ConceptVisualizerProps {
  language: Language;
  t: UITranslations;
  audioSpeed: number;
  onSpeakText: (text: string, label: string) => void;
  onPlayChime: (kind: 'success' | 'step' | 'timer') => void;
}

type LabTab = 'numberSense' | 'scienceWave' | 'syllableSplitter';

const SAMPLE_WORDS: Record<Language, string[][]> = {
  en: [
    ['wa', 'ter', 'mel', 'on'],
    ['pho', 'to', 'syn', 'the', 'sis'],
    ['al', 'go', 'ri', 'thm'],
    ['e', 'qui', 'lib', 'ri', 'um'],
  ],
  ar: [
    ['مَـدْ', 'رَ', 'سَـة'],
    ['خُـوَارِزْ', 'مِـيَّـة'],
    ['اِسْـتِـيـ', 'عَـاب'],
    ['تَـكَـا', 'فُـؤ'],
  ],
  he: [
    ['אֲ', 'בַ', 'טִּי', 'חַ'],
    ['אַלְ', 'גּוֹ', 'רִיתְם'],
    ['מֶחְ', 'קָ', 'רִים'],
    ['שִׁוּ', 'וּי', 'מִשְׁ', 'קָל'],
  ],
  fr: [
    ['cho', 'co', 'lat'],
    ['pho', 'to', 'syn', 'thèse'],
    ['al', 'go', 'rith', 'me'],
    ['é', 'qui', 'li', 'bre'],
  ],
};

const CONFUSABLE_LETTERS: Record<
  Language,
  Array<{ char: string; cue: string; speak: string }>
> = {
  en: [
    { char: 'b', cue: 'bat then ball (right)', speak: 'b as in ball' },
    { char: 'd', cue: 'doorknob then stem (left)', speak: 'd as in door' },
    { char: 'p', cue: 'stem drops down, bowl right', speak: 'p as in pen' },
    { char: 'q', cue: 'bowl left, tail drops down', speak: 'q as in queen' },
  ],
  ar: [
    { char: 'ب', cue: 'نقطة واحدة تحت السطر', speak: 'باء، مثل بيت' },
    { char: 'ت', cue: 'نقطتان فوق الصحن', speak: 'تاء، مثل تفاح' },
    { char: 'ث', cue: 'ثلاث نقاط فوق الصحن', speak: 'ثاء، مثل ثعلب' },
    { char: 'ن', cue: 'صحن عميق ونقطة في الوسط', speak: 'نون، مثل نور' },
  ],
  he: [
    { char: 'ב', cue: 'בסיס ישר ובולט ימינה', speak: 'בית, כמו בית' },
    { char: 'כ', cue: 'פינה עגולה ללא בליטה', speak: 'כף, כמו כדור' },
    { char: 'ד', cue: 'גג בולט מעט ימינה', speak: 'דלת, כמו דלת' },
    { char: 'ר', cue: 'פינה עגולה וחלקה', speak: 'ריש, כמו רוח' },
  ],
  fr: [
    { char: 'é', cue: 'accent aigu (son fermé)', speak: 'é comme dans école' },
    { char: 'è', cue: 'accent grave (son ouvert)', speak: 'è comme dans mère' },
    { char: 'ê', cue: 'accent circonflexe', speak: 'ê comme dans fête' },
    { char: 'ç', cue: 'cédille (son s doux)', speak: 'ç comme dans garçon' },
  ],
};

const NUMBER_CHALLENGES = [
  { whole: 42, num: 3, den: 5 },
  { whole: 27, num: 2, den: 4 },
  { whole: 65, num: 5, den: 8 },
  { whole: 18, num: 3, den: 6 },
];

function segmentCustomWord(word: string): string[] {
  const cleaned = word.trim();
  if (!cleaned) return [];
  if (cleaned.includes('-')) {
    return cleaned.split('-').filter(Boolean);
  }
  const chunks = cleaned.match(
    /[^aeiouyAEIOUY\u064E\u064F\u0650]*[aeiouyAEIOUY\u064E\u064F\u0650]+(?:[^aeiouyAEIOUY\u064E\u064F\u0650](?![aeiouyAEIOUY]))?/g
  );
  if (chunks && chunks.length > 1) return chunks;

  const chars = Array.from(cleaned);
  const out: string[] = [];
  for (let i = 0; i < chars.length; i += 2) {
    out.push(chars.slice(i, i + 2).join(''));
  }
  return out;
}

export const ConceptVisualizer: React.FC<ConceptVisualizerProps> = ({
  language,
  t,
  onSpeakText,
  onPlayChime,
}) => {
  const ext = EXTRA_TRANSLATIONS[language];
  const [activeTab, setActiveTab] = useState<LabTab>('numberSense');

  // Number Sense & Fraction State
  const [wholeNumber, setWholeNumber] = useState<number>(34);
  const [numerator, setNumerator] = useState<number>(3);
  const [denominator, setDenominator] = useState<number>(4);
  const [numberChallengeMode, setNumberChallengeMode] = useState(false);
  const [challengeIdx, setChallengeIdx] = useState(0);
  const [challengeStatus, setChallengeStatus] = useState<'idle' | 'ok' | 'retry'>('idle');

  // Wave & Functions State
  const [amplitude, setAmplitude] = useState<number>(40);
  const [frequency, setFrequency] = useState<number>(3);
  const [offset, setOffset] = useState<number>(0);

  // Syllable Splitter State
  const [customWord, setCustomWord] = useState<string>('');
  const [selectedSampleIdx, setSelectedSampleIdx] = useState<number>(0);

  const tensCount = Math.floor(wholeNumber / 10);
  const onesCount = wholeNumber % 10;
  const clampedNumerator = Math.min(numerator, denominator);
  const percentage = Math.round((clampedNumerator / denominator) * 100);
  const currentTarget = NUMBER_CHALLENGES[challengeIdx];

  const wavePath = useMemo(() => {
    const width = 560;
    const height = 220;
    const centerY = height / 2 - offset;
    const points: string[] = [];
    for (let x = 0; x <= width; x += 4) {
      const progress = x / width;
      const y = centerY - amplitude * Math.sin(progress * frequency * Math.PI * 2);
      points.push(`${x === 0 ? 'M' : 'L'} ${x} ${y.toFixed(1)}`);
    }
    return points.join(' ');
  }, [amplitude, frequency, offset]);

  const activeChunks = useMemo(() => {
    if (customWord.trim().length > 0) {
      return segmentCustomWord(customWord);
    }
    return SAMPLE_WORDS[language][selectedSampleIdx] || SAMPLE_WORDS[language][0];
  }, [customWord, language, selectedSampleIdx]);

  const handleHearNumberConcept = () => {
    if (language === 'ar') {
      onSpeakText(
        `العدد ${wholeNumber} يتكون من ${tensCount} عشرات و${onesCount} آحاد. والكسر ${clampedNumerator} على ${denominator} يساوي ${percentage} بالمئة.`,
        t.lab.tabs.numberSense
      );
    } else if (language === 'he') {
      onSpeakText(
        `המספר ${wholeNumber} מורכב מ-${tensCount} עשרות ו-${onesCount} יחידות. והשבר ${clampedNumerator} חלקי ${denominator} שווה ל-${percentage} אחוזים.`,
        t.lab.tabs.numberSense
      );
    } else if (language === 'fr') {
      onSpeakText(
        `Le nombre ${wholeNumber} contient ${tensCount} dizaines et ${onesCount} unités. La fraction ${clampedNumerator} sur ${denominator} équivaut à ${percentage} pour cent.`,
        t.lab.tabs.numberSense
      );
    } else {
      onSpeakText(
        `The number ${wholeNumber} has ${tensCount} tens and ${onesCount} ones. The fraction ${clampedNumerator} over ${denominator} equals ${percentage} percent.`,
        t.lab.tabs.numberSense
      );
    }
  };

  const handleHearWaveConcept = () => {
    const text = t.lab.waveLab.summaryTemplate
      .replace('{A}', String(amplitude))
      .replace(/\{f\}/g, String(frequency));
    onSpeakText(text, t.lab.tabs.scienceWave);
  };

  const handleVerifyChallenge = () => {
    const ok =
      wholeNumber === currentTarget.whole &&
      clampedNumerator === currentTarget.num &&
      denominator === currentTarget.den;
    if (ok) {
      setChallengeStatus('ok');
      onPlayChime('success');
    } else {
      setChallengeStatus('retry');
    }
  };

  return (
    <section id="concept-lab" className="py-10 sm:py-14">
      <div className="mx-auto max-w-[1200px] px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--text-primary)] text-balance">
              {t.lab.title}
            </h2>
            <p className="mt-2 text-base leading-relaxed text-[var(--text-secondary)]">
              {t.lab.subtitle}
            </p>
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[var(--surface-subtle)] p-1 border border-[var(--border-hairline)]">
            <button
              type="button"
              onClick={() => setActiveTab('numberSense')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                activeTab === 'numberSense'
                  ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.lab.tabs.numberSense}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('scienceWave')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                activeTab === 'scienceWave'
                  ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Waves className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.lab.tabs.scienceWave}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('syllableSplitter')}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors min-h-[40px] whitespace-nowrap ${
                activeTab === 'syllableSplitter'
                  ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Type className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.lab.tabs.syllableSplitter}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          {activeTab === 'numberSense' && (
            <>
              <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                    {t.lab.numberLab.placeValueTitle}
                  </h3>
                  <div className="mt-4 flex flex-wrap items-end gap-4 min-h-[96px] rounded-lg bg-[var(--surface-subtle)] p-4">
                    <div className="flex items-end gap-2">
                      {Array.from({ length: tensCount }).map((_, idx) => (
                        <div
                          key={`ten-${idx}`}
                          aria-label="Ten rod"
                          className="flex flex-col gap-0.5 rounded bg-blue-700 p-1"
                        >
                          {Array.from({ length: 10 }).map((__, seg) => (
                            <span
                              key={seg}
                              className="block h-1.5 w-3.5 rounded-[1px] bg-blue-100"
                            />
                          ))}
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-end gap-1.5 max-w-[180px]">
                      {Array.from({ length: onesCount }).map((_, idx) => (
                        <span
                          key={`one-${idx}`}
                          aria-label="One unit cube"
                          className="inline-block h-4 w-4 rounded-sm border border-amber-700/40 bg-amber-400"
                        />
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-[var(--text-secondary)] font-mono-tabular">
                    <span>
                      {t.lab.numberLab.tens}: <strong className="text-[var(--text-primary)]">{tensCount}</strong> (×10)
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {t.lab.numberLab.ones}: <strong className="text-[var(--text-primary)]">{onesCount}</strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      = <strong className="text-blue-700">{wholeNumber}</strong>
                    </span>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {t.lab.numberLab.fractionTitle}
                    </h3>
                    <span className="font-mono-tabular text-sm font-semibold text-blue-700">
                      {clampedNumerator}/{denominator} · {percentage}%
                    </span>
                  </div>
                  <div
                    className="mt-4 grid gap-1.5 rounded-lg bg-[var(--surface-subtle)] p-2"
                    style={{ gridTemplateColumns: `repeat(${denominator}, minmax(0, 1fr))` }}
                  >
                    {Array.from({ length: denominator }).map((_, idx) => {
                      const filled = idx < clampedNumerator;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setNumerator(idx + 1);
                            setChallengeStatus('idle');
                          }}
                          aria-label={`Part ${idx + 1} of ${denominator}`}
                          className={`h-12 rounded-md border text-xs font-mono-tabular font-semibold transition-colors ${
                            filled
                              ? 'border-blue-700 bg-blue-600 text-white'
                              : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-secondary)] hover:bg-blue-50'
                          }`}
                        >
                          1/{denominator}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6">
                <div className="space-y-5">
                  {/* Explore vs Challenge Switch */}
                  <div className="flex items-center gap-1 rounded-lg bg-[var(--surface-subtle)] p-1">
                    <button
                      type="button"
                      onClick={() => {
                        setNumberChallengeMode(false);
                        setChallengeStatus('idle');
                      }}
                      className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors min-h-[36px] ${
                        !numberChallengeMode
                          ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {ext.labExtras.exploreMode}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setNumberChallengeMode(true);
                        setChallengeStatus('idle');
                      }}
                      className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors min-h-[36px] ${
                        numberChallengeMode
                          ? 'bg-[var(--surface-card)] text-blue-700 shadow-sm'
                          : 'text-[var(--text-secondary)]'
                      }`}
                    >
                      {ext.labExtras.challengeMode}
                    </button>
                  </div>

                  {numberChallengeMode && (
                    <div className="rounded-xl bg-blue-50 border border-blue-600/20 p-4">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-semibold text-blue-900">
                          {ext.labExtras.buildTargetPrompt}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setChallengeIdx((prev) => (prev + 1) % NUMBER_CHALLENGES.length);
                            setChallengeStatus('idle');
                          }}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
                        >
                          <RefreshCw className="h-3 w-3" aria-hidden="true" />
                          <span>{ext.labExtras.newChallenge}</span>
                        </button>
                      </div>
                      <p className="mt-1.5 font-mono-tabular text-lg font-bold text-blue-950">
                        {currentTarget.whole} &nbsp;+&nbsp; {currentTarget.num}/{currentTarget.den}
                      </p>
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <label htmlFor="whole-slider">{t.lab.numberLab.wholeUnits}</label>
                      <span className="font-mono-tabular font-semibold text-blue-700">
                        {wholeNumber}
                      </span>
                    </div>
                    <input
                      id="whole-slider"
                      type="range"
                      min={1}
                      max={99}
                      value={wholeNumber}
                      onChange={(e) => {
                        setWholeNumber(Number(e.target.value));
                        setChallengeStatus('idle');
                      }}
                      className="mt-2 w-full accent-blue-700"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <label htmlFor="num-slider">{t.lab.numberLab.numerator}</label>
                      <span className="font-mono-tabular font-semibold text-blue-700">
                        {clampedNumerator}
                      </span>
                    </div>
                    <input
                      id="num-slider"
                      type="range"
                      min={0}
                      max={denominator}
                      value={clampedNumerator}
                      onChange={(e) => {
                        setNumerator(Number(e.target.value));
                        setChallengeStatus('idle');
                      }}
                      className="mt-2 w-full accent-blue-700"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <label htmlFor="den-slider">{t.lab.numberLab.denominator}</label>
                      <span className="font-mono-tabular font-semibold text-blue-700">
                        {denominator}
                      </span>
                    </div>
                    <input
                      id="den-slider"
                      type="range"
                      min={2}
                      max={12}
                      value={denominator}
                      onChange={(e) => {
                        const nextDen = Number(e.target.value);
                        setDenominator(nextDen);
                        if (numerator > nextDen) setNumerator(nextDen);
                        setChallengeStatus('idle');
                      }}
                      className="mt-2 w-full accent-blue-700"
                    />
                  </div>

                  {numberChallengeMode && challengeStatus !== 'idle' && (
                    <div
                      className={`flex items-start gap-2 rounded-lg border p-3 text-xs ${
                        challengeStatus === 'ok'
                          ? 'border-emerald-600/30 bg-emerald-50 text-emerald-950'
                          : 'border-amber-600/30 bg-amber-50 text-amber-950'
                      }`}
                    >
                      {challengeStatus === 'ok' ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-700 shrink-0" aria-hidden="true" />
                      ) : (
                        <AlertCircle className="h-4 w-4 text-amber-700 shrink-0" aria-hidden="true" />
                      )}
                      <span>
                        {challengeStatus === 'ok'
                          ? ext.labExtras.challengeSuccess
                          : ext.labExtras.challengeRetry}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border-hairline)] flex flex-col gap-2">
                  {numberChallengeMode && (
                    <button
                      type="button"
                      onClick={handleVerifyChallenge}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 transition-colors min-h-[44px]"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{ext.labExtras.verifyBlocks}</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={handleHearNumberConcept}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
                  >
                    <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.lab.numberLab.hearConcept}</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'scienceWave' && (
            <>
              <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tabular text-[var(--text-secondary)]">
                  <span>
                    {t.lab.waveLab.peakValue}: <strong className="text-[var(--text-primary)]">{amplitude} px</strong>
                  </span>
                  <span>
                    {t.lab.waveLab.periodValue}: <strong className="text-blue-700">{frequency} Hz</strong>
                  </span>
                </div>

                <div className="mt-4 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[#0F172A] p-3">
                  <svg
                    viewBox="0 0 560 220"
                    className="w-full h-56"
                    role="img"
                    aria-label="Interactive wave coordinate graph"
                  >
                    {[55, 110, 165].map((y) => (
                      <line key={y} x1="0" y1={y} x2="560" y2={y} stroke="#1E293B" strokeWidth="1" />
                    ))}
                    {[140, 280, 420].map((x) => (
                      <line key={x} x1={x} y1="0" x2={x} y2="220" stroke="#1E293B" strokeWidth="1" />
                    ))}
                    <line x1="0" y1="110" x2="560" y2="110" stroke="#475569" strokeDasharray="4 4" />
                    <path d={wavePath} fill="none" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                  </svg>
                </div>

                <p className="mt-3 text-sm text-[var(--text-secondary)] font-mono-tabular">
                  y(x) = {amplitude} · sin(2π · {frequency}x) {offset >= 0 ? `+ ${offset}` : `− ${Math.abs(offset)}`}
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6">
                <div className="space-y-5">
                  <div>
                    <p className="text-xs font-semibold text-[var(--text-secondary)]">
                      {ext.labExtras.presetsTitle}
                    </p>
                    <div className="mt-2 grid grid-cols-2 gap-1.5">
                      {[
                        { label: ext.labExtras.presets.elementarySound, a: 28, f: 2, o: 0 },
                        { label: ext.labExtras.presets.middleRipple, a: 45, f: 4, o: 0 },
                        { label: ext.labExtras.presets.highSpectrum, a: 62, f: 7, o: 0 },
                        { label: ext.labExtras.presets.uniHarmonic, a: 76, f: 5, o: 18 },
                      ].map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => {
                            setAmplitude(preset.a);
                            setFrequency(preset.f);
                            setOffset(preset.o);
                          }}
                          className="rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-2.5 py-2 text-start text-[11px] font-medium text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] min-h-[38px]"
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <label htmlFor="amp-slider">{t.lab.waveLab.amplitude}</label>
                      <span className="font-mono-tabular font-semibold text-blue-700">{amplitude}</span>
                    </div>
                    <input
                      id="amp-slider"
                      type="range"
                      min={10}
                      max={85}
                      value={amplitude}
                      onChange={(e) => setAmplitude(Number(e.target.value))}
                      className="mt-2 w-full accent-blue-700"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <label htmlFor="freq-slider">{t.lab.waveLab.frequency}</label>
                      <span className="font-mono-tabular font-semibold text-blue-700">{frequency}</span>
                    </div>
                    <input
                      id="freq-slider"
                      type="range"
                      min={1}
                      max={8}
                      value={frequency}
                      onChange={(e) => setFrequency(Number(e.target.value))}
                      className="mt-2 w-full accent-blue-700"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-sm font-medium">
                      <label htmlFor="offset-slider">{t.lab.waveLab.damping}</label>
                      <span className="font-mono-tabular font-semibold text-blue-700">{offset}</span>
                    </div>
                    <input
                      id="offset-slider"
                      type="range"
                      min={-40}
                      max={40}
                      value={offset}
                      onChange={(e) => setOffset(Number(e.target.value))}
                      className="mt-2 w-full accent-blue-700"
                    />
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={handleHearWaveConcept}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
                  >
                    <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.lab.waveLab.hearPhysics}</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'syllableSplitter' && (
            <>
              <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                      {t.lab.syllableLab.title}
                    </h3>
                    <span className="font-mono-tabular text-xs font-medium text-[var(--text-secondary)]">
                      {t.lab.syllableLab.syllableCount}: {activeChunks.length}
                    </span>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3 min-h-[140px] rounded-xl bg-[var(--surface-subtle)] p-6">
                    {activeChunks.map((chunk, idx) => {
                      const tint =
                        idx % 3 === 0
                          ? 'border-blue-600/30 bg-blue-50 text-blue-900'
                          : idx % 3 === 1
                          ? 'border-emerald-600/30 bg-emerald-50 text-emerald-900'
                          : 'border-amber-600/30 bg-amber-50 text-amber-900';
                      return (
                        <button
                          key={`${chunk}-${idx}`}
                          type="button"
                          onClick={() => onSpeakText(chunk, chunk)}
                          className={`rounded-xl border px-5 py-3 font-display text-2xl sm:text-3xl font-semibold transition-transform hover:-translate-y-0.5 ${tint}`}
                        >
                          {chunk}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Dyslexia Letter-Pair Discrimination Trainer */}
                <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                  <p className="text-xs font-semibold text-[var(--text-primary)]">
                    {ext.labExtras.letterPairsTitle}
                  </p>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {ext.labExtras.letterPairsSubtitle}
                  </p>
                  <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {CONFUSABLE_LETTERS[language].map((item) => (
                      <button
                        key={item.char}
                        type="button"
                        onClick={() => onSpeakText(item.speak, item.char)}
                        className="flex flex-col items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-canvas)] p-3 hover:border-blue-600 transition-colors"
                      >
                        <span className="font-display text-2xl font-bold text-blue-700">
                          {item.char}
                        </span>
                        <span className="mt-1 text-[11px] text-center text-[var(--text-secondary)]">
                          {item.cue}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--border-hairline)]">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    {t.lab.syllableLab.chooseWord}:
                  </span>
                  {SAMPLE_WORDS[language].map((parts, idx) => (
                    <button
                      key={parts.join('')}
                      type="button"
                      onClick={() => {
                        setCustomWord('');
                        setSelectedSampleIdx(idx);
                      }}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors min-h-[36px] ${
                        !customWord && selectedSampleIdx === idx
                          ? 'border-blue-600 bg-blue-50 text-blue-800'
                          : 'border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--text-primary)] hover:bg-[var(--surface-subtle)]'
                      }`}
                    >
                      {parts.join('')}
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between rounded-xl border border-[var(--border-hairline)] bg-[var(--surface-card)] p-6">
                <div>
                  <label
                    htmlFor="custom-syllable-input"
                    className="block text-sm font-semibold text-[var(--text-primary)]"
                  >
                    {t.lab.syllableLab.splitAction}
                  </label>
                  <input
                    id="custom-syllable-input"
                    type="text"
                    value={customWord}
                    onChange={(e) => setCustomWord(e.target.value)}
                    placeholder={t.lab.syllableLab.customWordPlaceholder}
                    className="mt-2 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-3.5 py-2.5 text-base text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-blue-600"
                  />
                </div>

                <div className="mt-6 pt-5 border-t border-[var(--border-hairline)]">
                  <button
                    type="button"
                    onClick={() =>
                      onSpeakText(
                        activeChunks.join(' ... '),
                        activeChunks.join('')
                      )
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 transition-colors min-h-[44px]"
                  >
                    <Volume2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.lab.syllableLab.hearSlowly}</span>
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
};
