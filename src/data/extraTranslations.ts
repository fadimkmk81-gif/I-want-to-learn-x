import { Language } from '../types';

export interface ExtraTranslations {
  viewLabels: {
    overview: string;
    backToOverview: string;
    openStageStudies: string;
    openAudioStudio: string;
    openConceptLab: string;
    openDifficultyHub: string;
  };
  searchAndFilter: {
    searchPlaceholder: string;
    savedOnly: string;
    allLessonsInStage: string;
    noMatches: string;
    clearFilters: string;
    printWorksheet: string;
    stageMastery: string;
  };
  audioBar: {
    sentenceProgress: string;
    playingLabel: string;
    pausedLabel: string;
  };
  labExtras: {
    exploreMode: string;
    challengeMode: string;
    newChallenge: string;
    buildTargetPrompt: string;
    verifyBlocks: string;
    challengeSuccess: string;
    challengeRetry: string;
    presetsTitle: string;
    presets: {
      elementarySound: string;
      middleRipple: string;
      highSpectrum: string;
      uniHarmonic: string;
    };
    letterPairsTitle: string;
    letterPairsSubtitle: string;
  };
}

export const EXTRA_TRANSLATIONS: Record<Language, ExtraTranslations> = {
  en: {
    viewLabels: {
      overview: 'Overview',
      backToOverview: 'All Sections',
      openStageStudies: 'Open Study Library',
      openAudioStudio: 'Open Audio Across Stages',
      openConceptLab: 'Open Concept Lab',
      openDifficultyHub: 'Open Difficulty in Teaching',
    },
    searchAndFilter: {
      searchPlaceholder: 'Search lessons, concepts, or formulas...',
      savedOnly: 'Saved only',
      allLessonsInStage: 'All matching lessons',
      noMatches: 'No lessons match your current filter.',
      clearFilters: 'Clear filters',
      printWorksheet: 'Print Worksheet',
      stageMastery: 'Stage Progress',
    },
    audioBar: {
      sentenceProgress: 'Line',
      playingLabel: 'Audio active',
      pausedLabel: 'Audio paused',
    },
    labExtras: {
      exploreMode: 'Explore',
      challengeMode: 'Practice Challenge',
      newChallenge: 'Next Target',
      buildTargetPrompt: 'Set the blocks to match:',
      verifyBlocks: 'Check Model',
      challengeSuccess: 'Exact visual match.',
      challengeRetry: 'Adjust the sliders so both the whole number and fraction match the target.',
      presetsTitle: 'Stage Wave Presets',
      presets: {
        elementarySound: 'Elementary: Sound Pitch',
        middleRipple: 'Middle: Water Ripples',
        highSpectrum: 'High School: Light Wave',
        uniHarmonic: 'University: Harmonic Signal',
      },
      letterPairsTitle: 'Confusable Letter-Pair Trainer (Dyslexia Support)',
      letterPairsSubtitle: 'Click any letter tile to hear its distinct sound and see a clear visual cue.',
    },
  },
  ar: {
    viewLabels: {
      overview: 'نظرة عامة',
      backToOverview: 'جميع الأقسام',
      openStageStudies: 'افتح مكتبة الدراسة',
      openAudioStudio: 'افتح استوديو الصوت لكل المراحل',
      openConceptLab: 'افتح المختبر التفاعلي',
      openDifficultyHub: 'افتح استوديو صعوبات التدريس',
    },
    searchAndFilter: {
      searchPlaceholder: 'ابحث في الدروس أو القواعد أو المعادلات...',
      savedOnly: 'المحفوظة فقط',
      allLessonsInStage: 'جميع الدروس المطابقة',
      noMatches: 'لا توجد دروس تطابق البحث الحالي.',
      clearFilters: 'مسح التصفية',
      printWorksheet: 'طباعة ورقة العمل',
      stageMastery: 'تقدّم المرحلة',
    },
    audioBar: {
      sentenceProgress: 'سطر',
      playingLabel: 'القراءة الصوتية نشطة',
      pausedLabel: 'الصوت متوقف مؤقتاً',
    },
    labExtras: {
      exploreMode: 'استكشاف حر',
      challengeMode: 'تحدّي عملي',
      newChallenge: 'هدف جديد',
      buildTargetPrompt: 'اضبط المكعبات والكسور لتطابق:',
      verifyBlocks: 'تحقّق من النموذج',
      challengeSuccess: 'مطابقة بصرية دقيقة.',
      challengeRetry: 'عدّل الأشرطة ليطابق العدد الصحيح والكسر معاً الهدف المطلوب.',
      presetsTitle: 'نماذج موجات حسب المرحلة',
      presets: {
        elementarySound: 'ابتدائي: نغمة الصوت',
        middleRipple: 'إعدادي: تموّج الماء',
        highSpectrum: 'ثانوي: موجة الضوء',
        uniHarmonic: 'جامعي: إشارة توافقية',
      },
      letterPairsTitle: 'مدرّب تمييز الحروف المتشابهة (دعم عسر القراءة)',
      letterPairsSubtitle: 'انقر على أي حرف لسماع نطقه ومشاهدة علامته البصرية المميّزة.',
    },
  },
  he: {
    viewLabels: {
      overview: 'סקירה כללית',
      backToOverview: 'כל המדורים',
      openStageStudies: 'פתח את ספריית הלימוד',
      openAudioStudio: 'פתח אולפן שמע לכל השלבים',
      openConceptLab: 'פתח מעבדה חזותית',
      openDifficultyHub: 'פתח מרכז קשיים בהוראה',
    },
    searchAndFilter: {
      searchPlaceholder: 'חפשו שיעורים, מושגים או נוסחאות...',
      savedOnly: 'שמורים בלבד',
      allLessonsInStage: 'כל השיעורים המתאימים',
      noMatches: 'אין שיעורים התואמים לסינון הנוכחי.',
      clearFilters: 'נקה סינון',
      printWorksheet: 'הדפס דף עבודה',
      stageMastery: 'התקדמות בשלב',
    },
    audioBar: {
      sentenceProgress: 'שורה',
      playingLabel: 'השמעה פעילה',
      pausedLabel: 'השמעה מושהית',
    },
    labExtras: {
      exploreMode: 'חקירה חופשית',
      challengeMode: 'אתגר תרגול',
      newChallenge: 'יעד חדש',
      buildTargetPrompt: 'כוונו את הקוביות והשבר כדי להרכיב:',
      verifyBlocks: 'בדוק מודל',
      challengeSuccess: 'התאמה חזותית מדויקת.',
      challengeRetry: 'התאימו את המחוונים כך שגם המספר השלם וגם השבר יתאימו ליעד.',
      presetsTitle: 'מצבי גל לפי שלב חינוכי',
      presets: {
        elementarySound: 'יסודי: גובה צליל',
        middleRipple: 'חטיבה: אדוות מים',
        highSpectrum: 'תיכון: גל אור',
        uniHarmonic: 'אקדמיה: אות הרמוני',
      },
      letterPairsTitle: 'מאמן הבחנה בין אותיות דומות (תמיכה בדיסלקציה)',
      letterPairsSubtitle: 'לחצו על כל אות כדי לשמוע את הצליל ולראות את סימן ההיכר שלה.',
    },
  },
  fr: {
    viewLabels: {
      overview: 'Vue d’ensemble',
      backToOverview: 'Toutes les sections',
      openStageStudies: 'Ouvrir les cours',
      openAudioStudio: 'Ouvrir l’audio tous niveaux',
      openConceptLab: 'Ouvrir le labo visuel',
      openDifficultyHub: 'Ouvrir Difficultés d’enseignement',
    },
    searchAndFilter: {
      searchPlaceholder: 'Rechercher une leçon, notion ou formule...',
      savedOnly: 'Favoris uniquement',
      allLessonsInStage: 'Toutes les leçons',
      noMatches: 'Aucune leçon ne correspond à votre filtre.',
      clearFilters: 'Réinitialiser les filtres',
      printWorksheet: 'Imprimer la fiche',
      stageMastery: 'Progression du niveau',
    },
    audioBar: {
      sentenceProgress: 'Ligne',
      playingLabel: 'Audio actif',
      pausedLabel: 'Audio en pause',
    },
    labExtras: {
      exploreMode: 'Exploration',
      challengeMode: 'Défi pratique',
      newChallenge: 'Nouvelle cible',
      buildTargetPrompt: 'Réglez les blocs et la fraction pour obtenir :',
      verifyBlocks: 'Vérifier le modèle',
      challengeSuccess: 'Correspondance visuelle exacte.',
      challengeRetry: 'Ajustez les curseurs afin que l’entier et la fraction correspondent à la cible.',
      presetsTitle: 'Préréglages par niveau',
      presets: {
        elementarySound: 'Primaire : Hauteur du son',
        middleRipple: 'Collège : Ondes sur l’eau',
        highSpectrum: 'Lycée : Onde lumineuse',
        uniHarmonic: 'Université : Signal harmonique',
      },
      letterPairsTitle: 'Entraîneur de lettres proches (Soutien dyslexie)',
      letterPairsSubtitle: 'Cliquez sur une tuile pour entendre sa prononciation et voir son repère visuel.',
    },
  },
};
