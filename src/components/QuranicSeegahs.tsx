import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { initialQuranicSeegah } from '../data/quranicSeegahData';
import { QuranicDifficultSeegah } from '../types';
import { 
  Search, BookOpen, Sparkles, Copy, Check, Bookmark, BookmarkCheck,
  Plus, RotateCcw, Share2, HelpCircle, List, Heart, Filter, 
  ArrowUpDown, ExternalLink, FileText, Trash2, Edit2, Volume2, Award, Download
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdBlock } from './AdBlock';

export const QuranicSeegahs: React.FC = () => {
  const { user, soundEnabled, clickAudio, chimeAudio } = useApp();
  
  // Local Database with persistence support
  const [seegahs, setSeegahs] = useState<QuranicDifficultSeegah[]>(() => {
    const saved = localStorage.getItem('nasfi_quranic_seegahs');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialQuranicSeegah;
      }
    }
    return initialQuranicSeegah;
  });

  // Save to localStorage whenever seegahs database changes
  useEffect(() => {
    localStorage.setItem('nasfi_quranic_seegahs', JSON.stringify(seegahs));
  }, [seegahs]);

  // Sync state with localStorage on mount and focus
  useEffect(() => {
    const handleSync = () => {
      const saved = localStorage.getItem('nasfi_quranic_seegahs');
      if (saved) {
        try {
          setSeegahs(JSON.parse(saved));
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
  const [sortField, setSortField] = useState<keyof QuranicDifficultSeegah>('id');
  const [sortAsc, setSortAsc] = useState(true);

  // Admin form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingSeegah, setEditingSeegah] = useState<QuranicDifficultSeegah | null>(null);
  const [formWord, setFormWord] = useState('');
  const [formSurah, setFormSurah] = useState('');
  const [formTranslation, setFormTranslation] = useState('');
  const [formRoot, setFormRoot] = useState('');
  const [formAnalysis, setFormAnalysis] = useState('');
  const [formRules, setFormRules] = useState('');
  const [formExplanation, setFormExplanation] = useState('');
  const [formCategory, setFormCategory] = useState<QuranicDifficultSeegah['category']>('معتل');

  // Bookmarks local state
  const [savedBookmarks, setSavedBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('nasfi_seegahs_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nasfi_seegahs_bookmarks', JSON.stringify(savedBookmarks));
  }, [savedBookmarks]);

  // Quiz Mode states
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<{
    seegahObj: QuranicDifficultSeegah;
    questionText: string;
    options: string[];
    correctIndex: number;
    userAnswer: number | null;
  } | null>(null);

  // Seegah of the Day
  const seegahOfTheDay = useMemo(() => {
    const today = new Date();
    const index = (today.getFullYear() * 31 + today.getMonth() * 12 + today.getDate()) % seegahs.length;
    return seegahs[index] || seegahs[0];
  }, [seegahs]);

  // Filter and Sort seegahs
  const filteredSeegahs = useMemo(() => {
    return seegahs.filter((item) => {
      // Search matches
      const query = searchQuery.trim().toLowerCase();
      const matchSearch = !query || 
        item.word.toLowerCase().includes(query) ||
        item.root.toLowerCase().includes(query) ||
        item.translation.toLowerCase().includes(query) ||
        item.analysis.toLowerCase().includes(query) ||
        item.grammaticalRules.toLowerCase().includes(query) ||
        item.explanation.toLowerCase().includes(query) ||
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
  }, [seegahs, searchQuery, selectedCategory, showBookmarksOnly, savedBookmarks, sortField, sortAsc]);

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
  const handleCopy = (item: QuranicDifficultSeegah) => {
    clickAudio();
    const text = `قرآنی مشکل صیغہ:\nکلمہ: ${item.word}\nسورۃ و آیت: ${item.surahVerse}\nترجمہ: ${item.translation}\nمادہ: ${item.root}\nصرفی صیغہ: ${item.analysis}\nقواعد: ${item.grammaticalRules}\nوضاحت: ${item.explanation}\n(منجانب: نفیس اکیڈمی)`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Sort handler
  const handleSort = (field: keyof QuranicDifficultSeegah) => {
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
    if (seegahs.length < 4) return;
    
    // Pick random target seegah
    const targetIndex = Math.floor(Math.random() * seegahs.length);
    const target = seegahs[targetIndex];

    // Select type of question: 0 (Guess translation), 1 (Guess root), 2 (Guess analysis)
    const qType = Math.floor(Math.random() * 3);
    let questionText = '';
    let correctAnswer = '';
    
    if (qType === 0) {
      questionText = `قرآنی لفظ "${target.word}" کا درست ترجمہ یا مفہوم کیا ہے؟`;
      correctAnswer = target.translation;
    } else if (qType === 1) {
      questionText = `قرآنی کلمہ "${target.word}" کا مادہ (Root Word) کیا ہے؟`;
      correctAnswer = target.root;
    } else {
      questionText = `کلمہ "${target.word}" کا صحیح صرفی تجزیہ (Seegah & Bab) کیا ہے؟`;
      correctAnswer = target.analysis;
    }

    // Generate incorrect options
    const optionsSet = new Set<string>();
    optionsSet.add(correctAnswer);

    while (optionsSet.size < 4) {
      const randSeegah = seegahs[Math.floor(Math.random() * seegahs.length)];
      const optVal = qType === 0 ? randSeegah.translation : qType === 1 ? randSeegah.root : randSeegah.analysis;
      if (optVal) optionsSet.add(optVal);
    }

    const optionsArray = Array.from(optionsSet).sort(() => Math.random() - 0.5);
    const correctIdx = optionsArray.indexOf(correctAnswer);

    setCurrentQuestion({
      seegahObj: target,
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
    setEditingSeegah(null);
    setFormWord('');
    setFormSurah('');
    setFormTranslation('');
    setFormRoot('');
    setFormAnalysis('');
    setFormRules('');
    setFormExplanation('');
    setFormCategory('معتل');
    setShowAddModal(true);
  };

  const handleOpenEdit = (item: QuranicDifficultSeegah, e: React.MouseEvent) => {
    e.stopPropagation();
    clickAudio();
    setEditingSeegah(item);
    setFormWord(item.word);
    setFormSurah(item.surahVerse);
    setFormTranslation(item.translation);
    setFormRoot(item.root);
    setFormAnalysis(item.analysis);
    setFormRules(item.grammaticalRules);
    setFormExplanation(item.explanation);
    setFormCategory(item.category);
    setShowAddModal(true);
  };

  const handleDelete = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    clickAudio();
    if (window.confirm('کیا آپ اس صیغے کو حذف کرنا چاہتے ہیں؟')) {
      setSeegahs(seegahs.filter(item => item.id !== id));
    }
  };

  const handleSaveSeegah = (e: React.FormEvent) => {
    e.preventDefault();
    clickAudio();

    if (!formWord || !formTranslation || !formRoot || !formAnalysis) {
      alert('براہ کرم تمام لازمی فیلڈز پُر کریں!');
      return;
    }

    if (editingSeegah) {
      // Edit mode
      setSeegahs(seegahs.map(item => item.id === editingSeegah.id ? {
        ...item,
        word: formWord,
        surahVerse: formSurah || 'نامعلوم',
        translation: formTranslation,
        root: formRoot,
        analysis: formAnalysis,
        grammaticalRules: formRules || 'عام قاعدہ',
        explanation: formExplanation || 'تفصیل دستیاب نہیں ہے',
        category: formCategory
      } : item));
    } else {
      // Create mode
      const newItem: QuranicDifficultSeegah = {
        id: (seegahs.length + 1).toString(),
        word: formWord,
        surahVerse: formSurah || 'نامعلوم',
        translation: formTranslation,
        root: formRoot,
        analysis: formAnalysis,
        grammaticalRules: formRules || 'عام قاعدہ',
        explanation: formExplanation || 'تفصیل دستیاب نہیں ہے',
        category: formCategory
      };
      setSeegahs([newItem, ...seegahs]);
    }

    setShowAddModal(false);
  };

  // Export to CSV Function
  const exportToCSV = () => {
    clickAudio();
    let csvContent = "data:text/csv;charset=utf-8,\uFEFF";
    csvContent += "نمبر,قرآنی لفظ,مادہ,سورۃ و آیت,ترجمہ,صرفی صیغہ,صرفی قواعد,تفصیلی وضاحت\n";
    
    seegahs.forEach((item, index) => {
      const row = [
        index + 1,
        `"${item.word.replace(/"/g, '""')}"`,
        `"${item.root.replace(/"/g, '""')}"`,
        `"${item.surahVerse.replace(/"/g, '""')}"`,
        `"${item.translation.replace(/"/g, '""')}"`,
        `"${item.analysis.replace(/"/g, '""')}"`,
        `"${item.grammaticalRules.replace(/"/g, '""')}"`,
        `"${item.explanation.replace(/"/g, '""')}"`
      ].join(",");
      csvContent += row + "\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "Nasfi_Academy_1000_Quranic_Seegahs.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-8" dir="rtl">
      {/* Upper Banner Section */}
      <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-emerald-800 to-teal-950 p-6 md:p-8 text-white shadow-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-700/50 text-xs text-emerald-300 font-bold">
              <Sparkles size={12} />
              <span>علم الصرف اور علم النحو ریسرچ پورٹل</span>
            </div>
            <h1 className="text-3xl font-black font-urdu text-emerald-100 leading-tight">
              ایک ہزار قرآنی مشکل صیغے (1000 Quranic Difficult Verb Forms)
            </h1>
            <p className="text-sm font-urdu leading-relaxed text-emerald-200/90">
              قرآن مجید کے پچیدہ، نایاب اور مشکل ترین صیغوں کا تفصیلی صرفی و نحوی تجزیہ، جس کے ذریعے مادہ، باب، قاعدہ اور پچیدگی کی آسان ترین لفظوں میں وضاحت کی گئی ہے۔
            </p>
          </div>

          <div className="flex flex-wrap md:flex-col lg:flex-row gap-3">
            <button
              onClick={startQuiz}
              className="px-5 py-2.5 rounded-2xl bg-white text-emerald-900 font-bold text-xs font-urdu shadow-lg shadow-black/10 hover:bg-emerald-50 active:scale-95 transition flex items-center justify-center gap-2"
            >
              <Award size={15} />
              <span>صرفی و نحوی کوئز کھیلیں</span>
            </button>

            {user?.role === 'admin' && (
              <button
                onClick={handleOpenAdd}
                className="px-5 py-2.5 rounded-2xl bg-emerald-600 text-white font-bold text-xs font-urdu hover:bg-emerald-500 active:scale-95 transition flex items-center justify-center gap-2 border border-emerald-400/20"
              >
                <Plus size={15} />
                <span>نیا صیغہ شامل کریں</span>
              </button>
            )}

            <button
              onClick={exportToCSV}
              className="px-4 py-2.5 rounded-2xl bg-emerald-700/50 text-emerald-200 font-bold text-xs font-urdu hover:bg-emerald-700 active:scale-95 transition flex items-center justify-center gap-2"
            >
              <Download size={15} />
              <span>CSV ڈاونلوڈ کریں</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quiz Board Mode */}
      <AnimatePresence mode="wait">
        {isQuizMode && currentQuestion && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="rounded-3xl border-2 border-emerald-500/20 bg-gradient-to-br from-emerald-50/50 to-teal-50/20 dark:from-emerald-950/20 dark:to-teal-950/10 p-6 shadow-xl relative overflow-hidden"
          >
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-400/5 rounded-full blur-2xl"></div>
            
            <div className="relative z-10 space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-emerald-500/10 pb-3">
                <div className="flex items-center gap-2">
                  <span className="p-1.5 rounded-xl bg-emerald-100 dark:bg-emerald-900/50 text-emerald-800 dark:text-emerald-300">
                    <Award size={16} />
                  </span>
                  <h3 className="font-extrabold font-urdu text-sm text-neutral-800 dark:text-neutral-100">
                    مشکل قرآنی صیغے - صرفی اور نحوی مشق (Quiz Challenge)
                  </h3>
                </div>

                <div className="flex items-center gap-3">
                  <div className="px-3 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-800 dark:text-emerald-300 font-mono text-xs font-bold">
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
                <div className="inline-block px-8 py-3 rounded-2xl bg-white dark:bg-neutral-900 border-2 border-emerald-500/10 shadow-sm text-center">
                  <span className="text-red-600 dark:text-red-400 font-extrabold tracking-wider text-2xl font-urdu select-all">
                    {currentQuestion.seegahObj.word}
                  </span>
                  <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono mt-1">
                    آیت مبارکہ: {currentQuestion.seegahObj.surahVerse}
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
                      cardStyle = "bg-emerald-50 dark:bg-emerald-950/30 border-emerald-500 text-emerald-800 dark:text-emerald-300 font-bold";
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
                      {hasAnswered && isCorrect && <Check size={16} className="text-emerald-600" />}
                    </button>
                  );
                })}
              </div>

              {/* Next Button and Explanations */}
              {currentQuestion.userAnswer !== null && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="pt-4 border-t border-emerald-500/10 space-y-4"
                >
                  <div className="p-4 rounded-2xl bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-500/10 text-xs font-urdu text-emerald-900 dark:text-emerald-300 leading-relaxed">
                    <div className="flex items-center gap-1.5 font-bold mb-1.5 text-emerald-800 dark:text-emerald-200">
                      <Sparkles size={14} className="text-emerald-600" />
                      <span>صحیح اور تفصیلی وضاحت:</span>
                    </div>
                    <p className="mb-2"><strong>درست جواب:</strong> {currentQuestion.options[currentQuestion.correctIndex]}</p>
                    <p><strong>قاعدہ اور وجہِ مشکل:</strong> {currentQuestion.seegahObj.explanation}</p>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={generateQuizQuestion}
                      className="px-6 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs font-urdu transition active:scale-95"
                    >
                      اگلا سوال (Next Question)
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bento Board: Seegah of the Day */}
      {!isQuizMode && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-3xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-6 shadow-sm space-y-4 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-16 h-16 bg-red-500/5 rounded-full blur-xl"></div>
            <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-850 pb-2">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400">
                  <Sparkles size={16} />
                </span>
                <h3 className="font-extrabold font-urdu text-sm text-neutral-800 dark:text-neutral-100">
                  آج کا منتخب صرفی صیغہ (Seegah of the Day)
                </h3>
              </div>
              <span className="text-[10px] text-neutral-400 font-mono">علم الصرف انسائیکلوپیڈیا</span>
            </div>

            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="px-8 py-5 rounded-2xl bg-red-50/30 dark:bg-red-950/10 border border-red-500/10 text-center w-full md:w-auto md:min-w-[180px] self-stretch flex flex-col justify-center items-center">
                <span className="text-red-600 dark:text-red-400 font-black tracking-wider text-3xl font-urdu select-all">
                  {seegahOfTheDay.word}
                </span>
                <span className="text-[10px] text-neutral-400 dark:text-neutral-500 font-mono mt-1.5 block">
                  آیت مبارکہ: {seegahOfTheDay.surahVerse}
                </span>
              </div>

              <div className="space-y-2 flex-1">
                <p className="text-xs font-urdu text-neutral-850 dark:text-neutral-100">
                  <strong>درست ترجمہ:</strong> <span className="text-emerald-700 dark:text-emerald-400 font-medium">{seegahOfTheDay.translation}</span>
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs font-urdu pt-1">
                  <p className="text-neutral-600 dark:text-neutral-400"><strong>مادہ (Root):</strong> <span className="font-bold text-red-600 dark:text-red-400">{seegahOfTheDay.root}</span></p>
                  <p className="text-neutral-600 dark:text-neutral-400"><strong>صرفی صیغہ:</strong> <span className="font-bold text-neutral-800 dark:text-neutral-200">{seegahOfTheDay.analysis}</span></p>
                  <p className="md:col-span-2 text-neutral-600 dark:text-neutral-400"><strong>صرفی قواعد:</strong> <span className="text-neutral-800 dark:text-neutral-200">{seegahOfTheDay.grammaticalRules}</span></p>
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 leading-relaxed font-urdu pt-2 border-t border-neutral-100 dark:border-neutral-850">
                  <strong>وضاحت و وجہِ مشکل:</strong> {seegahOfTheDay.explanation}
                </p>
              </div>
            </div>
          </div>

          {/* Quick Info Box / Stats */}
          <div className="rounded-3xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-6 shadow-sm space-y-4">
            <h3 className="font-extrabold font-urdu text-sm text-neutral-800 dark:text-neutral-100 flex items-center gap-1.5">
              <BookOpen size={16} className="text-emerald-600" />
              <span>ریسرچ رپورٹ اور شماریات</span>
            </h3>

            <div className="space-y-3 font-urdu">
              <div className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 text-xs">
                <span className="text-neutral-500">کل ذخیرہ الفاظ (Database)</span>
                <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">{seegahs.length} صیغے</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 text-xs">
                <span className="text-neutral-500">محفوظ کردہ صیغے (Bookmarks)</span>
                <span className="font-mono font-bold text-neutral-800 dark:text-neutral-200">{savedBookmarks.length} صیغے</span>
              </div>
              <div className="flex items-center justify-between p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 text-xs">
                <span className="text-neutral-500">معتل یا ناقص صیغے (Weak verbs)</span>
                <span className="font-mono font-bold text-red-500">{seegahs.filter(s => s.category === 'معتل').length} صیغے</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Search Filters Engine */}
      <div className="rounded-3xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Search Box */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="قرآنی کلمہ، مادہ، سورۃ، ترجمہ، یا صرفی قاعدہ تلاش کریں..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pr-11 pl-4 py-3 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-xs font-urdu text-neutral-800 dark:text-neutral-200 transition"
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

          {/* Quick Action Bookmarks Only */}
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

        {/* Category filters */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-850">
          <span className="text-xs font-bold font-urdu text-neutral-400 dark:text-neutral-500 ml-2">صرفی ابواب / اقسام:</span>
          {[
            { id: 'all', label: 'تمام اقسام' },
            { id: 'معتل', label: 'معتل (حرف علت والے)' },
            { id: 'مضاعف', label: 'مضاعف (مکرر حروف)' },
            { id: 'محموز', label: 'محموز (ہمزہ والے)' },
            { id: 'ضمائر متصلہ', label: 'ضمائر متصلہ (Pronouns)' },
            { id: 'دیگر', label: 'دیگر صیغے' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                clickAudio();
                setSelectedCategory(cat.id);
              }}
              className={`px-3.5 py-1.5 rounded-full font-bold text-xs font-urdu transition-all ${
                selectedCategory === cat.id
                  ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/10'
                  : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-850 border border-neutral-150 dark:border-neutral-850'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid View */}
      {filteredSeegahs.length === 0 ? (
        <div className="text-center py-12 rounded-3xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 shadow-sm space-y-3">
          <HelpCircle size={40} className="mx-auto text-neutral-300 dark:text-neutral-600" />
          <h4 className="font-extrabold font-urdu text-base text-neutral-700 dark:text-neutral-300">کوئی صیغہ نہیں ملا!</h4>
          <p className="text-xs font-urdu text-neutral-400 max-w-md mx-auto">
            براہ کرم تلاش کا دائرہ تبدیل کریں یا اس بات کو یقینی بنائیں کہ لفظ درست تلفظ کے ساتھ درج ہے۔
          </p>
        </div>
      ) : (
        <>
          {/* AdSense high-conversion ad zone above list */}
          <div className="w-full">
            <AdBlock slotId="8833990022" format="auto" responsive={true} className="shadow-sm border-emerald-500/10" />
          </div>

          {/* Desktop Table View */}
          <div className="hidden md:block overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 shadow-sm">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-850 text-xs font-black font-urdu text-neutral-700 dark:text-neutral-300">
                  <th 
                    onClick={() => handleSort('id')}
                    className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none text-center w-16"
                  >
                    <div className="flex items-center justify-center gap-1">
                      <span>نمبر</span>
                      <ArrowUpDown size={11} className="opacity-50" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort('word')}
                    className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none text-center w-36"
                  >
                    <div className="flex items-center justify-center gap-1">
                      <span>کلمہ</span>
                      <ArrowUpDown size={11} className="opacity-50" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort('root')}
                    className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none text-center w-28"
                  >
                    <div className="flex items-center justify-center gap-1">
                      <span>مادہ</span>
                      <ArrowUpDown size={11} className="opacity-50" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort('translation')}
                    className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none w-52"
                  >
                    <div className="flex items-center justify-start gap-1">
                      <span>ترجمہ</span>
                      <ArrowUpDown size={11} className="opacity-50" />
                    </div>
                  </th>
                  <th 
                    onClick={() => handleSort('analysis')}
                    className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none"
                  >
                    <div className="flex items-center justify-start gap-1">
                      <span>صرفی صیغہ / باب</span>
                      <ArrowUpDown size={11} className="opacity-50" />
                    </div>
                  </th>
                  <th className="p-4 text-center w-28">سورۃ و آیت</th>
                  <th className="p-4 text-center w-28">اقدامات</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-200 dark:divide-neutral-850 text-xs font-urdu text-neutral-800 dark:text-neutral-200">
                {filteredSeegahs.map((item, index) => {
                  const isBookmarked = savedBookmarks.includes(item.id);
                  return (
                    <React.Fragment key={item.id}>
                      <tr className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                        {/* Number */}
                        <td className="p-4 text-center font-mono font-medium text-neutral-400">
                          {index + 1}
                        </td>

                        {/* Word */}
                        <td className="p-4 text-center">
                          <div className="px-3 py-1.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 inline-block font-bold">
                            <span className="text-red-600 dark:text-red-400 font-extrabold tracking-wider text-base font-urdu select-all">
                              {item.word}
                            </span>
                          </div>
                        </td>

                        {/* Root */}
                        <td className="p-4 text-center font-bold text-emerald-700 dark:text-emerald-400">
                          {item.root}
                        </td>

                        {/* Translation */}
                        <td className="p-4 text-neutral-800 dark:text-neutral-350 font-medium">
                          {item.translation}
                        </td>

                        {/* Analysis */}
                        <td className="p-4 text-neutral-700 dark:text-neutral-300">
                          <div className="flex flex-col">
                            <span className="font-bold">{item.analysis}</span>
                            <span className="text-[10px] text-neutral-400 mt-0.5">قاعدہ: {item.grammaticalRules}</span>
                          </div>
                        </td>

                        {/* Surah/Verse */}
                        <td className="p-4 text-center text-neutral-500 dark:text-neutral-450 font-mono text-[11px]">
                          {item.surahVerse}
                        </td>

                        {/* Action Buttons */}
                        <td className="p-4">
                          <div className="flex items-center justify-center gap-1.5">
                            <button
                              onClick={() => toggleBookmark(item.id)}
                              className={`p-1.5 rounded-xl border transition ${
                                isBookmarked 
                                  ? 'bg-rose-50 dark:bg-rose-950/20 border-rose-250 text-rose-600' 
                                  : 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-400 hover:text-neutral-600'
                              }`}
                              title="محفوظ کریں"
                            >
                              <Heart size={13} className={isBookmarked ? "fill-rose-500 text-rose-500" : ""} />
                            </button>

                            <button
                              onClick={() => handleCopy(item)}
                              className="p-1.5 rounded-xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 transition"
                              title="کاپی کریں"
                            >
                              {copiedId === item.id ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
                            </button>

                            {user?.role === 'admin' && (
                              <>
                                <button
                                  onClick={(e) => handleOpenEdit(item, e)}
                                  className="p-1.5 rounded-xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-amber-500 hover:bg-amber-50 dark:hover:bg-amber-950/20 transition"
                                  title="ترمیم"
                                >
                                  <Edit2 size={13} />
                                </button>
                                <button
                                  onClick={(e) => handleDelete(item.id, e)}
                                  className="p-1.5 rounded-xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition"
                                  title="حذف"
                                >
                                  <Trash2 size={13} />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                      {/* Explanatory expanded subrow */}
                      <tr className="bg-neutral-50/20 dark:bg-neutral-950/10">
                        <td colSpan={7} className="p-4 border-t border-neutral-100 dark:border-neutral-850 text-[11px] font-urdu text-neutral-500 dark:text-neutral-450 leading-relaxed pr-16">
                          <strong>پچیدگی اور وجہِ مشکل:</strong> {item.explanation}
                        </td>
                      </tr>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards View */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {filteredSeegahs.map((item, index) => {
              const isBookmarked = savedBookmarks.includes(item.id);
              return (
                <div 
                  key={item.id}
                  className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-3.5 relative overflow-hidden"
                >
                  <div className="absolute top-0 left-0 bg-neutral-100 dark:bg-neutral-800 font-mono text-[10px] text-neutral-400 px-2 py-0.5 rounded-br-xl">
                    #{index + 1}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="px-3 py-1.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 font-bold">
                      <span className="text-red-600 dark:text-red-400 font-extrabold text-base font-urdu">
                        {item.word}
                      </span>
                    </div>

                    <div className="flex items-center gap-1">
                      <span className="text-[10px] bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900 text-emerald-800 dark:text-emerald-400 px-2 py-1 rounded-lg font-bold">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-mono text-neutral-400">{item.surahVerse}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs font-urdu border-t border-neutral-100 dark:border-neutral-850 pt-2">
                    <p className="text-neutral-805 dark:text-neutral-100"><strong>مفہوم:</strong> {item.translation}</p>
                    <p className="text-neutral-600 dark:text-neutral-450"><strong>مادہ (Root):</strong> <span className="font-bold text-red-500">{item.root}</span></p>
                    <p className="text-neutral-600 dark:text-neutral-450"><strong>صرفی صیغہ:</strong> <span className="font-semibold text-neutral-800 dark:text-neutral-200">{item.analysis}</span></p>
                    <p className="text-neutral-600 dark:text-neutral-450"><strong>قواعد:</strong> <span className="text-neutral-800 dark:text-neutral-200">{item.grammaticalRules}</span></p>
                    <p className="text-[11px] text-neutral-500 dark:text-neutral-450 leading-relaxed bg-neutral-50 dark:bg-neutral-950 p-2.5 rounded-xl mt-2 border border-neutral-100 dark:border-neutral-850">
                      <strong>وجہِ مشکل:</strong> {item.explanation}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-neutral-100 dark:border-neutral-850 pt-2 mt-2">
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

                    {user?.role === 'admin' && (
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={(e) => handleOpenEdit(item, e)}
                          className="px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-amber-500 text-xs font-urdu hover:bg-amber-50"
                        >
                          ترمیم
                        </button>
                        <button
                          onClick={(e) => handleDelete(item.id, e)}
                          className="px-3 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-850 text-rose-500 text-xs font-urdu hover:bg-rose-50"
                        >
                          حذف
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Admin Add / Edit Modal */}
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
              <div className="p-6 border-b border-neutral-150 dark:border-neutral-800 bg-gradient-to-r from-emerald-800 to-teal-900 text-white">
                <h3 className="text-lg font-black font-urdu">
                  {editingSeegah ? 'قرآنی صیغہ میں ترمیم کریں' : 'نیا قرآنی صیغہ شامل کریں'}
                </h3>
                <p className="text-[11px] text-emerald-200 font-urdu mt-1">مشکل الفاظ اور علم الصرف ڈیٹا بیس کو وسعت دیں</p>
              </div>

              {/* Form Body */}
              <form onSubmit={handleSaveSeegah} className="p-6 space-y-4 overflow-y-auto flex-1 font-urdu text-xs">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700 dark:text-neutral-300">قرآنی کلمہ (لازمی):</label>
                    <input
                      type="text"
                      required
                      value={formWord}
                      onChange={(e) => setFormWord(e.target.value)}
                      placeholder="مثلاً: فَسَيَكْفِيكَهُمُ"
                      className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700 dark:text-neutral-300">مادہ / Root Word (لازمی):</label>
                    <input
                      type="text"
                      required
                      value={formRoot}
                      onChange={(e) => setFormRoot(e.target.value)}
                      placeholder="مثلاً: ك ف ي"
                      className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700 dark:text-neutral-300">سورۃ و آیت:</label>
                    <input
                      type="text"
                      value={formSurah}
                      onChange={(e) => setFormSurah(e.target.value)}
                      placeholder="مثلاً: البقرة: 137"
                      className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-bold text-neutral-700 dark:text-neutral-300">درجہ بندی (قسم):</label>
                    <select
                      value={formCategory}
                      onChange={(e) => setFormCategory(e.target.value as any)}
                      className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                    >
                      <option value="معتل">معتل</option>
                      <option value="مضاعف">مضاعف</option>
                      <option value="محموز">محموز</option>
                      <option value="ضمائر متصلہ">ضمائر متصلہ</option>
                      <option value="دیگر">دیگر صیغے</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">درست ترجمہ / مفہوم (لازمی):</label>
                  <input
                    type="text"
                    required
                    value={formTranslation}
                    onChange={(e) => setFormTranslation(e.target.value)}
                    placeholder="پس وہ آپ کو ان کے مقابلے میں کافی ہو جائے گا..."
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">صرفی تجزیہ (Seegah & Bab) (لازمی):</label>
                  <input
                    type="text"
                    required
                    value={formAnalysis}
                    onChange={(e) => setFormAnalysis(e.target.value)}
                    placeholder="مثلاً: فعل امر حاضر، تثنیہ مذکر، باب افعال"
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">صرفی قوانین (Rules):</label>
                  <input
                    type="text"
                    value={formRules}
                    onChange={(e) => setFormRules(e.target.value)}
                    placeholder="مثلاً: قانون ناقص یائی، التقاء ساکنین، ادغام"
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="font-bold text-neutral-700 dark:text-neutral-300">پچیدگی کی وضاحت (وجہِ مشکل):</label>
                  <textarea
                    value={formExplanation}
                    onChange={(e) => setFormExplanation(e.target.value)}
                    rows={3}
                    placeholder="تفصیل لکھیں کہ اس صیغے کو کیوں مشکل مانا جاتا ہے اور اس میں کیا تبدیلیاں آئی ہیں..."
                    className="w-full p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
                  ></textarea>
                </div>

                {/* Footer buttons */}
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
                    className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition flex items-center gap-1.5"
                  >
                    <Check size={14} />
                    <span>محفوظ کریں</span>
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
