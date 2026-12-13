import {
  ChallengeId,
  DifficultyProfile,
  Language,
  SectorId,
  StageId,
  AccommodationSettings,
} from '../types';

export const DIFFICULTY_PROFILES: DifficultyProfile[] = [
  {
    id: 'dyslexia',
    title: {
      en: 'Dyslexia & Phonological Decoding',
      ar: 'عسر القراءة وفكّ التهجئة الصوتية',
      he: 'דיסלקציה ופענוח פונולוגי',
      fr: 'Dyslexie et décodage phonologique',
    },
    subtitle: {
      en: 'Visual crowding, sound-to-letter mapping, and reading stamina across all four languages',
      ar: 'تخفيف التزاحم البصري وربط الصوت بالحرف ورفع قدرة الاستيعاب القرائي باللغات الأربع',
      he: 'הפחתת עומס חזותי, חיבור צליל לאות ושיפור סיבולת הקריאה בארבע שפות',
      fr: 'Encombrement visuel, lien son-lettre et endurance de lecture dans les quatre langues',
    },
    observedSigns: {
      elementary: {
        en: 'Reverses similar letters (b/d, ب/ت, ב/כ), guesses words from pictures, or loses the line when reading aloud.',
        ar: 'يخلط الحروف المتشابهة (ب/ت/ث أو b/d)، أو يخمن الكلمة من الصورة، أو يفقد السطر عند القراءة.',
        he: 'מחליף אותיות דומות (ב/כ, ד/ר, b/d), מנחש מילים מתמונות או מאבד את השורה בקריאה.',
        fr: 'Confond les lettres proches (b/d, p/q), devine les mots ou saute des lignes à voix haute.',
      },
      middle: {
        en: 'Reads slowly with fatigue, avoids reading multi-paragraph problems, and spells phonetically rather than by root.',
        ar: 'يقرأ ببطء مع إجهاد سريع، ويتجنب المسائل اللفظية الطويلة، ويكتب الكلمات كما يسمعها.',
        he: 'קורא לאט ומתעייף, נמנע מבעיות מילוליות ארוכות ומאיית לפי שמיעה.',
        fr: 'Lit lentement avec fatigue, évite les énoncés longs et orthographie au son.',
      },
      high: {
        en: 'Understands deep concepts orally yet runs out of time reading dense literature or science exams.',
        ar: 'يفهم الأفكار العميقة شفهياً لكنه يستنزف الوقت في قراءة نصوص الأدب أو مسائل العلوم الطويلة.',
        he: 'מבין מושגים עמוקים בעל פה אך מתקשה לעמוד בזמנים בקריאת מבחנים עמוסי טקסט.',
        fr: 'Comprend très bien à l’oral mais manque de temps devant les textes denses d’examen.',
      },
      university: {
        en: 'Struggles with multi-page academic PDFs and unfamiliar Latin/Greek terminology without audio support.',
        ar: 'يواجه مشقة في قراءة الأوراق البحثية الطويلة والمصطلحات الأكاديمية المعقّدة دون دعم صوتي.',
        he: 'מתקשה בקריאת מאמרים אקדמיים ארוכים ומונחים מקצועיים ללא ליווי קולי.',
        fr: 'Peine face aux articles universitaires longs et au vocabulaire technique sans audio.',
      },
    },
    multisensorySteps: {
      en: [
        'Hear the sentence read aloud first while eyes track the highlighted line.',
        'Break unfamiliar multisyllabic words into rhythmic syllable chunks or roots.',
        'Trace or color-code confusing letter pairs using tactile cards or wide-spaced text.',
        'Check comprehension orally before requiring written answers.',
      ],
      ar: [
        'الاستماع للجملة أولاً بينما تتتبّع العين السطر المظلّل بصرياً.',
        'تفكيك الكلمات الطويلة إلى مقاطع صوتية إيقاعية أو جذور واضحة.',
        'تمييز الحروف المتشابهة باللمس أو التلوين مع تباعد أوسع بين الكلمات.',
        'التحقّق من الفهم شفهياً قبل مطالبة الطالب بالكتابة.',
      ],
      he: [
        'האזנה למשפט בקול תחילה בזמן שהעין עוקבת אחר השורה המודגשת.',
        'פירוק מילים ארוכות להברות קצובות או לשורשים ברורים.',
        'תרגול אותיות מבלבלות בעזרת מישוש, צבע ומרווחי טקסט פתוחים.',
        'בדיקת הבנה בעל פה לפני דרישה לכתיבה מלאה.',
      ],
      fr: [
        'Écouter d’abord la phrase lue à voix haute tout en suivant la ligne surlignée.',
        'Découper les mots longs en syllabes rythmées ou en racines.',
        'Différencier les lettres proches par le toucher, la couleur et un espacement aéré.',
        'Valider la compréhension à l’oral avant d’exiger l’écrit.',
      ],
    },
    doPractices: {
      en: [
        'Enable Dyslexia Spacing, Reading Ruler, and Audio Read-Aloud together.',
        'Pre-teach 3–4 key terms before opening a dense passage.',
        'Grade content reasoning separately from spelling accuracy.',
      ],
      ar: [
        'فعّل التباعد المريح ومسطرة القراءة والاستماع الصوتي معاً.',
        'اشرح ٣–٤ مصطلحات مفتاحية قبل البدء بقراءة النص.',
        'قيّم جودة التفكير بمعزل عن الأخطاء الإملائية.',
      ],
      he: [
        'הפעילו יחד מרווחי דיסלקציה, סרגל קריאה וקריינות קולית.',
        'למדו 3–4 מילות מפתח מראש לפני פתיחת טקסט ארוך.',
        'העריכו הבנה ורעיון בנפרד מדיוק כתיב.',
      ],
      fr: [
        'Activez ensemble espacement dyslexie, règle de lecture et audio.',
        'Présentez 3 à 4 mots-clés avant d’aborder un texte long.',
        'Évaluez le raisonnement séparément de l’orthographe.',
      ],
    },
    avoidPractices: {
      en: [
        'Never force cold, unpracticed reading aloud in front of peers.',
        'Avoid cramming dense walls of small text onto narrow columns.',
        'Do not mistake slow decoding for weak intelligence.',
      ],
      ar: [
        'لا تُجبر الطالب على القراءة المفاجئة أمام الآخرين دون تحضير.',
        'تجنّب تكديس النصوص الصغيرة في أعمدة ضيقة.',
        'لا تخلط أبداً بين بطء فكّ الحروف وبين مستوى الذكاء.',
      ],
      he: [
        'אל תכפו קריאה מפתיעה בקול מול כיתה ללא הכנה.',
        'הימנעו מדחיסת טקסט צפוף וקטן בעמודות צרות.',
        'לעולם אל תפרשו פענוח איטי כחוסר אינטליגנציה.',
      ],
      fr: [
        'N’imposez jamais une lecture à voix haute surprise devant un groupe.',
        'Évitez les blocs compacts de petit texte.',
        'Ne confondez jamais lenteur de décodage et capacité intellectuelle.',
      ],
    },
    recommendedSettings: {
      dyslexiaSpacing: true,
      bionicAnchors: true,
      readingRuler: true,
      calmTint: true,
      slowAudio: true,
    },
  },
  {
    id: 'dyscalculia',
    title: {
      en: 'Dyscalculia & Visual Number Sense',
      ar: 'عسر الحساب وبناء الحس العددي البصري',
      he: 'דיסקלקוליה וחוש מספרי חזותי',
      fr: 'Dyscalculie et sens visuel des nombres',
    },
    subtitle: {
      en: 'Concrete-to-abstract scaffolding for place value, fractions, ratios, and algebraic balance',
      ar: 'التدرج من المحسوس إلى المجرد في القيمة المكانية والكسور والنسب والمعادلات',
      he: 'גישור ממוחשי למופשט בערך מקום, שברים, יחסים ומשוואות',
      fr: 'Du concret à l’abstrait pour la valeur de position, fractions et équations',
    },
    observedSigns: {
      elementary: {
        en: 'Relies heavily on finger counting, confuses 14 vs 41, or struggles to see why 1/2 is larger than 1/4.',
        ar: 'يعتمد كلياً على العدّ بالأصابع، أو يخلط بين 14 و41، أو يظن أن 1/4 أكبر من 1/2.',
        he: 'נסמך על ספירה באצבעות, מתבלבל בין 14 ל-41 או חושב ש-1/4 גדול מ-1/2.',
        fr: 'Compte uniquement sur les doigts, confond 14 et 41 ou croit que 1/4 > 1/2.',
      },
      middle: {
        en: 'Forgets multi-step arithmetic procedures and cannot estimate whether an answer looks reasonable.',
        ar: 'ينسى خطوات العمليات متعددة المراحل ويصعب عليه تقدير معقولية الناتج.',
        he: 'שוכח שלבי חישוב ארוכים ומתקשה להעריך אם התוצאה סבירה.',
        fr: 'Oublie les procédures à plusieurs étapes et peine à estimer un ordre de grandeur.',
      },
      high: {
        en: 'Understands word problem stories when explained visually, yet freezes on symbolic formulas.',
        ar: 'يفهم فكرة المسألة عند رسمها لكنه يتعثر عند تحويلها إلى رموز ومعادلات.',
        he: 'מבין את סיפור השאלה כשמציירים אותו אך נתקע מול נוסחאות מופשטות.',
        fr: 'Comprend la situation illustrée mais bloque face aux symboles algébriques.',
      },
      university: {
        en: 'Needs geometric diagrams for vectors, probabilities, and rates instead of symbol-only proofs.',
        ar: 'يحتاج إلى تمثيل هندسي للمتجهات والاحتمالات والمعدّلات بدلاً من البراهين الرمزية المجردة.',
        he: 'זקוק לשרטוטים גיאומטריים עבור וקטורים והסתברות במקום הוכחות סמליות בלבד.',
        fr: 'A besoin de schémas géométriques pour vecteurs et probabilités plutôt que d’abstraction pure.',
      },
    },
    multisensorySteps: {
      en: [
        'Concrete first: represent numbers with Base-10 rods or fraction bars in the Concept Lab.',
        'Representational second: draw quick boxes, number lines, or balance scales on grid paper.',
        'Abstract third: connect the picture directly to the written digits and formula.',
        'Estimate aloud ("Should the answer be bigger or smaller?") before computing.',
      ],
      ar: [
        'المحسوس أولاً: تمثيل الأعداد بأعمدة العشرات وأشرطة الكسور في المختبر البصري.',
        'التمثيل بالرسم ثانياً: رسم مربعات أو خط أعداد أو ميزان على ورق مربعات.',
        'المجرد ثالثاً: ربط الرسم مباشرة بالأرقام والمعادلة المكتوبة.',
        'التقدير الشفهي ("هل الناتج سيكون أكبر أم أصغر؟") قبل بدء الحساب.',
      ],
      he: [
        'מוחשי תחילה: ייצוג מספרים בעזרת מוטות עשרות ופסי שברים במעבדה החזותית.',
        'ייצוג מצויר בשלב השני: ציור קוביות, ציר מספרים או מאזניים על דף משבצות.',
        'מופשט בשלב השלישי: חיבור הציור ישירות לספרות ולנוסחה.',
        'אומדן בקול ("האם התוצאה גדולה או קטנה יותר?") לפני החישוב.',
      ],
      fr: [
        'Concret d’abord : manipuler barres de dizaines et fractions dans le Labo Visuel.',
        'Schéma ensuite : tracer des boîtes, droites graduées ou balances sur papier quadrillé.',
        'Abstrait enfin : relier directement le dessin aux chiffres et à la formule.',
        'Estimer à voix haute (« Plus grand ou plus petit ? ») avant de calculer.',
      ],
    },
    doPractices: {
      en: [
        'Use grid paper vertically so ones, tens, and decimal points stay aligned.',
        'Color-code operation signs (+, −, ×, ÷) so students notice sign switches.',
        'Allow a visual reference sheet for multiplication facts during problem solving.',
      ],
      ar: [
        'استخدم ورق المربعات عمودياً لضبط محاذاة الآحاد والعشرات والفواصل.',
        'ميّز علامات العمليات (+، −، ×، ÷) بألوان مختلفة لتفادي الخلط.',
        'اسمح بورقة مرجعية لجداول الضرب أثناء التركيز على حل المسألة المنطقية.',
      ],
      he: [
        'השתמשו בדף משבצות לשמירה על יישור יחידות, עשרות ונקודות עשרוניות.',
        'סמנו בצבע סימני פעולה (+, −, ×, ÷) כדי למנוע פספוס סימן.',
        'אפשרו דף עזר לכפל בזמן פתרון בעיות הבנה.',
      ],
      fr: [
        'Utilisez du papier quadrillé pour aligner unités, dizaines et virgules.',
        'Colorez les signes d’opération (+, −, ×, ÷) pour éviter les confusions.',
        'Autorisez un tableau mémo pendant les exercices de raisonnement.',
      ],
    },
    avoidPractices: {
      en: [
        'Avoid timed speed-drill flashcards that trigger math panic.',
        'Do not jump straight to shortcuts before the learner sees why the math works.',
      ],
      ar: [
        'تجنّب سباقات السرعة الموقّتة التي تسبّب ذعر الرياضيات.',
        'لا تنتقل للاختصارات الآلية قبل أن يرى الطالب منطق العملية بصرياً.',
      ],
      he: [
        'הימנעו ממבחני מהירות מלחיצים שמעוררים חרדת מתמטיקה.',
        'אל תדלגו לטריקים לפני שהתלמיד רואה מדוע השיטה עובדת.',
      ],
      fr: [
        'Évitez les exercices chronométrés stressants qui bloquent le sens du nombre.',
        'Ne passez pas aux astuces mécaniques avant la compréhension visuelle.',
      ],
    },
    recommendedSettings: {
      stepByStepChunking: true,
      plainLanguage: true,
      calmTint: true,
    },
  },
  {
    id: 'adhd',
    title: {
      en: 'ADHD, Attention Fatigue & Working Memory',
      ar: 'تشتّت الانتباه وإجهاد التركيز والذاكرة العاملة',
      he: 'קשב וריכוז (ADHD) ועומס על זיכרון העבודה',
      fr: 'TDAH, fatigue attentionnelle et mémoire de travail',
    },
    subtitle: {
      en: 'Micro-step chunking, timed focus blocks, and externalized checklists',
      ar: 'تقسيم المهام إلى خطوات صغيرة وفترات تركيز مؤقّتة وقوائم مرئية',
      he: 'חלוקה לצעדים זעירים, מקטעי מיקוד מדודים ורשימות חיצוניות',
      fr: 'Découpage en micro-étapes, blocs chronométrés et repères externes',
    },
    observedSigns: {
      elementary: {
        en: 'Starts strongly for 4 minutes, then fidgets, skips instructions, or forgets step 2 of a 3-step prompt.',
        ar: 'يبدأ بحماس لأربع دقائق ثم يتشتت أو يقفز فوق التعليمات أو ينسى الخطوة الثانية.',
        he: 'מתחיל בהתלהבות ל-4 דקות ואז מאבד קשב, מדלג על הוראה או שוכח שלב 2.',
        fr: 'Démarre fort 4 minutes puis se disperse, saute une consigne ou oublie l’étape 2.',
      },
      middle: {
        en: 'Understands material in conversation yet loses homework or rushes careless errors on long worksheets.',
        ar: 'يفهم الشرح في الحوار لكنه ينسى تسليم الواجب أو يقع في أخطاء التسرّع بالتمارين الطويلة.',
        he: 'מבין היטב בשיחה אך מאבד דפים או עושה טעויות פזיזות בדפי עבודה ארוכים.',
        fr: 'Comprend à l’oral mais égare ses fiches ou commet des erreurs d’impulsivité.',
      },
      high: {
        en: 'Procrastinates overwhelming multi-hour projects because starting feels foggy without micro-milestones.',
        ar: 'يؤجّل المشاريع الكبيرة لأن نقطة البداية تبدو ضبابية بدون معالم قصيرة واضحة.',
        he: 'דוחה פרויקטים גדולים כי נקודת ההתחלה מרגישה עמומה ללא אבני דרך קטנות.',
        fr: 'Procrastine face aux grands devoirs faute de jalons courts et immédiats.',
      },
      university: {
        en: 'Hyperfocuses late at night on one detail while losing track of broader thesis deadlines.',
        ar: 'ينغمس بتركيز مفرط في تفصيل واحد ليلاً ويفقد متابعة المواعيد الكبرى للبحث.',
        he: 'נכנס למיקוד-יתר בפרט שולי בלילה ומאבד תחושת זמן מול מועדי הגשה.',
        fr: 'Hyperfocalise tard sur un détail tout en perdant de vue les échéances globales.',
      },
    },
    multisensorySteps: {
      en: [
        'Turn on Step-by-Step Chunking so only one sentence or prompt sits on screen at once.',
        'Set the Focus Pacing Timer to 10 min (Elementary) or 20 min (Older) with a clear break.',
        'Check off each micro-step physically or on screen before introducing the next instruction.',
        'Pair verbal directions with a written 3-bullet anchor card.',
      ],
      ar: [
        'فعّل وضع العرض التدريجي بحيث تظهر جملة واحدة أو سؤال واحد في كل مرة.',
        'اضبط مؤقّت التركيز على 10 دقائق للابتدائية أو 20 دقيقة للمراحل الأعلى مع استراحة قصيرة.',
        'تحقّق من إنجاز كل خطوة صغيرة قبل طرح التعليمات التالية.',
        'اربط التوجيه الصوتي ببطاقة مكتوبة من 3 نقاط واضحة.',
      ],
      he: [
        'הפעילו תצוגה מדורגת כך שרק משפט או צעד אחד מופיע על המסך בכל פעם.',
        'כוונו את טיימר המיקוד ל-10 דקות ביסודי או 20 דקות בתיכון עם הפסקה קצרה.',
        'סמנו וי על כל צעד קטן לפני מעבר להוראה הבאה.',
        'שלבו כל הנחיה בעל פה עם כרטיסייה כתובה של 3 נקודות.',
      ],
      fr: [
        'Activez le mode pas à pas pour n’afficher qu’une phrase ou consigne à la fois.',
        'Réglez le minuteur sur 10 min (primaire) ou 20 min (collège/lycée) avec vraie pause.',
        'Validez chaque micro-étape avant de présenter la suivante.',
        'Doublez toute consigne orale d’un repère écrit en 3 points.',
      ],
    },
    doPractices: {
      en: [
        'Offer choice of task order ("Math first or Science first?") to boost intrinsic autonomy.',
        'Allow gentle movement breaks or standing desk posture between blocks.',
        'Use immediate, calm feedback instead of delayed end-of-week grading.',
      ],
      ar: [
        'امنح الطالب حرية ترتيب البدء ("نبدأ بالرياضيات أم العلوم؟") لتعزيز الدافعية.',
        'وفّر استراحة حركة خفيفة بين كتل التركيز.',
        'قدّم تغذية راجعة فورية وهادئة بعد كل خطوة.',
      ],
      he: [
        'תנו בחירה בסדר המשימות ("מתמטיקה קודם או מדעים?") להגברת המוטיבציה.',
        'אפשרו הפסקות תנועה קצרות בין מקטעי העבודה.',
        'ספקו משוב מיידי ורגוע בסיום כל צעד.',
      ],
      fr: [
        'Laissez choisir l’ordre des matières pour renforcer l’autonomie.',
        'Prévoyez une courte pause active entre chaque bloc.',
        'Donnez un retour immédiat et serein plutôt que différé.',
      ],
    },
    avoidPractices: {
      en: [
        'Never give 5 stacked verbal instructions in a single breath.',
        'Avoid harsh scolding for attention drift—treat it as a pacing signal.',
      ],
      ar: [
        'لا تُعطِ 5 تعليمات شفهية متلاحقة دفعة واحدة.',
        'تجنّب التوبيخ عند الشرود؛ اعتبره إشارة لإعادة ضبط وتيرة الجلسة.',
      ],
      he: [
        'אל תיתנו 5 הוראות בעל פה ברצף אחד.',
        'הימנעו מנזיפה על נדידת קשב — התייחסו אליה כאות להתאמת קצב.',
      ],
      fr: [
        'Ne donnez jamais 5 consignes orales en une seule phrase.',
        'Évitez les reproches face à la dispersion : ajustez simplement le rythme.',
      ],
    },
    recommendedSettings: {
      stepByStepChunking: true,
      bionicAnchors: true,
      calmTint: true,
    },
  },
  {
    id: 'auditory_language',
    title: {
      en: 'Auditory Processing & Multilingual Language Delay',
      ar: 'صعوبات المعالجة السمعية وتعلّم اللغات',
      he: 'עיבוד שמיעתי ופער שפתי רב-לשוני',
      fr: 'Traitement auditif et soutien linguistique multilingue',
    },
    subtitle: {
      en: 'Slow articulated narration, plain-language scaffolding, and cross-language clarity across AR, HE, EN, FR',
      ar: 'قراءة صوتية متأنية، صياغة لغوية ميسّرة، وربط المفاهيم بين العربية والعبرية والإنجليزية والفرنسية',
      he: 'קריינות איטית וברורה, ניסוח מפושט וחיבור מושגים בין ערבית, עברית, אנגלית וצרפתית',
      fr: 'Audio lent et articulé, formulation simplifiée et passerelles entre nos quatre langues',
    },
    observedSigns: {
      elementary: {
        en: 'Says "Huh?" frequently, mixes up similar-sounding words, or learns in a second language at school.',
        ar: 'يطلب تكرار السؤال كثيراً، أو يخلط الكلمات المتقاربة سمعياً، أو يدرس بلغة ثانية.',
        he: 'מבקש לחזור על שאלות לעיתים קרובות, מבלבל מילים דומות או לומד בשפה שנייה.',
        fr: 'Fait souvent répéter, confond les sons proches ou étudie dans une langue seconde.',
      },
      middle: {
        en: 'Follows short demonstrations well, but misses rapid verbal lectures with unfamiliar academic terms.',
        ar: 'يفهم التجارب العملية بسرعة لكنه يفقد الخيط في الشرح الشفهي السريع المليء بالمصطلحات.',
        he: 'מבין הדגמות מעשיות אך מאבד חוט בהרצאות מהירות עם אוצר מילים גבוה.',
        fr: 'Suit bien les démonstrations mais perd le fil lors d’exposés rapides.',
      },
      high: {
        en: 'Needs extra processing time between hearing a question and formulating a precise spoken or written answer.',
        ar: 'يحتاج ثواني إضافية بين سماع السؤال وصياغة إجابة دقيقة.',
        he: 'זקוק לכמה שניות עיבוד נוספות בין שמיעת שאלה לניסוח תשובה מדויקת.',
        fr: 'A besoin de quelques secondes supplémentaires entre l’écoute et la formulation.',
      },
      university: {
        en: 'Studies technical fields in a non-native language and benefits from bilingual concept bridges.',
        ar: 'يدرس تخصصات جامعية بلغة أجنبية ويستفيد من ربط المصطلحات بلغته الأم.',
        he: 'לומד תחומים אקדמיים בשפה שאינה שפת אם ונעזר בגישור מונחים דו-לשוני.',
        fr: 'Étudie une discipline complexe en langue étrangère et profite d’appuis bilingues.',
      },
    },
    multisensorySteps: {
      en: [
        'Enable Slow Articulated Audio (0.75×) plus Plain Language Scaffolding.',
        'Switch briefly between Arabic, Hebrew, English, or French to anchor the core concept in the strongest language.',
        'Wait 5 silent seconds after asking a question before repeating or rephrasing.',
        'Pair every spoken rule with a visual key-concept box.',
      ],
      ar: [
        'فعّل القراءة الصوتية البطيئة (0.75×) مع الصياغة الميسّرة.',
        'بدّل مؤقتاً إلى لغة الطالب الأقوى (عربي/عبري/إنجليزي/فرنسي) لتثبيت المفهوم ثم عد للغة الدرس.',
        'انتظر 5 ثوانٍ هادئة بعد طرح السؤال قبل إعادته.',
        'ارفق كل قاعدة منطوقة بصندوق المفهوم المرئي.',
      ],
      he: [
        'הפעילו שמע איטי וברור (0.75×) יחד עם ניסוח מפושט.',
        'עברו לרגע לשפה החזקה של התלמיד (ערבית, עברית, אנגלית או צרפתית) כדי לעגן את הרעיון.',
        'המתינו 5 שניות של שקט לאחר שאלה לפני חזרה עליה.',
        'צרפו לכל הסבר קולי תיבת מושג חזותית.',
      ],
      fr: [
        'Activez l’audio lent (0.75×) et la formulation simplifiée.',
        'Basculez brièvement vers la langue maternelle pour ancrer le concept.',
        'Laissez 5 secondes de silence après une question avant de reformuler.',
        'Associez toujours la parole à un repère visuel écrit.',
      ],
    },
    doPractices: {
      en: [
        'Speak in crisp, complete clauses with natural pauses between sentences.',
        'Check understanding by asking "Show me" or "Pick the example" rather than only "Did you hear me?"',
      ],
      ar: [
        'تحدّث بجمل واضحة ومحدّدة مع وقفة قصيرة بين كل جملة وأخرى.',
        'تحقق من الفهم بالطلب من الطالب اختيار مثال بدلاً من سؤال "هل فهمت؟".',
      ],
      he: [
        'דברו במשפטים ברורים וקצרים עם עצירה קלה בין משפטים.',
        'בדקו הבנה דרך דוגמה מעשית ולא רק בשאלה "האם הבנת?".',
      ],
      fr: [
        'Parlez par phrases courtes et articulées avec de brèves pauses.',
        'Vérifiez la compréhension par un exemple concret plutôt que « Tu as compris ? ».',
      ],
    },
    avoidPractices: {
      en: [
        'Avoid speaking over background noise or rushing multi-clause explanations.',
        'Do not rephrase the question into completely different words too quickly—it resets processing.',
      ],
      ar: [
        'تجنّب الشرح مع وجود ضوضاء أو تسريع الجمل المتداخلة.',
        'لا تغيّر صياغة السؤال بسرعة قبل أن يكمل الطالب معالجة الجملة الأولى.',
      ],
      he: [
        'הימנעו מהסברים ברעש רקע או בדיבור מהיר ודחוס.',
        'אל תשנו את ניסוח השאלה מהר מדי לפני שהתלמיד סיים לעבד את הראשונה.',
      ],
      fr: [
        'Évitez le bruit de fond et les phrases longues à plusieurs subordonnées.',
        'Ne reformulez pas trop vite : laissez le temps de traiter la première phrase.',
      ],
    },
    recommendedSettings: {
      plainLanguage: true,
      slowAudio: true,
      dyslexiaSpacing: true,
    },
  },
  {
    id: 'dysgraphia',
    title: {
      en: 'Dysgraphia & Written Expression Support',
      ar: 'عسر الكتابة وتنظيم التعبير الكتابي',
      he: 'דיסגרפיה ותמיכה בהבעה בכתב',
      fr: 'Dysgraphie et structuration de l’écrit',
    },
    subtitle: {
      en: 'Oral-first brainstorming, sentence frames, and low-friction note scaffolds',
      ar: 'العصف الذهني الشفهي أولاً، وقوالب الجمل الجاهزة، وتقليل عبء النسخ اليدوي',
      he: 'סיעור מוחות בעל פה תחילה, תבניות משפט והפחתת עומס העתקה',
      fr: 'Idées d’abord à l’oral, amorces de phrases et allègement de la copie',
    },
    observedSigns: {
      elementary: {
        en: 'Grips the pencil tightly, tires quickly when copying, and writes 3 words despite speaking full imaginative stories.',
        ar: 'يمسك القلم بتشنّج ويتعب بسرعة عند النسخ، ويكتب ثلاث كلمات رغم قدرته على سرد قصة كاملة شفهياً.',
        he: 'אוחז בעיפרון במאמץ, מתעייף מהעתקה וכותב שורה אחת למרות שיודע לספר סיפור עשיר בעל פה.',
        fr: 'Crispe la main sur le crayon, fatigue en recopiant et écrit très peu malgré un oral riche.',
      },
      middle: {
        en: 'Ideas jump unpredictably onto the page without margins, punctuation, or paragraph breaks.',
        ar: 'تظهر الأفكار متداخلة في الصفحة دون فقرات أو علامات ترقيم واضحة.',
        he: 'הרעיונות מופיעים על הדף ללא חלוקה לפסקאות או סימני פיסוק מסודרים.',
        fr: 'Les idées arrivent en bloc sur la page sans paragraphes ni ponctuation.',
      },
      high: {
        en: 'Strong analytical thinking is hidden behind brief, skeletal written essays.',
        ar: 'يملك تحليلاً قوياً لكنه يبدو مختصراً جداً بسبب صعوبة التدوين الكتابي الطويل.',
        he: 'חשיבה אנליטית מצוינת מסתתרת מאחורי תשובות כתובות קצרות מדי.',
        fr: 'Une pensée fine reste cachée derrière des copies trop brèves.',
      },
      university: {
        en: 'Handwritten note-taking during fast lectures fails; structured digital outlines unlock clarity.',
        ar: 'يتعذر تدوين الملاحظات اليدوية أثناء المحاضرات السريعة؛ بينما تنجح المخططات الرقمية المنظمة.',
        he: 'סיכום ידני בהרצאות מהירות נכשל; תבניות ראשי פרקים דיגיטליות פותרות את הקושי.',
        fr: 'La prise de notes manuscrite sature ; un plan numérique structuré libère l’expression.',
      },
    },
    multisensorySteps: {
      en: [
        'Speak the answer aloud first (voice-to-thought) before touching pen or keyboard.',
        'Provide a 3-part sentence frame: Topic → Example → Why.',
        'Use the built-in Private Notes box for brief bullet keywords rather than copying whole paragraphs.',
        'Separate idea generation from handwriting/spelling neatness.',
      ],
      ar: [
        'عبّر عن الإجابة شفهياً أولاً قبل الإمساك بالقلم أو لوحة المفاتيح.',
        'قدّم قالباً ثلاثياً للجملة: الفكرة ← المثال ← السبب.',
        'استخدم مربع الملاحظات لتسجيل كلمات مفتاحية قصيرة بدلاً من نسخ فقرات كاملة.',
        'افصل مرحلة توليد الأفكار عن مرحلة تحسين الخط والإملاء.',
      ],
      he: [
        'אמרו את התשובה בקול תחילה לפני שנוגעים בעיפרון או במקלדת.',
        'ספקו תבנית של 3 שלבים: רעיון ← דוגמה ← הסבר.',
        'השתמשו בתיבת ההערות למילות מפתח קצרות במקום העתקת פסקאות שלמות.',
        'הפרידו בין שלב בניית הרעיון לבין עריכת הכתב והאיות.',
      ],
      fr: [
        'Formulez d’abord la réponse à voix haute avant d’écrire.',
        'Proposez une structure en 3 temps : Idée → Exemple → Explication.',
        'Utilisez la zone de notes pour saisir des mots-clés plutôt que recopier de longs blocs.',
        'Séparez la recherche d’idées de la mise en forme graphique.',
      ],
    },
    doPractices: {
      en: [
        'Supply pre-printed formulas or lesson summaries so energy goes to thinking, not copying.',
        'Accept typed responses, diagrams, or audio recaps alongside handwritten drafts.',
      ],
      ar: [
        'وفّر ملخّص القواعد مطبوعاً ليوجّه الطالب طاقته للتفكير لا للنسخ.',
        'اقبل الإجابات المكتوبة رقمياً أو المخططات أو التلخيص الصوتي بجانب الكتابة اليدوية.',
      ],
      he: [
        'ספקו דפי נוסחאות וסיכומים מוכנים כדי שהאנרגיה תושקע בחשיבה ולא בהעתקה.',
        'קבלו תשובות מוקלדות, תרשימים או סיכום קולי לצד כתיבה ידנית.',
      ],
      fr: [
        'Fournissez les formules et résumés déjà prêts afin de réserver l’énergie à la réflexion.',
        'Acceptez saisie numérique, schémas ou récapitulatifs oraux.',
      ],
    },
    avoidPractices: {
      en: [
        'Never punish messy handwriting by forcing repeated copying of the same page.',
        'Avoid grading first-draft mechanics before ideas are organized.',
      ],
      ar: [
        'لا تعاقب رداءة الخط بإجبار الطالب على إعادة نسخ الصفحة مرات متكررة.',
        'لا تحاسب على شكل المسودة الأولى قبل ترتيب الأفكار.',
      ],
      he: [
        'לעולם אל תענישו על כתב יד קשה בהעתקה חוזרת של אותו עמוד.',
        'אל תעריכו אסתטיקה של טיוטה ראשונה לפני ארגון הרעיונות.',
      ],
      fr: [
        'Ne punissez jamais une écriture fatigante en faisant recopier la page.',
        'Ne notez pas la présentation du premier brouillon.',
      ],
    },
    recommendedSettings: {
      stepByStepChunking: true,
      dyslexiaSpacing: true,
    },
  },
  {
    id: 'anxiety_executive',
    title: {
      en: 'Academic Anxiety & Executive Freeze',
      ar: 'القلق الدراسي وتجمّد البدء في المهام',
      he: 'חרדת למידה וקיפאון ביצועי',
      fr: 'Anxiété scolaire et blocage exécutif',
    },
    subtitle: {
      en: 'Calm visual environment, worked-example fading, and untimed confidence building',
      ar: 'بيئة بصرية هادئة، وأمثلة محلولة متدرّجة، وبناء الثقة دون ضغط الزمن',
      he: 'סביבה חזותית רגועה, דוגמאות פתורות מדורגות ובניית ביטחון ללא לחץ זמן',
      fr: 'Environnement visuel apaisé, exemples résolus progressifs et mise en confiance',
    },
    observedSigns: {
      elementary: {
        en: 'Says "I can’t do it" before reading the first line or erases answers repeatedly out of fear of mistakes.',
        ar: 'يقول "لا أستطيع" قبل قراءة السطر الأول أو يمسح إجابته باستمرار خوفاً من الخطأ.',
        he: 'אומר "אני לא יכול" עוד לפני שקרא שורה ראשונה או מוחק שוב ושוב מפחד לטעות.',
        fr: 'Dit « Je n’y arrive pas » avant de lire ou gomme sans cesse par peur de se tromper.',
      },
      middle: {
        en: 'Blank-mind syndrome at the start of quizzes despite knowing the material during calm practice.',
        ar: 'ينسى المعلومات لحظة بدء الاختبار رغم إتقانها أثناء التدريب الهادئ.',
        he: 'חווה "בלק-אאוט" בתחילת מבחן למרות שידע את החומר בתרגול ביתי.',
        fr: 'A un trou noir au début du contrôle alors que la leçon était maîtrisée.',
      },
      high: {
        en: 'Perfectionism stalls essays and STEM problem sets until the night before deadlines.',
        ar: 'الكمالية الزائدة تجمّد البدء بالواجبات والتمارين حتى آخر لحظة.',
        he: 'פרפקציוניזם משתק התחלה של עבודות ותרגילים עד הרגע האחרון.',
        fr: 'Le perfectionnisme paralyse le démarrage des devoirs jusqu’à la dernière veille.',
      },
      university: {
        en: 'Avoids office hours or complex research seminars out of imposter feelings.',
        ar: 'يتجنّب النقاشات العلمية أو المهام البحثية الكبيرة خوفاً من الظهور غير متقن.',
        he: 'נמנע משאלות בסמינריון או מהתקדמות במחקר מתוך תחושת חוסר מסוגלות.',
        fr: 'Évite les séminaires ou questions par peur de paraître insuffisant.',
      },
    },
    multisensorySteps: {
      en: [
        'Enable Calm Low-Glare Paper Tint and hide timed pressure during initial concept learning.',
        'Use Worked-Example Fading: (1) Study a complete solved example, (2) Finish a half-solved problem, (3) Solve solo.',
        'Always click "Show Hint" as a normal strategy tool—never treat hints as failure.',
        'Reframe errors in an objective Error Log: "Which step shifted?" instead of "I am bad at this."',
      ],
      ar: [
        'فعّل الخلفية الورقية الهادئة وألغِ ضغط المؤقّت أثناء تعلّم المفهوم لأول مرة.',
        'طبّق التدرج في الأمثلة المحلولة: (١) مثال محلول كامل، (٢) مسألة نصف محلولة، (٣) حل مستقل.',
        'شجّع استخدام زر "إظهار التلميح" كأداة تعلّم طبيعية لا كفشل.',
        'حوّل الخطأ إلى سؤال موضوعي: "أي خطوة تحتاج تعديلاً؟" بدلاً من لوم الذات.',
      ],
      he: [
        'הפעילו רקע נייר רגוע והורידו לחץ זמן בשלב הלימוד הראשוני.',
        'השתמשו בדעיכת דוגמאות: (1) דוגמה פתורה מלאה, (2) חצי-פתורה, (3) פתרון עצמאי.',
        'נרמלו שימוש בכפתור "הצג רמז" ככלי עבודה חכם ולא ככישלון.',
        'תרגמו טעויות לשאלה עניינית: "איזה שלב התפספס?" במקום ביקורת עצמית.',
      ],
      fr: [
        'Activez la teinte papier apaisée et retirez la contrainte de temps au début.',
        'Procédez par exemples graduels : (1) résolu complet, (2) à compléter, (3) autonome.',
        'Utilisez « Afficher l’indice » comme un outil normal d’apprentissage.',
        'Analysez objectivement l’erreur : « Quelle étape a dévié ? » plutôt que se juger.',
      ],
    },
    doPractices: {
      en: [
        'Start every private session with one guaranteed win from a mastered skill.',
        'Teach a 2-breath physiological reset before opening test booklets.',
      ],
      ar: [
        'ابدأ كل جلسة خصوصية بسؤال مضمون النجاح من مهارة متقَنة لرفع الثقة.',
        'درّب الطالب على نفَسين عميقين هادئين قبل فتح ورقة الأسئلة.',
      ],
      he: [
        'פתחו כל שיעור פרטי בהצלחה בטוחה מחומר מוכר כדי לבנות מומנטום.',
        'תרגלו שתי נשימות רגועות לפני פתיחת דף התרגול.',
      ],
      fr: [
        'Commencez chaque séance par une réussite assurée sur une notion acquise.',
        'Pratiquez deux respirations calmes avant d’ouvrir le cahier d’exercices.',
      ],
    },
    avoidPractices: {
      en: [
        'Avoid saying "This is easy!"—if a student struggles, calling it easy deepens shame.',
        'Do not compare sibling or classmate speeds.',
      ],
      ar: [
        'تجنّب عبارة "هذا سهل جداً!" لأنها تشعر الطالب المتعثر بالحرج.',
        'لا تقارن سرعة الطالب بزملائه أو إخوته أبداً.',
      ],
      he: [
        'אל תאמרו "זה ממש קל!" — כשמתקשים, משפט כזה מגביר בושה.',
        'אל תשוו קצב של תלמיד אחד לאחים או לחברים.',
      ],
      fr: [
        'Ne dites jamais « C’est pourtant facile ! » devant un blocage.',
        'Ne comparez jamais le rythme de l’élève à celui d’un camarade.',
      ],
    },
    recommendedSettings: {
      calmTint: true,
      stepByStepChunking: true,
      plainLanguage: true,
    },
  },
];

export interface GeneratedInterventionPlan {
  insight: string;
  before: string;
  during: string;
  after: string;
  recommendedSettings: Partial<AccommodationSettings>;
}

const SECTOR_ACTIONS: Record<SectorId | 'all', Record<Language, string>> = {
  all: {
    en: 'cross-subject visual anchors and step-by-step check-ins',
    ar: 'مرساة بصرية شاملة ومتابعة خطوة بخطوة',
    he: 'עוגנים חזותיים ובקרה צעד-אחר-צעד',
    fr: 'repères visuels transversaux et validation pas à pas',
  },
  math: {
    en: 'Concrete-Pictorial-Abstract modeling (blocks → sketch → formula)',
    ar: 'التدرج من الملموس إلى الرسم ثم المعادلة الرمزية',
    he: 'מודל מוחשי-ציורי-מופשט (קוביות ← שרטוט ← נוסחה)',
    fr: 'modèle Concret-Schéma-Symbole (blocs → dessin → formule)',
  },
  science: {
    en: 'cause-and-effect flow diagrams paired with live Concept Lab sliders',
    ar: 'مخططات السبب والنتيجة مع تجربة المختبر التفاعلي',
    he: 'תרשימי סיבה-ותוצאה בשילוב סימולציית המעבדה החזותית',
    fr: 'schémas cause-effet couplés aux curseurs du Labo Visuel',
  },
  languages: {
    en: 'audio-first listening followed by syllable/root color segmentation',
    ar: 'الاستماع الصوتي أولاً متبوعاً بتقطيع المقاطع والجذور بالألوان',
    he: 'האזנה קולית תחילה ואחריה פירוק הברות ושורשים בצבע',
    fr: 'écoute audio d’abord suivie du découpage syllabique coloré',
  },
  humanities: {
    en: '3-event timeline cards and primary-source visual questioning',
    ar: 'بطاقات خط زمني ثلاثية وأسئلة بصرية حول المصدر التاريخي',
    he: 'כרטיסיות ציר זמן של 3 אירועים ושאלות ממוקדות על המקור',
    fr: 'frise chronologique en 3 repères et questionnement ciblé des sources',
  },
  technology: {
    en: 'physical sticky-note tracing of steps before writing code or logic',
    ar: 'تتبع الخطوات على بطاقات ورقية قبل الانتقال للتنفيذ البرمجي',
    he: 'מעקב פיזי עם פתקיות צעד-אחר-צעד לפני כתיבת קוד או לוגיקה',
    fr: 'traçage physique sur post-it avant d’écrire la logique ou le code',
  },
  skills: {
    en: 'externalized visual checklist and fixed 10–20 minute pacing blocks',
    ar: 'قائمة مهام مرئية وفترات تركيز ثابتة بين ١٠ و٢٠ دقيقة',
    he: 'רשימת משימות חזותית ומקטעי מיקוד קבועים של 10–20 דקות',
    fr: 'check-list visuelle et blocs de concentration fixes de 10 à 20 min',
  },
};

export function buildInterventionPlan(
  lang: Language,
  stage: StageId,
  sector: SectorId,
  challenge: ChallengeId
): GeneratedInterventionPlan {
  const challengeToProfile: Record<ChallengeId, DifficultyProfile['id']> = {
    reading_decoding: 'dyslexia',
    number_sense: 'dyscalculia',
    focus_memory: 'adhd',
    language_auditory: 'auditory_language',
    writing_organization: 'dysgraphia',
    exam_anxiety: 'anxiety_executive',
  };

  const profile =
    DIFFICULTY_PROFILES.find((p) => p.id === challengeToProfile[challenge]) ??
    DIFFICULTY_PROFILES[0];

  const sectorAction = SECTOR_ACTIONS[sector][lang];
  const stageObservation = profile.observedSigns[stage][lang];

  const blockMinutes = stage === 'elementary' ? 10 : stage === 'middle' ? 15 : 20;

  if (lang === 'ar') {
    return {
      insight: `${profile.title.ar}: ${stageObservation}`,
      before: `هيّئ سطحاً هادئاً بالخلفية الورقية المريحة، واضبط مؤقّت التركيز على ${blockMinutes} دقيقة مع تجهيز ${sectorAction}.`,
      during: `${profile.multisensorySteps.ar[0]} ثم طبّق ${sectorAction}، واستخدم: ${profile.multisensorySteps.ar[1]}`,
      after: `اختم بسؤال استرجاع شفهي خلال 60 ثانية، واحفظ الملاحظات الرئيسية في سجل الدرس دون إثقال الطالب بالنسخ الطويل.`,
      recommendedSettings: profile.recommendedSettings,
    };
  }

  if (lang === 'he') {
    return {
      insight: `${profile.title.he}: ${stageObservation}`,
      before: `הכינו סביבה רגועה עם רקע נייר מופחת סנוור, כוונו טיימר ל-${blockMinutes} דקות והכינו ${sectorAction}.`,
      during: `${profile.multisensorySteps.he[0]} שלבו ${sectorAction}, והמשיכו עם: ${profile.multisensorySteps.he[1]}`,
      after: `סיימו בסיכום קצר של 60 שניות בעל פה ושמרו נקודות מפתח בהערות השיעור ללא עומס העתקה.`,
      recommendedSettings: profile.recommendedSettings,
    };
  }

  if (lang === 'fr') {
    return {
      insight: `${profile.title.fr} : ${stageObservation}`,
      before: `Préparez un bureau épuré avec teinte papier douce, réglez le minuteur sur ${blockMinutes} minutes et préparez : ${sectorAction}.`,
      during: `${profile.multisensorySteps.fr[0]} Appuyez-vous sur : ${sectorAction}, puis : ${profile.multisensorySteps.fr[1]}`,
      after: `Terminez par un rappel oral de 60 secondes et notez 2 repères clés dans les notes privées sans copie excessive.`,
      recommendedSettings: profile.recommendedSettings,
    };
  }

  return {
    insight: `${profile.title.en}: ${stageObservation}`,
    before: `Set a calm low-glare workspace, configure a ${blockMinutes}-minute focus block, and ready ${sectorAction}.`,
    during: `${profile.multisensorySteps.en[0]} Anchor the lesson with ${sectorAction}, then apply: ${profile.multisensorySteps.en[1]}`,
    after: `Close with a 60-second oral teach-back and save 2 key takeaways in Private Notes instead of heavy copying.`,
    recommendedSettings: profile.recommendedSettings,
  };
}
