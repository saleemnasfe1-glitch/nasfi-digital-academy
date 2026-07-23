// 100 Authentic words and root letters for "عربی حروف اصلی پہچان گیم"
export interface ArabicRootQuestion {
  id: string;
  word: string;
  correct: string[]; // Correct root letters in order (Huroof Asli)
  typeUrdu: string;  // Linguistic type description in Urdu
}

export const ARABIC_ROOT_LEVELS = [
  { id: 1, name: "ابتدائی (ثلاثی مجرد)", difficulty: "آسان", desc: "آسان اور صحیح ثلاثی مجرد الفاظ (صرف اصلی حروف)" },
  { id: 2, name: "بنیادی (معتل)", difficulty: "ہلکا مشکل", desc: "ثلاثی مجرد معتل الفاظ (مثال، اجوف، ناقص اور لفیف)" },
  { id: 3, name: "متوسط (ثلاثی مزید فیہ)", difficulty: "درمیانہ", desc: "ثلاثی مزید فیہ صحیح الفاظ (مختلف ابواب)" },
  { id: 4, name: "ماہر (مزید فیہ معتل + رباعی)", difficulty: "مشکل", desc: "ثلاثی مزید فیہ معتل اور رباعی مجرد الفاظ" },
  { id: 5, name: "چیلنج (رباعی مزید + مضعف)", difficulty: "بہت مشکل", desc: "رباعی مزید فیہ، مضعف اور مشکل ترین لفیف الفاظ" }
];

export const RAW_ARABIC_ROOT_QUESTIONS: Record<number, ArabicRootQuestion[]> = {
  1: [
    { id: "ar-1-1", word: "كَتَبَ", correct: ["ك", "ت", "ب"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-2", word: "جَلَسَ", correct: ["ج", "ل", "س"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-3", word: "ذَهَبَ", correct: ["ذ", "ه", "ب"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-4", word: "فَتَحَ", correct: ["ف", "ت", "ح"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-5", word: "نَصَرَ", correct: ["ن", "ص", "ر"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-6", word: "ضَرَبَ", correct: ["ض", "ر", "ب"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-7", word: "عَلِمَ", correct: ["ع", "ل", "م"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-8", word: "سَمِعَ", correct: ["س", "م", "ع"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-9", word: "شَكَرَ", correct: ["ش", "ك", "ر"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-10", word: "صَبَرَ", correct: ["ص", "ب", "ر"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-11", word: "حَفِظَ", correct: ["ح", "ف", "ظ"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-12", word: "غَفَرَ", correct: ["غ", "ف", "ر"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-13", word: "دَخَلَ", correct: ["د", "خ", "ل"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-14", word: "خَرَجَ", correct: ["خ", "ر", "ج"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-15", word: "عَبَدَ", correct: ["ع", "ب", "د"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-16", word: "خَلَقَ", correct: ["خ", "ل", "ق"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-17", word: "رَحِمَ", correct: ["ر", "ح", "م"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-18", word: "شَرِبَ", correct: ["ش", "ر", "ب"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-19", word: "طَلَبَ", correct: ["ط", "ل", "ب"], typeUrdu: "ثلاثی مجرد صحیح" },
    { id: "ar-1-20", word: "مَنَعَ", correct: ["م", "ن", "ع"], typeUrdu: "ثلاثی مجرد صحیح" }
  ],
  2: [
    { id: "ar-2-1", word: "قَالَ", correct: ["ق", "و", "ل"], typeUrdu: "ثلاثی مجرد معتل (اجوف واوی)" },
    { id: "ar-2-2", word: "بَاعَ", correct: ["ب", "ي", "ع"], typeUrdu: "ثلاثی مجرد معتل (اجوف یائی)" },
    { id: "ar-2-3", word: "دَعَا", correct: ["د", "ع", "و"], typeUrdu: "ثلاثی مجرد معتل (ناقص واوی)" },
    { id: "ar-2-4", word: "رَمَى", correct: ["ر", "م", "ي"], typeUrdu: "ثلاثی مجرد معتل (ناقص یائی)" },
    { id: "ar-2-5", word: "وَعَدَ", correct: ["و", "ع", "د"], typeUrdu: "ثلاثی مجرد معتل (مثال واوی)" },
    { id: "ar-2-6", word: "وَجَدَ", correct: ["و", "ج", "د"], typeUrdu: "ثلاثی مجرد معتل (مثال واوی)" },
    { id: "ar-2-7", word: "هَدَى", correct: ["ه", "د", "ي"], typeUrdu: "ثلاثی مجرد معتل (ناقص یائی)" },
    { id: "ar-2-8", word: "خَافَ", correct: ["خ", "و", "ف"], typeUrdu: "ثلاثی مجرد معتل (اجوف واوی)" },
    { id: "ar-2-9", word: "مَشَى", correct: ["م", "ش", "ي"], typeUrdu: "ثلاثی مجرد معتل (ناقص یائی)" },
    { id: "ar-2-10", word: "رَجَا", correct: ["ر", "ج", "و"], typeUrdu: "ثلاثی مجرد معتل (ناقص واوی)" },
    { id: "ar-2-11", word: "وَقَى", correct: ["و", "ق", "ي"], typeUrdu: "ثلاثی مجرد معتل (لفیف مفروق)" },
    { id: "ar-2-12", word: "طَوَى", correct: ["ط", "و", "ي"], typeUrdu: "ثلاثی مجرد معتل (لفیف مقرون)" },
    { id: "ar-2-13", word: "نَامَ", correct: ["ن", "و", "م"], typeUrdu: "ثلاثی مجرد معتل (اجوف واوی)" },
    { id: "ar-2-14", word: "قَامَ", correct: ["ق", "و", "م"], typeUrdu: "ثلاثی مجرد معتل (اجوف واوی)" },
    { id: "ar-2-15", word: "جَرَى", correct: ["ج", "ر", "ي"], typeUrdu: "ثلاثی مجرد معتل (ناقص یائی)" },
    { id: "ar-2-16", word: "وَرِثَ", correct: ["و", "ر", "ث"], typeUrdu: "ثلاثی مجرد معتل (مثال واوی)" },
    { id: "ar-2-17", word: "وَضَعَ", correct: ["و", "ض", "ع"], typeUrdu: "ثلاثی مجرد معتل (مثال واوی)" },
    { id: "ar-2-18", word: "سَعَى", correct: ["س", "ع", "ي"], typeUrdu: "ثلاثی مجرد معتل (ناقص یائی)" },
    { id: "ar-2-19", word: "نَجَا", correct: ["ن", "ج", "و"], typeUrdu: "ثلاثی مجرد معتل (ناقص واوی)" },
    { id: "ar-2-20", word: "نَسِيَ", correct: ["ن", "س", "ي"], typeUrdu: "ثلاثی مجرد معتل (ناقص یائی)" }
  ],
  3: [
    { id: "ar-3-1", word: "أَكْرَمَ", correct: ["ك", "ر", "م"], typeUrdu: "ثلاثی مزید صحیح (باب افعال)" },
    { id: "ar-3-2", word: "كَرَّمَ", correct: ["ك", "ر", "م"], typeUrdu: "ثلاثی مزید صحیح (باب تفعيل)" },
    { id: "ar-3-3", word: "جَاهَدَ", correct: ["ج", "ه", "د"], typeUrdu: "ثلاثی مزید صحیح (باب مفاعلة)" },
    { id: "ar-3-4", word: "تَعَلَّمَ", correct: ["ع", "ل", "م"], typeUrdu: "ثلاثی مزید صحیح (باب تفعل)" },
    { id: "ar-3-5", word: "تَسَابَقَ", correct: ["س", "ب", "ق"], typeUrdu: "ثلاثی مزید صحیح (باب تفاعل)" },
    { id: "ar-3-6", word: "اِنْكَسَرَ", correct: ["ك", "س", "ر"], typeUrdu: "ثلاثی مزید صحیح (باب انفعال)" },
    { id: "ar-3-7", word: "اِجْتَمَعَ", correct: ["ج", "م", "ع"], typeUrdu: "ثلاثی مزید صحیح (باب افتعال)" },
    { id: "ar-3-8", word: "اِسْتَغْفَرَ", correct: ["غ", "ف", "ر"], typeUrdu: "ثلاثی مزید صحیح (باب استفعال)" },
    { id: "ar-3-9", word: "أَسْلَمَ", correct: ["س", "ل", "م"], typeUrdu: "ثلاثی مزید صحیح (باب افعال)" },
    { id: "ar-3-10", word: "دَرَّسَ", correct: ["د", "ر", "س"], typeUrdu: "ثلاثی مزید صحیح (باب تفعيل)" },
    { id: "ar-3-11", word: "قَاتَلَ", correct: ["ق", "ت", "ل"], typeUrdu: "ثلاثی مزید صحیح (باب مفاعلة)" },
    { id: "ar-3-12", word: "تَقَدَّمَ", correct: ["ق", "د", "م"], typeUrdu: "ثلاثی مزید صحیح (باب تفعل)" },
    { id: "ar-3-13", word: "تَعَاوَنَ", correct: ["ع", "و", "ن"], typeUrdu: "ثلاثی مزید صحیح (باب تفاعل)" },
    { id: "ar-3-14", word: "اِنْطَلَقَ", correct: ["ط", "ل", "ق"], typeUrdu: "ثلاثی مزید صحیح (باب انفعال)" },
    { id: "ar-3-15", word: "اِخْتَلَفَ", correct: ["خ", "ل", "ف"], typeUrdu: "ثلاثی مزید صحیح (باب افتعال)" },
    { id: "ar-3-16", word: "اِسْتَقْبَلَ", correct: ["ق", "ب", "ل"], typeUrdu: "ثلاثی مزید صحیح (باب استفعال)" },
    { id: "ar-3-17", word: "أَرْسَلَ", correct: ["ر", "س", "ل"], typeUrdu: "ثلاثی مزید صحیح (باب افعال)" },
    { id: "ar-3-18", word: "عَلَّمَ", correct: ["ع", "ل", "م"], typeUrdu: "ثلاثی مزید صحیح (باب تفعيل)" },
    { id: "ar-3-19", word: "حَاسَبَ", correct: ["ح", "س", "ب"], typeUrdu: "ثلاثی مزید صحیح (باب مفاعلة)" },
    { id: "ar-3-20", word: "اِنْشَرَحَ", correct: ["ش", "ر", "ح"], typeUrdu: "ثلاثی مزید صحیح (باب انفعال)" }
  ],
  4: [
    { id: "ar-4-1", word: "اِخْتَارَ", correct: ["خ", "ي", "ر"], typeUrdu: "ثلاثی مزید معتل (باب افتعال)" },
    { id: "ar-4-2", word: "اِسْتَقَامَ", correct: ["ق", "و", "م"], typeUrdu: "ثلاثی مزید معتل (باب استفعال)" },
    { id: "ar-4-3", word: "أَقَامَ", correct: ["ق", "و", "م"], typeUrdu: "ثلاثی مزید معتل (باب افعال)" },
    { id: "ar-4-4", word: "أَرَادَ", correct: ["ر", "و", "د"], typeUrdu: "ثلاثی مزید معتل (باب افعال)" },
    { id: "ar-4-5", word: "اِعْتَادَ", correct: ["ع", "و", "د"], typeUrdu: "ثلاثی مزید معتل (باب افتعال)" },
    { id: "ar-4-6", word: "اِسْتَعَاذَ", correct: ["ع", "و", "ذ"], typeUrdu: "ثلاثی مزید معتل (باب استفعال)" },
    { id: "ar-4-7", word: "زَلْزَلَ", correct: ["ز", "ل", "ز", "ل"], typeUrdu: "رباعی مجرد" },
    { id: "ar-4-8", word: "وَسْوَسَ", correct: ["و", "س", "و", "س"], typeUrdu: "رباعی مجرد" },
    { id: "ar-4-9", word: "دَحْرَجَ", correct: ["د", "ح", "ر", "ج"], typeUrdu: "رباعی مجرد" },
    { id: "ar-4-10", word: "عَسْعَسَ", correct: ["ع", "س", "ع", "س"], typeUrdu: "رباعی مجرد" },
    { id: "ar-4-11", word: "حَصْحَصَ", correct: ["ح", "ص", "ح", "ص"], typeUrdu: "رباعی مجرد" },
    { id: "ar-4-12", word: "تَلَقَّى", correct: ["ل", "ق", "ي"], typeUrdu: "ثلاثی مزید معتل (باب تفعل)" },
    { id: "ar-4-13", word: "تَعَالَى", correct: ["ع", "ل", "و"], typeUrdu: "ثلاثی مزید معتل (باب تفاعل)" },
    { id: "ar-4-14", word: "اِتَّقَى", correct: ["و", "ق", "ي"], typeUrdu: "ثلاثی مزید معتل (باب افتعال)" },
    { id: "ar-4-15", word: "نَادَى", correct: ["ن", "د", "ي"], typeUrdu: "ثلاثی مزید معتل (باب مفاعلة)" },
    { id: "ar-4-16", word: "اِهْتَدَى", correct: ["ه", "د", "ي"], typeUrdu: "ثلاثی مزید معتل (باب افتعال)" },
    { id: "ar-4-17", word: "اِسْتَجَابَ", correct: ["ج", "و", "ب"], typeUrdu: "ثلاثی مزید معتل (باب استفعال)" },
    { id: "ar-4-18", word: "بَعْثَرَ", correct: ["ب", "ع", "ث", "ر"], typeUrdu: "رباعی مجرد" },
    { id: "ar-4-19", word: "طَمْأَنَ", correct: ["ط", "م", "أ", "ن"], typeUrdu: "رباعی مجرد" },
    { id: "ar-4-20", word: "جَلْجَلَ", correct: ["ج", "ل", "ج", "ل"], typeUrdu: "رباعی مجرد" }
  ],
  5: [
    { id: "ar-5-1", word: "تَزَلْزَلَ", correct: ["ز", "ل", "ز", "ل"], typeUrdu: "رباعی مزید فیہ (باب تفعلل)" },
    { id: "ar-5-2", word: "اِطْمَأَنَّ", correct: ["ط", "م", "أ", "ن"], typeUrdu: "رباعی مزید فیہ (باب افعلال)" },
    { id: "ar-5-3", word: "تَدَحْرَجَ", correct: ["د", "ح", "ر", "ج"], typeUrdu: "رباعی مزید فیہ (باب تفعلل)" },
    { id: "ar-5-4", word: "تَبَعْثَرَ", correct: ["ب", "ع", "ث", "ر"], typeUrdu: "رباعی مزید فیہ (باب تفعلل)" },
    { id: "ar-5-5", word: "اِقْشَعَرَّ", correct: ["ق", "ش", "ع", "ر"], typeUrdu: "رباعی مزید فیہ (باب افعلال)" },
    { id: "ar-5-6", word: "اِشْمَأَزَّ", correct: ["ش", "م", "أ", "ز"], typeUrdu: "رباعی مزید فیہ (باب افعلال)" },
    { id: "ar-5-7", word: "اِسْتَوْلَى", correct: ["و", "ل", "ي"], typeUrdu: "ثلاثی مزید لفیف (باب استفعال)" },
    { id: "ar-5-8", word: "تَوَفَّى", correct: ["و", "ف", "ي"], typeUrdu: "ثلاثی مزید لفیف (باب تفعل)" },
    { id: "ar-5-9", word: "اِشْتَرَى", correct: ["ش", "ر", "ي"], typeUrdu: "ثلاثی مزید معتل (باب افتعال)" },
    { id: "ar-5-10", word: "اِسْتَشَارَ", correct: ["ش", "و", "ر"], typeUrdu: "ثلاثی مزید معتل (باب استفعال)" },
    { id: "ar-5-11", word: "اِسْتَعَدَّ", correct: ["ع", "د", "د"], typeUrdu: "ثلاثی مزید مضعف (باب استفعال)" },
    { id: "ar-5-12", word: "اِنْضَمَّ", correct: ["ض", "م", "م"], typeUrdu: "ثلاثی مزید مضعف (باب انفعال)" },
    { id: "ar-5-13", word: "اِحْتَلَّ", correct: ["ح", "ل", "ل"], typeUrdu: "ثلاثی مزید مضعف (باب افتعال)" },
    { id: "ar-5-14", word: "أَحَبَّ", correct: ["ح", "ب", "ب"], typeUrdu: "ثلاثی مزید مضعف (باب افعال)" },
    { id: "ar-5-15", word: "اِمْتَدَّ", correct: ["م", "د", "د"], typeUrdu: "ثلاثی مزید مضعف (باب افتعال)" },
    { id: "ar-5-16", word: "اِسْتَحَبَّ", correct: ["ح", "ب", "ب"], typeUrdu: "ثلاثی مزید مضعف (باب استفعال)" },
    { id: "ar-5-17", word: "تَمَادَى", correct: ["م", "د", "ي"], typeUrdu: "ثلاثی مزید معتل (باب تفاعل)" },
    { id: "ar-5-18", word: "تَوَاصَى", correct: ["و", "ص", "ي"], typeUrdu: "ثلاثی مزید لفیف (باب تفاعل)" },
    { id: "ar-5-19", word: "اِصْطَفَى", correct: ["ص", "ف", "ي"], typeUrdu: "ثلاثی مزید معتل (باب افتعال)" },
    { id: "ar-5-20", word: "اِسْتَغْنَى", correct: ["غ", "ن", "ي"], typeUrdu: "ثلاثی مزید معتل (باب استفعال)" }
  ]
};

// Generates a pool of at least 8 or 9 letters (containing correct root letters + random distractors)
export function generateLetterPoolForQuestion(question: ArabicRootQuestion): string[] {
  const correctOption = [...question.correct];
  const allArabicLetters = [
    "أ", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي"
  ];

  // Filter out any letters that are already in the correct root to avoid duplicate ambiguities (unless they are supposed to be there, like double letters)
  const availableDistractors = allArabicLetters.filter(l => !correctOption.includes(l));
  
  // Shuffle available distractors
  const shuffledDistractors = [...availableDistractors].sort(() => 0.5 - Math.random());
  
  // Target pool size: at least 9 letters so it's a nice challenge
  const poolSize = Math.max(9, correctOption.length + 5);
  const neededDistractorsCount = poolSize - correctOption.length;
  
  const selectedDistractors = shuffledDistractors.slice(0, neededDistractorsCount);
  const combinedPool = [...correctOption, ...selectedDistractors];
  
  // Shuffle the final pool so that the correct letters are completely mixed and hidden
  return combinedPool.sort(() => 0.5 - Math.random());
}
