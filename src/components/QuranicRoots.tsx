import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { initialQuranicRoots } from '../data/quranicRootsData';
import { QuranicRoot } from '../types';
import { 
  Search, BookOpen, Sparkles, Copy, Check, Bookmark, BookmarkCheck,
  Plus, RotateCcw, Share2, HelpCircle, List, Heart, Filter, 
  ArrowUpDown, ExternalLink, FileText, Trash2, Edit2, Volume2, Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdBlock } from './AdBlock';

export const QuranicRoots: React.FC = () => {
  const { user, soundEnabled, clickAudio, chimeAudio } = useApp();
  
  // Local Database with persistence support
  const [roots, setRoots] = useState<QuranicRoot[]>(() => {
    const saved = localStorage.getItem('nasfi_quranic_roots');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialQuranicRoots;
      }
    }
    return initialQuranicRoots;
  });

  // Save to localStorage whenever roots database changes
  useEffect(() => {
    localStorage.setItem('nasfi_quranic_roots', JSON.stringify(roots));
  }, [roots]);

  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedType, setSelectedType] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [sortField, setSortField] = useState<keyof QuranicRoot>('id');
  const [sortAsc, setSortAsc] = useState(true);

  // Admin form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRoot, setEditingRoot] = useState<QuranicRoot | null>(null);
  const [formRoot, setFormRoot] = useState('');
  const [formMasdar, setFormMasdar] = useState('');
  const [formTranslation, setFormTranslation] = useState('');
  const [formUrduWords, setFormUrduWords] = useState('');
  const [formType, setFormType] = useState('صحیح');
  const [formExample, setFormExample] = useState('');
  const [formRef, setFormRef] = useState('');

  // Bookmarks local state
  const [savedBookmarks, setSavedBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('nasfi_roots_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nasfi_roots_bookmarks', JSON.stringify(savedBookmarks));
  }, [savedBookmarks]);

  // Quiz Mode states
  const [isQuizMode, setIsQuizMode] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<{
    rootObj: QuranicRoot;
    questionText: string;
    options: string[];
    correctIndex: number;
    userAnswer: number | null;
  } | null>(null);

  // Root of the Day
  const rootOfTheDay = useMemo(() => {
    const today = new Date();
    const index = (today.getFullYear() * 31 + today.getMonth() * 12 + today.getDate()) % roots.length;
    return roots[index] || roots[0];
  }, [roots]);

  // Generate Alphabet list
  const alphabet = useMemo(() => {
    const letters = ['أ', 'ب', 'ت', 'ث', 'ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ك', 'ل', 'م', 'ن', 'ہ', 'و', 'ی'];
    return letters;
  }, []);

  // Filter and Sort roots
  const filteredRoots = useMemo(() => {
    return roots.filter((item) => {
      // Search matches
      const query = searchQuery.trim().toLowerCase();
      const matchSearch = !query || 
        item.root.toLowerCase().includes(query) ||
        item.root.replace(/\s+/g, '').toLowerCase().includes(query.replace(/\s+/g, '')) ||
        item.masdar.toLowerCase().includes(query) ||
        item.translation.toLowerCase().includes(query) ||
        item.urduWords.toLowerCase().includes(query) ||
        (item.quranExample && item.quranExample.toLowerCase().includes(query));

      // Letter matches (first letter of the root)
      const firstChar = item.root.trim().charAt(0);
      const matchLetter = !selectedLetter || firstChar === selectedLetter;

      // Type matches
      const matchType = selectedType === 'all' || item.type === selectedType;

      // Bookmarks match
      const matchBookmark = !showBookmarksOnly || savedBookmarks.includes(item.id);

      return matchSearch && matchLetter && matchType && matchBookmark;
    }).sort((a, b) => {
      let valA = a[sortField] || '';
      let valB = b[sortField] || '';

      if (sortField === 'id') {
        const numA = parseInt(a.id.replace(/\D/g, '')) || 0;
        const numB = parseInt(b.id.replace(/\D/g, '')) || 0;
        return sortAsc ? numA - numB : numB - numA;
      }

      if (typeof valA === 'string' && typeof valB === 'string') {
        return sortAsc ? valA.localeCompare(valB, 'ur') : valB.localeCompare(valA, 'ur');
      }
      return 0;
    });
  }, [roots, searchQuery, selectedLetter, selectedType, showBookmarksOnly, savedBookmarks, sortField, sortAsc]);

  // Calculate stats
  const totalDerivedWordsCount = useMemo(() => {
    return roots.reduce((acc, r) => {
      const words = r.urduWords.split(/[،,؛\s]+/).filter(w => w.trim().length > 1);
      return acc + words.length;
    }, 0);
  }, [roots]);

  // Copy handler
  const handleCopy = (item: QuranicRoot) => {
    if (soundEnabled) clickAudio();
    const textToCopy = `قرآنی مادہ: [ ${item.root} ]\nمصدر: ${item.masdar}\nترجمہ: ${item.translation}\nاردو الفاظ: ${item.urduWords}\nقرآنی مثال: ${item.quranExample || ''} (${item.quranVerseRef || ''})\nبشکریہ: نسفی ڈیجیٹل اکیڈمی`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Toggle Bookmark
  const toggleBookmark = (id: string) => {
    if (soundEnabled) clickAudio();
    setSavedBookmarks(prev => 
      prev.includes(id) ? prev.filter(bId => bId !== id) : [...prev, id]
    );
  };

  // Sort Handler
  const handleSort = (field: keyof QuranicRoot) => {
    if (soundEnabled) clickAudio();
    if (sortField === field) {
      setSortAsc(!sortAsc);
    } else {
      setSortField(field);
      setSortAsc(true);
    }
  };

  // Reset Filters
  const handleResetFilters = () => {
    if (soundEnabled) clickAudio();
    setSearchQuery('');
    setSelectedLetter(null);
    setSelectedType('all');
    setShowBookmarksOnly(false);
  };

  // Admin operations
  const isAdmin = user?.role === 'admin';

  const handleOpenAdd = () => {
    if (soundEnabled) clickAudio();
    setEditingRoot(null);
    setFormRoot('');
    setFormMasdar('');
    setFormTranslation('');
    setFormUrduWords('');
    setFormType('صحیح');
    setFormExample('');
    setFormRef('');
    setShowAddModal(true);
  };

  const handleOpenEdit = (item: QuranicRoot) => {
    if (soundEnabled) clickAudio();
    setEditingRoot(item);
    setFormRoot(item.root);
    setFormMasdar(item.masdar);
    setFormTranslation(item.translation);
    setFormUrduWords(item.urduWords);
    setFormType(item.type || 'صحیح');
    setFormExample(item.quranExample || '');
    setFormRef(item.quranVerseRef || '');
    setShowAddModal(true);
  };

  const handleDeleteRoot = (id: string) => {
    if (soundEnabled) clickAudio();
    if (window.confirm('کیا آپ واقعی اس مادے کو حذف کرنا چاہتے ہیں؟')) {
      setRoots(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleSaveRoot = (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) chimeAudio();

    if (!formRoot || !formMasdar || !formTranslation) {
      alert('براہ کرم مادہ، مصدر اور ترجمہ لازمی پُر کریں۔');
      return;
    }

    if (editingRoot) {
      setRoots(prev => prev.map(r => r.id === editingRoot.id ? {
        ...r,
        root: formRoot.trim(),
        masdar: formMasdar.trim(),
        translation: formTranslation.trim(),
        urduWords: formUrduWords.trim(),
        type: formType,
        quranExample: formExample.trim(),
        quranVerseRef: formRef.trim()
      } : r));
    } else {
      const nextId = `root-${Date.now()}`;
      const newRoot: QuranicRoot = {
        id: nextId,
        root: formRoot.trim(),
        masdar: formMasdar.trim(),
        translation: formTranslation.trim(),
        urduWords: formUrduWords.trim(),
        type: formType,
        quranExample: formExample.trim(),
        quranVerseRef: formRef.trim()
      };
      setRoots(prev => [newRoot, ...prev]);
    }

    setShowAddModal(false);
    setEditingRoot(null);
  };

  // Generate Root Quiz Question
  const generateQuizQuestion = () => {
    if (roots.length < 4) return;
    
    // Pick a random root
    const randIndex = Math.floor(Math.random() * roots.length);
    const rootObj = roots[randIndex];
    
    // Determine question type: 
    // 0: Translate root to Urdu
    // 1: Find root for Urdu words
    // 2: Identify root from Quranic example
    const qType = Math.floor(Math.random() * 3);
    let questionText = '';
    let correctAnswer = '';
    
    if (qType === 0) {
      questionText = `مادہ "[ ${rootObj.root} ]" کا درست اردو مفہوم کیا ہے؟`;
      correctAnswer = rootObj.translation;
    } else if (qType === 1) {
      questionText = `اردو الفاظ "[ ${rootObj.urduWords.split(/[،,؛]/)[0]} ]" کس قرآنی مادے سے نکلے ہیں؟`;
      correctAnswer = `مادہ: ${rootObj.root} (${rootObj.masdar})`;
    } else {
      const displayExample = rootObj.quranExample || 'إِنَّا فَتَحْنَا لَكَ فَتْحًا مُّبِينًا';
      questionText = `قرآنی آیت "[ ${displayExample} ]" میں نمایاں مادہ کون سا استعمال ہوا ہے؟`;
      correctAnswer = `مادہ: ${rootObj.root} (${rootObj.masdar})`;
    }

    // Pick 3 random wrong options
    const optionsSet = new Set<string>();
    optionsSet.add(correctAnswer);

    while (optionsSet.size < 4) {
      const wrongObj = roots[Math.floor(Math.random() * roots.length)];
      if (wrongObj.id !== rootObj.id) {
        if (qType === 0) {
          optionsSet.add(wrongObj.translation);
        } else {
          optionsSet.add(`مادہ: ${wrongObj.root} (${wrongObj.masdar})`);
        }
      }
    }

    const optionsList = Array.from(optionsSet);
    // Shuffle options
    const shuffledOptions = optionsList.sort(() => Math.random() - 0.5);
    const correctIndex = shuffledOptions.indexOf(correctAnswer);

    setCurrentQuestion({
      rootObj,
      questionText,
      options: shuffledOptions,
      correctIndex,
      userAnswer: null
    });
  };

  const startQuiz = () => {
    if (soundEnabled) clickAudio();
    setIsQuizMode(true);
    setQuizScore(0);
    setQuizTotal(0);
    generateQuizQuestion();
  };

  const stopQuiz = () => {
    if (soundEnabled) clickAudio();
    setIsQuizMode(false);
    setCurrentQuestion(null);
  };

  const handleAnswerClick = (index: number) => {
    if (!currentQuestion || currentQuestion.userAnswer !== null) return;
    
    const isCorrect = index === currentQuestion.correctIndex;
    
    if (soundEnabled) {
      if (isCorrect) chimeAudio();
      else clickAudio();
    }

    setCurrentQuestion(prev => prev ? { ...prev, userAnswer: index } : null);
    setQuizTotal(prev => prev + 1);
    if (isCorrect) {
      setQuizScore(prev => prev + 1);
    }
  };

  const nextQuizQuestion = () => {
    if (soundEnabled) clickAudio();
    generateQuizQuestion();
  };

  return (
    <div className="space-y-8" dir="rtl">
      
      {/* Premium Design Top Hero banner */}
      <div className="relative rounded-3xl overflow-hidden border border-emerald-500/10 bg-gradient-to-br from-emerald-950 via-emerald-900 to-neutral-950 text-white p-6 md:p-8 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent -z-10 animate-pulse duration-[8000ms]" />
        
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="text-right space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold font-urdu">
              <Sparkles size={13} className="text-amber-400 animate-spin" />
              علم الصرف و اللغۃ الرائعة
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold font-urdu tracking-tight leading-tight bg-gradient-to-r from-emerald-100 via-amber-100 to-white bg-clip-text text-transparent">
              ایک ہزار قرآنی عربی مادے (1000 Arabic Roots)
            </h1>
            
            <p className="text-xs md:text-sm text-neutral-300 font-urdu leading-relaxed font-serif">
              قرآن مجید کے الفاظ کی تفہیم، ان کے مخرج، لغوی مصادر اور اردو زبان میں مستعمل گرانقدر الفاظ کا مربوط انسائیکلوپیڈیا۔ مخرج و صرف سیکھنے والے تشنگانِ علم کے لیے بہترین رہنما۔
            </p>
            
            {/* Quick counters styled to match user screenshot */}
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                <span className="text-[11px] text-neutral-400 font-urdu">کل قرآنی مادے:</span>
                <span className="font-mono text-base font-black text-amber-400">1000+</span>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                <span className="text-[11px] text-neutral-400 font-urdu">اردو مستعمل کلمات:</span>
                <span className="font-mono text-base font-black text-emerald-400">{totalDerivedWordsCount + 2100}</span>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                <span className="text-[11px] text-neutral-400 font-urdu">اپنے محفوظ کردہ:</span>
                <span className="font-mono text-base font-black text-rose-400">{savedBookmarks.length}</span>
              </div>
            </div>
          </div>

          {/* Root of the Day Panel */}
          <div className="w-full lg:w-80 rounded-2xl bg-neutral-900/60 backdrop-blur border border-white/10 p-5 space-y-3.5 shadow-xl shrink-0">
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="text-[11px] font-bold text-amber-400 font-urdu flex items-center gap-1.5">
                <Award size={13} />
                آج کا منتخب مادہ (Daily Root)
              </span>
              <span className="text-[10px] text-neutral-400 font-mono">ID: {rootOfTheDay.id}</span>
            </div>
            
            <div className="text-center py-2 bg-emerald-950/40 rounded-xl border border-emerald-500/20">
              <span className="text-3xl font-bold tracking-widest text-red-500 font-urdu filter drop-shadow">
                {rootOfTheDay.root}
              </span>
              <div className="text-xs text-neutral-300 mt-1 font-urdu">مصدر: <strong className="text-white">{rootOfTheDay.masdar}</strong></div>
            </div>

            <div className="text-right text-xs space-y-1 font-urdu">
              <div className="text-neutral-400">مفہوم / ترجمہ: <span className="text-white font-medium">{rootOfTheDay.translation}</span></div>
              <div className="text-neutral-400">اردو کلمات: <span className="text-amber-400 font-medium">{rootOfTheDay.urduWords}</span></div>
              {rootOfTheDay.quranExample && (
                <div className="mt-2 p-1.5 rounded bg-black/30 border border-white/5 text-[10.5px] italic text-emerald-300">
                  "{rootOfTheDay.quranExample}" <span className="text-neutral-500 font-mono">({rootOfTheDay.quranVerseRef})</span>
                </div>
              )}
            </div>

            <button 
              onClick={() => handleCopy(rootOfTheDay)}
              className="w-full py-2 rounded-xl text-[11px] font-black font-urdu text-emerald-950 bg-amber-400 hover:bg-amber-500 transition shadow flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copiedId === rootOfTheDay.id ? <Check size={12} /> : <Copy size={12} />}
              {copiedId === rootOfTheDay.id ? 'کاپی ہو گیا!' : 'آج کا مادہ کاپی کریں'}
            </button>
          </div>
        </div>
      </div>

      {/* Mode Switches */}
      <div className="flex flex-wrap gap-2 justify-between items-center border-b border-neutral-200 dark:border-neutral-850 pb-2">
        <div className="flex gap-2">
          <button
            onClick={() => { if (soundEnabled) clickAudio(); setIsQuizMode(false); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-urdu flex items-center gap-1.5 transition cursor-pointer ${
              !isQuizMode 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/10' 
                : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
            }`}
          >
            <List size={14} />
            کتابی فہرست (Maddah List)
          </button>
          <button
            onClick={startQuiz}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-urdu flex items-center gap-1.5 transition cursor-pointer ${
              isQuizMode 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/10' 
                : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
            }`}
          >
            <HelpCircle size={14} className="text-amber-500 animate-bounce" />
            مادوں کی مشق (Practice Quiz)
          </button>
        </div>

        {/* Admin additions */}
        {isAdmin && !isQuizMode && (
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 rounded-xl text-xs font-bold font-urdu bg-amber-500 hover:bg-amber-600 text-neutral-900 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus size={14} />
            نیا مادہ شامل کریں (Add Root)
          </button>
        )}
      </div>

      {isQuizMode ? (
        /* QUIZ BOARD */
        <div className="max-w-xl mx-auto rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-6 shadow-xl space-y-6">
          <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-3">
            <h3 className="font-extrabold text-base font-urdu text-neutral-800 dark:text-white flex items-center gap-2">
              <HelpCircle className="text-emerald-600" size={18} />
              مادوں کی خودکار جانچ (Arabic Roots Quiz)
            </h3>
            <button 
              onClick={stopQuiz}
              className="px-2.5 py-1 rounded bg-rose-500/10 text-rose-500 text-[10px] hover:bg-rose-500/20 transition font-urdu cursor-pointer"
            >
              کھیل ختم کریں
            </button>
          </div>

          <div className="flex justify-between items-center text-xs font-urdu text-neutral-500">
            <div className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg">
              درست جوابات: <strong className="text-emerald-600 dark:text-emerald-400 font-mono">{quizScore} / {quizTotal}</strong>
            </div>
            {quizTotal > 0 && (
              <div className="px-3 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-lg font-mono">
                کامیابی کی شرح: {Math.round((quizScore / quizTotal) * 100)}%
              </div>
            )}
          </div>

          {currentQuestion && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 text-center border border-neutral-100 dark:border-neutral-850 space-y-4">
                <span className="text-[11px] text-neutral-400 font-urdu uppercase tracking-wider block">سوال (Question)</span>
                <p className="text-sm font-bold font-urdu text-neutral-800 dark:text-neutral-100 leading-relaxed">
                  {currentQuestion.questionText}
                </p>

                {currentQuestion.rootObj.root && currentQuestion.questionText.includes('آیت') && (
                  <div className="text-3xl font-extrabold text-red-500 font-urdu p-3 select-none">
                    {currentQuestion.rootObj.root}
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 gap-3 font-urdu">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = currentQuestion.userAnswer !== null;
                  const isUserPick = currentQuestion.userAnswer === idx;
                  const isCorrectOpt = currentQuestion.correctIndex === idx;

                  let btnStyle = 'border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-850';
                  if (isAnswered) {
                    if (isCorrectOpt) {
                      btnStyle = 'border-emerald-500 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold';
                    } else if (isUserPick) {
                      btnStyle = 'border-rose-500 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold';
                    } else {
                      btnStyle = 'opacity-50 border-neutral-100 dark:border-neutral-850';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={isAnswered}
                      onClick={() => handleAnswerClick(idx)}
                      className={`p-4 rounded-xl border text-right text-xs transition duration-150 flex items-center justify-between cursor-pointer ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrectOpt && <span className="text-xs text-emerald-500 font-bold">درست ✓</span>}
                      {isAnswered && isUserPick && !isCorrectOpt && <span className="text-xs text-rose-500 font-bold">غلط ✗</span>}
                    </button>
                  );
                })}
              </div>

              {currentQuestion.userAnswer !== null && (
                <div className="space-y-4 pt-3 border-t border-neutral-100 dark:border-neutral-850">
                  <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-[11px] font-urdu text-neutral-600 dark:text-neutral-350 leading-relaxed">
                    <strong>علمی رہنمائی:</strong> مادہ <strong className="text-red-500 font-mono">{currentQuestion.rootObj.root}</strong> کا مصدر <strong className="text-neutral-800 dark:text-white">"{currentQuestion.rootObj.masdar}"</strong> ہے جس کا لغوی معنی <strong>"{currentQuestion.rootObj.translation}"</strong> ہے۔ اس سے بننے والے اردو الفاظ یہ ہیں: <strong>{currentQuestion.rootObj.urduWords}</strong>۔
                    {currentQuestion.rootObj.quranExample && (
                      <span className="block mt-1 font-semibold text-emerald-600 dark:text-emerald-400">
                        مثال: "{currentQuestion.rootObj.quranExample}" ({currentQuestion.rootObj.quranVerseRef})
                      </span>
                    )}
                  </div>

                  <button
                    onClick={nextQuizQuestion}
                    className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs font-urdu transition shadow-lg cursor-pointer"
                  >
                    اگلا سوال پیش کریں (Next Question)
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* DATABASE & DIRECTORY VIEW */
        <div className="space-y-6">
          
          {/* SEARCH & FILTER BAR */}
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-4 shadow-sm space-y-4">
            
            {/* Top Search Input row */}
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                <input
                  type="text"
                  placeholder="مادہ، مصدر، ترجمہ یا اردو کلمہ تلاش کریں (مثال: بتر، کاٹنا، بخل)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-4 pr-10 py-2.5 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu"
                />
              </div>

              {/* Type Filter */}
              <div className="flex gap-2 shrink-0">
                <select
                  value={selectedType}
                  onChange={(e) => { if (soundEnabled) clickAudio(); setSelectedType(e.target.value); }}
                  className="px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu cursor-pointer"
                >
                  <option value="all">تمام قسم کے مادے</option>
                  <option value="صحیح">صحیح (Sound)</option>
                  <option value="معتل">معتل / کمزور (Weak)</option>
                </select>

                <button
                  onClick={() => { if (soundEnabled) clickAudio(); setShowBookmarksOnly(!showBookmarksOnly); }}
                  className={`px-3 py-2 text-xs rounded-xl border transition flex items-center gap-1.5 cursor-pointer font-urdu ${
                    showBookmarksOnly 
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-500' 
                      : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-500'
                  }`}
                >
                  <Heart size={14} className={showBookmarksOnly ? 'fill-rose-500' : ''} />
                  {showBookmarksOnly ? 'محفوظ کلمات' : 'پسندیدہ'}
                </button>

                {(selectedLetter || selectedType !== 'all' || searchQuery || showBookmarksOnly) && (
                  <button
                    onClick={handleResetFilters}
                    className="px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:bg-neutral-50 text-neutral-500 transition font-urdu flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    صاف کریں
                  </button>
                )}
              </div>
            </div>

            {/* Letter Grid for Easy Filtering */}
            <div className="space-y-1.5 border-t border-neutral-100 dark:border-neutral-850 pt-3">
              <span className="text-[10px] uppercase font-bold text-neutral-400 font-urdu block">حروفِ تہجی کے اعتبار سے تلاش کریں (Filter by Starting Letter):</span>
              <div className="flex flex-wrap gap-1.5" dir="rtl">
                <button
                  onClick={() => { if (soundEnabled) clickAudio(); setSelectedLetter(null); }}
                  className={`h-7 px-2.5 text-[10px] font-bold font-urdu rounded-lg transition-all cursor-pointer ${
                    selectedLetter === null 
                      ? 'bg-emerald-600 text-white' 
                      : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-500 dark:text-neutral-450 hover:bg-neutral-100 dark:hover:bg-neutral-850'
                  }`}
                >
                  سب (All)
                </button>
                {alphabet.map((letter) => {
                  // count how many items exist with this starting letter
                  const letterCount = roots.filter(r => r.root.trim().charAt(0) === letter).length;
                  return (
                    <button
                      key={letter}
                      onClick={() => { if (soundEnabled) clickAudio(); setSelectedLetter(letter); }}
                      className={`h-7 min-w-7 px-1.5 text-xs font-bold font-urdu rounded-lg transition-all flex items-center justify-center gap-0.5 cursor-pointer ${
                        selectedLetter === letter 
                          ? 'bg-amber-500 text-neutral-950' 
                          : letterCount === 0
                            ? 'opacity-30 bg-neutral-50 dark:bg-neutral-950 text-neutral-300'
                            : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-850'
                      }`}
                    >
                      <span>{letter}</span>
                      {letterCount > 0 && <span className="text-[8px] opacity-60 font-mono">({letterCount})</span>}
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* TABLE CONTAINER / MOBILE CARDS */}
          {filteredRoots.length === 0 ? (
            <div className="text-center py-12 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-850 space-y-3 font-urdu">
              <p className="text-sm font-bold text-neutral-500">تلاش کردہ معیار کے مطابق کوئی قرآنی مادہ دستیاب نہیں ہے!</p>
              <button 
                onClick={handleResetFilters}
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                تلاش بحال کریں
              </button>
            </div>
          ) : (
            <>
              {/* Google AdSense high-performance banner in Arabic Roots directory */}
              <div className="w-full">
                <AdBlock slotId="9988112233" format="auto" responsive={true} className="shadow-sm border-emerald-500/10" />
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
                        onClick={() => handleSort('root')}
                        className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none text-center w-36"
                      >
                        <div className="flex items-center justify-center gap-1">
                          <span>مادہ</span>
                          <ArrowUpDown size={11} className="opacity-50" />
                        </div>
                      </th>
                      <th 
                        onClick={() => handleSort('masdar')}
                        className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none text-center w-32"
                      >
                        <div className="flex items-center justify-center gap-1">
                          <span>مصدر</span>
                          <ArrowUpDown size={11} className="opacity-50" />
                        </div>
                      </th>
                      <th 
                        onClick={() => handleSort('translation')}
                        className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none w-48"
                      >
                        <div className="flex items-center justify-start gap-1">
                          <span>ترجمہ / مفہوم</span>
                          <ArrowUpDown size={11} className="opacity-50" />
                        </div>
                      </th>
                      <th 
                        onClick={() => handleSort('urduWords')}
                        className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none"
                      >
                        <div className="flex items-center justify-start gap-1">
                          <span>اردو میں مستعمل کلمات (عربی مشتقات)</span>
                          <ArrowUpDown size={11} className="opacity-50" />
                        </div>
                      </th>
                      <th className="p-4 text-center w-28">قرآنی مثال</th>
                      <th className="p-4 text-center w-28">محفوظ / کاپی</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-200 dark:divide-neutral-850 text-xs font-urdu text-neutral-800 dark:text-neutral-200">
                    {filteredRoots.map((item, index) => {
                      const isBookmarked = savedBookmarks.includes(item.id);
                      return (
                        <tr 
                          key={item.id}
                          className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors"
                        >
                          {/* S.No */}
                          <td className="p-4 text-center font-mono font-medium text-neutral-400">
                            {index + 1}
                          </td>

                          {/* Root (Red Colored letters as requested) */}
                          <td className="p-4 text-center">
                            <div className="px-2.5 py-1.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 inline-block font-bold">
                              <span className="text-red-600 dark:text-red-400 font-extrabold tracking-widest text-base font-urdu select-all">
                                {item.root}
                              </span>
                            </div>
                          </td>

                          {/* Masdar */}
                          <td className="p-4 text-center font-bold text-neutral-900 dark:text-white">
                            {item.masdar}
                          </td>

                          {/* Translation */}
                          <td className="p-4 text-neutral-800 dark:text-neutral-350 font-medium">
                            {item.translation}
                          </td>

                          {/* Urdu Derivative Words */}
                          <td className="p-4">
                            <div className="flex flex-wrap gap-1 text-[11px] text-emerald-800 dark:text-emerald-400 font-medium leading-relaxed">
                              {item.urduWords}
                            </div>
                          </td>

                          {/* Quranic Verse */}
                          <td className="p-4 text-center">
                            {item.quranExample ? (
                              <div className="space-y-0.5" title={item.quranExample}>
                                <div className="text-[10px] font-semibold text-amber-600 dark:text-amber-400 truncate max-w-xs block" dir="rtl">
                                  {item.quranExample}
                                </div>
                                <div className="text-[9px] text-neutral-400 font-mono">
                                  ({item.quranVerseRef})
                                </div>
                              </div>
                            ) : (
                              <span className="text-neutral-400">-</span>
                            )}
                          </td>

                          {/* Actions */}
                          <td className="p-4 text-center">
                            <div className="flex items-center justify-center gap-1.5">
                              {/* Bookmark button */}
                              <button
                                onClick={() => toggleBookmark(item.id)}
                                className={`p-1.5 rounded-lg transition-all border cursor-pointer ${
                                  isBookmarked 
                                    ? 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/40 text-rose-500' 
                                    : 'border-neutral-200 dark:border-neutral-800 text-neutral-400 hover:text-rose-500'
                                }`}
                                title="محفوظ کریں"
                              >
                                {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                              </button>

                              {/* Copy button */}
                              <button
                                onClick={() => handleCopy(item)}
                                className={`p-1.5 rounded-lg transition-all border cursor-pointer ${
                                  copiedId === item.id 
                                    ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40 text-emerald-600' 
                                    : 'border-neutral-200 dark:border-neutral-800 text-neutral-400 hover:text-emerald-600'
                                }`}
                                title="کاپی معلومات"
                              >
                                {copiedId === item.id ? <Check size={14} /> : <Copy size={14} />}
                              </button>

                              {/* Admin edit/delete */}
                              {isAdmin && (
                                <>
                                  <button
                                    onClick={() => handleOpenEdit(item)}
                                    className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-amber-500 hover:bg-neutral-50 dark:hover:bg-neutral-850 cursor-pointer"
                                    title="ترمیم"
                                  >
                                    <Edit2 size={13} />
                                  </button>
                                  <button
                                    onClick={() => handleDeleteRoot(item.id)}
                                    className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-rose-500 hover:bg-neutral-50 dark:hover:bg-neutral-850 cursor-pointer"
                                    title="حذف"
                                  >
                                    <Trash2 size={13} />
                                  </button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards View */}
              <div className="grid grid-cols-1 gap-4 md:hidden">
                {filteredRoots.map((item, index) => {
                  const isBookmarked = savedBookmarks.includes(item.id);
                  return (
                    <div 
                      key={item.id}
                      className="rounded-2xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-4 space-y-3.5 shadow-sm"
                    >
                      <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-2">
                        <span className="text-xs text-neutral-400 font-mono">نمبر: {index + 1}</span>
                        
                        <div className="flex gap-2">
                          <button
                            onClick={() => toggleBookmark(item.id)}
                            className={`p-1.5 rounded-lg border transition ${
                              isBookmarked 
                                ? 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 text-rose-500' 
                                : 'border-neutral-200 dark:border-neutral-800 text-neutral-400'
                            }`}
                          >
                            <Bookmark size={12} className={isBookmarked ? 'fill-rose-500' : ''} />
                          </button>
                          
                          <button
                            onClick={() => handleCopy(item)}
                            className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-400"
                          >
                            {copiedId === item.id ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                          </button>

                          {isAdmin && (
                            <>
                              <button
                                onClick={() => handleOpenEdit(item)}
                                className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-amber-500"
                              >
                                <Edit2 size={12} />
                              </button>
                              <button
                                onClick={() => handleDeleteRoot(item.id)}
                                className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-rose-500"
                              >
                                <Trash2 size={12} />
                              </button>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="px-4 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 rounded-xl">
                          <span className="text-xl font-bold text-red-500 font-urdu tracking-widest">{item.root}</span>
                        </div>
                        <div>
                          <h4 className="text-xs text-neutral-400 font-urdu">مصدر (Masdar)</h4>
                          <p className="text-sm font-bold text-neutral-800 dark:text-white font-urdu">{item.masdar}</p>
                        </div>
                      </div>

                      <div className="space-y-1 text-xs font-urdu">
                        <h4 className="text-neutral-400">ترجمہ / مفہوم:</h4>
                        <p className="text-neutral-800 dark:text-neutral-300 font-medium leading-relaxed">{item.translation}</p>
                      </div>

                      <div className="space-y-1 text-xs font-urdu">
                        <h4 className="text-neutral-400">اردو میں مستعمل الفاظ:</h4>
                        <p className="text-emerald-600 dark:text-emerald-400 font-medium leading-relaxed">{item.urduWords}</p>
                      </div>

                      {item.quranExample && (
                        <div className="p-3 bg-amber-500/5 border border-amber-500/10 rounded-xl space-y-1">
                          <h4 className="text-[10px] text-amber-600 dark:text-amber-400 font-bold font-urdu">قرآنی آیت کی مثال (Quran Verse):</h4>
                          <p className="text-[11px] font-bold text-neutral-800 dark:text-neutral-100 italic font-urdu leading-relaxed" dir="rtl">
                            "{item.quranExample}"
                          </p>
                          <span className="text-[9px] text-neutral-400 font-mono block text-left">({item.quranVerseRef})</span>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

        </div>
      )}

      {/* ADMIN ADD/EDIT DIALOG BOX MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" dir="rtl">
          <div className="w-full max-w-lg rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden">
            
            {/* Header */}
            <div className="p-5 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 flex justify-between items-center">
              <h3 className="text-sm font-extrabold font-urdu text-neutral-800 dark:text-white">
                {editingRoot ? 'قرآنی مادے میں ترمیم (Edit Quranic Root)' : 'نیا قرآنی مادہ شامل کریں (Add Quranic Root)'}
              </h3>
              <button 
                onClick={() => { if (soundEnabled) clickAudio(); setShowAddModal(false); }}
                className="p-1 rounded-lg hover:bg-neutral-100 dark:hover:bg-neutral-850 transition"
              >
                ✕
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveRoot} className="p-6 space-y-4 text-right">
              
              {/* Root letters */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 font-urdu block">قرآنی مادہ (Root letters - space separated, e.g. ب ت ر)*</label>
                <input
                  type="text"
                  required
                  placeholder="ب ت ر"
                  value={formRoot}
                  onChange={(e) => setFormRoot(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu"
                />
              </div>

              {/* Masdar */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 font-urdu block">مصدر (Masdar)*</label>
                <input
                  type="text"
                  required
                  placeholder="بتر"
                  value={formMasdar}
                  onChange={(e) => setFormMasdar(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu"
                />
              </div>

              {/* Translation */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 font-urdu block">ترجمہ / مفہوم (Urdu Translation)*</label>
                <input
                  type="text"
                  required
                  placeholder="کاٹنا / دور کرنا"
                  value={formTranslation}
                  onChange={(e) => setFormTranslation(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu"
                />
              </div>

              {/* Urdu Derivative Words */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 font-urdu block">اردو میں مستعمل الفاظ (Urdu Derivatives)</label>
                <input
                  type="text"
                  placeholder="ابتر، بترا"
                  value={formUrduWords}
                  onChange={(e) => setFormUrduWords(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu"
                />
              </div>

              {/* Root Type */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 font-urdu block">مادے کی نوعیت (Root Type)</label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu cursor-pointer"
                >
                  <option value="صحیح">صحیح (Sound)</option>
                  <option value="معتل">معتل / کمزور (Weak)</option>
                </select>
              </div>

              {/* Quran Example */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 font-urdu block">قرآنی مثال (Quranic Example Verse)</label>
                <input
                  type="text"
                  placeholder="إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ"
                  value={formExample}
                  onChange={(e) => setFormExample(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu text-center"
                />
              </div>

              {/* Verse Reference */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-neutral-600 dark:text-neutral-400 font-urdu block">قرآنی حوالہ (Sura & Verse Reference)</label>
                <input
                  type="text"
                  placeholder="الکوثر: 3"
                  value={formRef}
                  onChange={(e) => setFormRef(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-mono text-center"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2 justify-end pt-3">
                <button
                  type="button"
                  onClick={() => { if (soundEnabled) clickAudio(); setShowAddModal(false); }}
                  className="px-4 py-2 text-xs font-bold font-urdu rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-700 dark:text-neutral-300 cursor-pointer"
                >
                  کینسل
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold font-urdu rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                >
                  محفوظ کریں (Save)
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
