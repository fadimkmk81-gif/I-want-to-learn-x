import { useCallback, useEffect, useRef, useState } from 'react';
import { Language } from '../types';

const LANG_BCP47: Record<Language, string[]> = {
  en: ['en-US', 'en-GB', 'en'],
  ar: ['ar-SA', 'ar-EG', 'ar-AE', 'ar'],
  he: ['he-IL', 'iw-IL', 'he', 'iw'],
  fr: ['fr-FR', 'fr-CA', 'fr'],
};

export function useAudioNarrator() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number | null>(null);
  const [totalSentences, setTotalSentences] = useState<number>(0);
  const [activeTrackLabel, setActiveTrackLabel] = useState<string>('');
  const [hasSpeechSupport, setHasSpeechSupport] = useState(false);
  const [hasNativeVoiceForLang, setHasNativeVoiceForLang] = useState(true);
  const [voicesLoaded, setVoicesLoaded] = useState<SpeechSynthesisVoice[]>([]);

  const sentencesRef = useRef<string[]>([]);
  const langRef = useRef<Language>('en');
  const rateRef = useRef<number>(1);
  const indexRef = useRef<number>(0);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const watchTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sessionTokenRef = useRef<number>(0);

  useEffect(() => {
    const supported = typeof window !== 'undefined' && 'speechSynthesis' in window;
    setHasSpeechSupport(supported);
    if (!supported) return;

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices();
      if (list.length > 0) setVoicesLoaded(list);
    };

    loadVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices);

    return () => {
      sessionTokenRef.current += 1;
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
      if (watchTimerRef.current) clearTimeout(watchTimerRef.current);
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices);
      window.speechSynthesis.cancel();
    };
  }, []);

  const pickVoice = useCallback(
    (lang: Language): SpeechSynthesisVoice | null => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
      const voices = voicesLoaded.length ? voicesLoaded : window.speechSynthesis.getVoices();
      if (!voices.length) return null;
      const targets = LANG_BCP47[lang];
      for (const prefix of targets) {
        const exact = voices.find((v) => v.lang.toLowerCase() === prefix.toLowerCase());
        if (exact) return exact;
        const partial = voices.find((v) =>
          v.lang.toLowerCase().startsWith(prefix.toLowerCase().split('-')[0])
        );
        if (partial) return partial;
      }
      return null;
    },
    [voicesLoaded]
  );

  const clearTimers = () => {
    if (fallbackTimerRef.current) {
      clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
    if (watchTimerRef.current) {
      clearTimeout(watchTimerRef.current);
      watchTimerRef.current = null;
    }
  };

  const stop = useCallback(() => {
    sessionTokenRef.current += 1;
    clearTimers();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
    setIsPaused(false);
    setActiveSentenceIndex(null);
    setTotalSentences(0);
  }, []);

  const speakAt = useCallback(
    (idx: number, token: number) => {
      if (token !== sessionTokenRef.current) return;
      const list = sentencesRef.current;
      if (idx < 0 || idx >= list.length) {
        setIsPlaying(false);
        setIsPaused(false);
        setActiveSentenceIndex(null);
        setTotalSentences(0);
        return;
      }

      indexRef.current = idx;
      setActiveSentenceIndex(idx);
      setTotalSentences(list.length);
      const text = list[idx];
      const lang = langRef.current;
      const rate = rateRef.current;

      const estimatedMs = Math.max(2000, Math.round((text.length * 64) / rate));

      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
        const voice = pickVoice(lang);
        setHasNativeVoiceForLang(Boolean(voice));

        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = LANG_BCP47[lang][0];
        utter.rate = rate;
        if (voice) utter.voice = voice;

        let advanced = false;
        const advanceNext = () => {
          if (advanced || token !== sessionTokenRef.current) return;
          advanced = true;
          clearTimers();
          speakAt(idx + 1, token);
        };

        utter.onend = advanceNext;
        utter.onerror = () => {
          if (token !== sessionTokenRef.current) return;
          clearTimers();
          fallbackTimerRef.current = setTimeout(advanceNext, estimatedMs);
        };

        try {
          window.speechSynthesis.speak(utter);
          // Fast check at 950ms: if OS speech engine did not actually begin speaking, switch smoothly to visual pacing
          watchTimerRef.current = setTimeout(() => {
            if (token !== sessionTokenRef.current) return;
            if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
              fallbackTimerRef.current = setTimeout(
                advanceNext,
                Math.max(1200, estimatedMs - 950)
              );
            } else {
              // Safety cap in case onend is dropped by browser
              fallbackTimerRef.current = setTimeout(advanceNext, estimatedMs + 6000);
            }
          }, 950);
        } catch {
          fallbackTimerRef.current = setTimeout(advanceNext, estimatedMs);
        }
      } else {
        setHasNativeVoiceForLang(false);
        fallbackTimerRef.current = setTimeout(() => {
          speakAt(idx + 1, token);
        }, estimatedMs);
      }
    },
    [pickVoice]
  );

  const playSequence = useCallback(
    (sentences: string[], lang: Language, rate: number, label: string, startIndex = 0) => {
      clearTimers();
      sessionTokenRef.current += 1;
      const token = sessionTokenRef.current;

      sentencesRef.current = sentences;
      langRef.current = lang;
      rateRef.current = rate;
      setActiveTrackLabel(label);
      setTotalSentences(sentences.length);
      setIsPlaying(true);
      setIsPaused(false);
      speakAt(startIndex, token);
    },
    [speakAt]
  );

  const speakSingle = useCallback(
    (text: string, lang: Language, rate: number, label = '') => {
      playSequence([text], lang, rate, label, 0);
    },
    [playSequence]
  );

  const pause = useCallback(() => {
    clearTimers();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    sessionTokenRef.current += 1;
    setIsPlaying(false);
    setIsPaused(true);
  }, []);

  const resume = useCallback(() => {
    if (!sentencesRef.current.length) return;
    sessionTokenRef.current += 1;
    const token = sessionTokenRef.current;
    setIsPlaying(true);
    setIsPaused(false);
    speakAt(indexRef.current, token);
  }, [speakAt]);

  const stepSentence = useCallback(
    (delta: number) => {
      if (!sentencesRef.current.length) return;
      const nextIdx = Math.max(
        0,
        Math.min(sentencesRef.current.length - 1, indexRef.current + delta)
      );
      sessionTokenRef.current += 1;
      const token = sessionTokenRef.current;
      setIsPlaying(true);
      setIsPaused(false);
      speakAt(nextIdx, token);
    },
    [speakAt]
  );

  const playChime = useCallback((kind: 'success' | 'step' | 'timer') => {
    if (typeof window === 'undefined') return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    try {
      const ctx = new AudioCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';

      if (kind === 'success') {
        osc.frequency.setValueAtTime(523.25, now);
        osc.frequency.exponentialRampToValueAtTime(659.25, now + 0.14);
        gain.gain.setValueAtTime(0.08, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.36);
      } else if (kind === 'timer') {
        osc.frequency.setValueAtTime(440, now);
        osc.frequency.setValueAtTime(554.37, now + 0.18);
        gain.gain.setValueAtTime(0.09, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.56);
      } else {
        osc.frequency.setValueAtTime(392, now);
        gain.gain.setValueAtTime(0.04, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.16);
      }
    } catch {
      // Ignore audio context limits gracefully
    }
  }, []);

  return {
    isPlaying,
    isPaused,
    activeSentenceIndex,
    totalSentences,
    activeTrackLabel,
    hasSpeechSupport,
    hasNativeVoiceForLang,
    playSequence,
    speakSingle,
    pause,
    resume,
    stop,
    stepSentence,
    playChime,
  };
}
