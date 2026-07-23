import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { initialQuranicTarkeeb } from '../data/quranicTarkeebData';
import { QuranicDifficultTarkeeb } from '../types';
import { 
  Search, BookOpen, Sparkles, Copy, Check, Bookmark, BookmarkCheck,
  Plus, RotateCcw, Share2, HelpCircle, List, Heart, Filter, 
  ArrowUpDown, ExternalLink, FileText, Trash2, Edit2, Volume2, Award, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdBlock } from './AdBlock';

export const QuranicTaraqeeb: React.FC = () => {
  const { user, soundEnabled, clickAudio, chimeAudio } = useApp();
  
  // Local Database with persistence support
  const [taraqeeb, setTaraqeeb] = useState<QuranicDifficultTarkeeb[]>(() => {
    const saved = localStorage.getItem('nasfi_quranic_taraqeeb');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialQuranicTarkeeb;
      }
    }
    return initialQuranicTarkeeb;
  });

  // Save to localStorage whenever taraqeeb database changes
  useEffect(() => {
    localStorage.setItem('nasfi_quranic_taraqeeb', JSON.stringify(taraqeeb));
  }, [taraqeeb]);

  // Sync state with localStorage on mount and focus
  useEffect(() => {
    const handleSync = () => {
      const saved = localStorage.getItem('nasfi_quranic_taraqeeb');
      if (saved) {
        try {
          setTaraqeeb(JSON.parse(saved));
        } catch (e) {}
      }
    };
    window.addEventListener('focus', handleSync);
    handleSync();
    return () => window.removeEventListener('focus', handleSync);
  }, []);

  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [sortField, setSortField] = useState<keyof QuranicDifficultTarkeeb>('id');
  const [sortAsc, setSortAsc] = useState(true);

  // Expanded card/phrase tracking (word-by-word visual clicker)
  const [expandedPhraseId, setExpandedPhraseId] = useState<string | null>(null);
  const [hoveredWordIndex, setHoveredWordIndex] = useState<{phraseId: string, wordIdx: number} | null>(null);

  // Admin form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingTarkeeb, setEditingTarkeeb] = useState<QuranicDifficultTarkeeb | null>(null);
  const [formPhrase, setFormPhrase] = useState('');
  const [formSurah, setFormSurah] = useState('');
  const [formTranslation, setFormTranslation] = useState('');
  const [formWordByWordStr, setFormWordByWordStr] = useState(''); // comma-separated or custom format
  const [formFinalComposition, setFormFinalComposition] = useState('');
  const [formPoints, setFormPoints] = useState('');
  const [formCategory, setFormCategory] = useState<QuranicDifficultTarkeeb['category']>('شرط و جزاء');

  // Bookmarks local state
  const [savedBookmarks, setSavedBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('nasfi_taraqeeb_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nasfi_taraqeeb_bookmarks', JSON.stringify(savedBookmarks));
  }, [savedBookmarks]);

  // Quiz Mode states
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<{
    tarkeebObj: QuranicDifficultTarkeeb;
    questionText: string;
    options: string[];
    correctIndex: number;
    userAnswer: number | null;
  } | null>(null);

  // Tarkeeb of the Day
  const tarkeebOfTheDay = useMemo(() => {
    const today = new Date();
    const index = (today.getFullYear() * 31 + today.getMonth() * 12 + today.getDate()) % taraqeeb.length;
    return taraqeeb[index] || taraqeeb[0];
  }, [taraqeeb]);

  // Filter and Sort taraqeeb
  const filteredTaraqeeb = useMemo(() => {
    return taraqeeb.filter((item) => {
      // Search matches
      const query = searchQuery.trim().toLowerCase();
      const matchSearch = !query || 
        item.phrase.toLowerCase().includes(query) ||
        item.translation.toLowerCase().includes(query) ||
        item.finalComposition.toLowerCase().includes(query) ||
        item.grammaticalPoints.toLowerCase().includes(query) ||
        item.surahVerse.toLowerCase().includes(query);

      // Category matches
      const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;

      // Bookmarks match
      const matchBookmarks = !showBookmarksOnly || savedBookmarks.includes(item.id);

      return matchSearch && matchCategory && matchBookmarks;
    }).sort((a, b) => {
      const valA = String(a[sortField] || '');
      const valB = String(b[sortField] || '');
      return sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });
  }, [taraqeeb, searchQuery, selectedCategory, showBookmarksOnly, savedBookmarks, sortField, sortAsc]);

  // Toggle Bookmark
  const toggleBookmark = (id: string) => {
    clickAudio();
    if (savedBookmarks.includes(id)) {
      setSavedBookmarks(savedBookmarks.filter(bId => bId !== id));
    } else {
      setSavedBookmarks([...savedBookmarks, id]);
    }
  };

  // Copy to clipboard
  const handleCopy = (item: QuranicDifficultTarkeeb) => {
    clickAudio();
    const wordByWordText = item.wordByWordParse.map(p => `${p.word} (${p.role})`).join(" | ");
    const text = `قرآنی مشکل ترکیب:\nآیت: ${item.phrase}\nسورۃ و آیت: ${item.surahVerse}\nترجمہ: ${item.translation}\nمفردات ترکیب: ${wordByWordText}\nخلاصہ ترکیب نحوی: ${item.finalComposition}\nاہم نحوی نکات: ${item.grammaticalPoints}\n(منجانب: نفیس اکیڈمی)`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Sort handler
  const handleSort = (field: keyof QuranicDifficultTarkeeb) => {
    clickAudio();
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  // Start Quiz
  const startQuiz = () => {
    clickAudio();
    setIsQuizMode(true);
    setQuizScore(0);
    setQuizTotal(0);
    generateQuizQuestion();
  };

  // Generate Quiz Question
  const generateQuizQuestion = () => {
    if (taraqeeb.length < 3) return;
    
    // Pick random target tarkeeb
    const targetIndex = Math.floor(Math.random() * taraqeeb.length);
    const target = taraqeeb[targetIndex];

    // Pick a random word from the sentence for a word-level parse test
    const wordIdx = Math.floor(Math.random() * target.wordByWordParse.length);
    const targetWordObj = target.wordByWordParse[wordIdx];

    const questionText = `آیت مبارکہ "${target.phrase}" میں لفظ "${targetWordObj.word}" کا نحوی کردار (Grammatical Role) کیا ہے؟`;
    const correctAnswer = targetWordObj.role;

    // Generate incorrect options
    const optionsSet = new Set<string>();
    optionsSet.add(correctAnswer);

    while (optionsSet.size < 4) {
      const randTarkeeb = taraqeeb[Math.floor(Math.random() * taraqeeb.length)];
      const randWordIdx = Math.floor(Math.random() * randTarkeeb.wordByWordParse.length);
      const optVal = randTarkeeb.wordByWordParse[randWordIdx]?.role;
      if (optVal) optionsSet.add(optVal);
    }

    const optionsArray = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    const correctIdx = optionsArray.indexOf(correctAnswer);

    setCurrentQuestion({
      tarkeebObj: target,
      questionText,
      options: optionsArray,
      correctIndex: correctIdx,
      userAnswer: null
    });
  };

  // Submit Quiz Answer
  const submitAnswer = (idx: number) => {
    if (!currentQuestion || currentQuestion.userAnswer !== null) return;

    const isCorrect = idx === currentQuestion.correctIndex;
    if (isCorrect) {
      chimeAudio();
      setQuizScore(prev => prev + 1);
    } else {
      clickAudio();
    }
    setQuizTotal(prev => prev + 1);

    setCurrentQuestion(prev => prev ? { ...prev, userAnswer: idx } : null);
  };

  // CRUD Operations
  const handleOpenAdd = () => {
    clickAudio();
    setEditingTarkeeb(null);
    setFormPhrase('');
    setFormSurah('');
    setFormTranslation('');
    setFormWordByWordStr('');
    setFormFinalComposition('');
    setFormPoints('');
    setFormCategory('شرط و جزاء');
    setShowAddModal(true);
  };

  const handleOpenEdit = (item: QuranicDifficultTarkeeb, e: React.MouseEvent) => {
    e.stopPropagation();
    clickAudio();
    setEditingTarkeeb(item);
    setFormPhrase(item.phrase);
    setFormSurah(item.surahVerse);
    setFormTranslation(item.translation);
    
    // Convert array back to easy-to-edit string format: word:role, word:role
    const wByWStr = item.wordByWordParse.map(p => `${p.word}:${p.role}`).join("\n");
    setFormWordByWordStr(wByWStr);
    
    setFormFinalComposition(item.finalComposition);
    setFormPoints(item.grammaticalPoints);
    setFormCategory(item.category);
    setShowAddModal(true);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    clickAudio();
    if (window.confirm('کیا آپ اس نحوی ترکیب کو حذف کرنا چاہتے ہیں؟')) {
      setTaraqeeb(taraqeeb.filter(item => item.id !== id));
    }
  };

  const handleSaveTarkeeb = (e: React.FormEvent) => {
    e.preventDefault();
    clickAudio();

    if (!formPhrase || !formTranslation || !formFinalComposition) {
      alert('براہ کرم تمام لازمی فیلڈز پُر کریں!');
      return;
    }

    // Parse the word-by-word input
    const parsedWordByWord: { word: string; role: string }[] = [];
    if (formWordByWordStr) {
      const lines = formWordByWordStr.split("\n");
      lines.forEach(line => {
        const parts = line.split(":");
        if (parts.length >= 2) {
          parsedWordByWord.push({
            word: parts[0].trim(),
            role: parts.slice(1).join(":").trim()
          });
        }
      });
    }

    if (parsedWordByWord.length === 0) {
      // Fallback: split by space and assign dummy role
      const words = formPhrase.split(" ");
      words.forEach(w => {
        parsedWordByWord.push({ word: w, role: 'تعینِ نحوی ہونا باقی ہے' });
      });
    }

    if (editingTarkeeb) {
      // Edit mode
      setTaraqeeb(taraqeeb.map(item => item.id === editingTarkeeb.id ? {
        ...item,
        phrase: formPhrase,
        surahVerse: formSurah || 'نامعلوم',
        translation: formTranslation,
        wordByWordParse: parsedWordByWord,
        finalComposition: formFinalComposition,
        grammaticalPoints: formPoints || 'عام نحوی نکات',
        category: formCategory
      } : item));
    } else {
      // Create mode
      const newItem: QuranicDifficultTarkeeb = {
        id: (taraqeeb.length + 1).toString(),
        phrase: formPhrase,
        surahVerse: formSurah || 'نامعلوم',
        translation: formTranslation,
        wordByWordParse: parsedWordByWord,
        finalComposition: formFinalComposition,
        grammaticalPoints: formPoints || 'عام نحوی نکات',
        category: formCategory
      };
      setTaraqeeb([newItem, ...taraqeeb]);
    }

    setShowAddModal(false);
  };

  // Export to CSV Function
  const exportToCSV = () => {
    clickAudio();
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "نمبر,آیت مبارکہ,سورۃ و آیت,ترجمہ,مفردات نحوی پوزیشن,خلاصہ ترکیبِ نحوی,اہم نحوی نکات\n";
    
    taraqeeb.forEach((item, index) => {
      const wByWStr = item.wordByWordParse.map(p => `${p.word}(${p.role})`).join(" | ");
      const row = [
        index + 1,
        `"${item.phrase.replace(/"/g, '""')}"`,
        `"${item.surahVerse.replace(/"/g, '""')}"`,
        `"${item.translation.replace(/"/g, '""')}"`,
        `"${wByWStr.replace(/"/g, '""')}"`,
        `"${item.finalComposition.replace(/"/g, '""')}"`,
        `"${item.grammaticalPoints.replace(/"/g, '""')}"`
      ].join(",");
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Nasfi_Academy_1000_Quranic_Tarkeeb.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Banner */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-teal-800 to-indigo-950 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-700/50 text-xs text-teal-300 font-bold">
              <Sparkles size={12} />
              <span>علم النحو اور علم الاعراب ایڈوانس لرننگ</span>
            </div>
            <h1 className="text-3xl font-black font-urdu text-teal-100 leading-tight">
              ایک ہزار قرآنی مشکل تراکیب (1000 Quranic Syntaxes)
            </h1>
            <p className="text-sm font-urdu leading-relaxed text-teal-200/90">
              قرآن مجید کی مشکل ترین اور لطیف ترین تراکیبِ نحوی کا تصویری اور لفظ بہ لفظ آسان خلاصہ۔ مبتدا، خبر، مفعول مطلق، بدل اور حال کے قواعد کا عملی اجراء۔
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col lg:flex-row gap-3">
            <button
              onClick={startQuiz}
              className="px-5 py-2.5 rounded-2xl bg-white text-teal-900 font-bold text-xs font-urdu shadow-lg shadow-black/10 hover:bg-teal-50 active:scale-95 transition flex items-center justify-center gap-2"
            >
              <Award size={15} />
              <span>ترکیب و اعراب کوئز کھیلیں</span>
            </button>

            {user?.role === 'admin' && (
              <button
                onClick={handleOpenAdd}
                className="px-5 py-2.5 rounded-2xl bg-teal-600 text-white font-bold text-xs font-urdu hover:bg-teal-500 active:scale-95 transition flex items-center justify-center gap-2 border border-teal-400/20"
              >
                <Plus size={15} />
                <span>نئی ترکیب شامل کریں</span>
              </button>
            )}

            <button
              onClick={exportToCSV}
              className="px-4 py-2.5 rounded-2xl bg-teal-700/50 text-teal-200 font-bold text-xs font-urdu hover:bg-teal-700 active:scale-95 transition flex items-center justify-center gap-2"
            >
              <Download size={15} />
              <span>CSV ڈاؤن لوڈ کریں</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quiz Challenge mode */}
      <AnimatePresence mode="wait">
        {isQuizMode && currentQuestion && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="rounded-3xl border-2 border-teal-500/20 bg-gradient-to-br from-teal-50/50 to-indigo-50/20 dark:from-teal-950/20 dark:to-indigo-950/10 p-6 shadow-xl relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-32 h-32 bg-teal-400/5 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-teal-500/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-xl bg-teal-100 dark:bg-teal-900/50 text-teal-800 dark:text-teal-300">
                    <Award size={16} />
                  </span>
                  <h3 className="font-extrabold font-urdu text-sm text-neutral-800 dark:text-neutral-100">
                    قرآنی ترکیب و اعراب چیلنج (Nahw Quiz Mode)
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-3 py-1.5 rounded-full bg-teal-100 dark:bg-teal-900/40 text-teal-800 dark:text-teal-300 font-mono text-xs font-bold">
                    سکور: {quizScore} / {quizTotal}
                  </div>
                  <button
                    onClick={() => setIsQuizMode(false)}
                    className="p-1.5 rounded-xl bg-neutral-200 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-300 dark:hover:bg-neutral-700 transition"
                  >
                    <RotateCcw size={14} />
                  </button>
                </div>
              </div>

              {/* Question Statement */}
              <div className="text-center py-4 space-y-3">
                <p className="text-sm font-medium font-urdu text-neutral-600 dark:text-neutral-400">
                  {currentQuestion.questionText}
                </p>
                <div className="inline-block px-8 py-3 rounded-2xl bg-white dark:bg-neutral-900 border-2 border-teal-500/10 shadow-sm text-center">
                  <span className="text-emerald-800 dark:text-emerald-400 font-extrabold tracking-wider text-xl font-urdu select-all leading-relaxed">
                    {currentQuestion.tarkeebObj.phrase}
                  </span>
                  <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono mt-1">
                    آیت مبارکہ: {currentQuestion.tarkeebObj.surahVerse}
                  </p>
                </div>
              </div>

              {/* Multiple Choices */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((opt, i) => {
                  const isSelected = currentQuestion.userAnswer === i;
                  const isCorrect = currentQuestion.correctIndex === i;
                  const hasAnswered = currentQuestion.userAnswer !== null;

                  let cardStyle = "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-850";
                  if (hasAnswered) {
                    if (isCorrect) {
                      cardStyle = "bg-teal-50 dark:bg-teal-950/30 border-teal-500 text-teal-800 dark:text-teal-300 font-bold";
                    } else if (isSelected) {
                      cardStyle = "bg-rose-50 dark:bg-rose-950/30 border-rose-500 text-rose-800 dark:text-rose-300";
                    } else {
                      cardStyle = "bg-neutral-50 dark:bg-neutral-900/30 border-neutral-100 dark:border-neutral-900 text-neutral-400 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={i}
                      disabled={hasAnswered}
                      onClick={() => submitAnswer(i)}
                      className={`p-4 rounded-2xl border-2 text-right text-xs font-urdu transition-all active:scale-98 ${cardStyle} flex items-center justify-between gap-3`}
                    >
                      <span>{opt}</span>
                      {hasAnswered && isCorrect && <Check size={16} className="text-teal-600" />}
                    </button>
                  );
                })}
              </div>

              {/* Next Button and Explanations */}
              {currentQuestion.userAnswer !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4 border-t border-teal-500/10 space-y-4"
                >
                  <div className="p-4 rounded-2xl bg-teal-50/50 dark:bg-teal-950/20 border border-teal-500/10 text-xs font-urdu text-teal-900 dark:text-teal-300 leading-relaxed">
                    <div className="flex items-center gap-1.5 font-bold mb-1.5 text-teal-800 dark:text-teal-200">
                      <Sparkles size={14} className="text-teal-600" />
                      <span>مکمل نحوی ترکیب کا خلاصہ:</span>
                    </div>
                    <p className="mb-2"><strong>ترجمہ:</strong> {currentQuestion.tarkeebObj.translation}</p>
                    <p className="mb-2"><strong>خلاصہ ترکیب:</strong> {currentQuestion.tarkeebObj.finalComposition}</p>
                    <p><strong>اہم نحوی قواعد:</strong> {currentQuestion.tarkeebObj.grammaticalPoints}</p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={generateQuizQuestion}
                      className="px-6 py-2.5 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs font-urdu transition active:scale-95"
                    >
                      اگلی ترکیب کا امتحان
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Featured Tarkeeb of the Day */}
      {!isQuizMode && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-6 shadow-sm space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-16 h-16 bg-teal-500/5 rounded-full blur-xl"></div>
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-850 pb-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400">
                  <Sparkles size={16} />
                </span>
                <h3 className="font-extrabold font-urdu text-sm text-neutral-800 dark:text-neutral-100">
                  آج کی اہم منتخب قرآنی ترکیب (Interactive Syntax Spotlight)
                </h3>
              </div>
              <span className="text-[10px] text-neutral-400 font-mono">علم النحو اور ترکیب</span>
            </div>

            <div className="space-y-4">
              {/* The Arabic text as spaced tags for interactive click/hover effect */}
              <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-850 flex flex-wrap justify-center gap-3">
                {tarkeebOfTheDay.wordByWordParse.map((item, idx) => (
                  <button
                    key={idx}
                    onMouseEnter={() => setHoveredWordIndex({ phraseId: tarkeebOfTheDay.id, wordIdx: idx })}
                    onMouseLeave={() => setHoveredWordIndex(null)}
                    className="p-2.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 hover:border-teal-500 dark:hover:border-teal-400 shadow-sm transition-all text-center group min-w-[70px]"
                  >
                    <span className="text-emerald-800 dark:text-emerald-400 font-bold text-base font-urdu block">
                      {item.word}
                    </span>
                    <span className="text-[9px] text-neutral-400 dark:text-neutral-500 font-urdu block mt-1">
                      {item.role}
                    </span>
                  </button>
                ))}
              </div>

              <div className="space-y-2 text-xs font-urdu pt-1">
                <p className="text-neutral-500"><strong>آیت کا حوالہ:</strong> <span className="font-mono text-neutral-800 dark:text-neutral-200">{tarkeebOfTheDay.surahVerse}</span></p>
                <p className="text-neutral-850 dark:text-neutral-100">
                  <strong>آسان ترجمہ:</strong> <span className="text-teal-700 dark:text-teal-400 font-medium">{tarkeebOfTheDay.translation}</span>
                </p>
                <p className="text-neutral-600 dark:text-neutral-450 leading-relaxed bg-teal-50/20 dark:bg-teal-950/10 p-3 rounded-2xl border border-teal-500/5">
                  <strong>خلاصہ ترکیبِ نحوی:</strong> {tarkeebOfTheDay.finalComposition}
                </p>
                <p className="text-neutral-500 dark:text-neutral-450 leading-relaxed pt-2">
                  <strong>اہم نحوی نکات و باریکیاں:</strong> {tarkeebOfTheDay.grammaticalPoints}
                </p>
              </div>
            </div>
          </div>

          {/* Side stats card */}
          <div className="rounded-3xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold font-urdu text-sm text-neutral-800 dark:text-neutral-100 flex items-center gap-1.5">
              <BookOpen size={16} className="text-teal-600" />
              <span>ترکیب ڈیٹا بیس شماریات</span>
            </h3>

            <div className="space-y-3 font-urdu">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 text-xs">
                <span className="text-neutral-500">کل نحوی مرکبات و آیات</span>
                <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">{taraqeeb.length} تراکیب</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 text-xs">
                <span className="text-neutral-500">نحوی چیلنج (Bookmarks)</span>
                <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">{savedBookmarks.length} محفوظ</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 text-xs">
                <span className="text-neutral-500">شرط و جزاء تراکیب</span>
                <span className="font-mono font-bold text-teal-600">{taraqeeb.filter(t => t.category === 'شرط و جزاء').length} تراکیب</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search and Category Filters */}
      <div className="rounded-3xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="آیت مبارکہ، ترجمہ، مضاف، یا نحوی قانون کا نام تلاش کریں..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-11 pl-4 py-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-teal-500/20 text-xs font-urdu text-neutral-800 dark:text-neutral-200 transition"
            />
            <Search size={16} className="absolute right-4 top-3.5 text-neutral-400" />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute left-3 top-3 text-xs text-neutral-400 hover:text-neutral-600 font-mono"
              >
                ×
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                clickAudio();
                setShowBookmarksOnly(!showBookmarksOnly);
              }}
              className={`px-4 py-2.5 rounded-2xl font-bold text-xs font-urdu transition border ${
                showBookmarksOnly 
                  ? 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 text-rose-700 dark:text-rose-400' 
                  : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50'
              } flex items-center gap-1.5`}
            >
              <Heart size={14} className={showBookmarksOnly ? "fill-rose-500 text-rose-500" : ""} />
              <span>صرف پسندیدہ ({savedBookmarks.length})</span>
            </button>
          </div>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-850">
          <span className="text-xs font-bold font-urdu text-neutral-400 dark:text-neutral-500 ml-2">نحوی قواعد کے زمرے:</span>
          {[
            { id: 'all', label: 'تمام تراکیب' },
            { id: 'شرط و جزاء', label: 'شرط و جزاء (Conditional)' },
            { id: 'مبتدا و خبر', label: 'مبتدا و خبر (Nominal Syntax)' },
            { id: 'حال و ذوالحال', label: 'حال و ذوالحال (Adverbials)' },
            { id: 'استثناء', label: 'استثناء (Exception Rules)' },
            { id: 'دیگر', label: 'دیگر نحوی مرکبات' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                clickAudio();
                setSelectedCategory(cat.id);
              }}
              className={`px-3.5 py-1.5 rounded-full font-bold text-xs font-urdu transition-all ${
                selectedCategory === cat.id
                  ? 'bg-teal-600 text-white shadow-md shadow-teal-500/10'
                  : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-850 border border-neutral-150 dark:border-neutral-850'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid List */}
      {filteredTaraqeeb.length === 0 ? (
        <div className="text-center py-12 rounded-3xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 shadow-sm space-y-3">
          <HelpCircle size={40} className="mx-auto text-neutral-300 dark:text-neutral-600" />
          <h4 className="font-extrabold font-urdu text-base text-neutral-700 dark:text-neutral-300">کوئی آیت نہیں ملی!</h4>
          <p className="text-xs font-urdu text-neutral-400 max-w-md mx-auto">
            براہ کرم تلاش تبدیل کریں یا مرکب کی قسم بدل کر دوبارہ کوشش کریں۔
          </p>
        </div>
      ) : (
        <>
          {/* AdSense Block high-revenue */}
          <div className="w-full">
            <AdBlock slotId="8833990033" format="auto" responsive={true} className="shadow-sm border-teal-500/10" />
          </div>

          {/* Cards Bento Layout for Syntaxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredTaraqeeb.map((item, index) => {
              const isBookmarked = savedBookmarks.includes(item.id);
              const isExpanded = expandedPhraseId === item.id;
              
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    clickAudio();
                    setExpandedPhraseId(isExpanded ? null : item.id);
                  }}
                  className={`rounded-3xl border p-6 bg-white dark:bg-neutral-900 shadow-sm hover:shadow-md transition-all cursor-pointer space-y-4 relative overflow-hidden ${
                    isExpanded ? 'border-teal-500/30' : 'border-neutral-200 dark:border-neutral-800'
                  }`}
                >
                  {/* Surah tag */}
                  <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-850 pb-2">
                    <span className="text-[10px] bg-neutral-100 dark:bg-neutral-800 px-2 py-0.5 rounded-lg text-neutral-400 font-mono">
                      #{index + 1}
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] bg-teal-50 dark:bg-teal-950/40 border border-teal-100 dark:border-teal-900 text-teal-800 dark:text-teal-400 px-2.5 py-0.5 rounded-lg font-bold">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-400">{item.surahVerse}</span>
                    </div>
                  </div>

                  {/* Main Arabic display */}
                  <div className="text-center py-2">
                    <span className="text-emerald-800 dark:text-emerald-400 font-black tracking-wide text-xl font-urdu select-all leading-loose">
                      {item.phrase}
                    </span>
                  </div>

                  {/* Word by word pill visualizer when clicked/expanded */}
                  <div className="flex flex-wrap gap-1.5 justify-center pt-2">
                    {item.wordByWordParse.map((w, wIdx) => (
                      <span
                        key={wIdx}
                        className="px-2 py-1.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 text-[10px] font-urdu flex flex-col items-center justify-center min-w-[55px]"
                      >
                        <span className="font-bold text-neutral-800 dark:text-neutral-200">{w.word}</span>
                        <span className="text-[8px] text-neutral-400 text-center mt-0.5">{w.role}</span>
                      </span>
                    ))}
                  </div>

                  {/* Urdu Translation */}
                  <p className="text-xs text-neutral-800 dark:text-neutral-305 font-urdu">
                    <strong>ترجمہ:</strong> {item.translation}
                  </p>

                  {/* Composition details when expanded */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3 pt-3 border-t border-neutral-100 dark:border-neutral-850 text-xs font-urdu text-neutral-600 dark:text-neutral-400"
                        onClick={(e) => e.stopPropagation()} // stop parent click
                      >
                        <p className="leading-relaxed bg-teal-50/20 dark:bg-teal-950/10 p-3 rounded-2xl border border-teal-500/5 text-neutral-700 dark:text-neutral-300">
                          <strong>مفصل ترکیبِ نحوی:</strong> {item.finalComposition}
                        </p>
                        <p className="leading-relaxed text-neutral-500">
                          <strong>قواعدی نکات:</strong> {item.grammaticalPoints}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Action buttons footer */}
                  <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-850 pt-3 mt-1" onClick={(e) => e.stopPropagation()}>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleBookmark(item.id)}
                        className={`p-2 rounded-xl border transition ${
                          isBookmarked 
                            ? 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 text-rose-600' 
                            : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-400'
                        }`}
                      >
                        <Heart size={14} className={isBookmarked ? "fill-rose-500 text-rose-500" : ""} />
                      </button>
                      <button
                        onClick={() => handleCopy(item)}
                        className="p-2 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-neutral-400"
                      >
                        {copiedId === item.id ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[10px] text-neutral-400 font-urdu">{isExpanded ? 'کم تفصیل' : 'مزید تفصیل'}</span>
                      {user?.role === 'admin' && (
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={(e) => handleOpenEdit(item, e)}
                            className="px-2.5 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-amber-500 text-xs font-urdu hover:bg-amber-50"
                          >
                            ترمیم
                          </button>
                          <button
                            onClick={(e) => handleDelete(item.id, e)}
                            className="px-2.5 py-1.5 rounded-xl border border-neutral-250 dark:border-neutral-850 text-rose-500 text-xs font-urdu hover:bg-rose-50"
                          >
                            حذف
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Admin Modal */}
      <AnimatePresence>
        {showAddModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 10 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="w-full max-w-lg bg-white dark:bg-neutral-900 rounded-3xl overflow-hidden shadow-2xl border border-neutral-200 dark:border-neutral-800 flex flex-col max-h-[90vh]"
            >
              {/* Header */}
              <div className="p-6 border-b border-neutral-150 dark:border-neutral-800 bg-gradient-to-r from-teal-800 to-indigo-900 text-white">
                <h3 className="text-lg font-black font-urdu">
                  {editingTarkeeb ? 'ترکیبِ نحوی میں ترمیم کریں' : 'نئی قرآنی ترکیب شامل کریں'}
                </h3>
                <p className="text-[11px] text-teal-200 font-urdu mt-1">قرآنی آیات اور تراکیب ڈیٹا بیس کو وسعت دیں</p>
              </div>

              {/* Body */}
              <form onSubmit={handleSaveTarkeeb} className="p-6 space-y-4 overflow-y-auto flex-1 font-urdu text-xs">
                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">قرآنی جملہ / آیت کا حصہ (لازمی):</label>
                  <input
                    type="text"
                    required
                    value={formPhrase}
                    onChange={(e) => setFormPhrase(e.target.value)}
                    placeholder="مثلاً: إِنَّ مَعَ الْعُسْرِ يُسْرًا"
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-teal-500/20 focus:outline-none text-base font-bold text-emerald-800"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700 dark:text-neutral-300">سورۃ و آیت:</label>
                    <input
                      type="text"
                      value={formSurah}
                      onChange={(e) => setFormSurah(e.target.value)}
                      placeholder="مثلاً: الشرح: 6"
                      className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700 dark:text-neutral-300">نحوی زمرہ:</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                    >
                      <option value="شرط و جزاء">شرط و جزاء</option>
                      <option value="مبتدا و خبر">مبتدا و خبر</option>
                      <option value="حال و ذوالحال">حال و ذوالحال</option>
                      <option value="استثناء">استثناء</option>
                      <option value="دیگر">دیگر نحوی مرکبات</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">آسان ترجمہ / مفہوم (لازمی):</label>
                  <input
                    type="text"
                    required
                    value={formTranslation}
                    onChange={(e) => setFormTranslation(e.target.value)}
                    placeholder="بے شک تنگی کے ساتھ آسانی ہے..."
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">لفظ بہ لفظ تجزیہ (ہر سطر پر ایک لفظ اور اس کا کردار، فارمیٹ: word:role) (لازمی):</label>
                  <textarea
                    value={formWordByWordStr}
                    onChange={(e) => setFormWordByWordStr(e.target.value)}
                    rows={4}
                    placeholder="إِنَّ:حرفِ تاکید و نصب&#10;مَعَ:ظرفِ مکان مضاف&#10;الْعُسْرِ:مضاف الیہ&#10;يُسْرًا:اسمِ اِنَّ مؤخر"
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-teal-500/20 focus:outline-none font-mono text-[11px]"
                  ></textarea>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">خلاصہ ترکیبِ نحوی (لازمی):</label>
                  <textarea
                    required
                    value={formFinalComposition}
                    onChange={(e) => setFormFinalComposition(e.target.value)}
                    rows={3}
                    placeholder="مع العسر مفعول فیہ بن کر متعلق ہوا ثابتًا محذوف سے جو خبرِ مقدم ہے..."
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                  ></textarea>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">اہم نحوی قواعد و نکات:</label>
                  <input
                    type="text"
                    value={formPoints}
                    onChange={(e) => setFormPoints(e.target.value)}
                    placeholder="جب مبتدا نکرہ ہو تو خبرِ مقدم کرنا واجب ہے..."
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-teal-500/20 focus:outline-none"
                  />
                </div>

                {/* Footer */}
                <div className="flex items-center justify-end gap-2 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 font-bold transition"
                  >
                    منسوخ کریں
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold transition flex items-center gap-1.5"
                  >
                    <Check size={14} />
                    <span>ترکیب محفوظ کریں</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
