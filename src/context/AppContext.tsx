import React, { createContext, useContext, useState, useEffect } from "react";
import {
  Language,
  Lesson,
  Book,
  Video,
  AppCard,
  Quiz,
  UserSession,
  AppNotification,
  UserProgress,
  QuranicWord,
  TajweedSample,
  QuranicSentence,
  AcademicNote,
  Supplication,
  DailyDua,
  DailyHadith,
  JumaBayan,
  CustomTool,
  CustomAd,
  LeaderboardEntry,
} from "../types";
import {
  quranicMessageList,
  personalitiesList,
  kidsStories,
  kidsDuas,
  preloadedCards,
  QuranMessage,
  Personality,
  KidsStory,
  KidsDua,
  CardTemplate,
  hijriMonths,
  HijriMonth,
  IslamicEvent,
} from "../data/hubData";
import {
  initialLessons,
  initialBooks,
  initialVideos,
  initialApps,
  initialQuizzes,
  initialNotifications,
  mockLeaderboard,
  initialQuranicWords,
  initialTajweedSamples,
  initialQuranicSentences,
  initialAcademicNotes,
  initialDuas,
  initialBayanat,
} from "../data";
import {
  isFirebaseActive,
  db,
  auth,
  handleFirestoreError,
  OperationType,
} from "../lib/firebase";
import {
  collection,
  getDocs,
  getDoc,
  addDoc,
  deleteDoc,
  doc,
  query,
  where,
  updateDoc,
  setDoc,
  onSnapshot,
  orderBy,
} from "firebase/firestore";
import { signOut, onAuthStateChanged } from "firebase/auth";

interface AppContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  theme: "light" | "dark";
  toggleTheme: () => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isServerAuthenticated: boolean;
  lessons: Lesson[];
  books: Book[];
  videos: Video[];
  apps: AppCard[];
  quizzes: Quiz[];
  notifications: AppNotification[];
  leaderboard: LeaderboardEntry[];
  lastLeaderboardUpdated: string;
  recalculateLeaderboard: (forceRefresh?: boolean) => void;
  allRegisteredUsers: any[];
  user: UserSession;
  subjects: string[];
  addSubject: (subjName: string) => void;
  deleteSubject: (subjName: string) => void;
  classes: string[];
  addClass: (className: string) => void;
  deleteClass: (className: string) => void;
  quranicWords: QuranicWord[];
  addQuranicWord: (word: Omit<QuranicWord, "id">) => void;
  deleteQuranicWord: (id: string) => void;
  tajweedSamples: TajweedSample[];
  addTajweedSample: (sample: Omit<TajweedSample, "id">) => void;
  deleteTajweedSample: (id: string) => void;
  quranicSentences: QuranicSentence[];
  addQuranicSentence: (sentence: Omit<QuranicSentence, "id">) => void;
  deleteQuranicSentence: (id: string) => void;
  academicNotes: AcademicNote[];
  addAcademicNote: (note: Omit<AcademicNote, "id" | "createdAt">) => void;
  deleteAcademicNote: (id: string) => void;
  wazaif: Supplication[];
  addWazifa: (wazifa: Omit<Supplication, "id">) => void;
  deleteWazifa: (id: string) => void;
  dailyDuas: DailyDua[];
  addDailyDua: (dua: Omit<DailyDua, "id">) => void;
  deleteDailyDua: (id: string) => void;
  dailyHadiths: DailyHadith[];
  addDailyHadith: (hadith: Omit<DailyHadith, "id">) => void;
  deleteDailyHadith: (id: string) => void;
  bayanat: JumaBayan[];
  addBayan: (bayan: Omit<JumaBayan, "id">) => void;
  deleteBayan: (id: string) => void;
  deferredPrompt: any;
  setDeferredPrompt: (prompt: any) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  clickAudio: () => void;
  chimeAudio: () => void;
  loginUser: (email: string, role: "student" | "admin", name: string) => void;
  logoutUser: () => void;
  addBookmark: (id: string) => void;
  removeBookmark: (id: string) => void;
  saveQuizProgress: (progress: Omit<UserProgress, "userId" | "date">) => void;
  addLesson: (lesson: Omit<Lesson, "id" | "views" | "createdAt">) => void;
  deleteLesson: (id: string) => void;
  addBook: (book: Omit<Book, "id" | "downloadCount">) => void;
  deleteBook: (id: string) => void;
  addVideo: (video: Omit<Video, "id" | "views" | "publishedDate">) => void;
  deleteVideo: (id: string) => void;
  addQuiz: (quiz: Omit<Quiz, "id">) => void;
  deleteQuiz: (id: string) => void;
  addApp: (app: Omit<AppCard, "id" | "downloads">) => void;
  deleteApp: (id: string) => void;
  incrementBookDownloads: (id: string) => void;
  sendContactMessage: (msg: {
    name: string;
    email: string;
    message: string;
  }) => boolean;
  customTools: CustomTool[];
  addCustomTool: (tool: Omit<CustomTool, "id" | "createdAt">) => void;
  updateCustomTool: (tool: CustomTool) => void;
  deleteCustomTool: (id: string) => void;
  addNotification: (notification: Omit<AppNotification, "id" | "date">) => void;
  deleteNotification: (id: string) => void;
  purchaseRequests: import("../types").PurchaseRequest[];
  addPurchaseRequest: (req: Omit<import("../types").PurchaseRequest, "id" | "createdAt" | "status">) => void;
  updatePurchaseStatus: (id: string, status: "approved" | "rejected", expiresAt?: string) => void;
  previewAsStudent: boolean;
  setPreviewAsStudent: (val: boolean) => void;
  
  // --- Educational & Islamic Hub ---
  hubQuranMessages: QuranMessage[];
  addHubQuranMessage: (msg: Omit<QuranMessage, "id">) => void;
  deleteHubQuranMessage: (id: number) => void;
  hubPersonalities: Personality[];
  addHubPersonality: (person: Omit<Personality, "id">) => void;
  deleteHubPersonality: (id: string) => void;
  hubKidsStories: KidsStory[];
  addHubKidsStory: (story: Omit<KidsStory, "id">) => void;
  deleteHubKidsStory: (id: string) => void;
  hubKidsDuas: KidsDua[];
  addHubKidsDua: (dua: Omit<KidsDua, "id">) => void;
  deleteHubKidsDua: (id: string) => void;
  hubPreloadedCards: CardTemplate[];
  addHubCard: (card: Omit<CardTemplate, "id">) => void;
  deleteHubCard: (id: string) => void;
  hubQuestions: any[];
  addHubQuestion: (text: string, userText: string) => void;
  answerHubQuestion: (id: string, answerText: string) => void;
  deleteHubQuestion: (id: string) => void;
  hubActiveChallenge: any;
  updateHubChallenge: (question: string, prize: string, deadline?: string) => void;
  hubContestAnswers: any[];
  addHubContestAnswer: (user: string, answer: string) => void;
  deleteHubContestAnswer: (id: string) => void;
  hubDictWords: any[];
  addHubDictWord: (word: any) => void;
  deleteHubDictWord: (wordText: string) => void;
  hubHijriMonths: HijriMonth[];
  addHubCalendarEvent: (monthIndex: number, event: IslamicEvent) => void;
  deleteHubCalendarEvent: (monthIndex: number, eventIndex: number) => void;
  editHubCalendarEvent: (monthIndex: number, eventIndex: number, updatedEvent: IslamicEvent) => void;
  ads: CustomAd[];
  addAd: (ad: Omit<CustomAd, "id" | "createdAt">) => void;
  deleteAd: (id: string) => void;
  isGiftModalOpen: boolean;
  setIsGiftModalOpen: (open: boolean) => void;
  isInstallHelpOpen: boolean;
  setIsInstallHelpOpen: (open: boolean) => void;
  toggleLessonCompleted: (id: string) => void;
  incrementAudioListeningTime: (seconds: number) => void;
  gameMusicEnabled: boolean;
  setGameMusicEnabled: (enabled: boolean) => void;
  quizTimerEnabled: boolean;
  setQuizTimerEnabled: (enabled: boolean) => void;
  awardTokens: (amount: number) => void;
  consumeTokens: (amount: number) => void;
  completeGameLevel: (gameType: "quran" | "tajweed" | "arabic_grammar" | "nahw" | "sarf" | "seerat" | "arabic_roots", level: number) => void;
  activeReward: {
    type: "token" | "level";
    amount: number;
    title: string;
    description: string;
  } | null;
  triggerReward: (reward: { type: "token" | "level"; amount: number; title: string; description: string; }) => void;
  clearReward: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // Lang & Theme
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("nasfi_lang");
    return (saved as Language) || "ur";
  });
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    const saved = localStorage.getItem("nasfi_theme");
    return (saved as "light" | "dark") || "light";
  });
  const [activeTab, setActiveTab] = useState<string>("home");
  const [isServerAuthenticated, setIsServerAuthenticated] = useState<boolean>(false);
  const [isGiftModalOpen, setIsGiftModalOpen] = useState<boolean>(false);
  const [isInstallHelpOpen, setIsInstallHelpOpen] = useState<boolean>(false);

  useEffect(() => {
    if (!isFirebaseActive || !auth) {
      setIsServerAuthenticated(false);
      return;
    }
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      const authenticated = !!(
        firebaseUser?.email &&
        ["saleemnasfe1@gmail.com", "saleemnasfe100@gmail.com"].includes(firebaseUser.email.toLowerCase())
      );
      setIsServerAuthenticated(authenticated);

      if (firebaseUser && firebaseUser.email && db) {
        const emailLower = firebaseUser.email.toLowerCase().trim();
        const isSuperAdminEmail = ["saleemnasfe1@gmail.com", "saleemnasfe100@gmail.com"].includes(emailLower);
        
        // Write/merge the profile in Firestore with request.auth.uid as document key
        const userProfileRef = doc(db, "users", firebaseUser.uid);
        setDoc(userProfileRef, {
          email: emailLower,
          admin: isSuperAdminEmail,
          role: isSuperAdminEmail ? "admin" : "student",
          name: firebaseUser.displayName || (isSuperAdminEmail ? "قاری محمد سلیم نسفی" : "طالب علم"),
          uid: firebaseUser.uid,
          timestamp: new Date().toISOString(),
        }, { merge: true }).catch((err) => {
          console.warn("Could not write authenticated user profile:", err);
        });

        // Also write with email as document key for email-based lookups
        const userEmailRef = doc(db, "users", emailLower);
        setDoc(userEmailRef, {
          email: emailLower,
          admin: isSuperAdminEmail,
          role: isSuperAdminEmail ? "admin" : "student",
          name: firebaseUser.displayName || (isSuperAdminEmail ? "قاری محمد سلیم نسفی" : "طالب علم"),
          uid: firebaseUser.uid,
          timestamp: new Date().toISOString(),
        }, { merge: true }).catch((err) => {
          console.warn("Could not write user profile by email:", err);
        });

        // Read admin flag from Firestore document to update state
        getDoc(userProfileRef).then((snap) => {
          if (snap.exists()) {
            const data = snap.data();
            const isAdmin = data.admin === true || data.role === "admin" || isSuperAdminEmail;
            setUser((prev) => ({
              ...prev,
              isLoggedIn: true,
              email: emailLower,
              name: data.name || firebaseUser.displayName || (isAdmin ? "قاری محمد سلیم نسفی" : "طالب علم"),
              role: isAdmin ? "admin" : "student",
            }));
          } else {
            setUser((prev) => ({
              ...prev,
              isLoggedIn: true,
              email: emailLower,
              name: firebaseUser.displayName || (isSuperAdminEmail ? "قاری محمد سلیم نسفی" : "طالب علم"),
              role: isSuperAdminEmail ? "admin" : "student",
            }));
          }
        }).catch((err) => {
          console.warn("Error reading user profile from Firestore:", err);
          setUser((prev) => ({
            ...prev,
            isLoggedIn: true,
            email: emailLower,
            name: firebaseUser.displayName || (isSuperAdminEmail ? "قاری محمد سلیم نسفی" : "طالب علم"),
            role: isSuperAdminEmail ? "admin" : "student",
          }));
        });
      }
    });
    return () => unsubscribe();
  }, []);

  const safeParse = <T,>(key: string, initialValue: T): T => {
    try {
      const saved = localStorage.getItem(key);
      if (saved && saved !== "undefined" && saved !== "null") {
        const parsed = JSON.parse(saved);
        if (parsed) return parsed;
      }
    } catch (e) {}
    return initialValue;
  };

  // Dynamic Sim Database
  const [lessons, setLessons] = useState<Lesson[]>(() =>
    safeParse("nasfi_lessons", initialLessons),
  );
  const [books, setBooks] = useState<Book[]>(() =>
    safeParse("nasfi_books", initialBooks),
  );
  const [videos, setVideos] = useState<Video[]>(() =>
    safeParse("nasfi_videos", initialVideos),
  );
  const [apps, setApps] = useState<AppCard[]>(() =>
    safeParse("nasfi_apps", initialApps),
  );
  const [quizzes, setQuizzes] = useState<Quiz[]>(() =>
    safeParse("nasfi_quizzes", initialQuizzes),
  );
  const [subjects, setSubjects] = useState<string[]>(() => {
    const s = safeParse("nasfi_subjects", ["quran", "arabic", "urdu"]);
    return s.filter((v, i, a) => a.indexOf(v) === i);
  });
  const [classes, setClasses] = useState<string[]>(() => {
    const c = safeParse("nasfi_classes", [
      "9th Class / میٹرک",
      "10th Class / میٹرک",
      "11th/12th Class / کالج",
      "درسِ نظامی / عامہ",
    ]);
    return c.filter((v, i, a) => a.indexOf(v) === i);
  });
  const [quranicWords, setQuranicWords] = useState<QuranicWord[]>(() =>
    safeParse("nasfi_words", initialQuranicWords),
  );
  const [tajweedSamples, setTajweedSamples] = useState<TajweedSample[]>(() =>
    safeParse("nasfi_tajweed", initialTajweedSamples),
  );
  const [quranicSentences, setQuranicSentences] = useState<QuranicSentence[]>(
    () => safeParse("nasfi_sentences", initialQuranicSentences),
  );
  const [academicNotes, setAcademicNotes] = useState<AcademicNote[]>(() =>
    safeParse("nasfi_academic_notes", initialAcademicNotes),
  );
  const [wazaif, setWazaif] = useState<Supplication[]>(() =>
    safeParse("nasfi_wazaif", initialDuas),
  );
  const [dailyDuas, setDailyDuas] = useState<DailyDua[]>(() =>
    safeParse("nasfi_daily_duas", []),
  );
  const [dailyHadiths, setDailyHadiths] = useState<DailyHadith[]>(() =>
    safeParse("nasfi_daily_hadiths", []),
  );
  const [bayanat, setBayanat] = useState<JumaBayan[]>(() => {
    const val = safeParse("nasfi_bayanat", initialBayanat);
    return (!val || val.length === 0) ? initialBayanat : val;
  });
  const [customTools, setCustomTools] = useState<CustomTool[]>(() =>
    safeParse("nasfi_custom_tools", []),
  );
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem("nasfi_sound_enabled");
    return saved !== "false";
  });
  const [gameMusicEnabled, setGameMusicEnabledState] = useState<boolean>(() => {
    const saved = localStorage.getItem("nasfi_game_music_enabled");
    return saved !== "false";
  });

  const setGameMusicEnabled = (enabled: boolean) => {
    setGameMusicEnabledState(enabled);
    localStorage.setItem("nasfi_game_music_enabled", String(enabled));
  };

  const [quizTimerEnabled, setQuizTimerEnabledState] = useState<boolean>(() => {
    const saved = localStorage.getItem("nasfi_quiz_timer_enabled");
    return saved !== "false";
  });

  const setQuizTimerEnabled = (enabled: boolean) => {
    setQuizTimerEnabledState(enabled);
    localStorage.setItem("nasfi_quiz_timer_enabled", String(enabled));
  };

  const [activeReward, setActiveReward] = useState<{
    type: "token" | "level";
    amount: number;
    title: string;
    description: string;
  } | null>(null);

  const triggerReward = (reward: { type: "token" | "level"; amount: number; title: string; description: string; }) => {
    setActiveReward(reward);
  };

  const clearReward = () => {
    setActiveReward(null);
  };

  useEffect(() => {
    import("../data/gameQuestions").then((mod) => {
      mod.setGlobalMusicEnabled(gameMusicEnabled);
    });
  }, [gameMusicEnabled]);
  const [notifications, setNotifications] = useState<AppNotification[]>(() => 
    safeParse("nasfi_notifications", initialNotifications)
  );
  const [purchaseRequests, setPurchaseRequests] = useState<import("../types").PurchaseRequest[]>(() => 
    safeParse("nasfi_purchases", [])
  );
  const [previewAsStudent, setPreviewAsStudent] = useState<boolean>(false);

  // --- Educational & Islamic Hub States ---
  const [hubQuranMessages, setHubQuranMessages] = useState<QuranMessage[]>(() =>
    safeParse("nasfi_hub_quran_messages", quranicMessageList)
  );
  const [hubPersonalities, setHubPersonalities] = useState<Personality[]>(() =>
    safeParse("nasfi_hub_personalities", personalitiesList)
  );
  const [hubKidsStories, setHubKidsStories] = useState<KidsStory[]>(() =>
    safeParse("nasfi_hub_kids_stories", kidsStories)
  );
  const [hubKidsDuas, setHubKidsDuas] = useState<KidsDua[]>(() =>
    safeParse("nasfi_hub_kids_duas", kidsDuas)
  );
  const [hubPreloadedCards, setHubPreloadedCards] = useState<CardTemplate[]>(() =>
    safeParse("nasfi_hub_preloaded_cards", preloadedCards)
  );
  const [hubQuestions, setHubQuestions] = useState<any[]>(() =>
    safeParse("nasfi_hub_questions", [
      { id: 'q1', user: 'محمد احمد', text: 'کیا سجدہ سہو میں تاخیر سے نماز فاسد ہو جاتی ہے؟', answer: 'الجواب بعون اللہ: سجدہ سہو اگر اپنے وقت پر نہ کیا جائے لیکن سلام پھیرنے سے پہلے یاد آ جائے تو کر لینا واجب ہے۔ زیادہ تاخیر کی صورت میں نماز کا اعادہ واجب ہوتا ہے اگر کلام کر لیا گیا ہو۔ واللہ اعلم۔', date: '2026-07-09' },
      { id: 'q2', user: 'طالبہِ علم', text: 'سفرِ شرعی کی کم از کم مسافت کیا ہے؟', answer: 'الجواب بعون اللہ: حنفی مذہب کے مطابق سفرِ شرعی کی مسافت تقریباً 48 میل (78 کلومیٹر) ہے، اگر کوئی اتنی مسافت کی نیت سے اپنے شہر کی حدود سے باہر جائے تو مسافر شمار ہوگا۔', date: '2026-07-08' }
    ])
  );
  const [hubActiveChallenge, setHubActiveChallenge] = useState<any>(() =>
    safeParse("nasfi_hub_active_challenge", {
      id: 'c1',
      question: 'قرآن مجید کی وہ کون سی واحد سورت مبارکہ ہے جو بغیر "بسم اللہ الرحمن الرحیم" کے شروع ہوتی ہے؟',
      prize: 'قاری سلیم نسفی صاحب کی طرف سے دستخط شدہ مایہ ناز کتاب ' + '"تفسیر الکلام"',
      deadline: new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString()
    })
  );
  const [hubContestAnswers, setHubContestAnswers] = useState<any[]>(() =>
    safeParse("nasfi_hub_contest_answers", [])
  );
  const [hubDictWords, setHubDictWords] = useState<any[]>(() =>
    safeParse("nasfi_hub_dict_words", [
      { word: 'الْحَمْدُ', root: 'ح م د', urdu: 'سب تعریفیں / شکر', english: 'All praises / thanks', type: 'اسم' },
      { word: 'يَعْلَمُونَ', root: 'ع ل م', urdu: 'وہ سب جانتے ہیں', english: 'They know', type: 'فعل مضارع' },
      { word: 'الرَّحْمَٰنِ', root: 'ر ح م', urdu: 'بے حد مہربان', english: 'The Most Gracious', type: 'صفت' },
      { word: 'نَسْتَعِينُ', root: 'ع و ن', urdu: 'ہم مدد چاہتے ہیں', english: 'We seek help', type: 'فعل مضارع' },
      { word: 'الصِّرَاطَ', root: 'ص ر ط', urdu: 'سیدھا راستہ', english: 'The path', type: 'اسم' },
      { word: 'الْمُتَّقِينَ', root: 'و ق ی', urdu: 'پرہیزگار لوگ', english: 'The pious / God-conscious', type: 'اسم فاعل' }
    ])
  );
  const [hubHijriMonths, setHubHijriMonths] = useState<HijriMonth[]>(() =>
    safeParse("nasfi_hub_hijri_months", hijriMonths)
  );
  const [ads, setAds] = useState<CustomAd[]>(() =>
    safeParse("nasfi_ads", [
      {
        id: "ad-1",
        title: "العربیہ آن لائن اکیڈمی",
        category: "academy",
        description: "صرف 3 ماہ میں عربی بول چال، صرف و نحو اور قرآنی گرامر سیکھیں! نئے داخلے جاری ہیں، آن لائن کلاسز کی بہترین سہولت۔",
        phone: "+92 300 1234567",
        link: "https://wa.me/923001234567",
        image: "",
        createdAt: new Date().toISOString()
      },
      {
        id: "ad-2",
        title: "نصفی اسلامک گرافکس اینڈ ڈیزائن",
        category: "business",
        description: "اپنی اکیڈمی یا کاروبار کے لیے خوبصورت اردو پوسٹرز، بینرز اور کتب کے سرورق ڈیزائن کروائیں۔ معیاری کام اور مناسب ہدیہ۔",
        phone: "+92 312 9876543",
        link: "https://wa.me/923129876543",
        image: "",
        createdAt: new Date().toISOString()
      }
    ])
  );
  const [allRegisteredUsers, setAllRegisteredUsers] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);
  const [lastLeaderboardUpdated, setLastLeaderboardUpdated] = useState<string>("");
  const [lastLeaderboardCacheTimestamp, setLastLeaderboardCacheTimestamp] = useState<number>(0);
  const [deferredPrompt, setDeferredPrompt] = useState<any | null>(null);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    return () =>
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt,
      );
  }, []);

  // User Auth State
  const [user, setUser] = useState<UserSession>(() => {
    const saved = localStorage.getItem("nasfi_user");
    const defaultUser: UserSession = {
      isLoggedIn: false,
      role: "student",
      name: "مہمان طالب علم (Guest)",
      email: "",
      bookmarks: [],
      quizHistory: [],
      completedLessons: [],
      audioListeningTime: 0,
      tokens: 150,
      gameLevelsCompleted: { quran: [], tajweed: [], nahw: [], sarf: [], seerat: [], arabic_roots: [] },
      gameTokenUsage: 0,
    };
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...defaultUser,
          ...parsed,
          tokens: parsed.tokens ?? 150,
          gameLevelsCompleted: parsed.gameLevelsCompleted ?? { quran: [], tajweed: [], nahw: [], sarf: [], seerat: [], arabic_roots: [] },
          gameTokenUsage: parsed.gameTokenUsage ?? 0,
        };
      } catch (e) {
        return defaultUser;
      }
    }
    return defaultUser;
  });

  // Sync state helpers to localStorage
  useEffect(() => {
    localStorage.setItem("nasfi_lessons", JSON.stringify(lessons));
  }, [lessons]);

  useEffect(() => {
    localStorage.setItem("nasfi_books", JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem("nasfi_quizzes", JSON.stringify(quizzes));
  }, [quizzes]);

  useEffect(() => {
    localStorage.setItem("nasfi_apps", JSON.stringify(apps));
  }, [apps]);

  useEffect(() => {
    localStorage.setItem("nasfi_wazaif", JSON.stringify(wazaif));
  }, [wazaif]);

  useEffect(() => {
    localStorage.setItem("nasfi_bayanat", JSON.stringify(bayanat));
  }, [bayanat]);

  useEffect(() => {
    localStorage.setItem("nasfi_custom_tools", JSON.stringify(customTools));
  }, [customTools]);

  useEffect(() => {
    localStorage.setItem("nasfi_subjects", JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem("nasfi_classes", JSON.stringify(classes));
  }, [classes]);

  useEffect(() => {
    localStorage.setItem("nasfi_words", JSON.stringify(quranicWords));
  }, [quranicWords]);

  useEffect(() => {
    localStorage.setItem("nasfi_tajweed", JSON.stringify(tajweedSamples));
  }, [tajweedSamples]);

  useEffect(() => {
    localStorage.setItem("nasfi_sentences", JSON.stringify(quranicSentences));
  }, [quranicSentences]);

  useEffect(() => {
    localStorage.setItem("nasfi_academic_notes", JSON.stringify(academicNotes));
  }, [academicNotes]);

  useEffect(() => {
    localStorage.setItem("nasfi_purchases", JSON.stringify(purchaseRequests));
  }, [purchaseRequests]);

  useEffect(() => {
    localStorage.setItem("nasfi_sound_enabled", String(soundEnabled));
  }, [soundEnabled]);

  useEffect(() => {
    localStorage.setItem("nasfi_user", JSON.stringify(user));
  }, [user]);

  // ---------------------------------------------------------------------------
  // AUTHENTIC FIRESTORE USERS & 2-HOUR DYNAMIC LEADERBOARD ENGINE
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!isFirebaseActive || !db) return;
    const usersQuery = query(collection(db, "users"), orderBy("timestamp", "desc"));
    const unsub = onSnapshot(usersQuery, (snapshot) => {
      const list: any[] = [];
      snapshot.forEach((docSnap) => {
        list.push({ id: docSnap.id, ...docSnap.data() });
      });
      setAllRegisteredUsers(list);
    }, (err) => {
      console.warn("Users snapshot error in AppContext:", err);
    });
    return () => unsub();
  }, []);

  const recalculateLeaderboard = React.useCallback((forceRefresh: boolean = false) => {
    const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
    const now = Date.now();

    // Timestamp-based cache check: skip re-fetching/re-calculating if updated within 2 hours unless forced
    if (!forceRefresh && lastLeaderboardCacheTimestamp > 0 && (now - lastLeaderboardCacheTimestamp < TWO_HOURS_MS)) {
      return;
    }

    const userMap = new Map<string, LeaderboardEntry>();

    // 1. Process all registered users from Firestore
    allRegisteredUsers.forEach((u) => {
      const key = u.email || u.uid || u.id;
      if (!key) return;

      let points = typeof u.points === "number" ? u.points : 0;
      if (u.quizHistory && Array.isArray(u.quizHistory) && u.quizHistory.length > 0) {
        const bestFromHistory = Math.max(...u.quizHistory.map((q: any) => Number(q.percentage) || 0));
        points = Math.max(points, bestFromHistory);
      }

      let completedLessons = 0;
      if (Array.isArray(u.completedLessons)) {
        completedLessons = u.completedLessons.length;
      } else if (typeof u.completedLessons === "number") {
        completedLessons = u.completedLessons;
      }

      let completedLevels = typeof u.completedLevels === "number" ? u.completedLevels : 0;
      if (u.gameLevelsCompleted && typeof u.gameLevelsCompleted === "object") {
        const g = u.gameLevelsCompleted;
        const calcLevels = (g.quran?.length || 0) + (g.tajweed?.length || 0) + (g.nahw?.length || 0) + (g.sarf?.length || 0) + (g.seerat?.length || 0) + (g.arabic_roots?.length || 0);
        completedLevels = Math.max(completedLevels, calcLevels);
      }

      const tokensUsed = typeof u.tokensUsed === "number" ? u.tokensUsed : (u.gameTokenUsage ?? 0);
      const name = u.name || (u.email ? u.email.split("@")[0] : "طالب علم");
      const avatar = name.slice(0, 2).toUpperCase();

      if (points > 0 || completedLessons > 0 || completedLevels > 0) {
        userMap.set(key, {
          rank: 0,
          name,
          email: u.email,
          points,
          completedLessons,
          completedLevels,
          tokensUsed,
          avatar,
          lastUpdated: u.timestamp || u.updatedAt || new Date().toISOString()
        });
      }
    });

    // 2. Process current logged-in user if they have quiz points or lesson completions
    if (user.isLoggedIn) {
      const key = user.email || user.name;
      const userQuizzes = user.quizHistory || [];
      const bestPercent = userQuizzes.length > 0 ? Math.max(...userQuizzes.map((q) => q.percentage || 0)) : 0;
      const userLessonsCount = (user.completedLessons || []).length;
      const localLevels = (user.gameLevelsCompleted?.quran?.length ?? 0) + 
                          (user.gameLevelsCompleted?.tajweed?.length ?? 0) +
                          (user.gameLevelsCompleted?.nahw?.length ?? 0) +
                          (user.gameLevelsCompleted?.sarf?.length ?? 0) +
                          (user.gameLevelsCompleted?.seerat?.length ?? 0) +
                          (user.gameLevelsCompleted?.arabic_roots?.length ?? 0);
      const localTokens = user.gameTokenUsage ?? 0;

      if (bestPercent > 0 || userLessonsCount > 0 || localLevels > 0) {
        const existing = userMap.get(key);
        if (!existing) {
          userMap.set(key, {
            rank: 0,
            name: user.name,
            email: user.email,
            points: bestPercent,
            completedLessons: userLessonsCount,
            completedLevels: localLevels,
            tokensUsed: localTokens,
            avatar: user.name.slice(0, 2).toUpperCase(),
            lastUpdated: new Date().toISOString()
          });
        } else {
          existing.points = Math.max(existing.points, bestPercent);
          existing.completedLessons = Math.max(existing.completedLessons, userLessonsCount);
          existing.completedLevels = Math.max(existing.completedLevels, localLevels);
          existing.tokensUsed = Math.max(existing.tokensUsed, localTokens);
        }
      }
    }

    // 3. Sort descending by points -> completedLessons -> completedLevels -> tokensUsed
    const sorted = Array.from(userMap.values())
      .sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.completedLessons !== a.completedLessons) return b.completedLessons - a.completedLessons;
        if (b.completedLevels !== a.completedLevels) return b.completedLevels - a.completedLevels;
        return b.tokensUsed - a.tokensUsed;
      })
      .map((item, idx) => ({ ...item, rank: idx + 1 }));

    setLeaderboard(sorted);
    setLastLeaderboardCacheTimestamp(now);
    setLastLeaderboardUpdated(new Date(now).toLocaleTimeString('ur-PK', { hour: '2-digit', minute: '2-digit' }));
  }, [allRegisteredUsers, user, lastLeaderboardCacheTimestamp]);

  // Recalculate leaderboard initially, when user data loads, and enforce timestamp check every 2 hours
  useEffect(() => {
    recalculateLeaderboard(false);

    // Periodic check every 60 seconds to re-validate if 2 hours have passed since last update timestamp
    const TWO_HOURS_MS = 2 * 60 * 60 * 1000;
    const interval = setInterval(() => {
      if (Date.now() - lastLeaderboardCacheTimestamp >= TWO_HOURS_MS) {
        recalculateLeaderboard(true);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, [recalculateLeaderboard, lastLeaderboardCacheTimestamp]);

  // ---------------------------------------------------------------------------
  // BACKGROUND SYNC: Sync local-only items to Firestore once authenticated
  // ---------------------------------------------------------------------------
  useEffect(() => {
    if (!isFirebaseActive || !db || !isServerAuthenticated) return;

    const syncPendingItems = async () => {
      // 1. Academic Notes
      const pendingNotes = academicNotes.filter((n) => n.id.startsWith("note-"));
      for (const note of pendingNotes) {
        try {
          console.log("Background Sync: Syncing note", note.id);
          const docRef = await addDoc(collection(db, "academicNotes"), { ...note });
          setAcademicNotes((prev) =>
            prev.map((n) => (n.id === note.id ? { ...n, id: docRef.id } : n))
          );
        } catch (err) {
          console.error("Failed to sync pending note to Firestore:", err);
        }
      }

      // 2. Books
      const pendingBooks = books.filter((b) => b.id.startsWith("book-"));
      for (const book of pendingBooks) {
        try {
          console.log("Background Sync: Syncing book", book.id);
          const docRef = await addDoc(collection(db, "books"), { ...book });
          setBooks((prev) =>
            prev.map((b) => (b.id === book.id ? { ...b, id: docRef.id } : b))
          );
        } catch (err) {
          console.error("Failed to sync pending book to Firestore:", err);
        }
      }

      // 3. Lessons
      const pendingLessons = lessons.filter((l) => l.id.startsWith("lesson-"));
      for (const lesson of pendingLessons) {
        try {
          console.log("Background Sync: Syncing lesson", lesson.id);
          const docRef = await addDoc(collection(db, "lessons"), { ...lesson });
          setLessons((prev) =>
            prev.map((l) => (l.id === lesson.id ? { ...l, id: docRef.id } : l))
          );
        } catch (err) {
          console.error("Failed to sync pending lesson to Firestore:", err);
        }
      }

      // 4. Apps
      const pendingApps = apps.filter((a) => a.id.startsWith("app-"));
      for (const app of pendingApps) {
        try {
          console.log("Background Sync: Syncing app", app.id);
          const docRef = await addDoc(collection(db, "apps"), { ...app });
          setApps((prev) =>
            prev.map((a) => (a.id === app.id ? { ...a, id: docRef.id } : a))
          );
        } catch (err) {
          console.error("Failed to sync pending app to Firestore:", err);
        }
      }

      // 5. Custom Tools
      const pendingTools = customTools.filter((t) => t.id && t.id.startsWith("tool-"));
      for (const tool of pendingTools) {
        try {
          console.log("Background Sync: Syncing custom tool", tool.id);
          const { id, ...rest } = tool;
          const docRef = await addDoc(collection(db, "customTools"), rest);
          setCustomTools((prev) =>
            prev.map((t) => (t.id === tool.id ? { ...t, id: docRef.id } : t))
          );
        } catch (err) {
          console.error("Failed to sync pending custom tool to Firestore:", err);
        }
      }
    };

    // Check periodically for pending items
    const interval = setInterval(() => {
      syncPendingItems();
    }, 15000);

    // Run immediately on change or mount
    syncPendingItems();

    return () => clearInterval(interval);
  }, [isServerAuthenticated, academicNotes, books, lessons, apps, customTools]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_quran_messages", JSON.stringify(hubQuranMessages));
  }, [hubQuranMessages]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_personalities", JSON.stringify(hubPersonalities));
  }, [hubPersonalities]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_kids_stories", JSON.stringify(hubKidsStories));
  }, [hubKidsStories]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_kids_duas", JSON.stringify(hubKidsDuas));
  }, [hubKidsDuas]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_preloaded_cards", JSON.stringify(hubPreloadedCards));
  }, [hubPreloadedCards]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_questions", JSON.stringify(hubQuestions));
  }, [hubQuestions]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_active_challenge", JSON.stringify(hubActiveChallenge));
  }, [hubActiveChallenge]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_contest_answers", JSON.stringify(hubContestAnswers));
  }, [hubContestAnswers]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_dict_words", JSON.stringify(hubDictWords));
  }, [hubDictWords]);

  useEffect(() => {
    localStorage.setItem("nasfi_hub_hijri_months", JSON.stringify(hubHijriMonths));
  }, [hubHijriMonths]);

  useEffect(() => {
    localStorage.setItem("nasfi_ads", JSON.stringify(ads));
  }, [ads]);

  // Real-time purchase requests synchronizer
  useEffect(() => {
    if (!isFirebaseActive || !db) return;

    let unsubscribe: () => void = () => {};

    const isAdminRole = isServerAuthenticated || user.role === "admin";

    if (isAdminRole) {
      // Admin hears EVERYTHING in real-time
      const q = collection(db, "purchases");
      unsubscribe = onSnapshot(q, (snap) => {
        const loaded: import("../types").PurchaseRequest[] = [];
        snap.forEach((d) => {
          const data = d.data();
          loaded.push({ ...data, id: data.id || d.id } as import("../types").PurchaseRequest);
        });
        setPurchaseRequests(loaded);
      }, (err) => {
        console.error("Admin real-time purchases listener error:", err);
      });
    } else if (user.isLoggedIn && user.email) {
      // Student hears only THEIR OWN purchases
      const q = query(collection(db, "purchases"), where("userEmail", "==", user.email.toLowerCase()));
      unsubscribe = onSnapshot(q, (snap) => {
        const loaded: import("../types").PurchaseRequest[] = [];
        snap.forEach((d) => {
          const data = d.data();
          loaded.push({ ...data, id: data.id || d.id } as import("../types").PurchaseRequest);
        });
        setPurchaseRequests(loaded);
      }, (err) => {
        console.error("Student real-time purchases listener error:", err);
      });
    }

    return () => {
      unsubscribe();
    };
  }, [isServerAuthenticated, user.isLoggedIn, user.email, user.role]);

  // Firestore Collections Synchronization Layer
  useEffect(() => {
    if (!isFirebaseActive || !db) return;

    const syncFirestoreData = async () => {
      try {
        // 1. Synchronize Lessons
        const lessonsCol = collection(db, "lessons");
        let lessonsSnap;
        try {
          lessonsSnap = await getDocs(lessonsCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "lessons");
        }

        if (lessonsSnap && !lessonsSnap.empty) {
          const loaded: Lesson[] = [];
          lessonsSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as Lesson);
          });
          setLessons((prev) => {
            const localOnly = prev.filter((l) => l.id.startsWith("lesson-"));
            const loadedFiltered = loaded.filter((l) => !localOnly.some((lo) => lo.id === l.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else if (lessonsSnap && lessonsSnap.empty) {
          for (const item of initialLessons) {
            try {
              await addDoc(lessonsCol, item);
            } catch (err: any) {
              const errMsg = err?.message || String(err);
              if (
                errMsg.includes("permission-denied") ||
                errMsg.includes("Missing or insufficient permissions")
              ) {
                console.log(
                  "Seed of lessons collection skipped: requires admin privileges.",
                );
                break;
              } else {
                handleFirestoreError(err, OperationType.CREATE, "lessons");
              }
            }
          }
        }

        // 2. Synchronize Books
        const booksCol = collection(db, "books");
        let booksSnap;
        try {
          booksSnap = await getDocs(booksCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "books");
        }

        if (booksSnap && !booksSnap.empty) {
          const loaded: Book[] = [];
          booksSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as Book);
          });
          setBooks((prev) => {
            const localOnly = prev.filter((b) => b.id.startsWith("book-"));
            const loadedFiltered = loaded.filter((b) => !localOnly.some((lo) => lo.id === b.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else if (booksSnap && booksSnap.empty) {
          for (const item of initialBooks) {
            try {
              await addDoc(booksCol, item);
            } catch (err: any) {
              const errMsg = err?.message || String(err);
              if (
                errMsg.includes("permission-denied") ||
                errMsg.includes("Missing or insufficient permissions")
              ) {
                console.log(
                  "Seed of books collection skipped: requires admin privileges.",
                );
                break;
              } else {
                handleFirestoreError(err, OperationType.CREATE, "books");
              }
            }
          }
        }

        // 3. Synchronize Quizzes
        const quizzesCol = collection(db, "quizzes");
        let quizzesSnap;
        try {
          quizzesSnap = await getDocs(quizzesCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "quizzes");
        }

        if (quizzesSnap && !quizzesSnap.empty) {
          const loaded: Quiz[] = [];
          quizzesSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as Quiz);
          });
          setQuizzes((prev) => {
            const localOnly = prev.filter((q) => q.id.startsWith("quiz-"));
            const loadedFiltered = loaded.filter((q) => !localOnly.some((lo) => lo.id === q.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else if (quizzesSnap && quizzesSnap.empty) {
          for (const item of initialQuizzes) {
            try {
              await addDoc(quizzesCol, item);
            } catch (err: any) {
              const errMsg = err?.message || String(err);
              if (
                errMsg.includes("permission-denied") ||
                errMsg.includes("Missing or insufficient permissions")
              ) {
                console.log(
                  "Seed of quizzes collection skipped: requires admin privileges.",
                );
                break;
              } else {
                handleFirestoreError(err, OperationType.CREATE, "quizzes");
              }
            }
          }
        }

        // 4. Synchronize Apps
        const appsCol = collection(db, "apps");
        let appsSnap;
        try {
          appsSnap = await getDocs(appsCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "apps");
        }

        if (appsSnap && !appsSnap.empty) {
          const loaded: AppCard[] = [];
          appsSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as AppCard);
          });
          setApps((prev) => {
            const localOnly = prev.filter((a) => a.id.startsWith("app-"));
            const loadedFiltered = loaded.filter((a) => !localOnly.some((lo) => lo.id === a.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else if (appsSnap && appsSnap.empty) {
          for (const item of initialApps) {
            try {
              await addDoc(appsCol, item);
            } catch (err: any) {
              const errMsg = err?.message || String(err);
              if (
                errMsg.includes("permission-denied") ||
                errMsg.includes("Missing or insufficient permissions")
              ) {
                console.log(
                  "Seed of apps collection skipped: requires admin privileges.",
                );
                break;
              } else {
                handleFirestoreError(err, OperationType.CREATE, "apps");
              }
            }
          }
        }

        // 5. Synchronize Subjects
        const subjectsCol = collection(db, "subjects");
        let subjectsSnap;
        try {
          subjectsSnap = await getDocs(subjectsCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "subjects");
        }

        if (subjectsSnap && !subjectsSnap.empty) {
          const loaded: string[] = [];
          subjectsSnap.forEach((d) => {
            const name = d.data().name;
            if (name && typeof name === "string") {
              const clean = name.trim().toLowerCase();
              if (clean && !loaded.includes(clean)) {
                loaded.push(clean);
              }
            }
          });
          setSubjects(loaded);
        } else {
          for (const name of ["quran", "arabic", "urdu"]) {
            try {
              await addDoc(subjectsCol, { name });
            } catch (err) {
              console.log("Seed of subjects skipped:", err);
            }
          }
        }

        // 5b. Synchronize Classes
        const classesCol = collection(db, "classes");
        let classesSnap;
        try {
          classesSnap = await getDocs(classesCol);
        } catch (err) {
          console.log("Error reading classes collection:", err);
        }

        if (classesSnap && !classesSnap.empty) {
          const loaded: string[] = [];
          classesSnap.forEach((d) => {
            const name = d.data().name;
            if (name && typeof name === "string") {
              const clean = name.trim();
              if (clean && !loaded.includes(clean)) {
                loaded.push(clean);
              }
            }
          });
          setClasses(loaded);
        } else {
          for (const name of [
            "9th Class / میٹرک",
            "10th Class / میٹرک",
            "11th/12th Class / کالج",
            "درسِ نظامی / عامہ",
          ]) {
            try {
              await addDoc(classesCol, { name });
            } catch (err) {
              console.log("Seed of classes skipped:", err);
            }
          }
        }

        // 6. Synchronize Quranic Words
        const wordsCol = collection(db, "quranicWords");
        let wordsSnap;
        try {
          wordsSnap = await getDocs(wordsCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "quranicWords");
        }

        if (wordsSnap && !wordsSnap.empty) {
          const loaded: QuranicWord[] = [];
          wordsSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as QuranicWord);
          });
          setQuranicWords((prev) => {
            const localOnly = prev.filter((w) => w.id.startsWith("word-"));
            const loadedFiltered = loaded.filter((w) => !localOnly.some((lo) => lo.id === w.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else {
          for (const item of initialQuranicWords) {
            try {
              await addDoc(wordsCol, item);
            } catch (err) {
              console.log("Seed of quranicWords skipped:", err);
            }
          }
        }

        // 7. Synchronize Tajweed Samples
        const tajweedCol = collection(db, "tajweedSamples");
        let tajweedSnap;
        try {
          tajweedSnap = await getDocs(tajweedCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "tajweedSamples");
        }

        if (tajweedSnap && !tajweedSnap.empty) {
          const loaded: TajweedSample[] = [];
          tajweedSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as TajweedSample);
          });
          setTajweedSamples((prev) => {
            const localOnly = prev.filter((t) => t.id.startsWith("tajweed-"));
            const loadedFiltered = loaded.filter((t) => !localOnly.some((lo) => lo.id === t.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else {
          for (const item of initialTajweedSamples) {
            try {
              await addDoc(tajweedCol, item);
            } catch (err) {
              console.log("Seed of tajweedSamples skipped:", err);
            }
          }
        }

        // 8. Synchronize Quranic Sentences
        const sentencesCol = collection(db, "quranicSentences");
        let sentencesSnap;
        try {
          sentencesSnap = await getDocs(sentencesCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "quranicSentences");
        }

        if (sentencesSnap && !sentencesSnap.empty) {
          const loaded: QuranicSentence[] = [];
          sentencesSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as QuranicSentence);
          });
          setQuranicSentences((prev) => {
            const localOnly = prev.filter((s) => s.id.startsWith("sentence-"));
            const loadedFiltered = loaded.filter((s) => !localOnly.some((lo) => lo.id === s.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else {
          for (const item of initialQuranicSentences) {
            try {
              await addDoc(sentencesCol, item);
            } catch (err) {
              console.log("Seed of quranicSentences skipped:", err);
            }
          }
        }

        // 9. Synchronize Academic Notes
        const notesCol = collection(db, "academicNotes");
        let notesSnap;
        try {
          notesSnap = await getDocs(notesCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "academicNotes");
        }

        if (notesSnap && !notesSnap.empty) {
          const loaded: AcademicNote[] = [];
          notesSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as AcademicNote);
          });
          setAcademicNotes((prev) => {
            const localOnly = prev.filter((n) => n.id.startsWith("note-"));
            const loadedFiltered = loaded.filter((n) => !localOnly.some((lo) => lo.id === n.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else {
          for (const item of initialAcademicNotes) {
            try {
              await addDoc(notesCol, item);
            } catch (err) {
              console.log("Seed of academicNotes skipped:", err);
            }
          }
        }

        // 10. Synchronize Wazaif
        const wazaifCol = collection(db, "wazaif");
        let wazaifSnap;
        try {
          wazaifSnap = await getDocs(wazaifCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "wazaif");
        }

        if (wazaifSnap && !wazaifSnap.empty) {
          const loaded: Supplication[] = [];
          wazaifSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as Supplication);
          });
          setWazaif((prev) => {
            const localOnly = prev.filter((w) => w.id.startsWith("wazifa-"));
            const loadedFiltered = loaded.filter((w) => !localOnly.some((lo) => lo.id === w.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else {
          for (const item of initialDuas) {
            try {
              await addDoc(wazaifCol, item);
            } catch (err) {
              console.log("Seed of wazaif skipped:", err);
            }
          }
        }

        // 11. Synchronize Bayanat
        const bayanatCol = collection(db, "bayanat");
        let bayanatSnap;
        try {
          bayanatSnap = await getDocs(bayanatCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "bayanat");
        }

        if (bayanatSnap && !bayanatSnap.empty) {
          const loaded: JumaBayan[] = [];
          bayanatSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as JumaBayan);
          });
          setBayanat((prev) => {
            const localOnly = prev.filter((b) => b.id.startsWith("bayan-"));
            const loadedFiltered = loaded.filter((b) => !localOnly.some((lo) => lo.id === b.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else {
          for (const item of initialBayanat) {
            try {
              await addDoc(bayanatCol, item);
            } catch (err) {
              console.log("Seed of bayanat skipped:", err);
            }
          }
        }

        // 12. Synchronize Custom Tools
        const customToolsCol = collection(db, "customTools");
        let customToolsSnap;
        try {
          customToolsSnap = await getDocs(customToolsCol);
        } catch (err) {
          handleFirestoreError(err, OperationType.LIST, "customTools");
        }

        if (customToolsSnap && !customToolsSnap.empty) {
          const loaded: CustomTool[] = [];
          customToolsSnap.forEach((d) => {
            loaded.push({ ...d.data(), id: d.id } as CustomTool);
          });
          setCustomTools((prev) => {
            const localOnly = prev.filter((t) => t.id.startsWith("tool-"));
            const loadedFiltered = loaded.filter((t) => !localOnly.some((lo) => lo.id === t.id));
            return [...localOnly, ...loadedFiltered];
          });
        } else if (customTools.length > 0) {
          for (const item of customTools) {
             try {
               await addDoc(customToolsCol, item);
             } catch (err) {
               console.log("Seed of customTools skipped:", err);
             }
          }
        }

        // 13. Synchronize Purchases (Handled by real-time listener below)
      } catch (err) {
        console.error("Error auto-syncing Firestore content chunks:", err);
      }
    };

    syncFirestoreData();
  }, []);

  // Set Language with HTML dir attribute sync
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("nasfi_lang", lang);
    const dir = lang === "ur" || lang === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    const dir = language === "ur" || language === "ar" ? "rtl" : "ltr";
    document.documentElement.dir = dir;
    document.documentElement.lang = language;

    // Core Tailwind theme injector
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [language, theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("nasfi_theme", nextTheme);
  };

  // Auth Functions
  const loginUser = (
    email: string,
    role: "student" | "admin",
    name: string,
  ) => {
    const cleanEmail = email.toLowerCase().trim();
    const cleanName = name || (role === "admin" ? "قاری محمد سلیم نسفی" : "طالب علم");
    
    setUser((prev) => ({
      ...prev,
      isLoggedIn: true,
      role,
      name: cleanName,
      email: cleanEmail,
    }));

    if (isFirebaseActive && db) {
      // Create user profile in Firestore using email as the document ID
      const userRef = doc(db, "users", cleanEmail);
      setDoc(userRef, {
        name: cleanName,
        email: cleanEmail,
        role: role,
        admin: role === "admin" || ["saleemnasfe1@gmail.com", "saleemnasfe100@gmail.com"].includes(cleanEmail),
        timestamp: new Date().toISOString(),
      }, { merge: true }).catch((err) => {
        console.warn("Error creating user profile in Firestore:", err);
      });
    }
  };

  const logoutUser = () => {
    setUser({
      isLoggedIn: false,
      role: "student",
      name: "مہمان طالب علم (Guest)",
      email: "",
      bookmarks: [],
      quizHistory: [],
      completedLessons: [],
      audioListeningTime: 0,
      tokens: 150,
      gameLevelsCompleted: { quran: [], tajweed: [], nahw: [], sarf: [], seerat: [], arabic_roots: [] },
      gameTokenUsage: 0,
    });

    if (isFirebaseActive && auth) {
      signOut(auth).catch((err) =>
        console.error("Error signing out on logout:", err),
      );
    }
  };

  // Student Actions
  const addBookmark = (id: string) => {
    setUser((prev) => {
      if (prev.bookmarks.includes(id)) return prev;
      return { ...prev, bookmarks: [...prev.bookmarks, id] };
    });
  };

  const removeBookmark = (id: string) => {
    setUser((prev) => ({
      ...prev,
      bookmarks: prev.bookmarks.filter((b) => b !== id),
    }));
  };

  const toggleLessonCompleted = (id: string) => {
    setUser((prev) => {
      const completed = prev.completedLessons || [];
      const updated = completed.includes(id)
        ? completed.filter((item) => item !== id)
        : [...completed, id];
      return { ...prev, completedLessons: updated };
    });
  };

  const incrementAudioListeningTime = (seconds: number) => {
    setUser((prev) => {
      const current = prev.audioListeningTime || 0;
      return { ...prev, audioListeningTime: current + seconds };
    });
  };

  const awardTokens = (amount: number) => {
    setUser((prev) => {
      const currentTokens = prev.tokens ?? 150;
      return { ...prev, tokens: currentTokens + amount };
    });
    if (amount > 0) {
      triggerReward({
        type: "token",
        amount,
        title: "سکے حاصل ہوئے! (Tokens Received)",
        description: `مبارک ہو! آپ کو کامیابی سے +${amount} سونے کے اسلامی سکے مل گئے ہیں۔`
      });
    }
  };

  const consumeTokens = (amount: number) => {
    setUser((prev) => {
      const currentTokens = prev.tokens ?? 150;
      const currentUsage = prev.gameTokenUsage ?? 0;
      const nextTokens = Math.max(0, currentTokens - amount);
      const usedAmount = currentTokens - nextTokens;
      
      const updatedUser = {
        ...prev,
        tokens: nextTokens,
        gameTokenUsage: currentUsage + usedAmount,
      };

      updateLeaderboardStats(prev.name, updatedUser);
      return updatedUser;
    });
  };

  const completeGameLevel = (gameType: "quran" | "tajweed" | "arabic_grammar" | "nahw" | "sarf" | "seerat" | "arabic_roots", level: number) => {
    const completedObj = user.gameLevelsCompleted ?? { quran: [], tajweed: [], arabic_grammar: [], nahw: [], sarf: [], seerat: [], arabic_roots: [] };
    const currentList = completedObj[gameType] ?? [];
    const isNew = !currentList.includes(level);

    setUser((prev) => {
      const completedObjInner = prev.gameLevelsCompleted ?? { quran: [], tajweed: [], arabic_grammar: [], nahw: [], sarf: [], seerat: [], arabic_roots: [] };
      const currentListInner = completedObjInner[gameType] ?? [];
      if (currentListInner.includes(level)) return prev;

      const updatedList = [...currentListInner, level];
      const nextCompletedObj = { ...completedObjInner, [gameType]: updatedList };

      const currentTokens = prev.tokens ?? 150;
      // Award some tokens for completing level (e.g. +30 tokens)
      const nextTokens = currentTokens + 30;

      const updatedUser = {
        ...prev,
        tokens: nextTokens,
        gameLevelsCompleted: nextCompletedObj,
      };

      updateLeaderboardStats(prev.name, updatedUser);
      return updatedUser;
    });

    if (isNew) {
      const gameTypeNameUrdu = 
        gameType === "quran" ? "قرآن فہم" : 
        gameType === "tajweed" ? "تجوید القواعد" :
        gameType === "arabic_grammar" ? "عربی گرامر" :
        gameType === "nahw" ? "علم النحو" :
        gameType === "seerat" ? "سیرت النبی ﷺ" :
        gameType === "arabic_roots" ? "عربی حروف اصلی پہچان" : "علم الصرف";

      triggerReward({
        type: "level",
        amount: 30,
        title: "لیول مکمل ہوا! (Level Completed)",
        description: `شاندار! آپ نے ${gameTypeNameUrdu} کا لیول ${level} کامیابی سے مکمل کر کے +30 سکے حاصل کیے ہیں!`
      });
    }
  };

  const updateLeaderboardStats = (name: string, updatedUser: UserSession) => {
    setLeaderboard((prev) => {
      const totalLevels = 
        (updatedUser.gameLevelsCompleted?.quran?.length ?? 0) + 
        (updatedUser.gameLevelsCompleted?.tajweed?.length ?? 0) +
        (updatedUser.gameLevelsCompleted?.nahw?.length ?? 0) +
        (updatedUser.gameLevelsCompleted?.sarf?.length ?? 0) +
        (updatedUser.gameLevelsCompleted?.seerat?.length ?? 0) +
        (updatedUser.gameLevelsCompleted?.arabic_roots?.length ?? 0);
      const tokenUsage = updatedUser.gameTokenUsage ?? 0;
      
      const exists = prev.some((s) => s.name === name);
      let updatedList = [...prev];
      if (exists) {
        updatedList = updatedList.map((s) =>
          s.name === name
            ? {
                ...s,
                completedLevels: totalLevels,
                tokensUsed: tokenUsage,
                points: Math.max(s.points, totalLevels * 10 + tokenUsage),
              }
            : s
        );
      } else {
        updatedList.push({
          rank: prev.length + 1,
          name: name,
          points: totalLevels * 10 + tokenUsage,
          completedLessons: (user.completedLessons || []).length,
          avatar: name.slice(0, 2).toUpperCase(),
          completedLevels: totalLevels,
          tokensUsed: tokenUsage,
        });
      }

      return updatedList
        .sort((a, b) => {
          const aLevels = a.completedLevels ?? 0;
          const bLevels = b.completedLevels ?? 0;
          if (bLevels !== aLevels) {
            return bLevels - aLevels;
          }
          const aUsed = a.tokensUsed ?? 0;
          const bUsed = b.tokensUsed ?? 0;
          return bUsed - aUsed;
        })
        .map((s, idx) => ({ ...s, rank: idx + 1 }));
    });
  };

  const saveQuizProgress = (
    progress: Omit<UserProgress, "userId" | "date">,
  ) => {
    const fullProgress: UserProgress = {
      ...progress,
      userId: user.email || "guest",
      date: new Date().toLocaleDateString(),
    };

    const newQuizHistory = [fullProgress, ...user.quizHistory];

    setUser((prev) => ({
      ...prev,
      quizHistory: newQuizHistory,
    }));

    // Sync progress & points to Firestore if Firebase is active
    if (isFirebaseActive && db && user.email) {
      const cleanEmail = user.email.toLowerCase().trim();
      const userRef = doc(db, "users", cleanEmail);
      const maxScore = Math.max(...newQuizHistory.map(q => q.percentage || 0));
      updateDoc(userRef, {
        points: maxScore,
        quizHistory: newQuizHistory,
        gameLevelsCompleted: user.gameLevelsCompleted,
        gameTokenUsage: user.gameTokenUsage,
        updatedAt: new Date().toISOString()
      }).catch(() => {
        setDoc(userRef, {
          name: user.name,
          email: cleanEmail,
          points: maxScore,
          quizHistory: newQuizHistory,
          updatedAt: new Date().toISOString()
        }, { merge: true }).catch(err => console.warn("Could not sync quiz progress to Firestore:", err));
      });
    }

    // Trigger leaderboard recalculation
    setTimeout(() => {
      recalculateLeaderboard();
    }, 300);
  };

  // Admin Actions
  const addLesson = (newLesson: Omit<Lesson, "id" | "views" | "createdAt">) => {
    const lesson: Lesson = {
      ...newLesson,
      id: `lesson-${Date.now()}`,
      views: 0,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setLessons((prev) => [lesson, ...prev]);

    if (isFirebaseActive && db) {
      setDoc(doc(db, "lessons", lesson.id), lesson)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `lessons/${lesson.id}`),
        );
    }
  };

  const deleteLesson = (id: string) => {
    setLessons((prev) => prev.filter((l) => l.id !== id));

    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "lessons", id))
        .catch((err) =>
          handleFirestoreError(
            err,
            OperationType.DELETE,
            `lessons/${id}`,
          ),
        );
    }
  };

  const addBook = (newBook: Omit<Book, "id" | "downloadCount">) => {
    const book: Book = {
      ...newBook,
      id: `book-${Date.now()}`,
      downloadCount: 0,
    };
    setBooks((prev) => [book, ...prev]);

    if (isFirebaseActive && db) {
      setDoc(doc(db, "books", book.id), book)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `books/${book.id}`),
        );
    }
  };

  const deleteBook = (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));

    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "books", id))
        .catch((err) =>
          handleFirestoreError(err, OperationType.DELETE, `books/${id}`),
        );
    }
  };

  const addVideo = (newVideo: Omit<Video, "id" | "views" | "publishedDate">) => {
    const video: Video = {
      ...newVideo,
      id: `video-${Date.now()}`,
      views: 0,
      publishedDate: new Date().toISOString().split("T")[0],
    };
    setVideos((prev) => [video, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "videos", video.id), video)
        .catch((err) => handleFirestoreError(err, OperationType.CREATE, `videos/${video.id}`));
    }
  };

  const deleteVideo = (id: string) => {
    setVideos((prev) => prev.filter((v) => v.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "videos", id))
        .catch((err) => handleFirestoreError(err, OperationType.DELETE, `videos/${id}`));
    }
  };

  const addQuiz = (newQuiz: Omit<Quiz, "id">) => {
    const quiz: Quiz = {
      ...newQuiz,
      id: `quiz-${Date.now()}`,
    };
    setQuizzes((prev) => [quiz, ...prev]);

    if (isFirebaseActive && db) {
      setDoc(doc(db, "quizzes", quiz.id), quiz)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `quizzes/${quiz.id}`),
        );
    }
  };

  const deleteQuiz = (id: string) => {
    setQuizzes((prev) => prev.filter((q) => q.id !== id));

    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "quizzes", id))
        .catch((err) =>
          handleFirestoreError(
            err,
            OperationType.DELETE,
            `quizzes/${id}`,
          ),
        );
    }
  };

  const addApp = (newApp: Omit<AppCard, "id" | "downloads">) => {
    const app: AppCard = {
      ...newApp,
      id: `app-${Date.now()}`,
      downloads: 0,
    };
    setApps((prev) => [app, ...prev]);

    if (isFirebaseActive && db) {
      setDoc(doc(db, "apps", app.id), app)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `apps/${app.id}`),
        );
    }
  };

  const deleteApp = (id: string) => {
    setApps((prev) => prev.filter((a) => a.id !== id));

    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "apps", id))
        .catch((err) =>
          handleFirestoreError(err, OperationType.DELETE, `apps/${id}`),
        );
    }
  };

  const addCustomTool = (newTool: Omit<CustomTool, "id" | "createdAt">) => {
    const tool: CustomTool = {
      ...newTool,
      id: `tool-${Date.now()}`,
      createdAt: new Date().toISOString()
    };
    setCustomTools((prev) => [tool, ...prev]);

    if (isFirebaseActive && db) {
      setDoc(doc(db, "customTools", tool.id), tool)
        .catch((err) => handleFirestoreError(err, OperationType.CREATE, `customTools/${tool.id}`));
    }
  };

  const updateCustomTool = (updatedTool: CustomTool) => {
    setCustomTools((prev) => prev.map((t) => t.id === updatedTool.id ? updatedTool : t));
    
    if (isFirebaseActive && db) {
      setDoc(doc(db, "customTools", updatedTool.id), updatedTool)
        .catch((err) => handleFirestoreError(err, OperationType.UPDATE, `customTools/${updatedTool.id}`));
    }
  };

  const deleteCustomTool = (id: string) => {
    setCustomTools((prev) => prev.filter((t) => t.id !== id));

    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "customTools", id))
        .catch((err) => handleFirestoreError(err, OperationType.DELETE, `customTools/${id}`));
    }
  };

  const incrementBookDownloads = (id: string) => {
    setBooks((prev) =>
      prev.map((b) =>
        b.id === id ? { ...b, downloadCount: b.downloadCount + 1 } : b,
      ),
    );

    if (isFirebaseActive && db) {
      getDocs(query(collection(db, "books"), where("id", "==", id)))
        .then((snap) => {
          snap.forEach((d) => {
            const currentCount = d.data().downloadCount || 0;
            updateDoc(doc(db, "books", d.id), {
              downloadCount: currentCount + 1,
            }).catch((err) => {
              console.log("Could not update download count on server (requires admin status):", err?.message);
            });
          });
        })
        .catch((err) => {
          console.log("Could not fetch books from server:", err?.message);
        });
    }
  };

  const sendContactMessage = (msg: {
    name: string;
    email: string;
    message: string;
  }) => {
    console.log("Sending message to Qari Saleem: ", msg);

    if (isFirebaseActive && db) {
      addDoc(collection(db, "messages"), {
        ...msg,
        timestamp: new Date().toISOString(),
      }).catch((err) =>
        handleFirestoreError(err, OperationType.CREATE, "messages"),
      );
    }
    return true;
  };

  // Dynamic Subjects management
  const addSubject = (subj: string) => {
    const cleanSubj = subj.trim().toLowerCase();
    if (!cleanSubj || subjects.includes(cleanSubj)) return;
    setSubjects((prev) => [...prev, cleanSubj]);
    if (isFirebaseActive && db) {
      addDoc(collection(db, "subjects"), { name: cleanSubj }).catch((err) =>
        handleFirestoreError(err, OperationType.CREATE, "subjects"),
      );
    }
  };

  const deleteSubject = (subj: string) => {
    setSubjects((prev) => prev.filter((s) => s !== subj));
    if (isFirebaseActive && db) {
      getDocs(query(collection(db, "subjects"), where("name", "==", subj)))
        .then((snap) => {
          snap.forEach((d) => {
            deleteDoc(doc(db, "subjects", d.id)).catch((err) =>
              handleFirestoreError(
                err,
                OperationType.DELETE,
                `subjects/${d.id}`,
              ),
            );
          });
        })
        .catch((err) =>
          handleFirestoreError(err, OperationType.LIST, "subjects"),
        );
    }
  };

  // Dynamic Classes management
  const addClass = (cls: string) => {
    const cleanCls = cls.trim();
    if (!cleanCls || classes.includes(cleanCls)) return;
    setClasses((prev) => [...prev, cleanCls]);
    if (isFirebaseActive && db) {
      addDoc(collection(db, "classes"), { name: cleanCls }).catch((err) =>
        handleFirestoreError(err, OperationType.CREATE, "classes"),
      );
    }
  };

  const deleteClass = (cls: string) => {
    setClasses((prev) => prev.filter((c) => c !== cls));
    if (isFirebaseActive && db) {
      getDocs(query(collection(db, "classes"), where("name", "==", cls)))
        .then((snap) => {
          snap.forEach((d) => {
            deleteDoc(doc(db, "classes", d.id)).catch((err) =>
              handleFirestoreError(
                err,
                OperationType.DELETE,
                `classes/${d.id}`,
              ),
            );
          });
        })
        .catch((err) =>
          handleFirestoreError(err, OperationType.LIST, "classes"),
        );
    }
  };

  // Quranic Words
  const addQuranicWord = (newWord: Omit<QuranicWord, "id">) => {
    const word: QuranicWord = { ...newWord, id: `word-${Date.now()}` };
    setQuranicWords((prev) => [word, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "quranicWords", word.id), word)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `quranicWords/${word.id}`),
        );
    }
  };

  const deleteQuranicWord = (id: string) => {
    setQuranicWords((prev) => prev.filter((w) => w.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "quranicWords", id))
        .catch((err) =>
          handleFirestoreError(err, OperationType.DELETE, `quranicWords/${id}`),
        );
    }
  };

  // Tajweed Samples
  const addTajweedSample = (newSample: Omit<TajweedSample, "id">) => {
    const sample: TajweedSample = { ...newSample, id: `tajweed-${Date.now()}` };
    setTajweedSamples((prev) => [sample, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "tajweedSamples", sample.id), sample)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `tajweedSamples/${sample.id}`),
        );
    }
  };

  const deleteTajweedSample = (id: string) => {
    setTajweedSamples((prev) => prev.filter((s) => s.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "tajweedSamples", id))
        .catch((err) =>
          handleFirestoreError(err, OperationType.DELETE, `tajweedSamples/${id}`),
        );
    }
  };

  // Quranic Sentences
  const addQuranicSentence = (newSentence: Omit<QuranicSentence, "id">) => {
    const sentence: QuranicSentence = {
      ...newSentence,
      id: `sentence-${Date.now()}`,
    };
    setQuranicSentences((prev) => [sentence, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "quranicSentences", sentence.id), sentence)
        .catch((err) => {
          try {
            handleFirestoreError(err, OperationType.CREATE, `quranicSentences/${sentence.id}`);
          } catch (loggingErr) {
            console.log("Firestore write error logged, continuing in local mode gracefully.");
          }
        });
    }
  };

  const deleteQuranicSentence = (id: string) => {
    setQuranicSentences((prev) => prev.filter((s) => s.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "quranicSentences", id))
        .catch((err) => {
          try {
            handleFirestoreError(err, OperationType.DELETE, `quranicSentences/${id}`);
          } catch (loggingErr) {
            console.log("Firestore delete error logged, continuing in local mode gracefully.");
          }
        });
    }
  };

  // Synthesized Sound Effect Helpers
  const clickAudio = () => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass =
        window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.12);
      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.12);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.12);
    } catch (e) {
      console.warn("Click audio Synthesizer failure:", e);
    }
  };

  const chimeAudio = () => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass =
        window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const freqs = [523.25, 659.25, 783.99, 987.77];
      freqs.forEach((f, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(f, ctx.currentTime + idx * 0.035);
        gain.gain.setValueAtTime(0.06, ctx.currentTime + idx * 0.035);
        gain.gain.exponentialRampToValueAtTime(
          0.001,
          ctx.currentTime + 0.35 + idx * 0.035,
        );
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.4 + idx * 0.035);
      });
    } catch (e) {
      console.warn("Chime audio Synthesizer failure:", e);
    }
  };

  // Academic Notes Actions
  const addAcademicNote = (newNote: Omit<AcademicNote, "id" | "createdAt">) => {
    const note: AcademicNote = {
      ...newNote,
      id: `note-${Date.now()}`,
      createdAt: new Date().toISOString().split("T")[0],
    };
    setAcademicNotes((prev) => [note, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "academicNotes", note.id), note)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `academicNotes/${note.id}`),
        );
    }
  };

  const deleteAcademicNote = (id: string) => {
    setAcademicNotes((prev) => prev.filter((n) => n.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "academicNotes", id))
        .catch((err) =>
          handleFirestoreError(
            err,
            OperationType.DELETE,
            `academicNotes/${id}`,
          ),
        );
    }
  };

  // Wazaif Actions
  const addWazifa = (wazifaData: Omit<Supplication, "id">) => {
    const wazifa: Supplication = {
      ...wazifaData,
      id: `wazifa-${Date.now()}`,
    };
    setWazaif((prev) => [wazifa, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "wazaif", wazifa.id), wazifa)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `wazaif/${wazifa.id}`),
        );
    }
  };

  const deleteWazifa = (id: string) => {
    setWazaif((prev) => prev.filter((w) => w.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "wazaif", id))
        .catch((err) =>
          handleFirestoreError(err, OperationType.DELETE, `wazaif/${id}`),
        );
    }
  };

  const addDailyDua = (duaData: Omit<DailyDua, "id">) => {
    const d: DailyDua = { ...duaData, id: `dua-${Date.now()}` };
    setDailyDuas((prev) => [d, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "dailyDuas", d.id), d)
        .catch((err) => handleFirestoreError(err, OperationType.CREATE, `dailyDuas/${d.id}`));
    }
  };

  const deleteDailyDua = (id: string) => {
    setDailyDuas((prev) => prev.filter((d) => d.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "dailyDuas", id))
        .catch((err) => handleFirestoreError(err, OperationType.DELETE, `dailyDuas/${id}`));
    }
  };

  const addDailyHadith = (hadithData: Omit<DailyHadith, "id">) => {
    const h: DailyHadith = { ...hadithData, id: `hadith-${Date.now()}` };
    setDailyHadiths((prev) => [h, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "dailyHadiths", h.id), h)
        .catch((err) => handleFirestoreError(err, OperationType.CREATE, `dailyHadiths/${h.id}`));
    }
  };

  const deleteDailyHadith = (id: string) => {
    setDailyHadiths((prev) => prev.filter((h) => h.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "dailyHadiths", id))
        .catch((err) => handleFirestoreError(err, OperationType.DELETE, `dailyHadiths/${id}`));
    }
  };

  // Bayanat Actions
  const addBayan = (bayanData: Omit<JumaBayan, "id">) => {
    const bayan: JumaBayan = {
      ...bayanData,
      id: `bayan-${Date.now()}`,
    };
    setBayanat((prev) => [bayan, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "bayanat", bayan.id), bayan)
        .catch((err) =>
          handleFirestoreError(err, OperationType.CREATE, `bayanat/${bayan.id}`),
        );
    }
  };

  const deleteBayan = (id: string) => {
    setBayanat((prev) => prev.filter((b) => b.id !== id));
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "bayanat", id))
        .catch((err) =>
          handleFirestoreError(err, OperationType.DELETE, `bayanat/${id}`),
        );
    }
  };

  const addNotification = (notificationData: Omit<AppNotification, "id" | "date">) => {
    const notification: AppNotification = {
      ...notificationData,
      id: `notification-${Date.now()}`,
      date: new Date().toISOString()
    };
    setNotifications((prev) => {
      const updated = [notification, ...prev];
      localStorage.setItem("nasfi_notifications", JSON.stringify(updated));
      return updated;
    });
    if (isFirebaseActive && db) {
      setDoc(doc(db, "notifications", notification.id), notification)
        .catch((err) => handleFirestoreError(err, OperationType.CREATE, `notifications/${notification.id}`));
    }
  };

  const deleteNotification = (id: string) => {
    setNotifications((prev) => {
      const updated = prev.filter((n) => n.id !== id);
      localStorage.setItem("nasfi_notifications", JSON.stringify(updated));
      return updated;
    });
    if (isFirebaseActive && db) {
      deleteDoc(doc(db, "notifications", id))
        .catch((err) => handleFirestoreError(err, OperationType.DELETE, `notifications/${id}`));
    }
  };

  const addPurchaseRequest = (reqData: Omit<import("../types").PurchaseRequest, "id" | "createdAt" | "status">) => {
    const req: import("../types").PurchaseRequest = {
      ...reqData,
      id: `req-${Date.now()}`,
      status: "pending",
      createdAt: new Date().toISOString()
    };
    setPurchaseRequests((prev) => [req, ...prev]);
    if (isFirebaseActive && db) {
      setDoc(doc(db, "purchases", req.id), req)
        .catch((err) => handleFirestoreError(err, OperationType.CREATE, `purchases/${req.id}`));
    }
  };

  const updatePurchaseStatus = (id: string, status: "approved" | "rejected", expiresAt?: string) => {
    setPurchaseRequests(prev => prev.map(r => r.id === id ? { ...r, status, expiresAt } : r));
    if (isFirebaseActive && db) {
      updateDoc(doc(db, "purchases", id), { status, expiresAt: expiresAt || null })
        .catch((err) => handleFirestoreError(err, OperationType.UPDATE, `purchases/${id}`));
    }
  };

  // --- Educational & Islamic Hub Actions ---
  const addHubQuranMessage = (msg: Omit<QuranMessage, "id">) => {
    const newMsg: QuranMessage = { ...msg, id: Date.now() };
    setHubQuranMessages((prev) => [newMsg, ...prev]);
  };
  const deleteHubQuranMessage = (id: number) => {
    setHubQuranMessages((prev) => prev.filter((m) => m.id !== id));
  };

  const addHubPersonality = (person: Omit<Personality, "id">) => {
    const newP: Personality = { ...person, id: `p-${Date.now()}` };
    setHubPersonalities((prev) => [newP, ...prev]);
  };
  const deleteHubPersonality = (id: string) => {
    setHubPersonalities((prev) => prev.filter((p) => p.id !== id));
  };

  const addHubKidsStory = (story: Omit<KidsStory, "id">) => {
    const newS: KidsStory = { ...story, id: `s-${Date.now()}` };
    setHubKidsStories((prev) => [newS, ...prev]);
  };
  const deleteHubKidsStory = (id: string) => {
    setHubKidsStories((prev) => prev.filter((s) => s.id !== id));
  };

  const addHubKidsDua = (dua: Omit<KidsDua, "id">) => {
    const newD: KidsDua = { ...dua, id: `d-${Date.now()}` };
    setHubKidsDuas((prev) => [newD, ...prev]);
  };
  const deleteHubKidsDua = (id: string) => {
    setHubKidsDuas((prev) => prev.filter((d) => d.id !== id));
  };

  const addHubCard = (card: Omit<CardTemplate, "id">) => {
    const newC: CardTemplate = { ...card, id: `card-${Date.now()}` };
    setHubPreloadedCards((prev) => [newC, ...prev]);
  };
  const deleteHubCard = (id: string) => {
    setHubPreloadedCards((prev) => prev.filter((c) => c.id !== id));
  };

  const addHubQuestion = (text: string, userText: string) => {
    const newQ = {
      id: "usr_" + Date.now(),
      user: userText.trim() || "گمنام طالب علم",
      text: text.trim(),
      date: new Date().toISOString().split("T")[0],
    };
    setHubQuestions((prev) => [newQ, ...prev]);
  };

  const answerHubQuestion = (id: string, answerText: string) => {
    setHubQuestions((prev) =>
      prev.map((q) =>
        q.id === id ? { ...q, answer: "الجواب بعون اللہ: " + answerText.trim() } : q
      )
    );
  };
  const deleteHubQuestion = (id: string) => {
    setHubQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const updateHubChallenge = (question: string, prize: string, deadline?: string) => {
    const dl = deadline || new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    const newC = {
      id: "c_" + Date.now(),
      question,
      prize,
      deadline: dl,
    };
    setHubActiveChallenge(newC);
    setHubContestAnswers([]); // Reset answers on new challenge
  };

  const addHubContestAnswer = (user: string, answer: string) => {
    const newAns = {
      id: "ans_" + Date.now(),
      user: user.trim() || "طالب علم",
      answer: answer.trim(),
    };
    setHubContestAnswers((prev) => [...prev, newAns]);
  };
  const deleteHubContestAnswer = (id: string) => {
    setHubContestAnswers((prev) => prev.filter((ans) => ans.id !== id));
  };

  const addHubDictWord = (word: any) => {
    setHubDictWords((prev) => [word, ...prev]);
  };
  const deleteHubDictWord = (wordText: string) => {
    setHubDictWords((prev) => prev.filter((w) => w.word !== wordText));
  };

  const addHubCalendarEvent = (monthIndex: number, event: IslamicEvent) => {
    setHubHijriMonths((prev) =>
      prev.map((m, idx) =>
        idx === monthIndex ? { ...m, events: [...m.events, event] } : m
      )
    );
  };

  const deleteHubCalendarEvent = (monthIndex: number, eventIndex: number) => {
    setHubHijriMonths((prev) =>
      prev.map((m, idx) =>
        idx === monthIndex
          ? { ...m, events: m.events.filter((_, eIdx) => eIdx !== eventIndex) }
          : m
      )
    );
  };

  const editHubCalendarEvent = (
    monthIndex: number,
    eventIndex: number,
    updatedEvent: IslamicEvent
  ) => {
    setHubHijriMonths((prev) =>
      prev.map((m, idx) =>
        idx === monthIndex
          ? {
              ...m,
              events: m.events.map((ev, eIdx) =>
                eIdx === eventIndex ? updatedEvent : ev
              ),
            }
          : m
      )
    );
  };

  const addAd = (ad: Omit<CustomAd, "id" | "createdAt">) => {
    const newAd: CustomAd = {
      ...ad,
      id: "ad-" + Date.now(),
      createdAt: new Date().toISOString()
    };
    setAds((prev) => [newAd, ...prev]);
  };

  const deleteAd = (id: string) => {
    setAds((prev) => prev.filter((ad) => ad.id !== id));
  };

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        theme,
        toggleTheme,
        activeTab,
        setActiveTab,
        isServerAuthenticated,
        lessons,
        books,
        videos,
        apps,
        quizzes,
        notifications,
        leaderboard,
        lastLeaderboardUpdated,
        recalculateLeaderboard,
        allRegisteredUsers,
        deferredPrompt,
        setDeferredPrompt,
        user,
        subjects,
        addSubject,
        deleteSubject,
        classes,
        addClass,
        deleteClass,
        quranicWords,
        addQuranicWord,
        deleteQuranicWord,
        tajweedSamples,
        addTajweedSample,
        deleteTajweedSample,
        quranicSentences,
        addQuranicSentence,
        deleteQuranicSentence,
        academicNotes,
        addAcademicNote,
        deleteAcademicNote,
        wazaif,
        addWazifa,
        deleteWazifa,
        dailyDuas,
        addDailyDua,
        deleteDailyDua,
        dailyHadiths,
        addDailyHadith,
        deleteDailyHadith,
        bayanat,
        addBayan,
        deleteBayan,
        soundEnabled,
        setSoundEnabled,
        clickAudio,
        chimeAudio,
        loginUser,
        logoutUser,
        addBookmark,
        removeBookmark,
        saveQuizProgress,
        addLesson,
        deleteLesson,
        addBook,
        deleteBook,
        addVideo,
        deleteVideo,
        addQuiz,
        deleteQuiz,
        addApp,
        deleteApp,
        incrementBookDownloads,
        sendContactMessage,
        customTools,
        addCustomTool,
        updateCustomTool,
        deleteCustomTool,
        addNotification,
        deleteNotification,
        purchaseRequests,
        addPurchaseRequest,
        updatePurchaseStatus,
        previewAsStudent,
        setPreviewAsStudent,

        // --- Educational & Islamic Hub ---
        hubQuranMessages,
        addHubQuranMessage,
        deleteHubQuranMessage,
        hubPersonalities,
        addHubPersonality,
        deleteHubPersonality,
        hubKidsStories,
        addHubKidsStory,
        deleteHubKidsStory,
        hubKidsDuas,
        addHubKidsDua,
        deleteHubKidsDua,
        hubPreloadedCards,
        addHubCard,
        deleteHubCard,
        hubQuestions,
        addHubQuestion,
        answerHubQuestion,
        deleteHubQuestion,
        hubActiveChallenge,
        updateHubChallenge,
        hubContestAnswers,
        addHubContestAnswer,
        deleteHubContestAnswer,
        hubDictWords,
        addHubDictWord,
        deleteHubDictWord,
        hubHijriMonths,
        addHubCalendarEvent,
        deleteHubCalendarEvent,
        editHubCalendarEvent,
        ads,
        addAd,
        deleteAd,
        isGiftModalOpen,
        setIsGiftModalOpen,
        isInstallHelpOpen,
        setIsInstallHelpOpen,
        toggleLessonCompleted,
        incrementAudioListeningTime,
        gameMusicEnabled,
        setGameMusicEnabled,
        quizTimerEnabled,
        setQuizTimerEnabled,
        awardTokens,
        consumeTokens,
        completeGameLevel,
        activeReward,
        triggerReward,
        clearReward
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error("useApp must be used within AppProvider");
  return context;
};
