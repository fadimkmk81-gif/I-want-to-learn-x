import { Language, SectorId, StageId } from '../types';

export interface UITranslations {
  brandName: string;
  languageNames: Record<Language, string>;
  nav: {
    studies: string;
    audioStudio: string;
    practiceLab: string;
    difficultyInTeaching: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    primaryAction: string;
    secondaryAction: string;
    stats: {
      stages: string;
      sectors: string;
      languages: string;
      audio: string;
    };
  };
  stages: Record<StageId, { label: string; grades: string; summary: string }>;
  sectors: Record<SectorId | 'all', string>;
  workspace: {
    stageHeading: string;
    sectorHeading: string;
    lessonsAvailable: string;
    hearLesson: string;
    pauseAudio: string;
    resumeAudio: string;
    stopAudio: string;
    prevSentence: string;
    nextSentence: string;
    speedLabel: string;
    plainLanguageToggle: string;
    standardTextToggle: string;
    stepModeOf: string;
    prevStep: string;
    nextStep: string;
    keyConceptTitle: string;
    tutorTipTitle: string;
    bookmarkLesson: string;
    bookmarked: string;
    markComplete: string;
    completedLabel: string;
    privateNotesTitle: string;
    privateNotesPlaceholder: string;
    notesSaved: string;
    quizTitle: string;
    hearQuestion: string;
    showHint: string;
    hideHint: string;
    checkAnswer: string;
    correctFeedback: string;
    tryAgainFeedback: string;
    activeAccommodationsNote: string;
    audioVoiceNotice: string;
    audioVisualSyncNotice: string;
  };
  audioSection: {
    title: string;
    subtitle: string;
    stageAudioLabel: string;
    playStageOverview: string;
    nowPlaying: string;
    readyToListen: string;
    allStagesIncluded: string;
  };
  lab: {
    title: string;
    subtitle: string;
    tabs: {
      numberSense: string;
      scienceWave: string;
      syllableSplitter: string;
    };
    numberLab: {
      wholeUnits: string;
      numerator: string;
      denominator: string;
      placeValueTitle: string;
      fractionTitle: string;
      hearConcept: string;
      tens: string;
      ones: string;
      ratioReadout: string;
    };
    waveLab: {
      amplitude: string;
      frequency: string;
      damping: string;
      hearPhysics: string;
      peakValue: string;
      periodValue: string;
      summaryTemplate: string;
    };
    syllableLab: {
      title: string;
      chooseWord: string;
      customWordPlaceholder: string;
      splitAction: string;
      hearSlowly: string;
      syllableCount: string;
    };
  };
  difficultyHub: {
    sectionTitle: string;
    sectionSubtitle: string;
    tabs: {
      accommodations: string;
      playbooks: string;
      planner: string;
    };
    accommodationsTitle: string;
    accommodationsSubtitle: string;
    resetAll: string;
    activeCountLabel: string;
    previewTitle: string;
    previewSentence: string;
    toggles: {
      dyslexiaSpacing: { title: string; desc: string };
      bionicAnchors: { title: string; desc: string };
      stepByStepChunking: { title: string; desc: string };
      calmTint: { title: string; desc: string };
      readingRuler: { title: string; desc: string };
      plainLanguage: { title: string; desc: string };
      slowAudio: { title: string; desc: string };
    };
    timer: {
      title: string;
      start: string;
      pause: string;
      reset: string;
      minutesLabel: string;
      focusRunning: string;
      focusReady: string;
    };
    playbooksTitle: string;
    playbooksSubtitle: string;
    stageObservationLabel: string;
    multisensoryLabel: string;
    doLabel: string;
    avoidLabel: string;
    applyRecommended: string;
    appliedConfirmation: string;
    hearPlaybook: string;
    plannerTitle: string;
    plannerSubtitle: string;
    selectStage: string;
    selectSector: string;
    selectChallenge: string;
    challenges: {
      reading_decoding: string;
      number_sense: string;
      focus_memory: string;
      language_auditory: string;
      writing_organization: string;
      exam_anxiety: string;
    };
    planOutput: {
      rootInsight: string;
      beforeSession: string;
      duringSession: string;
      afterSession: string;
      applyPlanSettings: string;
      copyPlan: string;
      copied: string;
      hearPlan: string;
    };
  };
  footer: {
    tagline: string;
    stagesNote: string;
    progressSummary: string;
  };
}

export const TRANSLATIONS: Record<Language, UITranslations> = {
  en: {
    brandName: 'Alimni',
    languageNames: {
      en: 'English',
      ar: 'العربية',
      he: 'עברית',
      fr: 'Français',
    },
    nav: {
      studies: 'Study Sectors',
      audioStudio: 'Audio Across Stages',
      practiceLab: 'Concept Lab',
      difficultyInTeaching: 'Difficulty in Teaching',
    },
    hero: {
      kicker: 'Private Study & Inclusive Teaching · Arabic · Hebrew · English · French',
      title: 'Structured private study from elementary school through university',
      subtitle:
        'Master every academic sector with guided step-by-step lessons, interactive visualizers, full spoken audio across all educational stages, and a dedicated Difficulty in Teaching studio.',
      primaryAction: 'Explore Difficulty in Teaching',
      secondaryAction: 'Start Studying Now',
      stats: {
        stages: '4 Educational Stages',
        sectors: '6 Academic Sectors',
        languages: '4 Full Languages',
        audio: 'Audio in Every Stage',
      },
    },
    stages: {
      elementary: {
        label: 'Elementary School',
        grades: 'Grades 1–6',
        summary: 'Foundational reading, concrete numbers, early science, and joyful curiosity.',
      },
      middle: {
        label: 'Middle School',
        grades: 'Grades 7–9',
        summary: 'Ratios, algebra foundations, cellular biology, world history, and logic.',
      },
      high: {
        label: 'High School',
        grades: 'Grades 10–12',
        summary: 'Functions, physics & optics, literary analysis, algorithms, and exam mastery.',
      },
      university: {
        label: 'University & Adult',
        grades: 'Higher Studies',
        summary: 'Linear systems, thermodynamics, academic rhetoric, architecture, and research.',
      },
    },
    sectors: {
      all: 'All Sectors',
      math: 'Mathematics',
      science: 'Natural Sciences',
      languages: 'Languages & Literacy',
      humanities: 'History & Civics',
      technology: 'Technology & CS',
      skills: 'Study Skills & Arts',
    },
    workspace: {
      stageHeading: 'Choose Educational Stage',
      sectorHeading: 'Choose Study Sector',
      lessonsAvailable: 'lessons in this view',
      hearLesson: 'Hear Lesson',
      pauseAudio: 'Pause',
      resumeAudio: 'Resume',
      stopAudio: 'Stop',
      prevSentence: 'Previous',
      nextSentence: 'Next',
      speedLabel: 'Reading Speed',
      plainLanguageToggle: 'Scaffolded Plain Text',
      standardTextToggle: 'Standard Text',
      stepModeOf: 'Step',
      prevStep: 'Previous Step',
      nextStep: 'Next Step',
      keyConceptTitle: 'Core Anchor & Formula',
      tutorTipTitle: 'Private Tutor Multisensory Cue',
      bookmarkLesson: 'Save Lesson',
      bookmarked: 'Saved',
      markComplete: 'Mark Completed',
      completedLabel: 'Completed',
      privateNotesTitle: 'Private Tutor & Student Notes',
      privateNotesPlaceholder: 'Write key takeaways, vocabulary reminders, or session observations here...',
      notesSaved: 'Saved locally',
      quizTitle: 'Interactive Check & Guided Feedback',
      hearQuestion: 'Hear Question',
      showHint: 'Show Hint',
      hideHint: 'Hide Hint',
      checkAnswer: 'Check Answer',
      correctFeedback: 'Accurate — concept verified.',
      tryAgainFeedback: 'Not quite yet — review the hint and try another choice.',
      activeAccommodationsNote: 'Active Teaching Accommodations',
      audioVoiceNotice: 'Native spoken voice active',
      audioVisualSyncNotice: 'Guided visual pacing active (device voice pack optional)',
    },
    audioSection: {
      title: 'Listen & Learn Across Every Educational Stage',
      subtitle:
        'Spoken audio narration works not only in elementary school, but across middle school, high school, and university studies in Arabic, Hebrew, English, and French.',
      stageAudioLabel: 'Hear Stage Summary & Study Guide',
      playStageOverview: 'Listen to This Stage',
      nowPlaying: 'Speaking aloud',
      readyToListen: 'Ready to speak',
      allStagesIncluded: 'Elementary · Middle · High School · University',
    },
    lab: {
      title: 'Interactive Visual Concept Lab',
      subtitle:
        'Turn abstract concepts into clear visual models—ideal for private tutoring, elementary learners, and students needing visual scaffolding.',
      tabs: {
        numberSense: 'Base-10 & Fractions',
        scienceWave: 'Waves & Functions',
        syllableSplitter: 'Syllable & Root Reader',
      },
      numberLab: {
        wholeUnits: 'Whole Number (Place Value)',
        numerator: 'Selected Parts (Numerator)',
        denominator: 'Total Equal Parts (Denominator)',
        placeValueTitle: 'Concrete Tens & Ones Blocks',
        fractionTitle: 'Visual Fraction & Ratio Bar',
        hearConcept: 'Hear Explanation',
        tens: 'Tens Rods',
        ones: 'Ones Cubes',
        ratioReadout: 'Ratio & Percentage',
      },
      waveLab: {
        amplitude: 'Wave Amplitude (A)',
        frequency: 'Frequency Cycles (f)',
        damping: 'Slope / Damping Offset',
        hearPhysics: 'Hear Physics Summary',
        peakValue: 'Peak Height',
        periodValue: 'Cycles in Window',
        summaryTemplate: 'A wave with amplitude {A} and frequency {f} completes {f} full oscillations across the study window.',
      },
      syllableLab: {
        title: 'Multilingual Word & Syllable Breakdown',
        chooseWord: 'Sample study words',
        customWordPlaceholder: 'Type any word to inspect chunks...',
        splitAction: 'Segment Word',
        hearSlowly: 'Hear Slowly',
        syllableCount: 'Visual Chunks',
      },
    },
    difficultyHub: {
      sectionTitle: 'Difficulty in Teaching',
      sectionSubtitle:
        'A dedicated studio for private tutors, parents, and learners facing dyslexia, dyscalculia, attention fatigue, auditory processing challenges, dysgraphia, or test anxiety.',
      tabs: {
        accommodations: 'Live Classroom Accommodations',
        playbooks: '6 Difficulty Playbooks',
        planner: '1-on-1 Session Planner',
      },
      accommodationsTitle: 'Transform How Every Lesson Looks & Sounds',
      accommodationsSubtitle:
        'Toggle any accommodation below—it takes effect immediately across all stages, sectors, and quizzes.',
      resetAll: 'Reset Defaults',
      activeCountLabel: 'Active supports',
      previewTitle: 'Live Typography & Reading Preview',
      previewSentence:
        'Breaking complex ideas into short, rhythmic steps with clear spacing and spoken audio empowers every learner to succeed.',
      toggles: {
        dyslexiaSpacing: {
          title: 'Dyslexia Spacing & Open Measure',
          desc: 'Expands letter spacing, word gaps, and line height to reduce visual crowding.',
        },
        bionicAnchors: {
          title: 'Anchor Word Emphasis',
          desc: 'Strengthens word-opening anchors so eyes lock smoothly onto each line.',
        },
        stepByStepChunking: {
          title: 'Step-by-Step Focus Chunking',
          desc: 'Reveals one sentence at a time to protect working memory and attention.',
        },
        calmTint: {
          title: 'Calm Low-Glare Paper Tint',
          desc: 'Shifts stark white backgrounds to warm ivory paper to ease visual stress.',
        },
        readingRuler: {
          title: 'Interactive Reading Ruler',
          desc: 'Adds a soft horizontal tracking guide that follows your pointer or arrow keys.',
        },
        plainLanguage: {
          title: 'Scaffolded Plain Language',
          desc: 'Switches lessons to clear, direct phrasing while keeping full academic accuracy.',
        },
        slowAudio: {
          title: 'Slow Articulated Audio (0.75×)',
          desc: 'Slows spoken narration across all stages for careful auditory processing.',
        },
      },
      timer: {
        title: 'Focus Pacing Timer',
        start: 'Start Focus Block',
        pause: 'Pause Timer',
        reset: 'Reset',
        minutesLabel: 'Block Length',
        focusRunning: 'Focus block active',
        focusReady: 'Ready for paced study',
      },
      playbooksTitle: 'Evidence-Based Multisensory Teaching Playbooks',
      playbooksSubtitle:
        'Select a learning difficulty to inspect stage-by-stage observations, multisensory methods, and 1-click accommodations.',
      stageObservationLabel: 'What You Notice at This Stage',
      multisensoryLabel: 'Multisensory Teaching Protocol',
      doLabel: 'Effective Tutor Practices',
      avoidLabel: 'Common Pitfalls to Avoid',
      applyRecommended: 'Apply Recommended Accommodations',
      appliedConfirmation: 'Accommodations Applied',
      hearPlaybook: 'Hear This Playbook',
      plannerTitle: 'Private Study Intervention Planner',
      plannerSubtitle:
        'Select the student’s stage, subject sector, and primary teaching challenge to build an actionable 1-on-1 study blueprint.',
      selectStage: 'Student Stage',
      selectSector: 'Study Sector',
      selectChallenge: 'Primary Teaching Difficulty',
      challenges: {
        reading_decoding: 'Slow reading, line skipping, or letter reversals',
        number_sense: 'Confuses place value, fractions, or abstract symbols',
        focus_memory: 'Loses focus midway or forgets multi-step directions',
        language_auditory: 'Struggles with rapid speech or dense academic vocabulary',
        writing_organization: 'Ideas are strong orally, but written work freezes',
        exam_anxiety: 'Freezes under timed pressure or complex problem wording',
      },
      planOutput: {
        rootInsight: 'Diagnostic Focus',
        beforeSession: 'Before the Session (Setup)',
        duringSession: 'During Teaching (Core Method)',
        afterSession: 'Closing & Retention',
        applyPlanSettings: 'Activate These Accommodations',
        copyPlan: 'Copy Session Plan',
        copied: 'Copied',
        hearPlan: 'Hear Plan Aloud',
      },
    },
    footer: {
      tagline: 'Alimni Private Study Platform · Multilingual Inclusive Education',
      stagesNote: 'Elementary · Middle School · High School · University · Arabic · Hebrew · English · French',
      progressSummary: 'Lessons completed',
    },
  },
  ar: {
    brandName: 'علّمني',
    languageNames: {
      en: 'English',
      ar: 'العربية',
      he: 'עברית',
      fr: 'Français',
    },
    nav: {
      studies: 'قطاعات الدراسة',
      audioStudio: 'الاستماع لكل المراحل',
      practiceLab: 'المختبر التفاعلي',
      difficultyInTeaching: 'صعوبات التدريس',
    },
    hero: {
      kicker: 'الدراسة الخاصة والتعليم الشامل · العربية · العبرية · الإنجليزية · الفرنسية',
      title: 'منصة دراسة خاصة متكاملة من المرحلة الابتدائية حتى الجامعة',
      subtitle:
        'أتقن جميع المواد الدراسية عبر دروس منظمة خطوة بخطوة، ونماذج بصرية تفاعلية، وقراءة صوتية واضحة في جميع المراحل التعليمية، مع استوديو متخصص لصعوبات التدريس.',
      primaryAction: 'افتح قسم صعوبات التدريس',
      secondaryAction: 'ابدأ الدراسة الآن',
      stats: {
        stages: '٤ مراحل تعليمية',
        sectors: '٦ قطاعات دراسية',
        languages: '٤ لغات كاملة',
        audio: 'استماع في كل مرحلة',
      },
    },
    stages: {
      elementary: {
        label: 'المرحلة الابتدائية',
        grades: 'الصفوف ١–٦',
        summary: 'تأسيس القراءة، الحساب الملموس، مبادئ العلوم، وتنمية الفضول المعرفي.',
      },
      middle: {
        label: 'المرحلة الإعدادية',
        grades: 'الصفوف ٧–٩',
        summary: 'النسب والتناسب، مبادئ الجبر، علم الأحياء، التاريخ، والتفكير المنطقي.',
      },
      high: {
        label: 'المرحلة الثانوية',
        grades: 'الصفوف ١٠–١٢',
        summary: 'الدوال، الفيزياء والبصريات، التحليل الأدبي، الخوارزميات، وإتقان الامتحانات.',
      },
      university: {
        label: 'الجامعة والتعليم العالي',
        grades: 'دراسات عليا',
        summary: 'الجبر الخطي، الديناميكا الحرارية، الكتابة الأكاديمية، وهندسة الأنظمة.',
      },
    },
    sectors: {
      all: 'جميع القطاعات',
      math: 'الرياضيات',
      science: 'العلوم الطبيعية',
      languages: 'اللغات والأدب',
      humanities: 'التاريخ والتربية المدنية',
      technology: 'التكنولوجيا والحاسوب',
      skills: 'مهارات الدراسة والفنون',
    },
    workspace: {
      stageHeading: 'اختر المرحلة التعليمية',
      sectorHeading: 'اختر قطاع الدراسة',
      lessonsAvailable: 'دروس في هذا العرض',
      hearLesson: 'استمع للدرس',
      pauseAudio: 'إيقاف مؤقت',
      resumeAudio: 'متابعة',
      stopAudio: 'إيقاف',
      prevSentence: 'السابق',
      nextSentence: 'التالي',
      speedLabel: 'سرعة القراءة',
      plainLanguageToggle: 'صياغة مبسّطة وميسّرة',
      standardTextToggle: 'النص القياسي',
      stepModeOf: 'الخطوة',
      prevStep: 'الخطوة السابقة',
      nextStep: 'الخطوة التالية',
      keyConceptTitle: 'القاعدة المحورية والمعادلة',
      tutorTipTitle: 'توجيه المعلّم الخصوصي متعدد الحواس',
      bookmarkLesson: 'حفظ الدرس',
      bookmarked: 'محفوظ',
      markComplete: 'تحديد كمكتمل',
      completedLabel: 'مكتمل',
      privateNotesTitle: 'ملاحظات المعلّم والطالب الخاصة',
      privateNotesPlaceholder: 'اكتب أهم النقاط أو المفردات أو ملاحظات الجلسة الخاصة هنا...',
      notesSaved: 'محفوظ محلياً',
      quizTitle: 'تحقّق تفاعلي وتغذية راجعة موجّهة',
      hearQuestion: 'استمع للسؤال',
      showHint: 'إظهار التلميح',
      hideHint: 'إخفاء التلميح',
      checkAnswer: 'تحقّق من الإجابة',
      correctFeedback: 'إجابة دقيقة — تم تثبيت المفهوم.',
      tryAgainFeedback: 'ليست هذه الإجابة بعد — راجع التلميح وجرّب خياراً آخر.',
      activeAccommodationsNote: 'تسهيلات التدريس المفعّلة',
      audioVoiceNotice: 'الصوت الناطق مفعّل',
      audioVisualSyncNotice: 'التتبّع البصري الموجّه مفعّل (يتكامل مع أصوات الجهاز)',
    },
    audioSection: {
      title: 'استمع وتعلّم في جميع المراحل التعليمية',
      subtitle:
        'لا يقتصر الاستماع الصوتي على المرحلة الابتدائية فقط، بل يشمل المرحلة الإعدادية والثانوية والجامعية باللغات العربية والعبرية والإنجليزية والفرنسية.',
      stageAudioLabel: 'استمع لملخّص المرحلة ودليل الدراسة',
      playStageOverview: 'استمع لهذه المرحلة',
      nowPlaying: 'قيد القراءة الصوتية',
      readyToListen: 'جاهز للاستماع',
      allStagesIncluded: 'ابتدائي · إعدادي · ثانوي · جامعي',
    },
    lab: {
      title: 'مختبر المفاهيم البصرية التفاعلي',
      subtitle:
        'حوّل المفاهيم المجردة إلى نماذج بصرية واضحة — مثالي للدروس الخصوصية، وطلاب الابتدائية، ولمن يحتاجون دعماً بصرياً.',
      tabs: {
        numberSense: 'العشرات والكسور',
        scienceWave: 'الموجات والدوال',
        syllableSplitter: 'تفكيك الكلمات والمقاطع',
      },
      numberLab: {
        wholeUnits: 'العدد الصحيح (القيمة المكانية)',
        numerator: 'الأجزاء المحددة (البسط)',
        denominator: 'إجمالي الأجزاء المتساوية (المقام)',
        placeValueTitle: 'مكعبات العشرات والآحاد الملموسة',
        fractionTitle: 'شريط الكسور والنسب البصري',
        hearConcept: 'استمع للشرح',
        tens: 'أعمدة العشرات',
        ones: 'مكعبات الآحاد',
        ratioReadout: 'النسبة والمئوية',
      },
      waveLab: {
        amplitude: 'سعة الموجة (A)',
        frequency: 'التردد والدورات (f)',
        damping: 'الميل / الإزاحة',
        hearPhysics: 'استمع لملخّص الفيزياء',
        peakValue: 'أقصى ارتفاع',
        periodValue: 'عدد الدورات',
        summaryTemplate: 'موجة بسعة {A} وتردد {f} تُتم {f} ذبذبات كاملة عبر نافذة العرض.',
      },
      syllableLab: {
        title: 'تفكيك الكلمات والمقاطع متعددة اللغات',
        chooseWord: 'كلمات تدريبية مقترحة',
        customWordPlaceholder: 'اكتب أي كلمة لتحليل مقاطعها...',
        splitAction: 'تفكيك الكلمة',
        hearSlowly: 'استمع ببطء',
        syllableCount: 'المقاطع البصرية',
      },
    },
    difficultyHub: {
      sectionTitle: 'صعوبات التدريس',
      sectionSubtitle:
        'استوديو متخصص للمعلّمين الخصوصيين وأولياء الأمور والطلبة للتعامل مع عسر القراءة، عسر الحساب، تشتت الانتباه، صعوبات المعالجة السمعية، صعوبات الكتابة، وقلق الامتحانات.',
      tabs: {
        accommodations: 'تسهيلات القراءة الفورية',
        playbooks: '٦ أدلة لصعوبات التعلم',
        planner: 'مخطّط الجلسة الخاصة',
      },
      accommodationsTitle: 'كيّف شكل وصوت كل درس في المنصة فوراً',
      accommodationsSubtitle:
        'فعّل أي أداة مساعدة أدناه وستنعكس مباشرة على جميع الدروس والاختبارات في كل المراحل.',
      resetAll: 'استعادة الافتراضي',
      activeCountLabel: 'الأدوات المفعّلة',
      previewTitle: 'معاينة فورية للخط والقراءة',
      previewSentence:
        'تقسيم الأفكار المعقّدة إلى خطوات قصيرة ومنظّمة مع تباعد مريح وصوت واضح يمنح كل متعلّم فرصة حقيقية للنجاح.',
      toggles: {
        dyslexiaSpacing: {
          title: 'تباعد مريح لعسر القراءة',
          desc: 'يوسّع المسافات بين الكلمات والأسطر لتخفيف التزاحم البصري.',
        },
        bionicAnchors: {
          title: 'إبراز نقاط الارتكاز بالكلمات',
          desc: 'يُبرز بداية كل كلمة لتسهيل تتبّع العين للسطر بثبات.',
        },
        stepByStepChunking: {
          title: 'العرض التدريجي خطوة بخطوة',
          desc: 'يعرض جملة واحدة في كل مرة لحماية الذاكرة العاملة والتركيز.',
        },
        calmTint: {
          title: 'خلفية ورقية هادئة قليلة التوهّج',
          desc: 'يستبدل البياض الحاد بلون عاجي دافئ مريح للعين الحساسة.',
        },
        readingRuler: {
          title: 'مسطرة القراءة التفاعلية',
          desc: 'تضيف شريط تتبّع أفقي ناعم يتحرك مع المؤشر أو الأسهم.',
        },
        plainLanguage: {
          title: 'صياغة لغوية ميسّرة ومباشرة',
          desc: 'يحوّل شرح الدرس إلى جمل واضحة ومختصرة دون فقدان الدقة العلمية.',
        },
        slowAudio: {
          title: 'قراءة صوتية بطيئة وواضحة (0.75×)',
          desc: 'يبطئ النطق الصوتي عبر جميع المراحل لتسهيل الاستيعاب السمعي.',
        },
      },
      timer: {
        title: 'مؤقّت التركيز المتدرّج',
        start: 'بدء جلسة التركيز',
        pause: 'إيقاف المؤقّت',
        reset: 'إعادة ضبط',
        minutesLabel: 'مدة الجلسة',
        focusRunning: 'جلسة التركيز قيد العمل',
        focusReady: 'جاهز للدراسة المنظّمة',
      },
      playbooksTitle: 'أدلة التدريس متعددة الحواس المبنية على الخبرة التربوية',
      playbooksSubtitle:
        'اختر نوع الصعوبة لعرض المؤشرات عبر كل مرحلة، وخطوات التدريس متعددة الحواس، وتفعيل التسهيلات بنقرة واحدة.',
      stageObservationLabel: 'ما نلاحظه في هذه المرحلة',
      multisensoryLabel: 'بروتوكول التدريس متعدد الحواس',
      doLabel: 'ممارسات فعّالة للمعلّم',
      avoidLabel: 'أخطاء شائعة ينبغي تجنّبها',
      applyRecommended: 'تفعيل التسهيلات الموصى بها',
      appliedConfirmation: 'تم تفعيل التسهيلات',
      hearPlaybook: 'استمع لهذا الدليل',
      plannerTitle: 'مخطّط التدخّل للدرس الخصوصي',
      plannerSubtitle:
        'حدّد المرحلة الدراسية والقطاع الدراسي والصعوبة الملاحظة لتوليد خطة تدريس فردية جاهزة للتطبيق.',
      selectStage: 'المرحلة الدراسية',
      selectSector: 'القطاع الدراسي',
      selectChallenge: 'صعوبة التدريس الرئيسية',
      challenges: {
        reading_decoding: 'بطء القراءة أو القفز بين السطور أو التباس الحروف',
        number_sense: 'صعوبة القيمة المكانية أو الكسور أو الرموز المجردة',
        focus_memory: 'فقدان التركيز أو نسيان التعليمات متعددة الخطوات',
        language_auditory: 'صعوبة متابعة الكلام السريع أو المصطلحات الكثيفة',
        writing_organization: 'يفهم الطالب شفهياً لكنه يتجمّد عند الكتابة المنظّمة',
        exam_anxiety: 'ارتباك تحت ضغط الوقت أو صعوبة صياغة المسائل',
      },
      planOutput: {
        rootInsight: 'التشخيص التربوي الموجّه',
        beforeSession: 'قبل الجلسة (التهيئة)',
        duringSession: 'أثناء التدريس (الأسلوب الأساسي)',
        afterSession: 'الختام وتثبيت الفهم',
        applyPlanSettings: 'تفعيل تسهيلات هذه الخطة',
        copyPlan: 'نسخ خطة الجلسة',
        copied: 'تم النسخ',
        hearPlan: 'استمع للخطة صوتياً',
      },
    },
    footer: {
      tagline: 'منصة علّمني للدراسة الخاصة والتعليم الشامل متعدد اللغات',
      stagesNote: 'الابتدائية · الإعدادية · الثانوية · الجامعة · العربية · العبرية · الإنجليزية · الفرنسية',
      progressSummary: 'الدروس المكتملة',
    },
  },
  he: {
    brandName: 'אלימני',
    languageNames: {
      en: 'English',
      ar: 'العربية',
      he: 'עברית',
      fr: 'Français',
    },
    nav: {
      studies: 'תחומי לימוד',
      audioStudio: 'שמע לכל השלבים',
      practiceLab: 'מעבדה חזותית',
      difficultyInTeaching: 'קשיים בהוראה',
    },
    hero: {
      kicker: 'לימוד פרטי והוראה מותאמת · ערבית · עברית · אנגלית · צרפתית',
      title: 'לימוד פרטי מובנה מבית הספר היסודי ועד לאוניברסיטה',
      subtitle:
        'למדו כל תחום לימודי באמצעות שיעורים מדורגים, הדמיות חזותיות, קריינות קולית מלאה בכל שלבי החינוך ומרכז ייעודי להתמודדות עם קשיים בהוראה.',
      primaryAction: 'פתח את מרכז קשיים בהוראה',
      secondaryAction: 'התחל ללמוד עכשיו',
      stats: {
        stages: '4 שלבי חינוך',
        sectors: '6 תחומי דעת',
        languages: '4 שפות מלאות',
        audio: 'שמע בכל שלב',
      },
    },
    stages: {
      elementary: {
        label: 'בית ספר יסודי',
        grades: 'כיתות א׳–ו׳',
        summary: 'יסודות הקריאה, חשבון מוחשי, מדעי הטבע וסקרנות לימודית.',
      },
      middle: {
        label: 'חטיבת ביניים',
        grades: 'כיתות ז׳–ט׳',
        summary: 'יחסים ופרופורציות, יסודות אלגברה, ביולוגיה, היסטוריה וחשיבה לוגית.',
      },
      high: {
        label: 'תיכון',
        grades: 'כיתות י׳–י״ב',
        summary: 'פונקציות, פיזיקה ואופטיקה, ניתוח ספרותי, אלגוריתמים והכנה לבגרות.',
      },
      university: {
        label: 'אקדמיה ולימודים מתקדמים',
        grades: 'השכלה גבוהה',
        summary: 'אלגברה לינארית, תרמודינמיקה, כתיבה אקדמית ומבני מערכות.',
      },
    },
    sectors: {
      all: 'כל התחומים',
      math: 'מתמטיקה',
      science: 'מדעי הטבע',
      languages: 'שפות ואוריינות',
      humanities: 'היסטוריה ואזרחות',
      technology: 'טכנולוגיה ומדעי המחשב',
      skills: 'מיומנויות למידה ואמנות',
    },
    workspace: {
      stageHeading: 'בחירת שלב לימודי',
      sectorHeading: 'בחירת תחום לימוד',
      lessonsAvailable: 'שיעורים בתצוגה זו',
      hearLesson: 'השמע שיעור',
      pauseAudio: 'השהה',
      resumeAudio: 'המשך',
      stopAudio: 'עצור',
      prevSentence: 'הקודם',
      nextSentence: 'הבא',
      speedLabel: 'קצב קריאה',
      plainLanguageToggle: 'ניסוח מפושט ומונגש',
      standardTextToggle: 'טקסט רגיל',
      stepModeOf: 'שלב',
      prevStep: 'שלב קודם',
      nextStep: 'שלב הבא',
      keyConceptTitle: 'עיקרון מפתח ונוסחה',
      tutorTipTitle: 'הנחיה רב-חושית למורה הפרטי',
      bookmarkLesson: 'שמור שיעור',
      bookmarked: 'נשמר',
      markComplete: 'סמן כהושלם',
      completedLabel: 'הושלם',
      privateNotesTitle: 'הערות מורה ותלמיד',
      privateNotesPlaceholder: 'כתבו כאן נקודות מפתח, אוצר מילים חשוב או תצפיות מהשיעור הפרטי...',
      notesSaved: 'נשמר מקומית',
      quizTitle: 'תרגול אינטראקטיבי ומשוב מודרך',
      hearQuestion: 'השמע שאלה',
      showHint: 'הצג רמז',
      hideHint: 'הסתר רמז',
      checkAnswer: 'בדוק תשובה',
      correctFeedback: 'מדויק — המושג הוטמע.',
      tryAgainFeedback: 'עדיין לא — עברו על הרמז ונסו אפשרות אחרת.',
      activeAccommodationsNote: 'התאמות הוראה פעילות',
      audioVoiceNotice: 'קריינות קולית פעילה',
      audioVisualSyncNotice: 'סנכרון חזותי מודרך פעיל (תומך בקולות המכשיר)',
    },
    audioSection: {
      title: 'האזינו ולמדו בכל שלב חינוכי',
      subtitle:
        'הקריינות הקולית אינה מוגבלת לבית הספר היסודי בלבד, אלא זמינה גם בחטיבת הביניים, בתיכון ובאוניברסיטה בערבית, עברית, אנגלית וצרפתית.',
      stageAudioLabel: 'האזנה לתקציר השלב ומדריך הלמידה',
      playStageOverview: 'השמע שלב זה',
      nowPlaying: 'מושמע כעת',
      readyToListen: 'מוכן להשמעה',
      allStagesIncluded: 'יסודי · חטיבה · תיכון · אקדמיה',
    },
    lab: {
      title: 'מעבדת מושגים חזותית אינטראקטיבית',
      subtitle:
        'הפכו מושגים מופשטים למודלים חזותיים ברורים — אידיאלי להוראה פרטית, לתלמידי יסודי ולתלמידים הזקוקים לתמיכה חזותית.',
      tabs: {
        numberSense: 'בסיס 10 ושברים',
        scienceWave: 'גלים ופונקציות',
        syllableSplitter: 'פירוק הברות ושורשים',
      },
      numberLab: {
        wholeUnits: 'מספר שלם (ערך מקום)',
        numerator: 'חלקים נבחרים (מונה)',
        denominator: 'סך החלקים השווים (מכנה)',
        placeValueTitle: 'מוטות עשרות וקוביות יחידות מוחשיות',
        fractionTitle: 'פס שברים ויחסים חזותי',
        hearConcept: 'השמע הסבר',
        tens: 'מוטות עשרות',
        ones: 'קוביות יחידות',
        ratioReadout: 'יחס ואחוזים',
      },
      waveLab: {
        amplitude: 'משרעת גל (A)',
        frequency: 'תדירות מחזורים (f)',
        damping: 'שיפוע / היסט',
        hearPhysics: 'השמע תקציר פיזיקה',
        peakValue: 'שיא הגל',
        periodValue: 'מחזורים בחלון',
        summaryTemplate: 'גל במשרעת {A} ובתדירות {f} משלים {f} תנודות מלאות לאורך חלון המדידה.',
      },
      syllableLab: {
        title: 'פירוק מילים והברות בארבע שפות',
        chooseWord: 'מילים לדוגמה',
        customWordPlaceholder: 'הקלידו מילה לפירוק להברות...',
        splitAction: 'פרק מילה',
        hearSlowly: 'השמע לאט',
        syllableCount: 'יחידות חזותיות',
      },
    },
    difficultyHub: {
      sectionTitle: 'קשיים בהוראה',
      sectionSubtitle:
        'מרכז עבודה ייעודי למורים פרטיים, הורים ותלמידים המתמודדים עם דיסלקציה, דיסקלקוליה, עומס קשב, עיבוד שמיעתי, דיסגרפיה או חרדת בחינות.',
      tabs: {
        accommodations: 'התאמות קריאה בזמן אמת',
        playbooks: '6 מדריכי התערבות',
        planner: 'מתכנן שיעור פרטי',
      },
      accommodationsTitle: 'התאימו מיידית את המראה והקול של כל שיעור',
      accommodationsSubtitle:
        'הפעילו כל התאמה למטה — השינוי חל מיד על כל השלבים, התחומים והמבדקים באתר.',
      resetAll: 'איפוס לברירת מחדל',
      activeCountLabel: 'התאמות פעילות',
      previewTitle: 'תצוגה מקדימה של קריאה וטיפוגרפיה',
      previewSentence:
        'פירוק רעיונות מורכבים לצעדים קצרים עם מרווחים נוחים והשמעה קולית מאפשר לכל תלמיד להצליח בביטחון.',
      toggles: {
        dyslexiaSpacing: {
          title: 'מרווחי קריאה מותאמים לדיסלקציה',
          desc: 'מגדיל מרווח בין מילים ושורות להפחתת צפיפות חזותית.',
        },
        bionicAnchors: {
          title: 'הדגשת עוגני פתיחה במילים',
          desc: 'מחזק את תחילת כל מילה כדי לסייע לעין לעקוב אחר השורה.',
        },
        stepByStepChunking: {
          title: 'חלוקה מדורגת צעד אחר צעד',
          desc: 'מציג משפט אחד בכל פעם לשמירה על זיכרון העבודה והריכוז.',
        },
        calmTint: {
          title: 'רקע נייר רגוע מופחת סנוור',
          desc: 'מחליף רקע לבן בוהק בגוון שנהב רך להפחתת עומס ראייתי.',
        },
        readingRuler: {
          title: 'סרגל קריאה אינטראקטיבי',
          desc: 'מוסיף פס מיקוד אופקי עדין העוקב אחר הסמן או מקשי החיצים.',
        },
        plainLanguage: {
          title: 'ניסוח בהיר ומפושט',
          desc: 'מציג הסברים במשפטים קצרים וישירים תוך שמירה על דיוק מדעי.',
        },
        slowAudio: {
          title: 'קריינות איטית וברורה (0.75×)',
          desc: 'מאט את הקראת השמע בכל שלבי הלימוד לטובת עיבוד שמיעתי.',
        },
      },
      timer: {
        title: 'טיימר מיקוד מדורג',
        start: 'התחל מקטע מיקוד',
        pause: 'השהה טיימר',
        reset: 'אפס',
        minutesLabel: 'אורך המקטע',
        focusRunning: 'מקטע מיקוד פעיל',
        focusReady: 'מוכן ללמידה ממוקדת',
      },
      playbooksTitle: 'מדריכי הוראה רב-חושיים מבוססי מחקר',
      playbooksSubtitle:
        'בחרו קושי למידה כדי לראות סימנים בכל שלב, שיטות הוראה רב-חושיות והפעלת התאמות בלחיצה אחת.',
      stageObservationLabel: 'מה רואים בשלב זה',
      multisensoryLabel: 'פרוטוקול הוראה רב-חושי',
      doLabel: 'צעדים יעילים למורה',
      avoidLabel: 'טעויות שכדאי להימנע מהן',
      applyRecommended: 'החל התאמות מומלצות',
      appliedConfirmation: 'התאמות הופעלו',
      hearPlaybook: 'השמע מדריך זה',
      plannerTitle: 'מתכנן התערבות לשיעור פרטי',
      plannerSubtitle:
        'בחרו את השלב, תחום הלימוד והקושי המרכזי כדי לקבל תוכנית פעולה מדויקת למפגש אחד על אחד.',
      selectStage: 'שלב הלימוד',
      selectSector: 'תחום דעת',
      selectChallenge: 'הקושי המרכזי בהוראה',
      challenges: {
        reading_decoding: 'קריאה איטית, דילוג שורות או בלבול בין אותיות',
        number_sense: 'קושי בערך מקום, שברים או סמלים מופשטים',
        focus_memory: 'אובדן ריכוז באמצע משימה או שכחת הוראות',
        language_auditory: 'קושי במעקב אחר דיבור מהיר או אוצר מילים דחוס',
        writing_organization: 'הבנה בעל פה טובה אך קיפאון בכתיבה מאורגנת',
        exam_anxiety: 'לחץ תחת זמן מוגבל או נוסח שאלות מורכב',
      },
      planOutput: {
        rootInsight: 'מוקד ההבנה הפדגוגית',
        beforeSession: 'לפני השיעור (הכנה)',
        duringSession: 'במהלך ההוראה (שיטת ליבה)',
        afterSession: 'סיכום ושימור ידע',
        applyPlanSettings: 'הפעל התאמות תוכנית זו',
        copyPlan: 'העתק תוכנית שיעור',
        copied: 'הועתק',
        hearPlan: 'השמע תוכנית בקול',
      },
    },
    footer: {
      tagline: 'פלטפורמת אלימני ללימוד פרטי והוראה מכילה רב-לשונית',
      stagesNote: 'יסודי · חטיבה · תיכון · אקדמיה · ערבית · עברית · אנגלית · צרפתית',
      progressSummary: 'שיעורים שהושלמו',
    },
  },
  fr: {
    brandName: 'Alimni',
    languageNames: {
      en: 'English',
      ar: 'العربية',
      he: 'עברית',
      fr: 'Français',
    },
    nav: {
      studies: 'Secteurs d’étude',
      audioStudio: 'Audio Tous Niveaux',
      practiceLab: 'Labo Visuel',
      difficultyInTeaching: 'Difficultés d’enseignement',
    },
    hero: {
      kicker: 'Études privées & Pédagogie inclusive · Arabe · Hébreu · Anglais · Français',
      title: 'Un accompagnement d’étude structuré du primaire jusqu’à l’université',
      subtitle:
        'Maîtrisez chaque discipline grâce à des leçons guidées pas à pas, des modèles visuels interactifs, une narration audio sur tous les niveaux scolaires et un studio complet dédié aux difficultés d’enseignement.',
      primaryAction: 'Ouvrir Difficultés d’enseignement',
      secondaryAction: 'Commencer à étudier',
      stats: {
        stages: '4 Niveaux d’étude',
        sectors: '6 Secteurs complets',
        languages: '4 Langues natives',
        audio: 'Audio à chaque niveau',
      },
    },
    stages: {
      elementary: {
        label: 'École primaire',
        grades: 'CP – CM2 (1–6)',
        summary: 'Lecture fondamentale, calcul concret, éveil scientifique et curiosité.',
      },
      middle: {
        label: 'Collège',
        grades: '6e – 3e (7–9)',
        summary: 'Proportions, bases d’algèbre, biologie cellulaire, histoire et logique.',
      },
      high: {
        label: 'Lycée',
        grades: '2de – Term (10–12)',
        summary: 'Fonctions, physique et optique, analyse littéraire, algorithmes et examens.',
      },
      university: {
        label: 'Université & Supérieur',
        grades: 'Études supérieures',
        summary: 'Algèbre linéaire, thermodynamique, rhétorique académique et architecture.',
      },
    },
    sectors: {
      all: 'Tous les secteurs',
      math: 'Mathématiques',
      science: 'Sciences naturelles',
      languages: 'Langues & Littérature',
      humanities: 'Histoire & Civisme',
      technology: 'Technologie & Informatique',
      skills: 'Méthodologie & Arts',
    },
    workspace: {
      stageHeading: 'Choisir le niveau d’étude',
      sectorHeading: 'Choisir le secteur d’étude',
      lessonsAvailable: 'leçons affichées',
      hearLesson: 'Écouter la leçon',
      pauseAudio: 'Pause',
      resumeAudio: 'Reprendre',
      stopAudio: 'Arrêter',
      prevSentence: 'Précédent',
      nextSentence: 'Suivant',
      speedLabel: 'Vitesse vocale',
      plainLanguageToggle: 'Texte simplifié guidé',
      standardTextToggle: 'Texte standard',
      stepModeOf: 'Étape',
      prevStep: 'Étape précédente',
      nextStep: 'Étape suivante',
      keyConceptTitle: 'Repère clé & Formule',
      tutorTipTitle: 'Conseil multisensoriel du tuteur',
      bookmarkLesson: 'Enregistrer',
      bookmarked: 'Enregistré',
      markComplete: 'Marquer terminé',
      completedLabel: 'Terminé',
      privateNotesTitle: 'Notes privées tuteur & élève',
      privateNotesPlaceholder: 'Notez ici les idées clés, le vocabulaire ou les observations de séance...',
      notesSaved: 'Enregistré localement',
      quizTitle: 'Vérification interactive & retour guidé',
      hearQuestion: 'Écouter la question',
      showHint: 'Afficher l’indice',
      hideHint: 'Masquer l’indice',
      checkAnswer: 'Vérifier',
      correctFeedback: 'Exact — notion validée.',
      tryAgainFeedback: 'Pas encore — consultez l’indice et essayez une autre réponse.',
      activeAccommodationsNote: 'Adaptations actives',
      audioVoiceNotice: 'Synthèse vocale active',
      audioVisualSyncNotice: 'Guidage visuel synchronisé actif',
    },
    audioSection: {
      title: 'Écouter et apprendre à tous les niveaux scolaires',
      subtitle:
        'La lecture audio ne se limite pas à l’école primaire : elle accompagne aussi le collège, le lycée et l’université en arabe, hébreu, anglais et français.',
      stageAudioLabel: 'Écouter la synthèse du niveau',
      playStageOverview: 'Écouter ce niveau',
      nowPlaying: 'Lecture audio en cours',
      readyToListen: 'Prêt pour l’écoute',
      allStagesIncluded: 'Primaire · Collège · Lycée · Université',
    },
    lab: {
      title: 'Laboratoire visuel de concepts',
      subtitle:
        'Transformez les notions abstraites en modèles visuels concrets — idéal pour les cours particuliers, le primaire et le soutien cognitif.',
      tabs: {
        numberSense: 'Base 10 & Fractions',
        scienceWave: 'Ondes & Fonctions',
        syllableSplitter: 'Lecteur de syllabes',
      },
      numberLab: {
        wholeUnits: 'Nombre entier (Valeur de position)',
        numerator: 'Parts sélectionnées (Numérateur)',
        denominator: 'Total des parts égales (Dénominateur)',
        placeValueTitle: 'Blocs concrets de dizaines et d’unités',
        fractionTitle: 'Barre visuelle de fraction et ratio',
        hearConcept: 'Écouter l’explication',
        tens: 'Barres de dizaines',
        ones: 'Cubes d’unités',
        ratioReadout: 'Ratio & Pourcentage',
      },
      waveLab: {
        amplitude: 'Amplitude de l’onde (A)',
        frequency: 'Fréquence des cycles (f)',
        damping: 'Pente / Décalage',
        hearPhysics: 'Écouter la synthèse',
        peakValue: 'Hauteur maximale',
        periodValue: 'Cycles visibles',
        summaryTemplate: 'Une onde d’amplitude {A} et de fréquence {f} effectue {f} oscillations complètes dans la fenêtre.',
      },
      syllableLab: {
        title: 'Découpage syllabique multilingue',
        chooseWord: 'Mots d’entraînement',
        customWordPlaceholder: 'Saisissez un mot à segmenter...',
        splitAction: 'Segmenter',
        hearSlowly: 'Écouter lentement',
        syllableCount: 'Segments visuels',
      },
    },
    difficultyHub: {
      sectionTitle: 'Difficultés d’enseignement',
      sectionSubtitle:
        'Un espace complet pour les professeurs particuliers, parents et élèves confrontés à la dyslexie, dyscalculie, fatigue attentionnelle, troubles auditifs, dysgraphie ou anxiété d’évaluation.',
      tabs: {
        accommodations: 'Adaptations en direct',
        playbooks: '6 Guides pédagogiques',
        planner: 'Planificateur de séance',
      },
      accommodationsTitle: 'Adaptez instantanément l’affichage et l’audio de chaque cours',
      accommodationsSubtitle:
        'Activez une adaptation ci-dessous : elle s’applique aussitôt à tous les niveaux, secteurs et exercices.',
      resetAll: 'Réinitialiser',
      activeCountLabel: 'Aides actives',
      previewTitle: 'Aperçu typographique en direct',
      previewSentence:
        'Découper les notions complexes en étapes courtes avec un espacement aéré et une lecture vocale claire permet à chaque élève de progresser.',
      toggles: {
        dyslexiaSpacing: {
          title: 'Espacement spécial dyslexie',
          desc: 'Augmente l’espacement des lettres, des mots et des lignes pour réduire la fatigue visuelle.',
        },
        bionicAnchors: {
          title: 'Ancrages visuels en début de mot',
          desc: 'Renforce le début de chaque mot pour guider le mouvement des yeux.',
        },
        stepByStepChunking: {
          title: 'Découpage progressif étape par étape',
          desc: 'N’affiche qu’une phrase à la fois pour préserver l’attention et la mémoire de travail.',
        },
        calmTint: {
          title: 'Teinte papier douce anti-éblouissement',
          desc: 'Remplace le blanc vif par un ton ivoire apaisant pour les yeux sensibles.',
        },
        readingRuler: {
          title: 'Règle de lecture interactive',
          desc: 'Ajoute un guide horizontal doux qui suit votre pointeur ou les flèches.',
        },
        plainLanguage: {
          title: 'Formulation claire et simplifiée',
          desc: 'Passe aux explications directes et structurées tout en gardant la rigueur scolaire.',
        },
        slowAudio: {
          title: 'Audio articulé lent (0.75×)',
          desc: 'Ralentit la narration vocale sur tous les niveaux pour faciliter le traitement auditif.',
        },
      },
      timer: {
        title: 'Minuteur de concentration guidée',
        start: 'Démarrer le bloc',
        pause: 'Mettre en pause',
        reset: 'Réinitialiser',
        minutesLabel: 'Durée du bloc',
        focusRunning: 'Séance de concentration active',
        focusReady: 'Prêt pour une séance rythmée',
      },
      playbooksTitle: 'Guides multisensoriels d’accompagnement pédagogique',
      playbooksSubtitle:
        'Sélectionnez un profil pour voir les signes selon le niveau scolaire, la méthode multisensorielle et activer les aides adaptées.',
      stageObservationLabel: 'Signes observés à ce niveau',
      multisensoryLabel: 'Protocole multisensoriel',
      doLabel: 'Pratiques recommandées',
      avoidLabel: 'Pièges à éviter',
      applyRecommended: 'Appliquer ces adaptations',
      appliedConfirmation: 'Adaptations activées',
      hearPlaybook: 'Écouter ce guide',
      plannerTitle: 'Planificateur d’intervention individuelle',
      plannerSubtitle:
        'Choisissez le niveau scolaire, la matière et la difficulté observée pour générer un plan de cours particulier concret.',
      selectStage: 'Niveau de l’élève',
      selectSector: 'Secteur d’étude',
      selectChallenge: 'Difficulté principale',
      challenges: {
        reading_decoding: 'Lecture lente, saut de lignes ou confusion de lettres',
        number_sense: 'Confusion valeur de position, fractions ou symboles abstraits',
        focus_memory: 'Perte d’attention en cours de tâche ou oubli des consignes',
        language_auditory: 'Difficulté à suivre le débit oral ou le vocabulaire dense',
        writing_organization: 'Idées claires à l’oral mais blocage à l’écrit structuré',
        exam_anxiety: 'Blocage sous contrainte de temps ou énoncés complexes',
      },
      planOutput: {
        rootInsight: 'Analyse pédagogique ciblée',
        beforeSession: 'Avant la séance (Préparation)',
        duringSession: 'Pendant l’enseignement (Méthode)',
        afterSession: 'Clôture & mémorisation',
        applyPlanSettings: 'Activer ces aides maintenant',
        copyPlan: 'Copier le plan',
        copied: 'Copié',
        hearPlan: 'Écouter le plan',
      },
    },
    footer: {
      tagline: 'Alimni — Plateforme d’études privées et d’enseignement inclusif multilingue',
      stagesNote: 'Primaire · Collège · Lycée · Université · Arabe · Hébreu · Anglais · Français',
      progressSummary: 'Leçons terminées',
    },
  },
};
