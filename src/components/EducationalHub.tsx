import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import {
  countingList,
  quranicMessageList as initialQuranicMessageList,
  personalitiesList as initialPersonalitiesList,
  kidsStories as initialKidsStories,
  kidsDuas as initialKidsDuas,
  preloadedCards as initialPreloadedCards,
  CountingItem,
  QuranMessage,
  Personality,
  KidsStory,
  KidsDua
} from '../data/hubData';
import {
  Sparkles,
  BookOpen,
  Calendar,
  HelpCircle,
  Heart,
  Plus,
  Trophy,
  Download,
  Share2,
  Printer,
  Search,
  Star,
  Trash2,
  Edit,
  Check,
  ChevronLeft,
  ChevronRight,
  User,
  Award,
  CheckSquare,
  RefreshCw,
  Smile,
  Moon,
  Volume2,
  BookOpenCheck,
  Send,
  PenTool,
  Bookmark
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CustomAdsShowcase } from './CustomAdsShowcase';

const getArabicCounting = (num: number): { arName: string; arTrans: string } => {
  const arabicOnes = [
    "", "وَاحِد", "اِثْنَان", "ثَلَاثَة", "أَرْبَعَة", "خَمْسَة", "سِتَّة", "سَبْعَة", "ثَمَانِيَة", "تِسْعَة"
  ];
  const onesTrans = [
    "", "Wahid", "Ithnan", "Thalathah", "Arba'ah", "Khamsah", "Sittah", "Sab'ah", "Thamaniyah", "Tis'ah"
  ];

  const arabicTens = [
    "", "عَشَرَة", "عِشْرُونَ", "ثَلَاثُونَ", "أَرْبَعُونَ", "خَمْسُونَ", "سِتُّونَ", "سَبْعُونَ", "ثَمَانُونَ", "تِسْعُونَ"
  ];
  const tensTrans = [
    "", "Asharah", "Ishrun", "Thalathun", "Arba'un", "Khamsun", "Sittun", "Sabun", "Thamanun", "Tis'un"
  ];

  if (num === 0) return { arName: "صِفْر", arTrans: "Sifr" };
  if (num === 100) return { arName: "مِائَة", arTrans: "Mi'ah" };

  if (num < 10) {
    return { arName: arabicOnes[num], arTrans: onesTrans[num] };
  }

  if (num === 10) {
    return { arName: "عَشَرَة", arTrans: "Asharah" };
  }

  if (num === 11) return { arName: "أَحَدَ عَشَرَ", arTrans: "Ahada Ashar" };
  if (num === 12) return { arName: "اِثْنَا عَشَرَ", arTrans: "Ithna Ashar" };

  if (num < 20) {
    const onesDigit = num % 10;
    return {
      arName: `${arabicOnes[onesDigit]}َ عَشَرَ`,
      arTrans: `${onesTrans[onesDigit]}ata Ashar`
    };
  }

  const ones = num % 10;
  const tens = Math.floor(num / 10);

  if (ones === 0) {
    return { arName: arabicTens[tens], arTrans: tensTrans[tens] };
  } else {
    return {
      arName: `${arabicOnes[ones]} وَ${arabicTens[tens]}`,
      arTrans: `${onesTrans[ones]} wa-${tensTrans[tens]}`
    };
  }
};

export const EducationalHub: React.FC = () => {
  const {
    language,
    clickAudio,
    chimeAudio,
    user,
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
    hubHijriMonths
  } = useApp();

  const hijriMonths = hubHijriMonths;

  const isAdmin = user && (user.email === 'saleemnasfe100@gmail.com' || user.email === 'saleemnasfe1@gmail.com' || user.role === 'admin');

  // Core Active Tab State
  const [activeTab, setActiveTab] = useState<string>('quran-message');

  // 1. Quranic Message State (driven by global context)
  const quranMessages = hubQuranMessages;
  const [subscribedEmails, setSubscribedEmails] = useState<string[]>(() => {
    const saved = localStorage.getItem('nasfi_hub_subscribed_emails');
    return saved ? JSON.parse(saved) : [];
  });
  const [subEmailInput, setSubEmailInput] = useState('');
  const [subSuccess, setSubSuccess] = useState(false);
  const [newVerseSurah, setNewVerseSurah] = useState('');
  const [newVerseNo, setNewVerseNo] = useState('');
  const [newVerseArabic, setNewVerseArabic] = useState('');
  const [newVerseUrdu, setNewVerseUrdu] = useState('');
  const [newVerseTafseer, setNewVerseTafseer] = useState('');

  // 2. Hijri Calendar State
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);

  // 3. Fatwa & QA State (driven by global context)
  const questions = hubQuestions;
  const [newQuestionText, setNewQuestionText] = useState('');
  const [newQuestionUser, setNewQuestionUser] = useState('');
  const [qaDraftAnswer, setQaDraftAnswer] = useState<{ [key: string]: string }>({});

  // 4. Kids Corner State (driven by global context)
  const kidsStories = hubKidsStories;
  const kidsDuas = hubKidsDuas;
  const [kidsSubTab, setKidsSubTab] = useState<'stories' | 'alphabet' | 'duas' | 'coloring'>('stories');
  const [selectedStory, setSelectedStory] = useState<KidsStory | null>(null);

  useEffect(() => {
    if (!selectedStory && hubKidsStories && hubKidsStories.length > 0) {
      setSelectedStory(hubKidsStories[0]);
    }
  }, [hubKidsStories, selectedStory]);

  const [alphabetPracticeLetter, setAlphabetPracticeLetter] = useState<string>('ا');
  const [drawingColor, setDrawingColor] = useState('#000000');
  const [brushSize, setBrushSize] = useState(6);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isDrawing, setIsDrawing] = useState(false);

  // Coloring State
  const [coloredParts, setColoredParts] = useState<{ [key: string]: string }>({
    dome: '#e2d5bd',
    minaret: '#f5f5f5',
    moon: '#fbbf24',
    sky: '#1e1b4b',
    ground: '#047857'
  });
  const [selectedPaletteColor, setSelectedPaletteColor] = useState('#fbbf24');

  // 6. Quranic Dictionary State (driven by global context)
  const [dictSearchText, setDictSearchText] = useState('');
  const [dictAiWord, setDictAiWord] = useState('');
  const [dictAiResult, setDictAiResult] = useState<any>(null);
  const [dictAiLoading, setDictAiLoading] = useState(false);
  const dictPreloadedWords = hubDictWords;

  // 7. Counting State
  const [countingFilterRange, setCountingFilterRange] = useState<'all' | '1-25' | '26-50' | '51-75' | '76-100'>('1-25');
  const [playingNumber, setPlayingNumber] = useState<number | null>(null);

  // 8. Personalities State (driven by global context)
  const personalitiesList = hubPersonalities;
  const [selectedPersonalityId, setSelectedPersonalityId] = useState<string>('');

  useEffect(() => {
    if (!selectedPersonalityId && hubPersonalities && hubPersonalities.length > 0) {
      setSelectedPersonalityId(hubPersonalities[0].id);
    }
  }, [hubPersonalities, selectedPersonalityId]);

  // 9. Community Prayer Wall State
  const [userDuas, setUserDuas] = useState<{ id: string; name: string; text: string; ameenCount: number }[]>(() => {
    const saved = localStorage.getItem('nasfi_hub_user_duas');
    return saved ? JSON.parse(saved) : [
      { id: 'dua1', name: 'قاری محمد سلیم نسفی', text: 'یا اللہ! اس تعلیمی پورٹل کو ہمارے تمام طلبہ، اساتذہ اور پوری امتِ مسلمہ کے لیے سراسر نفع بخش اور باعثِ برکت بنا دے۔ آمین۔', ameenCount: 45 },
      { id: 'dua2', name: 'احمد بن عبداللہ', text: 'الٰہی! میرے والدین کو صحت و تندرستی عطا فرما اور ان کا سایہ ہمارے سروں پر قائم رکھ۔ آمین۔', ameenCount: 22 },
      { id: 'dua3', name: 'عائشہ صدیقہ', text: 'یا رب کریم! ہمیں دینِ مبین کی سچی اور پکی سمجھ عطا فرما اور اس پر عمل کی توفیق دے۔ آمین۔', ameenCount: 31 }
    ];
  });
  const [newDuaName, setNewDuaName] = useState('');
  const [newDuaText, setNewDuaText] = useState('');
  const [ameenAnimatedId, setAmeenAnimatedId] = useState<string | null>(null);

  // 10. Contests & Weekly Challenges State (driven by global context)
  const activeChallenge = hubActiveChallenge;
  const contestAnswers = hubContestAnswers;
  const [userContestAnswer, setUserContestAnswer] = useState('');
  const [userContestName, setUserContestName] = useState('');
  const [submittedAnswerSuccess, setSubmittedAnswerSuccess] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState('');

  // Top 3 Winners display static (highly stylized positions)
  const topWinners = [
    { name: 'حافظ عبدالرحمٰن', score: 'پہلی پوزیشن', city: 'ملتان', trophyColor: '#fbbf24', scale: '1.1' },
    { name: 'اسماء بنتِ عمر', score: 'دوسری پوزیشن', city: 'لاہور', trophyColor: '#9ca3af', scale: '1.0' },
    { name: 'محمد حذیفہ نسفی', score: 'تیسری پوزیشن', city: 'کراچی', trophyColor: '#b45309', scale: '0.95' }
  ];

  const [newChallengeText, setNewChallengeText] = useState('');
  const [newChallengePrize, setNewChallengePrize] = useState('');

  // 11. Color Quran & Hadith Cards State (driven by global context)
  const preloadedCards = hubPreloadedCards;
  const [selectedCardTemplate, setSelectedCardTemplate] = useState<any>(null);

  useEffect(() => {
    if (!selectedCardTemplate && hubPreloadedCards && hubPreloadedCards.length > 0) {
      setSelectedCardTemplate(hubPreloadedCards[0]);
    }
  }, [hubPreloadedCards, selectedCardTemplate]);

  const [cardBackground, setCardBackground] = useState('emerald-grad'); // emerald-grad, gold-sand, night-sky, vintage, rose-tint
  const [cardFontSize, setCardFontSize] = useState(18);
  const [cardShowTranslation, setCardShowTranslation] = useState(true);
  const [cardShowReference, setCardShowReference] = useState(true);
  const [copiedCardId, setCopiedCardId] = useState(false);

  // 12. Teachers Lesson & Curriculum Planner State
  const [curriculumPlans, setCurriculumPlans] = useState<{ id: string; className: string; subject: string; weekNo: string; topics: string; goals: string }[]>(() => {
    const saved = localStorage.getItem('nasfi_hub_curriculum_plans');
    return saved ? JSON.parse(saved) : [
      { id: 'cp1', className: 'ہشتم (Class 8)', subject: 'قرآن مجید', weekNo: 'ہفتہ 1', topics: 'سورہ یوسف کی آیات 1 تا 10 کی تلاوت و ترجمہ', goals: 'مخارج کی درستی اور قصہ یوسف علیہ السلام کے بنیادی اسباق کی فہم' },
      { id: 'cp2', className: 'دہم (Class 10)', subject: 'عربی گرائمر', weekNo: 'ہفتہ 2', topics: 'ثلاثی مجرد کے ابواب (باب نصر، ضرب، سمع)', goals: 'طلبہ جملوں میں اوزان اور صیغوں کی پہچان کرنے کے قابل ہو جائیں' }
    ];
  });
  const [planClass, setPlanClass] = useState('');
  const [planSubject, setPlanSubject] = useState('');
  const [planWeek, setPlanWeek] = useState('');
  const [planTopics, setPlanTopics] = useState('');
  const [planGoals, setPlanGoals] = useState('');

  // Countdown timer effect
  useEffect(() => {
    const interval = setInterval(() => {
      const diff = new Date(activeChallenge.deadline).getTime() - Date.now();
      if (diff <= 0) {
        setTimeRemaining('وقت ختم ہو چکا ہے!');
      } else {
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        setTimeRemaining(`${hours} گھنٹے ${minutes} منٹ ${seconds} سیکنڈ`);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [activeChallenge.deadline]);

  // Blackboard Whiteboard Drawing Effect
  useEffect(() => {
    if (kidsSubTab === 'alphabet' && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#1e293b'; // slate blackboard
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, [kidsSubTab]);

  // Handle Drawing
  const startDrawing = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = drawingColor;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    setIsDrawing(true);
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    setIsDrawing(false);
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    clickAudio?.();
  };

  // 1. Subscribe Action
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmailInput.trim()) return;
    clickAudio?.();
    const updated = [...subscribedEmails, subEmailInput.trim().toLowerCase()];
    setSubscribedEmails(updated);
    localStorage.setItem('nasfi_hub_subscribed_emails', JSON.stringify(updated));
    setSubEmailInput('');
    setSubSuccess(true);
    chimeAudio?.();
    setTimeout(() => setSubSuccess(false), 4000);
  };

  // 1. Admin Add Verse Action
  const handleAddVerse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newVerseSurah || !newVerseNo || !newVerseArabic || !newVerseUrdu) return;
    clickAudio?.();
    const newV: Omit<QuranMessage, "id"> = {
      surah: newVerseSurah,
      verseNo: newVerseNo,
      arabic: newVerseArabic,
      urdu: newVerseUrdu,
      tafseer: newVerseTafseer || 'بغیر مختصر تفسیر کے شامل کی گئی آیت مبارکہ۔'
    };
    addHubQuranMessage(newV);
    setNewVerseSurah('');
    setNewVerseNo('');
    setNewVerseArabic('');
    setNewVerseUrdu('');
    setNewVerseTafseer('');
    chimeAudio?.();
  };

  const handleDeleteVerse = (id: number) => {
    clickAudio?.();
    deleteHubQuranMessage(id);
  };

  // 3. User Ask Question Action
  const handleAskQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newQuestionText.trim()) return;
    clickAudio?.();
    addHubQuestion(newQuestionText, newQuestionUser);
    setNewQuestionText('');
    setNewQuestionUser('');
    chimeAudio?.();
  };

  // 3. Admin Answer Question Action
  const handleAnswerQuestion = (id: string) => {
    const ansText = qaDraftAnswer[id];
    if (!ansText || !ansText.trim()) return;
    clickAudio?.();
    answerHubQuestion(id, ansText);
    setQaDraftAnswer(prev => ({ ...prev, [id]: '' }));
    chimeAudio?.();
  };

  const handleDeleteQuestion = (id: string) => {
    clickAudio?.();
    deleteHubQuestion(id);
  };

  // 6. Dict AI analysis API call
  const handleDictAiSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!dictAiWord.trim()) return;
    clickAudio?.();
    setDictAiLoading(true);
    setDictAiResult(null);

    try {
      const response = await fetch('/api/academic-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'dictionary',
          word: dictAiWord.trim()
        })
      });
      const data = await response.json();
      if (data && !data.error) {
        setDictAiResult(data);
        // Add to preloaded lists so it dynamically populates the search vocabulary list
        const newItem = {
          word: dictAiWord.trim(),
          root: data.rootLetters || 'مادہ نامعلوم',
          urdu: data.urduMeaning || 'معنی دستیاب نہیں',
          english: data.englishMeaning || 'Not found',
          type: data.grammarScale || 'اسم'
        };
        addHubDictWord(newItem);
        chimeAudio?.();
      } else {
        setDictAiResult({ error: 'نیٹ ورک کا عارضی مسئلہ یا اے آئی فیچر لوڈ نہیں ہو سکا۔' });
      }
    } catch (err) {
      console.error(err);
      setDictAiResult({ error: 'رابطے کا مسئلہ پیش آیا۔ براہ کرم دوبارہ کوشش کریں!' });
    } finally {
      setDictAiLoading(false);
    }
  };

  // 7. Click Counting audio chime simulation
  const handlePlayNumber = (num: number) => {
    setPlayingNumber(num);
    clickAudio?.();
    setTimeout(() => setPlayingNumber(null), 500);
  };

  // 9. Community Prayer Wall Action
  const handleAddDua = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDuaText.trim()) return;
    clickAudio?.();
    const newD = {
      id: 'dua_' + Date.now(),
      name: newDuaName.trim() || 'مخلص دعا گو طالب علم',
      text: newDuaText.trim(),
      ameenCount: 0
    };
    const updated = [...userDuas, newD];
    setUserDuas(updated);
    localStorage.setItem('nasfi_hub_user_duas', JSON.stringify(updated));
    setNewDuaName('');
    setNewDuaText('');
    chimeAudio?.();
  };

  const handleIncrementAmeen = (id: string) => {
    setAmeenAnimatedId(id);
    chimeAudio?.();
    const updated = userDuas.map(d => {
      if (d.id === id) {
        return { ...d, ameenCount: d.ameenCount + 1 };
      }
      return d;
    });
    setUserDuas(updated);
    localStorage.setItem('nasfi_hub_user_duas', JSON.stringify(updated));
    setTimeout(() => setAmeenAnimatedId(null), 1000);
  };

  const handleDeleteDua = (id: string) => {
    clickAudio?.();
    const updated = userDuas.filter(d => d.id !== id);
    setUserDuas(updated);
    localStorage.setItem('nasfi_hub_user_duas', JSON.stringify(updated));
  };

  // 10. Contest Submit Answer
  const handleContestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userContestAnswer.trim()) return;
    clickAudio?.();
    addHubContestAnswer(userContestName, userContestAnswer);
    setUserContestAnswer('');
    setUserContestName('');
    setSubmittedAnswerSuccess(true);
    chimeAudio?.();
    setTimeout(() => setSubmittedAnswerSuccess(false), 4000);
  };

  // 10. Admin Update Challenge
  const handleUpdateChallenge = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChallengeText.trim()) return;
    clickAudio?.();
    updateHubChallenge(newChallengeText, newChallengePrize);
    setNewChallengeText('');
    setNewChallengePrize('');
    chimeAudio?.();
  };

  // 11. Copy Card to Clipboard
  const handleCopyCard = () => {
    if (navigator.clipboard) {
      clickAudio?.();
      const text = `✨ *قرآن و حدیث کارڈ* ✨\n\n📖 *${selectedCardTemplate.type === 'verse' ? 'آیتِ مبارکہ' : 'حدیثِ مبارکہ'}:*\n"${selectedCardTemplate.text}"\n\n👉 *ترجمہ:* ${selectedCardTemplate.translation}\n🔖 *حوالہ:* ${selectedCardTemplate.reference}\n\n📲 علمی اسلامی پورٹل: ${window.location.origin}`;
      navigator.clipboard.writeText(text).then(() => {
        setCopiedCardId(true);
        chimeAudio?.();
        setTimeout(() => setCopiedCardId(false), 2500);
      });
    }
  };

  // 12. Teachers Syllabus Planner Add Action
  const handleAddSyllabusPlan = (e: React.FormEvent) => {
    e.preventDefault();
    if (!planClass || !planSubject || !planTopics) return;
    clickAudio?.();
    const newPlan = {
      id: 'cp_' + Date.now(),
      className: planClass,
      subject: planSubject,
      weekNo: planWeek || 'عام ہفتہ',
      topics: planTopics,
      goals: planGoals || 'دینی معلومات میں اضافہ کرنا۔'
    };
    const updated = [...curriculumPlans, newPlan];
    setCurriculumPlans(updated);
    localStorage.setItem('nasfi_hub_curriculum_plans', JSON.stringify(updated));
    setPlanClass('');
    setPlanSubject('');
    setPlanWeek('');
    setPlanTopics('');
    setPlanGoals('');
    chimeAudio?.();
  };

  const handleDeleteSyllabusPlan = (id: string) => {
    clickAudio?.();
    const updated = curriculumPlans.filter(p => p.id !== id);
    setCurriculumPlans(updated);
    localStorage.setItem('nasfi_hub_curriculum_plans', JSON.stringify(updated));
  };

  // Print Syllabus Plan
  const handlePrintSyllabus = () => {
    clickAudio?.();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>نصاب کی ہفتہ وار منصوبہ بندی (Syllabus Planner)</title>
            <style>
              body { font-family: 'Amiri', serif; direction: rtl; text-align: right; padding: 40px; color: #1e293b; }
              .header { text-align: center; border-bottom: 2px solid #059669; padding-bottom: 20px; }
              .title { color: #047857; font-size: 28px; }
              .teacher { font-size: 16px; margin-top: 10px; }
              table { width: 100%; border-collapse: collapse; margin-top: 30px; }
              th, td { border: 1px solid #cbd5e1; padding: 12px; text-align: right; }
              th { background-color: #f1f5f9; color: #047857; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1 class="title">نصاب کی ہفتہ وار منصوبہ بندی (Syllabus Planner)</h1>
              <p class="teacher">مدرس و سرپرست: <strong>قاری محمد سلیم نسفی</strong></p>
            </div>
            <table>
              <thead>
                <tr>
                  <th>جماعت (Class)</th>
                  <th>مضمون (Subject)</th>
                  <th>دورانیہ (Week)</th>
                  <th>موضوعات و عنوانات</th>
                  <th>تعلیمی مقاصد و ٹارگٹ</th>
                </tr>
              </thead>
              <tbody>
                ${curriculumPlans.map(p => `
                  <tr>
                    <td>${p.className}</td>
                    <td>${p.subject}</td>
                    <td>${p.weekNo}</td>
                    <td>${p.topics}</td>
                    <td>${p.goals}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            <script>
              window.onload = function() {
                window.print();
                setTimeout(() => { window.close(); }, 500);
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  // Vocabulary search filtering
  const filteredDictWords = dictPreloadedWords.filter(item => {
    return (
      item.word.includes(dictSearchText) ||
      item.root.includes(dictSearchText) ||
      item.urdu.includes(dictSearchText) ||
      item.english.toLowerCase().includes(dictSearchText.toLowerCase())
    );
  });

  return (
    <div className="space-y-8 bg-neutral-50 dark:bg-neutral-950 p-4 md:p-6 rounded-3xl border border-neutral-150 dark:border-neutral-850">
      
      {/* Educational Hub Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-emerald-600 to-emerald-800 p-6 md:p-8 text-white relative overflow-hidden shadow-xl">
        <div className="absolute right-0 bottom-0 top-0 w-1/3 bg-radial from-white/10 to-transparent pointer-events-none rounded-full blur-2xl transform translate-x-12" />
        <div className="relative z-10 space-y-4 max-w-2xl text-right md:ml-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/15 backdrop-blur-md rounded-full text-xs font-bold text-amber-300">
            <Sparkles size={14} className="animate-pulse" />
            اے آئی اسلامی و علمی تعلیمی پورٹل
          </div>
          <h1 className="text-3xl md:text-4xl font-black font-urdu leading-tight">
            طلبا اور اساتذہ کا جامع علمی ڈیسک
          </h1>
          <p className="text-xs md:text-sm text-emerald-100 font-urdu leading-relaxed">
            کتابِ الٰہی، قواعدِ زبان اور تدریسی رہنمائی کا دلکش ڈیجیٹل کتب خانہ۔ قاری محمد سلیم نسفی صاحب کی جامع نگرانی میں ڈیزائن کردہ انٹرایکٹو فیچرز۔
          </p>
        </div>
      </div>

      {/* Main Grid Navigation Tabs */}
      <div className="flex flex-wrap justify-center gap-2 pb-2 border-b border-neutral-100 dark:border-neutral-850">
        {[
          { id: 'quran-message', label: 'آج کا قرآنی پیغام', icon: BookOpen },
          { id: 'calendar', label: 'اسلامی کیلنڈر', icon: Calendar },
          { id: 'fatwa', label: 'فتویٰ اور دینی رہنمائی', icon: HelpCircle },
          { id: 'kids-corner', label: 'بچوں کا کونہ 🧸', icon: Smile },
          { id: 'dictionary', label: 'قرآنی لغت و تفہیم', icon: BookOpenCheck },
          { id: 'counting', label: '1 تا 100 اردو گنتی', icon: RefreshCw },
          { id: 'personalities', label: 'شخصیات کا انسائیکلوپیڈیا', icon: Award },
          { id: 'prayer-wall', label: 'دعا گاہ بورڈ ✨', icon: Heart },
          { id: 'contests', label: 'مقابلے و چیلنجز 🏆', icon: Trophy },
          { id: 'cards', label: 'قرآن و حدیث کارڈز', icon: Share2 },
          { id: 'planner', label: 'اساتذہ لیسن پلانر', icon: CheckSquare }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => {
                clickAudio?.();
                setActiveTab(tab.id);
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition cursor-pointer font-urdu ${
                isActive
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              <Icon size={14} />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Dynamic Tab Panels */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.25 }}
          className="bg-white dark:bg-neutral-900 rounded-3xl p-6 border border-neutral-150 dark:border-neutral-850 shadow-sm"
        >
          
          {/* 1. QURANIC MESSAGE OF THE DAY */}
          {activeTab === 'quran-message' && (
            <div className="space-y-6 text-right">
              <div className="flex flex-col md:flex-row justify-between items-start gap-4 pb-4 border-b border-neutral-100 dark:border-neutral-850">
                <div className="md:ml-auto">
                  <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-2 justify-end">
                    <span>آج کا قرآنی پیغام مع ترجمہ و تفسیر</span>
                    <BookOpen className="text-emerald-600" size={20} />
                  </h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-1">
                    روزانہ ایک منتخب آیت مبارکہ پڑھ کر تفہیم حاصل کریں اور اپنے ایمان کو تازہ کریں۔
                  </p>
                </div>
              </div>

              {/* Display Current Verse Card (Cyclical Verse) */}
              {quranMessages.length > 0 && (
                <div className="rounded-2xl border-2 border-emerald-500/20 bg-gradient-to-b from-emerald-500/[0.02] to-emerald-500/[0.08] p-6 space-y-6 text-center max-w-3xl mx-auto">
                  <div className="inline-block px-3 py-1 bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 rounded-full text-xs font-black font-urdu">
                    سورہ {quranMessages[new Date().getDate() % quranMessages.length].surah} - آیت نمبر {quranMessages[new Date().getDate() % quranMessages.length].verseNo}
                  </div>
                  
                  <h3 className="text-xl md:text-2xl font-bold text-neutral-800 dark:text-neutral-100 leading-relaxed font-sans select-all">
                    {quranMessages[new Date().getDate() % quranMessages.length].arabic}
                  </h3>

                  <div className="border-t border-dashed border-emerald-500/20 pt-4 max-w-2xl mx-auto">
                    <p className="text-sm md:text-base text-emerald-800 dark:text-emerald-300 font-bold font-urdu leading-loose">
                      {quranMessages[new Date().getDate() % quranMessages.length].urdu}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-neutral-950 rounded-xl p-4 border border-emerald-500/10 text-right max-w-2xl mx-auto space-y-2">
                    <h4 className="font-bold text-xs text-amber-600 font-urdu">مختصر تفسیر و علمی نقطہ:</h4>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 font-urdu leading-relaxed">
                      {quranMessages[new Date().getDate() % quranMessages.length].tafseer}
                    </p>
                  </div>
                </div>
              )}

              {/* Newsletter Subscription Card */}
              <div className="rounded-2xl bg-amber-500/5 border border-amber-500/20 p-5 max-w-2xl mx-auto space-y-4">
                <div className="text-center space-y-1">
                  <h3 className="font-black text-sm font-urdu text-amber-800 dark:text-amber-400">
                    کیا آپ روزانہ کا قرآنی پیغام اپنے واٹس ایپ یا ای میل پر حاصل کرنا چاہتے ہیں؟
                  </h3>
                  <p className="text-[11px] text-neutral-550 dark:text-neutral-400 font-urdu">
                    مفت سبسکرائب کریں اور روزانہ صبح کے وقت معرفت الٰہی کا پیغام پائیں۔
                  </p>
                </div>

                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl text-xs font-black text-white bg-amber-600 hover:bg-amber-700 transition cursor-pointer font-urdu"
                  >
                    سبسکرائب کریں
                  </button>
                  <input
                    type="email"
                    value={subEmailInput}
                    onChange={(e) => setSubEmailInput(e.target.value)}
                    placeholder="اپنا ای میل پتہ درج کریں..."
                    className="flex-1 px-4 py-2 text-xs rounded-xl border border-amber-500/20 bg-white dark:bg-neutral-900 outline-none text-right font-urdu"
                    required
                  />
                </form>

                {subSuccess && (
                  <div className="text-center text-xs font-bold text-emerald-600 font-urdu animate-bounce">
                    ✓ مبارک ہو! آپ کامیابی سے سبسکرائب ہو چکے ہیں۔ روزانہ قرآنی پیغام روانہ کر دیا جائے گا۔
                  </div>
                )}
              </div>

              {/* All Verses Grid Section with Admin Actions */}
              <div className="space-y-4">
                <h3 className="font-bold text-xs text-neutral-800 dark:text-neutral-100 font-urdu border-b pb-2">
                  پیش لوڈ کردہ 20 قرآنی پیغامات کی لسٹ
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {quranMessages.map((v, i) => (
                    <div key={v.id} className="p-4 rounded-xl border border-neutral-150 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/40 text-right space-y-2 relative">
                      {isAdmin && (
                        <button
                          onClick={() => handleDeleteVerse(v.id)}
                          className="absolute left-3 top-3 p-1 rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition"
                          title="حذف کریں"
                        >
                          <Trash2 size={13} />
                        </button>
                      )}
                      <div className="flex justify-between items-center pl-6">
                        <span className="text-[10px] text-emerald-600 font-bold bg-emerald-500/5 px-2 py-0.5 rounded-md">
                          سورہ {v.surah} ({v.verseNo})
                        </span>
                        <span className="text-[11px] font-bold text-neutral-400"># {i + 1}</span>
                      </div>
                      <p className="text-xs font-sans text-neutral-700 dark:text-neutral-300 leading-relaxed font-bold">
                        {v.arabic}
                      </p>
                      <p className="text-xs font-urdu text-neutral-650 dark:text-neutral-400 italic">
                        {v.urdu}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Admin Panel Addition Option */}
              {isAdmin && (
                <div className="rounded-2xl border-2 border-dashed border-emerald-500/20 p-5 bg-emerald-500/[0.01] space-y-4">
                  <h3 className="font-black text-xs font-urdu text-emerald-800 dark:text-emerald-400 flex items-center gap-1.5 justify-end">
                    <span>ایڈمن پینل: نیا قرآنی پیغام ایڈ کریں</span>
                    <Plus size={16} />
                  </h3>

                  <form onSubmit={handleAddVerse} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                      type="text"
                      value={newVerseSurah}
                      onChange={(e) => setNewVerseSurah(e.target.value)}
                      placeholder="سورۃ کا نام (جیسے: یٰسین)"
                      className="p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                      required
                    />
                    <input
                      type="text"
                      value={newVerseNo}
                      onChange={(e) => setNewVerseNo(e.target.value)}
                      placeholder="آیت نمبر (جیسے: 56)"
                      className="p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                      required
                    />
                    <textarea
                      value={newVerseArabic}
                      onChange={(e) => setNewVerseArabic(e.target.value)}
                      placeholder="عربی متن درج کریں..."
                      className="md:col-span-2 p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-sans"
                      rows={2}
                      required
                    />
                    <textarea
                      value={newVerseUrdu}
                      onChange={(e) => setNewVerseUrdu(e.target.value)}
                      placeholder="اردو ترجمہ درج کریں..."
                      className="md:col-span-2 p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                      rows={2}
                      required
                    />
                    <textarea
                      value={newVerseTafseer}
                      onChange={(e) => setNewVerseTafseer(e.target.value)}
                      placeholder="مختصر تشریحی نقطہ یا تفسیر درج کریں..."
                      className="md:col-span-2 p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                      rows={2}
                    />
                    <button
                      type="submit"
                      className="md:col-span-2 py-2 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs font-urdu cursor-pointer"
                    >
                      ڈیٹابیس میں شامل کریں (Publish)
                    </button>
                  </form>
                </div>
              )}

            </div>
          )}

          {/* 2. ISLAMIC CALENDAR */}
          {activeTab === 'calendar' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850">
                <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-2 justify-end">
                  <span>اسلامی ہجری کیلنڈر اور مبارک ایام</span>
                  <Calendar className="text-emerald-600" size={20} />
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-1">
                  اسلامی مہینوں کی ترتیب، تاریخی اہم واقعات، ان کے فضائل اور مسنون اعمال کی تفصیل۔
                </p>
              </div>

              {/* Monthly Tabs Grid */}
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {hijriMonths.map((m, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      clickAudio?.();
                      setSelectedMonthIndex(idx);
                    }}
                    className={`p-3 rounded-xl text-center transition cursor-pointer flex flex-col justify-center items-center ${
                      selectedMonthIndex === idx
                        ? 'bg-emerald-600 text-white shadow-md'
                        : 'bg-neutral-50 dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-800 text-neutral-700 dark:text-neutral-350 hover:bg-neutral-100'
                    }`}
                  >
                    <span className="text-[13px] font-black font-urdu">{m.name}</span>
                    <span className={`text-[10px] ${selectedMonthIndex === idx ? 'text-emerald-200' : 'text-neutral-400'}`}>
                      {m.engEquivalent}
                    </span>
                  </button>
                ))}
              </div>

              {/* Selected Month Detail Card */}
              <div className="rounded-2xl border border-neutral-150 dark:border-neutral-800 p-6 space-y-6 bg-gradient-to-l from-neutral-50/50 to-white dark:from-neutral-950/20 dark:to-neutral-900">
                <div className="flex justify-between items-center border-b pb-4">
                  <div className="inline-block px-3 py-1 bg-amber-500/10 text-amber-800 dark:text-amber-300 rounded-md text-[10px] font-black uppercase">
                    سال ہجری کی مناسبت: {selectedMonthIndex + 1}واں مہینہ
                  </div>
                  <h3 className="text-lg font-black font-urdu text-emerald-800 dark:text-emerald-400">
                    ماہِ {hijriMonths[selectedMonthIndex].name} کے اہم احوال
                  </h3>
                </div>

                <div className="space-y-4">
                  <h4 className="font-bold text-xs text-neutral-800 dark:text-neutral-100 font-urdu">مبارک واقعات اور فضائل:</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {hijriMonths[selectedMonthIndex].events.map((ev, i) => (
                      <div key={i} className="p-4 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-800 space-y-2 text-right">
                        <div className="flex justify-between items-center border-b pb-2">
                          <span className="text-[10px] font-bold text-amber-600 bg-amber-500/5 px-2 py-0.5 rounded">
                            تاریخ: {ev.day}
                          </span>
                          <span className="font-black text-xs font-urdu text-neutral-850 dark:text-neutral-200">
                            {ev.event}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 font-urdu leading-relaxed pt-1">
                          {ev.virtue}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl bg-emerald-500/5 border border-emerald-500/15 p-4 space-y-2">
                  <h4 className="font-black text-xs text-emerald-800 dark:text-emerald-400 font-urdu">
                    اس مہینے کا تجویز کردہ روحانی و تعلیمی عمل (Recommended Deed):
                  </h4>
                  <p className="text-xs text-neutral-700 dark:text-neutral-350 font-urdu leading-relaxed">
                    مسنون روزوں کا اہتمام کریں، کثرت سے استغفار کریں اور قاری محمد سلیم نسفی صاحب کے علمی اسباق کا مطالعہ جاری رکھ کر علمِ نافع کی نیت کریں۔
                  </p>
                </div>
              </div>

            </div>
          )}

          {/* 3. FATWA & QA SECTION */}
          {activeTab === 'fatwa' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850">
                <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-2 justify-end">
                  <span>عام مسائل و فتویٰ سیکشن</span>
                  <HelpCircle className="text-emerald-600" size={20} />
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-1">
                  علماء کرام اور مفتیانِ عظام کی طرف سے مستند مسائل کے جوابات۔ آپ بھی اپنا شرعی سوال پوچھ سکتے ہیں۔
                </p>
              </div>

              {/* QA Display List */}
              <div className="space-y-4">
                {questions.map((q) => (
                  <div key={q.id} className="p-5 rounded-2xl border border-neutral-150 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/20 space-y-4 text-right relative">
                    {isAdmin && (
                      <button
                        onClick={() => handleDeleteQuestion(q.id)}
                        className="absolute left-3 top-3 p-1 rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition"
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                    
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-neutral-400">{q.date}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black font-urdu text-neutral-850 dark:text-neutral-200">
                          {q.user} کا سوال
                        </span>
                        <div className="w-2 h-2 rounded-full bg-amber-500" />
                      </div>
                    </div>

                    <h3 className="font-bold text-xs md:text-sm font-urdu text-neutral-800 dark:text-neutral-100">
                      سائل: {q.text}
                    </h3>

                    {q.answer ? (
                      <div className="p-4 rounded-xl bg-emerald-500/[0.03] border border-emerald-500/10 space-y-1">
                        <div className="text-[10px] uppercase font-black text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded-md inline-block">
                          علمی فتویٰ و جواب
                        </div>
                        <p className="text-xs font-urdu text-neutral-700 dark:text-neutral-350 leading-relaxed pt-2">
                          {q.answer}
                        </p>
                      </div>
                    ) : (
                      <div className="p-3 rounded-xl bg-amber-500/5 border border-dashed border-amber-500/20 text-xs font-urdu text-amber-800 dark:text-amber-400">
                        ⏳ یہ سوال ابھی علماء کرام کے بورڈ میں جواب کے لیے زیرِ غور ہے۔
                        {isAdmin && (
                          <div className="mt-3 space-y-2">
                            <textarea
                              value={qaDraftAnswer[q.id] || ''}
                              onChange={(e) => setQaDraftAnswer(prev => ({ ...prev, [q.id]: e.target.value }))}
                              placeholder="مفتی صاحب! اپنا شرعی جواب یہاں اردو میں ٹائپ کریں..."
                              className="w-full p-2 text-xs rounded-lg border bg-white dark:bg-neutral-900 text-right text-neutral-800 focus:outline-none focus:border-emerald-500 font-urdu"
                              rows={2}
                            />
                            <button
                              onClick={() => handleAnswerQuestion(q.id)}
                              className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] font-black font-urdu cursor-pointer"
                            >
                              جواب شائع کریں (Publish Answer)
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* User Submit Form */}
              <div className="rounded-2xl border border-neutral-150 dark:border-neutral-850 p-5 bg-white dark:bg-neutral-900 space-y-4 max-w-2xl mx-auto">
                <h3 className="font-black text-sm font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-1.5 justify-end">
                  <span>اپنا دینی یا علمی سوال پوچھیں</span>
                  <Send size={15} />
                </h3>

                <form onSubmit={handleAskQuestion} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      value={newQuestionUser}
                      onChange={(e) => setNewQuestionUser(e.target.value)}
                      placeholder="اپنا نام (اختیاری)"
                      className="p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                    />
                    <div className="text-[10px] text-neutral-400 font-urdu flex items-center justify-end">
                      نوٹ: گمنام نام کے ساتھ بھی سوال پوچھا جا سکتا ہے۔
                    </div>
                  </div>
                  <textarea
                    value={newQuestionText}
                    onChange={(e) => setNewQuestionText(e.target.value)}
                    placeholder="اپنا شرعی یا علمی مسئلہ تفصیل سے تحریر فرمائیں..."
                    className="w-full p-3 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu focus:outline-none focus:border-emerald-500"
                    rows={3}
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-2 px-6 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs font-urdu cursor-pointer"
                  >
                    سوال سبمٹ کریں (Submit Question)
                  </button>
                </form>
              </div>

            </div>
          )}

          {/* 4. KIDS CORNER */}
          {activeTab === 'kids-corner' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: 'stories', label: 'اسلامی کہانیاں' },
                    { id: 'alphabet', label: 'حروف تہجی مشق' },
                    { id: 'duas', label: 'بچوں کی پیاری دعائیں' },
                    { id: 'coloring', label: 'رنگین صفحات (Coloring)' }
                  ].map((sub) => (
                    <button
                      key={sub.id}
                      onClick={() => {
                        clickAudio?.();
                        setKidsSubTab(sub.id as any);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black font-urdu cursor-pointer transition ${
                        kidsSubTab === sub.id
                          ? 'bg-amber-500 text-white shadow-sm'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-350'
                      }`}
                    >
                      {sub.label}
                    </button>
                  ))}
                </div>
                <div className="md:ml-auto text-right">
                  <h2 className="text-xl font-bold font-urdu text-neutral-850 dark:text-neutral-100 flex items-center gap-1.5 justify-end">
                    <span>بچوں کا خوبصورت اسلامی کونہ (Kids Corner)</span>
                    <Smile className="text-amber-500" size={20} />
                  </h2>
                </div>
              </div>

              {/* Sub Tab: 1. Stories */}
              {kidsSubTab === 'stories' && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Left Story Content */}
                  <div className="md:col-span-2 space-y-4 border border-neutral-150 dark:border-neutral-800 rounded-2xl p-6 bg-amber-500/[0.01]">
                    {selectedStory ? (
                      <div className="space-y-4">
                        <div className="border-b pb-2 flex justify-between items-center">
                          <span className="text-[10px] text-amber-700 bg-amber-100 dark:bg-amber-950 px-2 py-0.5 rounded-md font-bold">
                            بچوں کے لیے سبق آموز کہانی
                          </span>
                          <h3 className="text-lg font-black font-urdu text-amber-800 dark:text-amber-400">
                            {selectedStory.title}
                          </h3>
                        </div>
                        <p className="text-xs md:text-sm font-urdu leading-loose text-neutral-700 dark:text-neutral-300 whitespace-pre-wrap select-all">
                          {selectedStory.content}
                        </p>
                        <div className="p-4 bg-emerald-500/5 border border-dashed border-emerald-500/20 rounded-xl space-y-1">
                          <h4 className="font-black text-xs text-emerald-800 dark:text-emerald-400 font-urdu">
                            کہانی کا اخلاقی سبق (Moral of the Story):
                          </h4>
                          <p className="text-xs text-neutral-600 dark:text-neutral-450 font-urdu italic">
                            {selectedStory.moral}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center text-xs font-urdu text-neutral-400 py-12">
                        براہِ کرم فہرست سے کوئی بھی کہانی منتخب کریں۔
                      </div>
                    )}
                  </div>

                  {/* Right Stories Index List */}
                  <div className="space-y-3">
                    <h3 className="font-bold text-xs text-neutral-800 dark:text-neutral-100 font-urdu border-b pb-2">
                      کہانیوں کی فہرست
                    </h3>
                    <div className="flex flex-col gap-2">
                      {kidsStories.map((story) => (
                        <button
                          key={story.id}
                          onClick={() => {
                            clickAudio?.();
                            setSelectedStory(story);
                          }}
                          className={`p-3 rounded-xl text-right transition cursor-pointer font-urdu text-xs font-bold border ${
                            selectedStory?.id === story.id
                              ? 'bg-amber-500/10 border-amber-500 text-amber-800 dark:text-amber-400'
                              : 'bg-white dark:bg-neutral-900 border-neutral-150 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100'
                          }`}
                        >
                          📖 {story.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Sub Tab: 2. Alphabet Whiteboard Practice */}
              {kidsSubTab === 'alphabet' && (
                <div className="space-y-6">
                  {/* Alphabet Selection Bar */}
                  <div className="flex flex-wrap justify-center gap-1 bg-neutral-100 dark:bg-neutral-950 p-2.5 rounded-xl border">
                    {['ا', 'ب', 'پ', 'ت', 'ٹ', 'ث', 'ج', 'چ', 'ح', 'خ', 'د', 'ڈ', 'ذ', 'ر', 'ڑ', 'ز', 'ژ', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'و', 'ہ', 'ی'].map((letter) => (
                      <button
                        key={letter}
                        onClick={() => {
                          clickAudio?.();
                          setAlphabetPracticeLetter(letter);
                        }}
                        className={`w-9 h-9 rounded-lg flex items-center justify-center font-black text-sm cursor-pointer transition ${
                          alphabetPracticeLetter === letter
                            ? 'bg-amber-500 text-white'
                            : 'bg-white dark:bg-neutral-900 border text-neutral-700 dark:text-neutral-300'
                        }`}
                      >
                        {letter}
                      </button>
                    ))}
                  </div>

                  {/* Practice Canvas and Word details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    
                    {/* Writing Whiteboard Blackboard Area */}
                    <div className="space-y-3">
                      <div className="flex justify-between items-center bg-slate-800 text-white p-2.5 rounded-t-xl border-b border-slate-700">
                        <button
                          onClick={clearCanvas}
                          className="px-3 py-1 bg-red-600 hover:bg-red-700 text-[10px] font-black font-urdu rounded-md cursor-pointer"
                        >
                          سلیٹ صاف کریں
                        </button>
                        <div className="flex items-center gap-2">
                          <input
                            type="color"
                            value={drawingColor}
                            onChange={(e) => setDrawingColor(e.target.value)}
                            className="w-6 h-6 border-0 rounded cursor-pointer"
                          />
                          <span className="text-[10px] font-urdu">پین کا رنگ:</span>
                        </div>
                      </div>
                      <canvas
                        ref={canvasRef}
                        width={400}
                        height={250}
                        onMouseDown={startDrawing}
                        onMouseMove={draw}
                        onMouseUp={stopDrawing}
                        onMouseLeave={stopDrawing}
                        className="w-full h-[250px] border-x border-b border-neutral-200 dark:border-neutral-850 bg-slate-900 cursor-crosshair rounded-b-xl"
                      />
                    </div>

                    {/* Fun Word Card Helper */}
                    <div className="p-6 rounded-2xl border border-dashed border-amber-500/20 bg-amber-500/[0.01] text-center space-y-4">
                      <div className="text-6xl font-black text-amber-600 animate-bounce font-urdu">
                        {alphabetPracticeLetter}
                      </div>
                      
                      <div className="space-y-1">
                        <h3 className="font-black text-sm font-urdu text-neutral-800 dark:text-neutral-100">
                          {alphabetPracticeLetter === 'ا' ? 'ا - انگور (Angoor)' :
                           alphabetPracticeLetter === 'ب' ? 'ب - بادل (Baadal)' :
                           alphabetPracticeLetter === 'پ' ? 'پ - پتنگ (Patang)' :
                           alphabetPracticeLetter === 'ت' ? 'ت - تتلی (Titli)' :
                           `حرفِ تہجی: ${alphabetPracticeLetter}`}
                        </h3>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu">
                          بچو! اپنے کمپیوٹر ماؤس یا موبائل اسکرین پر انگلی پھیر کر اس خوبصورت حرف کی مشق کریں۔
                        </p>
                      </div>

                      <div className="flex justify-center">
                        <button
                          onClick={() => handlePlayNumber(99)}
                          className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 text-white rounded-xl text-xs font-black font-urdu cursor-pointer hover:bg-amber-600"
                        >
                          <Volume2 size={14} />
                          آواز سنیں (Pronounce)
                        </button>
                      </div>
                    </div>

                  </div>
                </div>
              )}

              {/* Sub Tab: 3. Daily Supplications for Kids */}
              {kidsSubTab === 'duas' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {kidsDuas.map((dua) => (
                    <div key={dua.id} className="p-5 rounded-2xl border border-neutral-150 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/20 text-center space-y-3">
                      <div className="inline-block px-3 py-1 bg-amber-500/15 text-amber-800 dark:text-amber-300 rounded-md text-[10px] font-black font-urdu">
                        {dua.title}
                      </div>
                      <h3 className="text-lg font-bold text-neutral-850 dark:text-white font-sans select-all leading-normal">
                        {dua.arabic}
                      </h3>
                      <p className="text-xs text-emerald-800 dark:text-emerald-300 font-urdu leading-relaxed">
                        {dua.translation}
                      </p>
                      <div className="p-2.5 bg-white dark:bg-neutral-900 rounded-xl text-[11px] font-urdu text-neutral-500">
                        ⭐ فائدہ: {dua.benefit}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Sub Tab: 4. Digital Interactive Coloring */}
              {kidsSubTab === 'coloring' && (
                <div className="space-y-6">
                  <div className="text-center space-y-1">
                    <h3 className="font-black text-sm font-urdu text-neutral-800 dark:text-neutral-100">
                      بچوں کے لیے خوبصورت ڈیجیٹل رنگ بھرنے کا بورڈ (Interactive Coloring Canvas)
                    </h3>
                    <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu">
                      نیچے دیے گئے رنگوں میں سے کوئی رنگ منتخب کریں اور گنبد، مسجد یا چاند پر کلک کر کے ان میں رنگ بھریں!
                    </p>
                  </div>

                  {/* Color Palette Choice */}
                  <div className="flex justify-center gap-2 bg-neutral-100 dark:bg-neutral-950 p-3 rounded-xl border max-w-md mx-auto">
                    {['#fbbf24', '#047857', '#1e1b4b', '#e2d5bd', '#3b82f6', '#ef4444', '#ec4899', '#10b981', '#f5f5f5'].map((color) => (
                      <button
                        key={color}
                        onClick={() => {
                          clickAudio?.();
                          setSelectedPaletteColor(color);
                        }}
                        style={{ backgroundColor: color }}
                        className={`w-9 h-9 rounded-full cursor-pointer transition transform hover:scale-110 ${
                          selectedPaletteColor === color ? 'ring-4 ring-amber-500 scale-105' : 'border border-gray-350'
                        }`}
                        title={color}
                      />
                    ))}
                  </div>

                  {/* Drawing Clickable Mosque Vector */}
                  <div className="flex justify-center">
                    <div className="rounded-2xl border bg-white dark:bg-neutral-950 p-6 w-full max-w-md shadow-inner relative flex flex-col items-center">
                      <svg viewBox="0 0 400 300" className="w-full h-[250px] stroke-neutral-800 stroke-2" style={{ fill: 'none' }}>
                        {/* Night Sky region */}
                        <rect
                          x="0" y="0" width="400" height="300"
                          style={{ fill: coloredParts.sky, cursor: 'pointer', stroke: '#111' }}
                          onClick={() => setColoredParts(prev => ({ ...prev, sky: selectedPaletteColor }))}
                        />

                        {/* Moon */}
                        <path
                          d="M 320,50 A 30,30 0 1,0 350,80 A 25,25 0 1,1 320,50 Z"
                          style={{ fill: coloredParts.moon, cursor: 'pointer', stroke: '#111' }}
                          onClick={() => setColoredParts(prev => ({ ...prev, moon: selectedPaletteColor }))}
                        />

                        {/* Dome */}
                        <path
                          d="M 150,220 C 150,150 250,150 250,220 Z"
                          style={{ fill: coloredParts.dome, cursor: 'pointer', stroke: '#111' }}
                          onClick={() => setColoredParts(prev => ({ ...prev, dome: selectedPaletteColor }))}
                        />

                        {/* Minaret */}
                        <rect
                          x="80" y="100" width="40" height="120"
                          style={{ fill: coloredParts.minaret, cursor: 'pointer', stroke: '#111' }}
                          onClick={() => setColoredParts(prev => ({ ...prev, minaret: selectedPaletteColor }))}
                        />
                        <polygon
                          points="80,100 100,60 120,100"
                          style={{ fill: coloredParts.minaret, cursor: 'pointer', stroke: '#111' }}
                          onClick={() => setColoredParts(prev => ({ ...prev, minaret: selectedPaletteColor }))}
                        />

                        {/* Ground */}
                        <rect
                          x="0" y="220" width="400" height="80"
                          style={{ fill: coloredParts.ground, cursor: 'pointer', stroke: '#111' }}
                          onClick={() => setColoredParts(prev => ({ ...prev, ground: selectedPaletteColor }))}
                        />
                      </svg>

                      <div className="mt-4 text-[10px] text-neutral-400 font-urdu text-center">
                        بچو! گنبد، مینار، زمین، چاند اور آسمان پر کلک کریں اور انہیں رنگین بنائیں!
                      </div>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* 6. DICTIONARY & REAL-TIME AI TRANSLATION */}
          {activeTab === 'dictionary' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850 flex flex-col md:flex-row justify-between items-start gap-4">
                <div className="md:ml-auto">
                  <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-2 justify-end">
                    <span>قرآنی الفاظ کی لغت اور ریئل ٹائم تفہیم</span>
                    <BookOpenCheck className="text-emerald-600" size={20} />
                  </h2>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-1">
                    مشکل ترین قرآنی الفاظ کے معانی، مادہ (Root Letters)، اور اوزان کی لغت سرچ انجن۔
                  </p>
                </div>
              </div>

              {/* Dict Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Left side Search & Dynamic Results */}
                <div className="md:col-span-2 space-y-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                    <input
                      type="text"
                      value={dictSearchText}
                      onChange={(e) => setDictSearchText(e.target.value)}
                      placeholder="قرآنی لفظ، مادہ یا اردو معنی سرچ کریں..."
                      className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs outline-none focus:border-emerald-500 font-urdu"
                    />
                  </div>

                  {/* Vocabulary search table */}
                  <div className="border border-neutral-150 dark:border-neutral-800 rounded-2xl overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-xs font-urdu text-right">
                        <thead className="bg-neutral-50 dark:bg-neutral-950 border-b text-neutral-700 dark:text-neutral-300">
                          <tr>
                            <th className="p-3">صنفِ گرامر</th>
                            <th className="p-3">انگلش معنی</th>
                            <th className="p-3">اردو معنی</th>
                            <th className="p-3">مادہ (Root)</th>
                            <th className="p-3">قرآنی لفظ</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredDictWords.length > 0 ? (
                            filteredDictWords.map((item, idx) => (
                              <tr key={idx} className="border-b hover:bg-neutral-50 dark:hover:bg-neutral-950 transition">
                                <td className="p-3 text-neutral-450 font-bold">{item.type}</td>
                                <td className="p-3 text-neutral-500">{item.english}</td>
                                <td className="p-3 font-bold text-emerald-800 dark:text-emerald-400">{item.urdu}</td>
                                <td className="p-3 text-amber-600 font-bold">{item.root}</td>
                                <td className="p-3 text-sm font-sans font-bold text-neutral-850 dark:text-neutral-100 select-all">{item.word}</td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={5} className="p-8 text-center text-neutral-400">
                                کوئی مماثل قرآنی لفظ نہیں ملا۔ آپ سائیڈ پینل سے لائیو اے آئی تحقیق استعمال کر سکتے ہیں!
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Right side Live AI word investigator (Gemini API Integration) */}
                <div className="rounded-2xl border border-amber-500/20 bg-amber-500/[0.01] p-5 space-y-4">
                  <div className="text-right border-b pb-2 space-y-1">
                    <span className="text-[9px] uppercase font-black bg-amber-500 text-white px-2 py-0.5 rounded-md inline-block">
                      مستند اے آئی انجن (Gemini Core)
                    </span>
                    <h3 className="font-black text-sm font-urdu text-neutral-800 dark:text-neutral-150">
                      لائیو قرآنی لفظ کی تحقیق
                    </h3>
                  </div>

                  <form onSubmit={handleDictAiSearch} className="space-y-3">
                    <input
                      type="text"
                      value={dictAiWord}
                      onChange={(e) => setDictAiWord(e.target.value)}
                      placeholder="کوئی بھی قرآنی لفظ لکھیں (جیسے: یتفکرون)"
                      className="w-full p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-sans focus:outline-none focus:border-amber-500"
                      required
                    />
                    <button
                      type="submit"
                      disabled={dictAiLoading}
                      className="w-full py-2 bg-amber-500 hover:bg-amber-600 disabled:bg-neutral-300 text-white font-black text-xs font-urdu rounded-xl cursor-pointer transition flex items-center justify-center gap-1.5"
                    >
                      {dictAiLoading ? (
                        <>
                          <RefreshCw className="animate-spin" size={13} />
                          تحقیق جاری ہے...
                        </>
                      ) : (
                        'اے آئی تحقیق حاصل کریں'
                      )}
                    </button>
                  </form>

                  {dictAiResult && (
                    <div className="p-4 rounded-xl bg-white dark:bg-neutral-950 border text-xs space-y-2 leading-relaxed">
                      {dictAiResult.error ? (
                        <div className="text-red-600 font-urdu text-center">{dictAiResult.error}</div>
                      ) : (
                        <div className="space-y-2">
                          <div className="flex justify-between border-b pb-1">
                            <span className="font-bold text-emerald-800 dark:text-emerald-400">{dictAiResult.urduMeaning}</span>
                            <span className="text-neutral-400">اردو ترجمہ:</span>
                          </div>
                          <div className="flex justify-between border-b pb-1">
                            <span className="font-bold text-neutral-600 dark:text-neutral-300">{dictAiResult.englishMeaning}</span>
                            <span className="text-neutral-400">English:</span>
                          </div>
                          <div className="flex justify-between border-b pb-1">
                            <span className="font-bold text-amber-600">{dictAiResult.rootLetters}</span>
                            <span className="text-neutral-400">مادہ (Root):</span>
                          </div>
                          <div className="flex justify-between border-b pb-1">
                            <span className="font-bold text-neutral-700 dark:text-neutral-200">{dictAiResult.grammarScale}</span>
                            <span className="text-neutral-400">صیغہ و وزن:</span>
                          </div>
                          <div className="text-right pt-2">
                            <span className="text-[10px] text-amber-700 bg-amber-500/5 px-2 py-0.5 rounded block mb-1">
                              قرآنی تذکرہ / سورۃ:
                            </span>
                            <p className="text-[11px] text-neutral-500 font-urdu">{dictAiResult.surahOccurrence}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* 7. URDU & ENGLISH 1 TO 100 COUNTING */}
          {activeTab === 'counting' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850 flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="flex flex-wrap gap-2">
                  {[
                    { id: '1-25', label: '1 تا 25' },
                    { id: '26-50', label: '26 تا 50' },
                    { id: '51-75', label: '51 تا 75' },
                    { id: '76-100', label: '76 تا 100' },
                    { id: 'all', label: 'تمام گنتی (1-100)' }
                  ].map((range) => (
                    <button
                      key={range.id}
                      onClick={() => {
                        clickAudio?.();
                        setCountingFilterRange(range.id as any);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs font-black font-urdu cursor-pointer transition ${
                        countingFilterRange === range.id
                          ? 'bg-emerald-600 text-white shadow-sm'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-350'
                      }`}
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
                <div className="md:ml-auto text-right">
                  <h2 className="text-xl font-bold font-urdu text-neutral-850 dark:text-neutral-100 flex items-center gap-1.5 justify-end">
                    <span>اردو اور انگلش 1 تا 100 گنتی (Counting)</span>
                    <RefreshCw className="text-emerald-600" size={20} />
                  </h2>
                </div>
              </div>

              {/* Number Card Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {countingList
                  .filter((item) => {
                    if (countingFilterRange === '1-25') return item.id <= 25;
                    if (countingFilterRange === '26-50') return item.id > 25 && item.id <= 50;
                    if (countingFilterRange === '51-75') return item.id > 50 && item.id <= 75;
                    if (countingFilterRange === '76-100') return item.id > 75;
                    return true;
                  })
                  .map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handlePlayNumber(item.id)}
                      className={`rounded-2xl border p-4 text-center cursor-pointer transition transform hover:scale-103 select-none flex flex-col justify-between ${
                        playingNumber === item.id
                          ? 'bg-emerald-600 border-emerald-600 text-white scale-103 shadow-lg'
                          : 'bg-white dark:bg-neutral-900 border-neutral-150 dark:border-neutral-800 hover:border-emerald-500/20'
                      }`}
                    >
                      <div className="flex justify-between items-center text-[10px] text-neutral-400">
                        <span className={playingNumber === item.id ? 'text-emerald-100' : ''}>ENG: {item.id}</span>
                        <span className={`font-black text-xs ${playingNumber === item.id ? 'text-white' : 'text-emerald-700'}`}>
                          URDU: {item.urduDigit}
                        </span>
                      </div>

                      <div className="my-3 space-y-1.5">
                        <div className={`text-xl font-black ${playingNumber === item.id ? 'text-white' : 'text-neutral-800 dark:text-white'}`}>
                          {item.urduDigit}
                        </div>
                        <div className={`text-xs font-black font-urdu ${playingNumber === item.id ? 'text-amber-200' : 'text-amber-600'}`}>
                          {item.urName}
                        </div>
                        <div className={`text-xs font-black border-t border-dashed border-neutral-200 dark:border-neutral-800 pt-1.5 ${playingNumber === item.id ? 'text-emerald-100' : 'text-emerald-600'}`}>
                          <span className="text-[9px] block opacity-85 text-right font-urdu">عربی:</span>
                          <span className="text-sm font-sans block select-all">{getArabicCounting(item.id).arName}</span>
                          <span className="text-[9px] block italic opacity-90">({getArabicCounting(item.id).arTrans})</span>
                        </div>
                      </div>

                      <div className="border-t pt-2 text-[10px] text-neutral-450 font-sans flex items-center justify-center gap-1">
                        <Volume2 size={11} />
                        {item.enName}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* 8. PERSONALITIES DATABASE */}
          {activeTab === 'personalities' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850">
                <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-2 justify-end">
                  <span>مشاہیرِ اسلام اور علمی شخصیات کا انسائیکلوپیڈیا</span>
                  <Award className="text-emerald-600" size={20} />
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-1">
                  انبیاءِ کرام، صحابہ عظام، اور مسلم محدثین کی تصدیق شدہ تاریخی سوانح حیات اور علمی کارنامے۔
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Profile Display Box */}
                <div className="md:col-span-2 space-y-6 p-6 rounded-2xl border border-neutral-150 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/20">
                  {personalitiesList.find(p => p.id === selectedPersonalityId) ? (
                    <div className="space-y-4">
                      {/* Top Header Card */}
                      <div className="border-b pb-4 flex justify-between items-start">
                        <span className="text-[10px] text-amber-700 bg-amber-500/10 px-2 py-0.5 rounded font-bold font-urdu">
                          {personalitiesList.find(p => p.id === selectedPersonalityId)?.era}
                        </span>
                        <div className="text-right">
                          <h3 className="text-lg font-black font-urdu text-emerald-800 dark:text-emerald-400">
                            {personalitiesList.find(p => p.id === selectedPersonalityId)?.name}
                          </h3>
                          <p className="text-xs text-neutral-400 font-urdu">
                            لقب مبارک: {personalitiesList.find(p => p.id === selectedPersonalityId)?.title}
                          </p>
                        </div>
                      </div>

                      {/* Bio */}
                      <div className="space-y-2">
                        <h4 className="font-black text-xs text-neutral-800 dark:text-neutral-200 font-urdu">مختصر تعارف و سوانح:</h4>
                        <p className="text-xs md:text-sm font-urdu text-neutral-650 dark:text-neutral-350 leading-loose select-all">
                          {personalitiesList.find(p => p.id === selectedPersonalityId)?.bio}
                        </p>
                      </div>

                      {/* Contribution */}
                      <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl space-y-2">
                        <h4 className="font-black text-xs text-emerald-800 dark:text-emerald-450 font-urdu">علمی خدمات و تاریخ ساز کارنامے:</h4>
                        <p className="text-xs text-neutral-700 dark:text-neutral-350 font-urdu leading-relaxed">
                          {personalitiesList.find(p => p.id === selectedPersonalityId)?.contribution}
                        </p>
                      </div>
                    </div>
                  ) : (
                    <div className="text-center text-xs text-neutral-400 py-12 font-urdu">
                      براہِ کرم فہرست سے کسی شخصیت کا انتخاب کریں۔
                    </div>
                  )}
                </div>

                {/* Index of Personalities */}
                <div className="space-y-2">
                  <h3 className="font-bold text-xs text-neutral-800 dark:text-neutral-100 font-urdu border-b pb-2">
                    شخصیات انڈیکس
                  </h3>
                  <div className="flex flex-col gap-2">
                    {personalitiesList.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          clickAudio?.();
                          setSelectedPersonalityId(p.id);
                        }}
                        className={`p-3 rounded-xl text-right transition cursor-pointer font-urdu text-xs font-bold border ${
                          selectedPersonalityId === p.id
                            ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                            : 'bg-white dark:bg-neutral-900 border-neutral-150 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100'
                        }`}
                      >
                        🌟 {p.name}
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 9. PRAYER & MESSAGE WALL */}
          {activeTab === 'prayer-wall' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850">
                <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-2 justify-end">
                  <span>صارفین کا دعا گاہ اور تہنیتی پیغامات بورڈ</span>
                  <Heart className="text-red-500" size={20} />
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-1">
                  ایک دوسرے کے حق میں دعائے خیر کریں اور دلکش دعائیہ پیغامات لکھ کر 'آمین' کے بٹن پر کلک کریں۔
                </p>
              </div>

              {/* Input Message Form */}
              <div className="rounded-2xl border border-neutral-150 dark:border-neutral-850 p-5 bg-neutral-50/50 dark:bg-neutral-950/25 space-y-4 max-w-2xl mx-auto">
                <h3 className="font-black text-sm font-urdu text-neutral-800 dark:text-neutral-150">
                  اپنی دعا یا نیک خواہشات کا پیغام چھوڑیں
                </h3>

                <form onSubmit={handleAddDua} className="space-y-3">
                  <input
                    type="text"
                    value={newDuaName}
                    onChange={(e) => setNewDuaName(e.target.value)}
                    placeholder="اپنا نام (جیسے: حافظ عبدالرحمٰن ملتان)"
                    className="w-full p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu focus:outline-none focus:border-red-500"
                    required
                  />
                  <textarea
                    value={newDuaText}
                    onChange={(e) => setNewDuaText(e.target.value)}
                    placeholder="اپنی پیاری دعا یا تحریری پیغام اردو میں لکھیں (جیسے: یا اللہ! سب کو تندرستی عطا فرما۔)"
                    className="w-full p-3 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu focus:outline-none focus:border-red-500"
                    rows={2}
                    required
                  />
                  <button
                    type="submit"
                    className="w-full py-2 bg-red-500 hover:bg-red-600 text-white font-black text-xs font-urdu rounded-xl cursor-pointer transition"
                  >
                    دعا گاہ وال پر پوسٹ کریں
                  </button>
                </form>
              </div>

              {/* Masonry / Grid of Duas */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {userDuas.map((d) => (
                  <div
                    key={d.id}
                    className="p-5 rounded-2xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 shadow-sm relative flex flex-col justify-between overflow-hidden"
                  >
                    {isAdmin && (
                      <button
                        onClick={() => handleDeleteDua(d.id)}
                        className="absolute left-2 top-2 p-1 rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition"
                      >
                        <Trash2 size={12} />
                      </button>
                    )}

                    <div className="space-y-3 pb-4">
                      <div className="flex justify-end items-center gap-1.5">
                        <span className="text-[11px] font-black font-urdu text-neutral-850 dark:text-neutral-200">
                          {d.name}
                        </span>
                        <div className="w-2 h-2 rounded-full bg-red-400" />
                      </div>
                      
                      <p className="text-xs font-urdu text-neutral-700 dark:text-neutral-300 leading-relaxed text-right italic">
                        "{d.text}"
                      </p>
                    </div>

                    {/* Ameen Interactive Button */}
                    <div className="border-t pt-3 flex justify-between items-center">
                      <span className="text-[10px] text-neutral-400 font-bold">
                        {d.ameenCount} بار آمین کہا گیا
                      </span>
                      
                      <button
                        onClick={() => handleIncrementAmeen(d.id)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[10px] font-black font-urdu cursor-pointer transition ${
                          ameenAnimatedId === d.id
                            ? 'bg-red-500 text-white animate-ping'
                            : 'bg-red-500/10 text-red-600 dark:text-red-400 hover:bg-red-500 hover:text-white'
                        }`}
                      >
                        <Heart size={11} fill={d.ameenCount > 0 ? 'currentColor' : 'none'} />
                        آمین (Ameen)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 10. CONTESTS & WEEKLY CHALLENGES */}
          {activeTab === 'contests' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850">
                <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-2 justify-end">
                  <span>ہفتہ وار قرآنی مقابلہ جات اور علمی چیلنجز</span>
                  <Trophy className="text-amber-500" size={20} />
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-1">
                  انعامی مقابلوں میں حصہ لیں، درست جواب دے کر ٹاپ تھری بچوں میں پوزیشن اور اعزازی کارڈ حاصل کریں۔
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Left side active contest with countdown */}
                <div className="md:col-span-2 space-y-4">
                  
                  {/* Countdown Timer Widget */}
                  <div className="p-4 rounded-xl bg-gradient-to-l from-amber-500 to-amber-600 text-white flex justify-between items-center">
                    <span className="text-xs font-black bg-white/20 px-3 py-1 rounded-full animate-pulse">
                      {timeRemaining}
                    </span>
                    <span className="font-bold text-xs font-urdu">نتائج کے اعلان کا کاؤنٹ ڈاؤن:</span>
                  </div>

                  {/* Active Question Box */}
                  <div className="p-6 rounded-2xl border-2 border-dashed border-amber-500/20 bg-amber-500/[0.01] space-y-4">
                    <div className="flex justify-between items-center border-b pb-2">
                      <span className="text-[10px] text-amber-700 bg-amber-500/15 px-2 py-0.5 rounded font-black font-urdu">
                        انعام: {activeChallenge.prize}
                      </span>
                      <h3 className="font-black text-sm font-urdu text-amber-800 dark:text-amber-400">
                        موجودہ ہفتہ وار علمی چیلنج
                      </h3>
                    </div>

                    <p className="text-sm md:text-base font-bold font-urdu text-neutral-800 dark:text-neutral-100 leading-relaxed leading-normal">
                      سوال: {activeChallenge.question}
                    </p>

                    {/* Answer Form */}
                    <form onSubmit={handleContestSubmit} className="space-y-3 border-t pt-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <input
                          type="text"
                          value={userContestName}
                          onChange={(e) => setUserContestName(e.target.value)}
                          placeholder="اپنا نام اور شہر (جیسے: محمد انس ملتان)"
                          className="p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                          required
                        />
                        <input
                          type="text"
                          value={userContestAnswer}
                          onChange={(e) => setUserContestAnswer(e.target.value)}
                          placeholder="اپنا درست جواب یہاں لکھیں..."
                          className="p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                          required
                        />
                      </div>
                      <button
                        type="submit"
                        className="w-full py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-black text-xs font-urdu cursor-pointer transition"
                      >
                        اپنا جواب سبمٹ کریں (Submit Answer)
                      </button>
                    </form>

                    {submittedAnswerSuccess && (
                      <div className="text-center text-xs font-bold text-emerald-600 font-urdu animate-bounce">
                        ✓ شکریہ! آپ کا جواب اکیڈمی ریکارڈ میں درج کر لیا گیا ہے۔ نتائج جلد اناؤنس ہوں گے۔
                      </div>
                    )}
                  </div>

                  {/* Submitted answers list (Admin can view and grade!) */}
                  {isAdmin && (
                    <div className="border rounded-2xl p-4 bg-neutral-50/50 dark:bg-neutral-950/20 space-y-3">
                      <h3 className="font-bold text-xs font-urdu border-b pb-1">
                        وصول شدہ جوابات کی فہرست (صرف ایڈمن منظر)
                      </h3>
                      {contestAnswers.length > 0 ? (
                        <div className="space-y-2">
                          {contestAnswers.map((ans, idx) => (
                            <div key={idx} className="p-2 bg-white dark:bg-neutral-900 rounded-lg text-xs flex justify-between items-center">
                              <span className="font-bold text-emerald-600">{ans.answer}</span>
                              <span className="font-urdu text-neutral-750">{ans.user}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="text-xs text-neutral-400 font-urdu text-center py-4">ابھی تک کسی طالب علم نے جواب سبمٹ نہیں کیا۔</div>
                      )}
                    </div>
                  )}

                </div>

                {/* Right side Stylized TOP 3 Winners Card with animated trophies */}
                <div className="space-y-4">
                  <h3 className="font-black text-sm text-neutral-800 dark:text-neutral-150 font-urdu border-b pb-2">
                    گزشتہ چیلنج کے ہیرو (Top 3 Heroes)
                  </h3>

                  <div className="space-y-3">
                    {topWinners.map((w, idx) => (
                      <div
                        key={idx}
                        style={{ transform: `scale(${w.scale})` }}
                        className="rounded-2xl border p-4 bg-white dark:bg-neutral-900 shadow-md hover:shadow-lg transition flex items-center justify-between border-neutral-150 dark:border-neutral-850"
                      >
                        {/* Animated Trophy Indicator */}
                        <div className="flex items-center gap-1">
                          <Trophy
                            className="animate-bounce"
                            style={{ color: w.trophyColor, animationDelay: `${idx * 0.25}s` }}
                            size={20}
                          />
                        </div>

                        <div className="text-right">
                          <h4 className="font-black text-xs text-neutral-850 dark:text-neutral-100 font-urdu">
                            {w.name}
                          </h4>
                          <p className="text-[10px] text-amber-600 font-bold font-urdu">
                            {w.score} ({w.city})
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Admin area: Post new challenge */}
                  {isAdmin && (
                    <div className="rounded-2xl border border-dashed border-emerald-500/20 p-4 bg-emerald-500/[0.01] space-y-3">
                      <h4 className="font-black text-xs text-emerald-800 font-urdu border-b pb-1">ایڈمن: نیا چیلنج شائع کریں</h4>
                      
                      <form onSubmit={handleUpdateChallenge} className="space-y-2">
                        <input
                          type="text"
                          value={newChallengeText}
                          onChange={(e) => setNewChallengeText(e.target.value)}
                          placeholder="سوال لکھیں..."
                          className="w-full p-2 text-xs rounded-lg border bg-white dark:bg-neutral-900 text-right font-urdu"
                          required
                        />
                        <input
                          type="text"
                          value={newChallengePrize}
                          onChange={(e) => setNewChallengePrize(e.target.value)}
                          placeholder="تجویز کردہ انعام (جیسے: دستخط شدہ کتاب)"
                          className="w-full p-2 text-xs rounded-lg border bg-white dark:bg-neutral-900 text-right font-urdu"
                          required
                        />
                        <button
                          type="submit"
                          className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-[10px] font-urdu rounded-lg cursor-pointer"
                        >
                          شائع کریں اور ٹائمر ری سیٹ کریں
                        </button>
                      </form>
                    </div>
                  )}

                </div>

              </div>
            </div>
          )}

          {/* 11. SOCIAL SHAREABLE GRAPHIC CARDS */}
          {activeTab === 'cards' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850">
                <h2 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100 flex items-center gap-2 justify-end">
                  <span>رنگین قرآن و حدیث کارڈز میکر</span>
                  <Share2 className="text-emerald-600" size={20} />
                </h2>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-1">
                  منتخب آیات و احادیث مبارکہ کو شاندار اور دلکش سوشل میڈیا کارڈز میں تبدیل کر کے ڈاؤن لوڈ یا شیئر کریں۔
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Left Card Visualizer Board */}
                <div className="md:col-span-2 space-y-4">
                  
                  {/* Styling Controls */}
                  <div className="flex flex-wrap justify-end gap-3 bg-neutral-100 dark:bg-neutral-950 p-3 rounded-xl border">
                    
                    {/* Font Size control */}
                    <div className="flex items-center gap-1.5">
                      <input
                        type="range" min="14" max="28" value={cardFontSize}
                        onChange={(e) => setCardFontSize(Number(e.target.value))}
                        className="w-24 cursor-pointer"
                      />
                      <span className="text-[10px] font-urdu text-neutral-400">فونٹ سائز</span>
                    </div>

                    {/* Toggle displays */}
                    <button
                      onClick={() => setCardShowTranslation(!cardShowTranslation)}
                      className={`px-3 py-1 rounded-md text-[10px] font-black font-urdu cursor-pointer border ${
                        cardShowTranslation ? 'bg-emerald-600 text-white' : 'bg-white text-neutral-600'
                      }`}
                    >
                      ترجمہ: {cardShowTranslation ? 'آن' : 'آف'}
                    </button>

                    <button
                      onClick={() => setCardShowReference(!cardShowReference)}
                      className={`px-3 py-1 rounded-md text-[10px] font-black font-urdu cursor-pointer border ${
                        cardShowReference ? 'bg-emerald-600 text-white' : 'bg-white text-neutral-600'
                      }`}
                    >
                      حوالہ: {cardShowReference ? 'آن' : 'آف'}
                    </button>

                    {/* Background choice */}
                    <select
                      value={cardBackground}
                      onChange={(e) => setCardBackground(e.target.value)}
                      className="p-1 text-[10px] rounded border font-urdu text-neutral-800 bg-white"
                    >
                      <option value="emerald-grad">زمرد ہریالی (Emerald Gradient)</option>
                      <option value="gold-sand">صحرائی ریت (Golden Sand)</option>
                      <option value="night-sky">تاروں بھری رات (Midnight Blue)</option>
                      <option value="vintage">قدیم رقعہ (Vintage Parchment)</option>
                      <option value="rose-tint">سرخ گلاب (Rose Tint)</option>
                    </select>
                  </div>

                  {/* Active Graphic Card Container (Double Border, Amiri Quranic Text!) */}
                  <div
                    id="shareable-graphic-card"
                    className={`rounded-2xl p-8 text-center space-y-6 relative overflow-hidden transition-all shadow-xl border-8 ${
                      cardBackground === 'emerald-grad' ? 'bg-gradient-to-br from-emerald-800 to-teal-950 text-white border-emerald-600' :
                      cardBackground === 'gold-sand' ? 'bg-gradient-to-br from-amber-100 to-yellow-200 text-amber-950 border-amber-400' :
                      cardBackground === 'night-sky' ? 'bg-gradient-to-br from-slate-900 to-indigo-950 text-slate-100 border-indigo-550' :
                      cardBackground === 'vintage' ? 'bg-[#fcf7ee] text-neutral-800 border-[#d4af37]' :
                      'bg-gradient-to-br from-rose-50 to-pink-100 text-rose-950 border-rose-450'
                    }`}
                  >
                    <div className="absolute right-0 bottom-0 top-0 left-0 border-2 border-dashed border-opacity-20 pointer-events-none margin-2" />
                    
                    <div className="space-y-4">
                      <div className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-md inline-block ${
                        cardBackground === 'emerald-grad' || cardBackground === 'night-sky' ? 'bg-white/10 text-white' : 'bg-black/5 text-neutral-750'
                      }`}>
                        {selectedCardTemplate.type === 'verse' ? 'آیتِ مبارکہ (Quranic Verse)' : 'حدیثِ مبارکہ (Blessed Hadith)'}
                      </div>

                      <h3
                        style={{ fontSize: `${cardFontSize}px` }}
                        className="font-black leading-relaxed select-all font-sans py-4"
                      >
                        {selectedCardTemplate.text}
                      </h3>

                      {cardShowTranslation && (
                        <p className="text-sm md:text-base font-bold font-urdu leading-loose max-w-xl mx-auto italic">
                          ترجمہ: {selectedCardTemplate.translation}
                        </p>
                      )}

                      {cardShowReference && (
                        <div className="pt-4 border-t border-dashed border-opacity-25 border-current text-[11px] font-bold">
                          حوالہ: {selectedCardTemplate.reference}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Save/Copy Buttons */}
                  <div className="flex justify-center gap-2">
                    <button
                      onClick={handleCopyCard}
                      className="px-5 py-2 rounded-xl text-xs font-black text-white bg-emerald-600 hover:bg-emerald-700 transition cursor-pointer font-urdu flex items-center gap-1.5"
                    >
                      {copiedCardId ? (
                        <>
                          <Check size={14} />
                          لنک کاپی ہو گیا!
                        </>
                      ) : (
                        <>
                          <Share2 size={14} />
                          کاپی متن (For WhatsApp)
                        </>
                      )}
                    </button>
                  </div>

                </div>

                {/* Right Selector List */}
                <div className="space-y-3">
                  <h3 className="font-bold text-xs text-neutral-800 dark:text-neutral-100 font-urdu border-b pb-2">
                    50 قرآن و حدیث کارڈز ٹیمپلیٹس
                  </h3>

                  <div className="flex flex-col gap-2 max-h-[400px] overflow-y-auto pr-1">
                    {preloadedCards.map((card) => (
                      <button
                        key={card.id}
                        onClick={() => {
                          clickAudio?.();
                          setSelectedCardTemplate(card);
                        }}
                        className={`p-2.5 rounded-xl text-right transition cursor-pointer font-urdu text-xs font-bold border flex flex-col gap-1 ${
                          selectedCardTemplate.id === card.id
                            ? 'bg-emerald-600 border-emerald-600 text-white shadow-sm'
                            : 'bg-white dark:bg-neutral-900 border-neutral-150 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100'
                        }`}
                      >
                        <span className="text-[10px] text-amber-500">
                          {card.type === 'verse' ? 'آیتِ مبارکہ' : 'حدیثِ مبارکہ'}
                        </span>
                        <span className="line-clamp-1">{card.text}</span>
                      </button>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* 12. TEACHERS LESSON PLANNER & SYLLABUS SCHEDULER */}
          {activeTab === 'planner' && (
            <div className="space-y-6 text-right">
              <div className="pb-4 border-b border-neutral-100 dark:border-neutral-850 flex flex-col md:flex-row justify-between items-center gap-4">
                <button
                  onClick={handlePrintSyllabus}
                  className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black font-urdu cursor-pointer flex items-center gap-1.5"
                >
                  <Printer size={14} />
                  نصاب کاپی پرنٹ (Print Syllabus)
                </button>
                <div className="md:ml-auto text-right">
                  <h2 className="text-xl font-bold font-urdu text-neutral-850 dark:text-neutral-100 flex items-center gap-1.5 justify-end">
                    <span>اساتذہ لیسن پلانر اور نصاب شیڈولر</span>
                    <CheckSquare className="text-emerald-600" size={20} />
                  </h2>
                </div>
              </div>

              {/* Form to Plan Lesson */}
              <div className="rounded-2xl border border-neutral-150 dark:border-neutral-850 p-5 bg-neutral-50/50 dark:bg-neutral-950/25 space-y-4 max-w-3xl mx-auto">
                <h3 className="font-black text-sm font-urdu text-neutral-800 dark:text-neutral-150">
                  نیا ہفتہ وار یا ماہانہ نصاب پلان درج کریں
                </h3>

                <form onSubmit={handleAddSyllabusPlan} className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={planClass}
                    onChange={(e) => setPlanClass(e.target.value)}
                    placeholder="جماعت (جیسے: کلاس ہشتم / حفظ)"
                    className="p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                    required
                  />
                  <input
                    type="text"
                    value={planSubject}
                    onChange={(e) => setPlanSubject(e.target.value)}
                    placeholder="مضمون (جیسے: تجوید / عربی)"
                    className="p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                    required
                  />
                  <input
                    type="text"
                    value={planWeek}
                    onChange={(e) => setPlanWeek(e.target.value)}
                    placeholder="ہفتہ نمبر (جیسے: ہفتہ 3)"
                    className="p-2.5 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu"
                    required
                  />
                  <textarea
                    value={planTopics}
                    onChange={(e) => setPlanTopics(e.target.value)}
                    placeholder="مجوزہ نصابی عنوانات و تدریسی سرگرمی تفصیل..."
                    className="sm:col-span-3 p-3 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu focus:outline-none focus:border-emerald-500"
                    rows={2}
                    required
                  />
                  <textarea
                    value={planGoals}
                    onChange={(e) => setPlanGoals(e.target.value)}
                    placeholder="تعلیمی مقاصد و ٹارگٹس..."
                    className="sm:col-span-3 p-3 text-xs rounded-xl border bg-white dark:bg-neutral-900 text-right font-urdu focus:outline-none focus:border-emerald-500"
                    rows={2}
                  />
                  <button
                    type="submit"
                    className="sm:col-span-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs font-urdu rounded-xl cursor-pointer transition"
                  >
                    منصوبہ بندی محفوظ کریں (Save Plan)
                  </button>
                </form>
              </div>

              {/* Saved planners table */}
              <div className="space-y-4">
                <h3 className="font-black text-xs text-neutral-800 dark:text-neutral-100 font-urdu border-b pb-2">
                  محفوظ شدہ تعلیمی منصوبہ بندیوں کی فہرست (Syllabus List)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {curriculumPlans.map((plan) => (
                    <div
                      key={plan.id}
                      className="p-5 rounded-2xl border bg-white dark:bg-neutral-900 relative text-right space-y-3"
                    >
                      <button
                        onClick={() => handleDeleteSyllabusPlan(plan.id)}
                        className="absolute left-3 top-3 p-1 rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition"
                      >
                        <Trash2 size={13} />
                      </button>

                      <div className="flex justify-between items-center pl-6">
                        <span className="text-[10px] text-amber-600 font-bold bg-amber-500/5 px-2 py-0.5 rounded-md">
                          {plan.weekNo}
                        </span>
                        <h4 className="font-black text-xs text-emerald-800 dark:text-emerald-400 font-urdu">
                          کلاس: {plan.className} - مضمون: {plan.subject}
                        </h4>
                      </div>

                      <div className="space-y-1 text-xs">
                        <span className="font-bold text-neutral-400">مجوزہ عنوانات:</span>
                        <p className="font-urdu text-neutral-700 dark:text-neutral-300 leading-relaxed select-all">
                          {plan.topics}
                        </p>
                      </div>

                      <div className="space-y-1 text-xs">
                        <span className="font-bold text-neutral-450">تعلیمی مقاصد:</span>
                        <p className="font-urdu text-neutral-600 dark:text-neutral-450 text-[11px] italic">
                          {plan.goals}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </motion.div>
      </AnimatePresence>

      {/* Custom Advertisements Showcase */}
      <CustomAdsShowcase />
    </div>
  );
};
