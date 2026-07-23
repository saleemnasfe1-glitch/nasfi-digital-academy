export interface CustomTool {
  id: string;
  title: Record<Language, string>;
  category: Record<Language, string>;
  htmlCode: string;
  isPremium: boolean;
  isPaid?: boolean;
  price?: number;
  pricing?: {
    monthly: string;
    yearly: string;
    lifetime: string;
  };
  createdAt: string;
}

export type Language = "ur" | "en" | "ar";

export interface OwnerProfile {
  name: string;
  titles: string[];
  bio: string;
  whatsapp: string;
  youtubeId: string;
  youtubeName: string;
  image: string;
}

export interface TeacherStat {
  label: Record<Language, string>;
  value: string;
  icon: string;
}

export interface Lesson {
  id: string;
  subject: string;
  category: string; // e.g., 'Nahw', 'Sarf', 'Tafseer', 'Tajweed'
  title: Record<Language, string>;
  content: Record<Language, string>;
  videoUrl?: string; // Optional relevant youtube video
  pdfUrl?: string; // Optional relevant pdf study note
  exercises?: string[]; // Practice questions / sentences to translate
  relatedLinkUrl?: string;
  relatedLinkLabel?: string;
  author: string;
  createdAt: string;
  views: number;
}

export interface Book {
  id: string;
  title: Record<Language, string>;
  category: Record<Language, string>;
  description: Record<Language, string>;
  pdfUrl: string;
  coverImage: string;
  downloadCount: number;
  fileSize: string;
  pages: number;
  author: string;
  isPremium?: boolean;
  isPaid?: boolean;
  price?: number;
  relatedLinkUrl?: string;
  relatedLinkLabel?: string;
  pricing?: {
    monthly: string;
    yearly: string;
    lifetime: string;
  };
}

export interface Video {
  id: string;
  title: Record<Language, string>;
  youtubeId: string;
  category: "quran" | "arabic" | "urdu" | "math" | "physics" | "general";
  duration: string;
  views: number;
  publishedDate: string;
  isPremium?: boolean;
  relatedLinkUrl?: string;
  relatedLinkLabel?: string;
  priceLifetime?: string;
}

export interface AppCard {
  id: string;
  title: Record<Language, string>;
  icon: string;
  description: Record<Language, string>;
  apkUrl: string;
  version: string;
  releaseNotes: Record<Language, string>[];
  screenshots: string[];
  downloads: number;
  isPremium?: boolean;
  pricing?: {
    monthly: string;
    yearly: string;
    lifetime: string;
  };
}

export interface Question {
  id: string;
  text: Record<Language, string>;
  options: Record<Language, string>[]; // Array of 4 options
  correctIndex: number;
}

export interface Quiz {
  id: string;
  title: Record<Language, string>;
  classLevel?: string;
  subject: string;
  chapterName?: string;
  lessonName?: string;
  questions: Question[];
  difficulty: "easy" | "medium" | "hard" | string;
}

export interface UserProgress {
  userId: string;
  quizId: string;
  subject: string;
  score: number;
  totalQuestions: number;
  percentage: number;
  date: string;
  quizTitle?: string;
  passed?: boolean;
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  email?: string;
  points: number;
  completedLessons: number;
  avatar: string;
  completedLevels: number;
  tokensUsed: number;
  lastUpdated?: string;
}

export interface AppNotification {
  id: string;
  title: Record<Language, string>;
  message: Record<Language, string>;
  date: string;
  type: "info" | "warning" | "success";
  read?: boolean;
}

export interface PurchaseRequest {
  id: string;
  userId: string;
  userEmail: string;
  userName: string;
  itemId: string;
  itemType: "app" | "video" | "book" | "feature";
  itemTitle: string;
  plan: "monthly" | "yearly" | "lifetime";
  amount: number;
  paymentMethod: "easypaisa" | "jazzcash";
  transactionId: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  expiresAt?: string;
}

export interface UserSession {
  isLoggedIn: boolean;
  role: "student" | "admin";
  name: string;
  email: string;
  avatarUrl?: string;
  bookmarks: string[]; // List of book/lesson IDs
  quizHistory: UserProgress[];
  completedLessons?: string[]; // List of completed lesson IDs
  audioListeningTime?: number; // Total listening time in seconds
  tokens?: number; // Remaining tokens for games and lifelines
  gameLevelsCompleted?: { quran: number[]; tajweed: number[]; nahw: number[]; sarf: number[]; seerat: number[]; arabic_roots: number[] }; // Levels completed in each game type
  gameTokenUsage?: number; // Total tokens consumed by the student
}

export interface QuranicWord {
  id: string;
  word: string; // The Arabic word itself, e.g. "كَتَبَ"
  translation: Record<Language, string>; // Translation
  wordType: "ism" | "fi'l" | "harf"; // اسم، فعل، حرف
  seegah: string; // صیغہ / Morphological form
  rootWord: string; // مادہ / Root word
  scale: string; // وزن / Pattern
  numberAndGender: string; // واحد/تثنیہ/جمع اور مذکر/مؤنث
  person: string; // غائب/حاضر/متکلم
  rules: string; // صَرفی یا نحوی قاعدہ
  extraDetails?: {
    isNominalDefinite?: string; // معرفہ یا نکرہ
    nominalCompound?: string; // مرکب تام یا ناقص
    nominalDeclension?: string; // معرب یا مبنی
  };
}

export interface TajweedSample {
  id: string;
  text: string; // Practical example, e.g. "مِنْ بَعْدِ"
  pronunciationPoint: string; // مخرج (Point of articulation)
  attributes: string; // صفات
  ruleType: "idghaam" | "ikhfaa" | "iqlab" | "idhar" | "madd" | "other"; // ادغام، اخفاء، اقلاب، اظہار، مد
  tajweedRule: string; // تجوید کا قانون, e.g. اقلاب (حکم نون ساکن)
  explanation: Record<Language, string>; // تفصیلی وضاحت
}

export interface QuranicSentenceParseItem {
  word: string;
  role: string; // e.g. "حرف مشبہ بالفعل", "مضاف الیہ", "اسم اِنّ"
}

export interface QuranicSentence {
  id: string;
  sentence: string; // The full Quranic sentence, e.g. "إِنَّ مَعَ الْعُسْرِ يُسْرًا"
  translation: Record<Language, string>; // Translation
  wordByWord: QuranicSentenceParseItem[];
  finalCompositionUr: string; // ترکیبِ نحوی اردو میں
  explanation: Record<Language, string>; // Comprehensive details
}

export interface Supplication {
  id: string;
  titleUr: string;
  titleEn: string;
  arabic: string;
  urdu: string;
  transliteration: string;
  benefitUr: string;
  targetCount: number;
}

export interface DailyDua {
  id: string;
  arabic: string;
  urdu: string;
  reference: string;
  targetCount?: number;
}

export interface DailyHadith {
  id: string;
  arabic: string;
  urdu: string;
  reference: string;
}

export interface JumaBayan {
  id: string;
  title: string;
  category: string; // e.g., "سیرت النبی", "حقوق العباد"
  sect?: string; // 'barelvi' | 'deobandi' | 'ahle-hadith' | 'misc' 
  month?: string; // e.g. "محرم الحرام", "جنوری"
  type?: 'text' | 'pdf' | 'picture';
  date: string;
  text?: string;
  pdfUrl?: string;
  imageUrl?: string;
  author: string;
}

export interface AcademicNote {
  id: string;
  category:
    | "detailed"
    | "short"
    | "objective"
    | "hadith"
    | "ayat"
    | "vocabulary";
  classLevel: string; // e.g. "9th Class", "10th Class", "Dars-e-Nizami", "College"
  subject: string; // e.g., "islamiyat", "arabic", "urdu", "quran"
  chapterName?: string;
  lessonName?: string;
  heading?: Record<Language, string>;
  title: Record<Language, string>;
  topic: Record<Language, string>;
  content: Record<Language, string>; // Detailed notes text / answer / context / commentary
  translation?: Record<Language, string>; // For verses (قوانین) or ahadith
  options?: Record<Language, string>[]; // For objective MCQ options
  correctIndex?: number; // For objective MCQs
  relatedLinkUrl?: string;
  relatedLinkLabel?: string;
  author: string;
  createdAt: string;
}

export interface QuranicRoot {
  id: string;
  root: string; // e.g. "ب ت ر"
  masdar: string; // e.g. "بتر"
  translation: string; // e.g. "کاٹنا"
  urduWords: string; // e.g. "ابتر، بترا"
  type?: string; // e.g. "صحیح", "معتل" (کمزور), "مضاعف" (دو ہندسے)
  quranExample?: string; // e.g. "إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ"
  quranVerseRef?: string; // e.g. "الکوثر: 3"
}

export interface QuranicDifficultSeegah {
  id: string;
  word: string; // e.g. "فَسَيَكْفِيكَهُمُ"
  surahVerse: string; // e.g. "البقرة: 137"
  translation: string; // e.g. "پس وہ آپ کو ان کے مقابلے میں کافی ہو جائے گا"
  root: string; // e.g. "ك ف ي"
  analysis: string; // e.g. "فعل مضارع معروف، واحد مذکر غائب، باب افعال/ضرب"
  grammaticalRules: string; // e.g. "قاعدہ ناقص یائی، حرفِ استقبال، دہرے ضمائر"
  explanation: string; // Explanation of morphology difficulty
  category: "معتل" | "مضاعف" | "محموز" | "ضمائر متصلہ" | "دیگر";
}

export interface QuranicDifficultTarkeeb {
  id: string;
  phrase: string; // e.g. "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ"
  surahVerse: string; // e.g. "الفاتحة: 5"
  translation: string; // e.g. "ہم صرف تیری ہی عبادت کرتے ہیں اور صرف تجھ ہی سے مدد مانگتے ہیں"
  wordByWordParse: { word: string; role: string }[]; // [{ word: "إِيَّاكَ", role: "مفعول بہ مقدم" }]
  finalComposition: string; // Summary syntactic composition
  grammaticalPoints: string; // Crucial grammatical nuances (نکات)
  category: "شرط و جزاء" | "مبتدا و خبر" | "حال و ذوالحال" | "استثناء" | "دیگر";
}

export interface CustomAd {
  id: string;
  title: string;
  category: "academy" | "business" | "service" | "other";
  description: string;
  phone: string;
  link?: string;
  image?: string;
  createdAt: string;
}

