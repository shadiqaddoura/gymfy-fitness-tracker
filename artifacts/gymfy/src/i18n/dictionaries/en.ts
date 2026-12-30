/**
 * English is the source dictionary: its shape defines the Dictionary type that
 * every other language must match. Placeholders in {braces} are filled by fill().
 */
export const en = {
  brand: 'Gymfy',
  meta: {
    titleTemplate: '%s | Gymfy',
    description:
      'Track your workouts and nutrition in one place, made for gymgoers in Jordan.',
  },
  common: {
    skipToContent: 'Skip to content',
    brandHome: 'Gymfy, go to home',
    sampleData: 'Sample data',
    comingLater: 'Coming later',
    plannedTitle: 'What comes later',
    unavailableAction: '{action} (coming later)',
  },
  nav: {
    label: 'Main navigation',
    home: 'Home',
    workouts: 'Workouts',
    nutrition: 'Nutrition',
    progress: 'Progress',
    settings: 'Settings',
  },
  units: {
    kcal: '{value} kcal',
  },
  home: {
    metaTitle: 'Gymfy: your training day',
    metaDescription: 'Your training and meals for the day on one screen.',
    title: 'New day. New session.',
    intro: 'Your training and meals for the day, together on one screen.',
    notice:
      'This is an early version of Gymfy. The figures below are examples, not your own data.',
    weekTitle: 'This week',
    today: 'today',
    overviewTitle: 'Today at a glance',
    workoutTitle: 'Workout',
    firstLift: 'First lift',
    exercises: 'Exercises',
    duration: 'Duration',
    openWorkouts: 'Open workouts',
    nutritionTitle: 'Nutrition',
    ofTarget: 'of {target}',
    openNutrition: 'Open nutrition',
    scrollCue: 'Workout and nutrition below',
  },
  workouts: {
    metaTitle: 'Workouts',
    metaDescription: 'See how your workout log will look in Gymfy.',
    title: 'Load the bar.',
    intro: 'Your lifts, sets and weights will live here.',
    notice:
      'Workout logging is not available yet. The session below shows how one could look.',
    sessionLabel: 'Example session',
    setsAndReps: '{sets} × {reps} reps',
    platesPerSide: 'Plates on each side: {plates}',
    perSide: 'Each side of the bar',
    logAction: 'Log a workout',
    planned: {
      log: {
        title: 'Log sets as you lift',
        body: 'Record weight and reps between sets.',
      },
      repeat: {
        title: 'Repeat a session',
        body: 'Start from what you did last time.',
      },
    },
  },
  nutrition: {
    metaTitle: 'Nutrition',
    metaDescription: 'See how your meal log will look in Gymfy.',
    title: 'Fuel the work.',
    intro: 'Your meals for the day, in the order you eat them.',
    notice:
      'Meal logging is not available yet. The day below shows how one could look.',
    dayTitle: 'Example day',
    mealsTitle: 'Meals',
    energy: 'Energy',
    protein: 'Protein',
    carbs: 'Carbs',
    fat: 'Fat',
    ofTarget: 'of {target}',
    logAction: 'Add a meal',
    planned: {
      log: {
        title: 'Log a meal quickly',
        body: 'Add what you ate without a long form.',
      },
      local: {
        title: 'Food you actually eat',
        body: 'Everyday Jordanian dishes alongside gym staples.',
      },
    },
  },
  progress: {
    metaTitle: 'Progress',
    metaDescription: 'See how your fitness history will look in Gymfy.',
    title: 'Watch it stack up.',
    intro: 'Your training history, week by week.',
    notice:
      'Your history will start once workout logging is available. Everything below is an example.',
    weeksTitle: 'Sessions per week',
    weeksHint: 'One plate is one session. Dates mark the start of each week.',
    weekSummary: 'Week of {date}, sessions: {count}',
    recentTitle: 'Recent sessions',
    planned: {
      lifts: {
        title: 'Follow each lift',
        body: 'See how your working weight changes over time.',
      },
      review: {
        title: 'Look back at any week',
        body: 'Open past sessions and meals side by side.',
      },
    },
  },
  settings: {
    metaTitle: 'Settings',
    metaDescription: 'Choose the language and appearance of Gymfy.',
    title: 'Set it your way.',
    intro: 'Changes apply right away and are remembered in this browser.',
    languageTitle: 'Language',
    languageHint: 'Also sets the reading direction, numbers and dates.',
    languages: {
      en: 'English',
      ar: 'العربية',
    },
    appearanceTitle: 'Appearance',
    appearanceHint: 'System follows the setting on your device.',
    themes: {
      light: 'Light',
      dark: 'Dark',
      system: 'System',
    },
    saving: 'Saving',
    saved: 'Saved',
    saveError:
      'Your choice could not be saved. Check your connection and that cookies are allowed, then try again.',
  },
  notFound: {
    metaTitle: 'Page not found',
    title: 'Missed that rep.',
    intro: 'This page does not exist, or it has moved.',
    action: 'Back to home',
  },
  error: {
    title: 'Something slipped.',
    intro: 'This page did not load properly. Try again.',
    action: 'Try again',
  },
  sample: {
    sessions: {
      fullBody: 'Full body',
      upperBody: 'Upper body',
      lowerBody: 'Lower body',
    },
    exercises: {
      squat: 'Back squat',
      bench: 'Bench press',
      row: 'Barbell row',
      press: 'Overhead press',
    },
    meals: {
      breakfast: {
        name: 'Breakfast',
        items: "Eggs, labneh, za'atar and bread",
      },
      lunch: { name: 'Lunch', items: 'Chicken maqluba with yogurt' },
      snack: { name: 'Snack', items: 'Dates and a glass of milk' },
      dinner: { name: 'Dinner', items: 'Lentil soup and fattoush' },
    },
  },
};
