import type { Dictionary } from '../types';

export const ar: Dictionary = {
  brand: 'Gymfy',
  meta: {
    titleTemplate: '%s | Gymfy',
    description:
      'تابع تمارينك وتغذيتك في مكان واحد، بتطبيق مصمّم لروّاد النوادي الرياضية في الأردن.',
  },
  common: {
    skipToContent: 'انتقل إلى المحتوى',
    brandHome: 'Gymfy، الانتقال إلى الرئيسية',
    sampleData: 'بيانات توضيحية',
    comingLater: 'قريبًا',
    plannedTitle: 'ما سيأتي لاحقًا',
    unavailableAction: '{action} (قريبًا)',
  },
  nav: {
    label: 'التنقل الرئيسي',
    home: 'الرئيسية',
    workouts: 'التمارين',
    nutrition: 'التغذية',
    progress: 'التقدّم',
    settings: 'الإعدادات',
  },
  units: {
    kcal: '{value} سعرة',
  },
  home: {
    metaTitle: 'Gymfy: يومك الرياضي',
    metaDescription: 'تمرينك ووجباتك لهذا اليوم في شاشة واحدة.',
    title: 'يوم جديد، تمرين جديد.',
    intro: 'تمرينك ووجباتك لهذا اليوم في شاشة واحدة.',
    notice:
      'هذه نسخة أولية من Gymfy. الأرقام أدناه أمثلة للتوضيح وليست بياناتك.',
    weekTitle: 'هذا الأسبوع',
    today: 'اليوم',
    overviewTitle: 'يومك باختصار',
    workoutTitle: 'التمرين',
    firstLift: 'التمرين الأول',
    exercises: 'عدد التمارين',
    duration: 'المدة',
    openWorkouts: 'افتح التمارين',
    nutritionTitle: 'التغذية',
    ofTarget: 'من {target}',
    openNutrition: 'افتح التغذية',
    scrollCue: 'التمرين والتغذية بالأسفل',
  },
  workouts: {
    metaTitle: 'التمارين',
    metaDescription: 'شاهد كيف سيبدو سجل تمارينك في Gymfy.',
    title: 'جهّز البار.',
    intro: 'هنا ستجد تمارينك ومجموعاتك وأوزانك.',
    notice:
      'تسجيل التمارين غير متاح بعد. الجلسة أدناه مثال على الشكل الذي قد تبدو عليه.',
    sessionLabel: 'جلسة توضيحية',
    setsAndReps: '{sets} × {reps} تكرارات',
    platesPerSide: 'الأوزان على كل جهة: {plates}',
    perSide: 'كل جهة من البار',
    logAction: 'سجّل تمرينًا',
    planned: {
      log: {
        title: 'سجّل مجموعاتك أثناء التمرين',
        body: 'دوّن الوزن والتكرارات بين المجموعات.',
      },
      repeat: {
        title: 'كرّر جلسة سابقة',
        body: 'ابدأ من حيث انتهيت في المرة الماضية.',
      },
    },
  },
  nutrition: {
    metaTitle: 'التغذية',
    metaDescription: 'شاهد كيف سيبدو سجل وجباتك في Gymfy.',
    title: 'غذاؤك وقود تمرينك.',
    intro: 'وجبات يومك بترتيب تناولها.',
    notice:
      'تسجيل الوجبات غير متاح بعد. اليوم أدناه مثال على الشكل الذي قد يبدو عليه.',
    dayTitle: 'يوم توضيحي',
    mealsTitle: 'الوجبات',
    energy: 'الطاقة',
    protein: 'البروتين',
    carbs: 'الكربوهيدرات',
    fat: 'الدهون',
    ofTarget: 'من {target}',
    logAction: 'أضف وجبة',
    planned: {
      log: {
        title: 'سجّل وجبتك بسرعة',
        body: 'أضف ما أكلته دون تعبئة نموذج طويل.',
      },
      local: {
        title: 'أكل من مائدتك',
        body: 'أطباق أردنية يومية إلى جانب وجبات الرياضيين المعتادة.',
      },
    },
  },
  progress: {
    metaTitle: 'التقدّم',
    metaDescription: 'شاهد كيف سيبدو سجلك الرياضي في Gymfy.',
    title: 'كل تمرين يُحسب.',
    intro: 'سجلك الرياضي أسبوعًا بعد أسبوع.',
    notice:
      'سيبدأ سجلك عندما يصبح تسجيل التمارين متاحًا. كل ما تراه أدناه للتوضيح.',
    weeksTitle: 'الجلسات في الأسبوع',
    weeksHint: 'كل قرص يمثّل جلسة واحدة، والتاريخ هو بداية الأسبوع.',
    weekSummary: 'أسبوع {date}، عدد الجلسات: {count}',
    recentTitle: 'آخر الجلسات',
    planned: {
      lifts: {
        title: 'تابع كل تمرين',
        body: 'شاهد كيف تتغيّر أوزانك مع الوقت.',
      },
      review: {
        title: 'ارجع إلى أي أسبوع',
        body: 'استعرض جلساتك ووجباتك السابقة جنبًا إلى جنب.',
      },
    },
  },
  settings: {
    metaTitle: 'الإعدادات',
    metaDescription: 'اختر لغة Gymfy ومظهره.',
    title: 'اضبطه على ذوقك.',
    intro: 'تُطبَّق التغييرات فورًا وتُحفظ في هذا المتصفح.',
    languageTitle: 'اللغة',
    languageHint: 'تحدّد أيضًا اتجاه القراءة وشكل الأرقام والتواريخ.',
    languages: {
      en: 'English',
      ar: 'العربية',
    },
    appearanceTitle: 'المظهر',
    appearanceHint: 'خيار «النظام» يتبع إعدادات جهازك.',
    themes: {
      light: 'فاتح',
      dark: 'داكن',
      system: 'النظام',
    },
    saving: 'جارٍ الحفظ',
    saved: 'تم الحفظ',
    saveError:
      'تعذّر حفظ اختيارك. تحقّق من الاتصال ومن السماح بملفات تعريف الارتباط، ثم حاول مجددًا.',
  },
  notFound: {
    metaTitle: 'الصفحة غير موجودة',
    title: 'هذه العدّة لم تُحسب.',
    intro: 'هذه الصفحة غير موجودة أو نُقلت إلى مكان آخر.',
    action: 'العودة إلى الرئيسية',
  },
  error: {
    title: 'حدث خطأ ما.',
    intro: 'لم تُحمَّل هذه الصفحة كما يجب. حاول مرة أخرى.',
    action: 'حاول مرة أخرى',
  },
  sample: {
    sessions: {
      fullBody: 'الجسم كامل',
      upperBody: 'الجزء العلوي',
      lowerBody: 'الجزء السفلي',
    },
    exercises: {
      squat: 'سكوات خلفي',
      bench: 'بنش برس',
      row: 'تجديف بالبار',
      press: 'ضغط الأكتاف بالبار',
    },
    meals: {
      breakfast: { name: 'الفطور', items: 'بيض ولبنة وزعتر وخبز' },
      lunch: { name: 'الغداء', items: 'مقلوبة دجاج مع لبن' },
      snack: { name: 'وجبة خفيفة', items: 'تمر وكوب حليب' },
      dinner: { name: 'العشاء', items: 'شوربة عدس وفتوش' },
    },
  },
};
