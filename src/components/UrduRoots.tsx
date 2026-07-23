import React, { useState, useMemo, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { initialUrduRoots, UrduRoot } from '../data/urduRootsData';
import { 
  Search, BookOpen, Sparkles, Copy, Check, Bookmark, BookmarkCheck,
  Plus, RotateCcw, Share2, HelpCircle, List, Heart, Filter, 
  ArrowUpDown, FileText, Trash2, Edit2, Award, Zap, ChevronLeft, ChevronRight, Play
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { AdBlock } from './AdBlock';

export const UrduRoots: React.FC = () => {
  const { user, soundEnabled, clickAudio, chimeAudio } = useApp();
  
  // Local Database with persistence support
  const [roots, setRoots] = useState<UrduRoot[]>(() => {
    const saved = localStorage.getItem('nasfi_urdu_roots');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialUrduRoots;
      }
    }
    return initialUrduRoots;
  });

  // Save to localStorage whenever roots database changes
  useEffect(() => {
    localStorage.setItem('nasfi_urdu_roots', JSON.stringify(roots));
  }, [roots]);

  // States
  const [activeMode, setActiveMode] = useState<'directory' | 'ai-analyzer' | 'quiz'>('directory');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [selectedOrigin, setSelectedOrigin] = useState<string>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showBookmarksOnly, setShowBookmarksOnly] = useState(false);
  const [sortField, setSortField] = useState<keyof UrduRoot>('id');
  const [sortAsc, setSortAsc] = useState(true);

  // AI Analyzer states
  const [aiWordInput, setAiWordInput] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState<any | null>(null);
  const [aiError, setAiError] = useState('');

  // Admin form state
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingRoot, setEditingRoot] = useState<UrduRoot | null>(null);
  const [formRoot, setFormRoot] = useState('');
  const [formMeaning, setFormMeaning] = useState('');
  const [formDerived, setFormDerived] = useState('');
  const [formOrigin, setFormOrigin] = useState<'عربی الاصل' | 'فارسی الاصل' | 'خالص اردو / سنسکرت الاصل' | 'دیگر'>('عربی الاصل');
  const [formSentence, setFormSentence] = useState('');
  const [formPoet, setFormPoet] = useState('');

  // Bookmarks local state
  const [savedBookmarks, setSavedBookmarks] = useState<string[]>(() => {
    const saved = localStorage.getItem('nasfi_urdu_roots_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('nasfi_urdu_roots_bookmarks', JSON.stringify(savedBookmarks));
  }, [savedBookmarks]);

  // Quiz Mode states
  const [quizScore, setQuizScore] = useState(0);
  const [quizTotal, setQuizTotal] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState<{
    rootObj: UrduRoot;
    questionText: string;
    options: string[];
    correctIndex: number;
    userAnswer: number | null;
  } | null>(null);

  // Root of the Day
  const rootOfTheDay = useMemo(() => {
    const today = new Date();
    const index = (today.getFullYear() * 19 + today.getMonth() * 7 + today.getDate()) % roots.length;
    return roots[index] || roots[0];
  }, [roots]);

  // Generate Urdu Alphabet list
  const alphabet = useMemo(() => {
    return ['ا', 'ب', 'پ', 'ت', 'ٹ', 'ث', 'ج', 'چ', 'ح', 'خ', 'د', 'ڈ', 'ذ', 'ر', 'ڑ', 'ز', 'ژ', 'س', 'ش', 'ص', 'ض', 'ط', 'ظ', 'ع', 'غ', 'ف', 'ق', 'ک', 'گ', 'ل', 'م', 'ن', 'و', 'ہ', 'ی'];
  }, []);

  // Filter and Sort roots
  const filteredRoots = useMemo(() => {
    return roots.filter((item) => {
      // Search matches
      const query = searchQuery.trim().toLowerCase();
      const matchSearch = !query || 
        item.root.toLowerCase().includes(query) ||
        item.root.replace(/\s+/g, '').toLowerCase().includes(query.replace(/\s+/g, '')) ||
        item.meaning.toLowerCase().includes(query) ||
        item.derivedWords.toLowerCase().includes(query) ||
        (item.exampleSentence && item.exampleSentence.toLowerCase().includes(query)) ||
        (item.poetReference && item.poetReference.toLowerCase().includes(query));

      // Letter matches (first letter of the root)
      const firstChar = item.root.trim().charAt(0);
      const matchLetter = !selectedLetter || firstChar === selectedLetter;

      // Origin matches
      const matchOrigin = selectedOrigin === 'all' || item.origin === selectedOrigin;

      // Bookmarks match
      const matchBookmark = !showBookmarksOnly || savedBookmarks.includes(item.id);

      return matchSearch && matchLetter && matchOrigin && matchBookmark;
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
  }, [roots, searchQuery, selectedLetter, selectedOrigin, showBookmarksOnly, savedBookmarks, sortField, sortAsc]);

  // Copy handler
  const handleCopy = (item: UrduRoot) => {
    if (soundEnabled) clickAudio();
    const textToCopy = `اردو مادہ: [ ${item.root} ]\nاصل / مخرج: ${item.origin}\nمعنی: ${item.meaning}\nمشتق کلمات: ${item.derivedWords}\nمثال: ${item.exampleSentence || ''}\nشعری حوالہ: ${item.poetReference || ''}\nبشکریہ: نسفی ڈیجیٹل اکیڈمی (اردو اکیڈمی)`;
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
  const handleSort = (field: keyof UrduRoot) => {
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
    setSelectedOrigin('all');
    setShowBookmarksOnly(false);
  };

  // Admin operations
  const isAdmin = user?.role === 'admin';

  const handleOpenAdd = () => {
    if (soundEnabled) clickAudio();
    setEditingRoot(null);
    setFormRoot('');
    setFormMeaning('');
    setFormDerived('');
    setFormOrigin('عربی الاصل');
    setFormSentence('');
    setFormPoet('');
    setShowAddModal(true);
  };

  const handleOpenEdit = (item: UrduRoot) => {
    if (soundEnabled) clickAudio();
    setEditingRoot(item);
    setFormRoot(item.root);
    setFormMeaning(item.meaning);
    setFormDerived(item.derivedWords);
    setFormOrigin(item.origin);
    setFormSentence(item.exampleSentence || '');
    setFormPoet(item.poetReference || '');
    setShowAddModal(true);
  };

  const handleDeleteRoot = (id: string) => {
    if (soundEnabled) clickAudio();
    if (window.confirm('کیا آپ واقعی اس مادہ کو حذف کرنا چاہتے ہیں؟')) {
      setRoots(prev => prev.filter(r => r.id !== id));
    }
  };

  const handleSaveRoot = (e: React.FormEvent) => {
    e.preventDefault();
    if (soundEnabled) chimeAudio();

    if (!formRoot || !formMeaning || !formDerived) {
      alert('براہ کرم مادہ، معنی اور مشتق الفاظ لازمی پُر کریں۔');
      return;
    }

    if (editingRoot) {
      setRoots(prev => prev.map(r => r.id === editingRoot.id ? {
        ...r,
        root: formRoot.trim(),
        meaning: formMeaning.trim(),
        derivedWords: formDerived.trim(),
        origin: formOrigin,
        exampleSentence: formSentence.trim() || undefined,
        poetReference: formPoet.trim() || undefined
      } : r));
    } else {
      const nextId = `uroot-${Date.now()}`;
      const newRoot: UrduRoot = {
        id: nextId,
        root: formRoot.trim(),
        meaning: formMeaning.trim(),
        derivedWords: formDerived.trim(),
        origin: formOrigin,
        exampleSentence: formSentence.trim() || undefined,
        poetReference: formPoet.trim() || undefined
      };
      setRoots(prev => [newRoot, ...prev]);
    }

    setShowAddModal(false);
    setEditingRoot(null);
  };

  // Generate Urdu Root Quiz Question
  const generateQuizQuestion = () => {
    if (roots.length < 4) return;
    
    // Pick a random root
    const randIndex = Math.floor(Math.random() * roots.length);
    const rootObj = roots[randIndex];
    
    // Determine question type: 
    // 0: What is meaning of this root?
    // 1: Find root for these derived words
    const qType = Math.floor(Math.random() * 2);
    let questionText = '';
    let correctAnswer = '';
    
    if (qType === 0) {
      questionText = `مادہ "[ ${rootObj.root} ]" کا درست مفہوم کیا ہے؟`;
      correctAnswer = rootObj.meaning;
    } else {
      const displayDerived = rootObj.derivedWords.split(/[،,]/)[0];
      questionText = `مشتق لفظ "[ ${displayDerived} ]" کا مادہ (Root Letters) کون سا ہے؟`;
      correctAnswer = `مادہ: ${rootObj.root} (${rootObj.origin})`;
    }

    // Pick 3 random wrong options
    const optionsSet = new Set<string>();
    optionsSet.add(correctAnswer);

    while (optionsSet.size < 4) {
      const wrongObj = roots[Math.floor(Math.random() * roots.length)];
      if (wrongObj.id !== rootObj.id) {
        if (qType === 0) {
          optionsSet.add(wrongObj.meaning);
        } else {
          optionsSet.add(`مادہ: ${wrongObj.root} (${wrongObj.origin})`);
        }
      }
    }

    const optionsList = Array.from(optionsSet);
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
    setActiveMode('quiz');
    setQuizScore(0);
    setQuizTotal(0);
    generateQuizQuestion();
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

  // AI-powered dynamic root analysis
  const handleAiAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiWordInput.trim()) return;

    if (soundEnabled) clickAudio();
    setIsAnalyzing(true);
    setAiError('');
    setAiResult(null);

    try {
      const response = await fetch('/api/analyze-urdu-root', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word: aiWordInput.trim() })
      });

      if (!response.ok) {
        throw new Error('اے آئی سرور عارضی طور پر جواب دینے سے قاصر ہے۔');
      }

      const data = await response.json();
      setAiResult(data);
      if (soundEnabled) chimeAudio();
    } catch (err: any) {
      console.error(err);
      setAiError(err.message || 'کنکشن فیل! دوبارہ کوشش کریں۔');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-8" dir="rtl">
      
      {/* Top Premium Design Header Board */}
      <div className="relative rounded-3xl overflow-hidden border border-emerald-500/10 bg-gradient-to-br from-neutral-900 via-neutral-950 to-emerald-950 text-white p-6 md:p-8 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent -z-10 animate-pulse duration-[8000ms]" />
        
        <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
          <div className="text-right space-y-3.5 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold font-urdu">
              <Sparkles size={13} className="text-amber-400 animate-pulse" />
              مادہ شناسی و قواعدِ لغتِ اردو
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold font-urdu tracking-tight leading-tight bg-gradient-to-r from-emerald-100 via-amber-100 to-white bg-clip-text text-transparent">
              ایک ہزار اردو تعلیمی مادے (1000+ Urdu Roots)
            </h1>
            
            <p className="text-xs md:text-sm text-neutral-300 font-urdu leading-relaxed">
              اردو زبان میں مستعمل عربی، فارسی اور ہندی الاصل الفاظ کے مادوں (Root letters) کا جامع انسائیکلوپیڈیا۔ الفاظ کی جڑ، ان کی اصل، معانی، مشتقات اور تعلیمی گرامر کو سمجھنے کا دلفریب علمی شعبہ۔
            </p>
            
            {/* Quick counters */}
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                <span className="text-[11px] text-neutral-400 font-urdu">کل اردو مادے:</span>
                <span className="font-mono text-base font-black text-amber-400">1000+</span>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                <span className="text-[11px] text-neutral-400 font-urdu">مستعمل مشتقات:</span>
                <span className="font-mono text-base font-black text-emerald-400">3800+</span>
              </div>
              <div className="px-4 py-2 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                <span className="text-[11px] text-neutral-400 font-urdu">پسندیدہ مادے:</span>
                <span className="font-mono text-base font-black text-rose-400">{savedBookmarks.length}</span>
              </div>
            </div>
          </div>

          {/* Maddah of the Day Panel */}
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
              <div className="text-xs text-neutral-300 mt-1 font-urdu">مخرج: <strong className="text-white">{rootOfTheDay.origin}</strong></div>
            </div>

            <div className="text-right text-xs space-y-1 font-urdu">
              <div className="text-neutral-400">مفہوم / معنی: <span className="text-white font-medium">{rootOfTheDay.meaning}</span></div>
              <div className="text-neutral-400">مشتق الفاظ: <span className="text-amber-400 font-medium">{rootOfTheDay.derivedWords}</span></div>
              {rootOfTheDay.exampleSentence && (
                <div className="mt-2 p-1.5 rounded bg-black/30 border border-white/5 text-[10.5px] italic text-emerald-300">
                  "{rootOfTheDay.exampleSentence}"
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

      {/* Navigation Sub-Tabs */}
      <div className="flex flex-wrap gap-2 justify-between items-center border-b border-neutral-200 dark:border-neutral-850 pb-2">
        <div className="flex gap-2">
          <button
            onClick={() => { if (soundEnabled) clickAudio(); setActiveMode('directory'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-urdu flex items-center gap-1.5 transition cursor-pointer ${
              activeMode === 'directory' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/10' 
                : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
            }`}
          >
            <List size={14} />
            مادہ انسائیکلوپیڈیا (Directory)
          </button>
          <button
            onClick={() => { if (soundEnabled) clickAudio(); setActiveMode('ai-analyzer'); }}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-urdu flex items-center gap-1.5 transition cursor-pointer ${
              activeMode === 'ai-analyzer' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/10' 
                : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
            }`}
          >
            <Zap size={14} className="text-amber-500 animate-pulse" />
            اے آئی مادہ شناس (AI Analyzer)
          </button>
          <button
            onClick={startQuiz}
            className={`px-4 py-2 rounded-xl text-xs font-bold font-urdu flex items-center gap-1.5 transition cursor-pointer ${
              activeMode === 'quiz' 
                ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/10' 
                : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-800'
            }`}
          >
            <HelpCircle size={14} className="text-amber-500" />
            خودکار علمی کوئز (Practice Quiz)
          </button>
        </div>

        {/* Admin additions */}
        {isAdmin && activeMode === 'directory' && (
          <button
            onClick={handleOpenAdd}
            className="px-4 py-2 rounded-xl text-xs font-bold font-urdu bg-amber-500 hover:bg-amber-600 text-neutral-900 transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus size={14} />
            نیا اردو مادہ شامل کریں (Add Root)
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        
        {/* MODE 1: DIRECTORY */}
        {activeMode === 'directory' && (
          <motion.div
            key="directory-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-6"
          >
            
            {/* Search & Alphabet Grid */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-4 shadow-sm space-y-4">
              
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
                  <input
                    type="text"
                    placeholder="مادہ، معنی، مشتق کلمات یا شعری مثالیں تلاش کریں (مثال: عشق، خود، محبت)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-4 pr-10 py-2.5 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu"
                  />
                </div>

                <div className="flex gap-2 shrink-0">
                  <select
                    value={selectedOrigin}
                    onChange={(e) => { if (soundEnabled) clickAudio(); setSelectedOrigin(e.target.value); }}
                    className="px-3 py-2 text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu cursor-pointer"
                  >
                    <option value="all">تمام الاصل مادے</option>
                    <option value="عربی الاصل">عربی الاصل (Arabic Origin)</option>
                    <option value="فارسی الاصل">فارسی الاصل (Persian Origin)</option>
                    <option value="خالص اردو / سنسکرت الاصل">خالص اردو / سنسکرت</option>
                    <option value="دیگر">دیگر / ترکی الاصل</option>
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

                  {(selectedLetter || selectedOrigin !== 'all' || searchQuery || showBookmarksOnly) && (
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

              {/* Alphabet Grid */}
              <div className="space-y-1.5 border-t border-neutral-100 dark:border-neutral-850 pt-3">
                <span className="text-[10px] uppercase font-bold text-neutral-400 font-urdu block">حروفِ تہجی کے اعتبار سے تلاش کریں (Urdu Alphabet Filter):</span>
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

            {/* Google AdSense integration */}
            <div className="w-full">
              <AdBlock slotId="8899223344" format="auto" responsive={true} className="shadow-sm border-emerald-500/10" />
            </div>

            {/* List Table / Cards */}
            {filteredRoots.length === 0 ? (
              <div className="text-center py-12 rounded-3xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-850 space-y-3 font-urdu">
                <p className="text-sm font-bold text-neutral-500">تلاش کردہ معیار کے مطابق کوئی مادہ دستیاب نہیں ہے!</p>
                <button 
                  onClick={handleResetFilters}
                  className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold cursor-pointer"
                >
                  تلاش بحال کریں
                </button>
              </div>
            ) : (
              <>
                {/* Desktop View Table */}
                <div className="hidden md:block overflow-hidden rounded-2xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 shadow-sm">
                  <table className="w-full text-right border-collapse">
                    <thead>
                      <tr className="bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-850 text-xs font-black font-urdu text-neutral-700 dark:text-neutral-300">
                        <th onClick={() => handleSort('id')} className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none text-center w-16">
                          <div className="flex items-center justify-center gap-1">
                            <span>نمبر</span>
                            <ArrowUpDown size={11} className="opacity-50" />
                          </div>
                        </th>
                        <th onClick={() => handleSort('root')} className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none text-center w-36">
                          <div className="flex items-center justify-center gap-1">
                            <span>مادہ</span>
                            <ArrowUpDown size={11} className="opacity-50" />
                          </div>
                        </th>
                        <th onClick={() => handleSort('origin')} className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none text-center w-36">
                          <div className="flex items-center justify-center gap-1">
                            <span>مخرج الاصل</span>
                            <ArrowUpDown size={11} className="opacity-50" />
                          </div>
                        </th>
                        <th onClick={() => handleSort('meaning')} className="p-4 cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-850 transition select-none w-56">
                          <div className="flex items-center justify-start gap-1">
                            <span>معنی و مفہوم</span>
                            <ArrowUpDown size={11} className="opacity-50" />
                          </div>
                        </th>
                        <th className="p-4">مشتق اردو کلمات</th>
                        <th className="p-4 text-center w-28">شعری حوالہ</th>
                        <th className="p-4 text-center w-28">محفوظ / کاپی</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-neutral-200 dark:divide-neutral-850 text-xs font-urdu text-neutral-800 dark:text-neutral-200">
                      {filteredRoots.map((item, index) => {
                        const isBookmarked = savedBookmarks.includes(item.id);
                        return (
                          <tr key={item.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50 transition-colors">
                            <td className="p-4 text-center font-mono font-medium text-neutral-400">
                              {index + 1}
                            </td>
                            <td className="p-4 text-center">
                              <div className="px-2.5 py-1.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 inline-block font-bold">
                                <span className="text-red-600 dark:text-red-400 font-extrabold tracking-widest text-base font-urdu select-all">
                                  {item.root}
                                </span>
                              </div>
                            </td>
                            <td className="p-4 text-center font-bold text-neutral-600 dark:text-neutral-350">
                              <span className="bg-amber-500/10 text-amber-700 dark:text-amber-300 px-2 py-1 rounded-md">
                                {item.origin}
                              </span>
                            </td>
                            <td className="p-4 text-neutral-850 dark:text-neutral-100 font-medium leading-relaxed">
                              {item.meaning}
                            </td>
                            <td className="p-4">
                              <div className="text-emerald-800 dark:text-emerald-400 font-medium">
                                {item.derivedWords}
                              </div>
                            </td>
                            <td className="p-4 text-center">
                              {item.poetReference ? (
                                <span className="text-[10px] text-amber-600 truncate max-w-[150px] block font-medium" title={item.poetReference}>
                                  {item.poetReference.split(':')[0]}
                                </span>
                              ) : (
                                <span className="text-neutral-400">-</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center gap-1.5">
                                <button
                                  onClick={() => toggleBookmark(item.id)}
                                  className={`p-1.5 rounded-lg border cursor-pointer transition ${
                                    isBookmarked 
                                      ? 'bg-rose-50 dark:bg-rose-950/20 border-rose-200 text-rose-500' 
                                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-400 hover:text-rose-500'
                                  }`}
                                  title="محفوظ کریں"
                                >
                                  {isBookmarked ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
                                </button>
                                <button
                                  onClick={() => handleCopy(item)}
                                  className={`p-1.5 rounded-lg border cursor-pointer transition ${
                                    copiedId === item.id 
                                      ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200 text-emerald-600' 
                                      : 'border-neutral-200 dark:border-neutral-800 text-neutral-400 hover:text-emerald-600'
                                  }`}
                                  title="کاپی معلومات"
                                >
                                  {copiedId === item.id ? <Check size={14} /> : <Copy size={14} />}
                                </button>

                                {isAdmin && (
                                  <>
                                    <button
                                      onClick={() => handleOpenEdit(item)}
                                      className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-amber-500 hover:bg-neutral-50 dark:hover:bg-neutral-850 cursor-pointer"
                                    >
                                      <Edit2 size={13} />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteRoot(item.id)}
                                      className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-rose-500 hover:bg-neutral-50 dark:hover:bg-neutral-850 cursor-pointer"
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

                {/* Mobile View Cards */}
                <div className="grid grid-cols-1 gap-4 md:hidden">
                  {filteredRoots.map((item, index) => {
                    const isBookmarked = savedBookmarks.includes(item.id);
                    return (
                      <div key={item.id} className="rounded-2xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-4 space-y-3 shadow-sm text-right">
                        <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-2">
                          <span className="text-xs text-neutral-400 font-mono">نمبر: {index + 1}</span>
                          <span className="bg-amber-500/10 text-amber-700 dark:text-amber-300 text-[10px] px-2 py-0.5 rounded-md font-bold">
                            {item.origin}
                          </span>
                        </div>

                        <div className="flex items-center gap-4">
                          <div className="px-3.5 py-1.5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 rounded-xl">
                            <span className="text-xl font-bold text-red-500 font-urdu tracking-widest">{item.root}</span>
                          </div>
                          <div>
                            <h4 className="text-[10px] text-neutral-400 font-urdu">معنی (Meaning)</h4>
                            <p className="text-xs font-bold text-neutral-800 dark:text-white font-urdu">{item.meaning}</p>
                          </div>
                        </div>

                        <div className="text-xs space-y-1 font-urdu text-neutral-600 dark:text-neutral-300">
                          <div><strong>مشتقات:</strong> {item.derivedWords}</div>
                          {item.exampleSentence && <div><strong>جملہ:</strong> {item.exampleSentence}</div>}
                          {item.poetReference && <div className="text-amber-600 dark:text-amber-500 text-[11px] italic"><strong>شعر:</strong> {item.poetReference}</div>}
                        </div>

                        <div className="flex gap-2 pt-2 border-t border-neutral-100 dark:border-neutral-800 justify-end">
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
                    );
                  })}
                </div>
              </>
            )}

          </motion.div>
        )}

        {/* MODE 2: AI ANALYZER */}
        {activeMode === 'ai-analyzer' && (
          <motion.div
            key="ai-view"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="max-w-2xl mx-auto space-y-6"
          >
            <div className="rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-6 shadow-xl text-center space-y-4">
              <Sparkles className="text-amber-500 animate-bounce mx-auto" size={32} />
              <h3 className="font-extrabold text-lg font-urdu text-neutral-800 dark:text-white">
                اے آئی مادہ شناس اور تجزیہ کار (AI Roots Analyzer)
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu max-w-lg mx-auto">
                اردو کا کوئی بھی کلمہ یا لفظ درج کریں۔ ہمارا اے آئی ماڈل فوری طور پر اس کے بنیادی حروف (مادہ)، لغوی معنی، زبان کی اصل، اور متعلقہ شعر تلاش کر کے مکمل تفصیل فراہم کرے گا۔
              </p>

              <form onSubmit={handleAiAnalyze} className="flex gap-2 max-w-md mx-auto pt-2">
                <input
                  type="text"
                  dir="rtl"
                  value={aiWordInput}
                  onChange={(e) => setAiWordInput(e.target.value)}
                  placeholder="کوئی بھی لفظ درج کریں (جیسے: تخلیق، دیوانہ، اخلاق)..."
                  className="flex-1 px-4 py-2.5 text-sm rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-right font-urdu"
                />
                <button
                  type="submit"
                  disabled={isAnalyzing || !aiWordInput.trim()}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs font-urdu transition disabled:opacity-50 cursor-pointer"
                >
                  {isAnalyzing ? 'تجزیہ ہو رہا ہے...' : 'مادہ دریافت کریں'}
                </button>
              </form>

              {aiError && (
                <div className="p-3 bg-rose-500/10 text-rose-500 rounded-xl text-xs font-urdu">
                  {aiError}
                </div>
              )}
            </div>

            {/* AI Results Display */}
            {aiResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-amber-500/20 bg-gradient-to-br from-white to-amber-50/20 dark:from-neutral-900 dark:to-neutral-900 p-6 md:p-8 shadow-2xl space-y-6 text-right"
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-neutral-100 dark:border-neutral-800 pb-4">
                  <div>
                    <span className="text-[10px] text-amber-600 dark:text-amber-400 font-bold uppercase block mb-1">کلمہ / لفظ</span>
                    <h4 className="text-3xl font-black text-emerald-800 dark:text-emerald-400 font-urdu">{aiResult.word}</h4>
                  </div>
                  <div className="px-4 py-2 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-center shrink-0">
                    <span className="text-[10px] text-amber-600 block mb-0.5">زبان / مخرج</span>
                    <span className="font-bold text-neutral-800 dark:text-amber-300 font-urdu">{aiResult.origin}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-urdu text-sm text-neutral-700 dark:text-neutral-300">
                  <div className="space-y-4">
                    <div className="p-4 bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 rounded-2xl text-center">
                      <span className="text-xs text-neutral-400 block mb-1">اصل مادہ (Root letters)</span>
                      <span className="text-4xl font-black text-red-500 tracking-widest leading-none">{aiResult.root}</span>
                    </div>

                    <div>
                      <h5 className="font-bold text-neutral-400 mb-1">بنیادی معنی:</h5>
                      <p className="text-base font-medium text-neutral-900 dark:text-white leading-relaxed">{aiResult.meaning}</p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h5 className="font-bold text-neutral-400 mb-1">اس مادہ سے بننے والے دیگر الفاظ:</h5>
                      <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400 leading-relaxed">{aiResult.derivedWords}</p>
                    </div>

                    <div>
                      <h5 className="font-bold text-neutral-400 mb-1">صرفی و لغوی وضاحت:</h5>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-loose">{aiResult.explanation}</p>
                    </div>
                  </div>
                </div>

                {/* Poetry Reference from AI */}
                {aiResult.poetry && aiResult.poetry.verse1 && (
                  <div className="p-5 rounded-2xl bg-gradient-to-l from-amber-500/5 to-transparent border-r-4 border-amber-500 space-y-4">
                    <h5 className="font-bold text-amber-600 dark:text-amber-400 text-xs flex items-center gap-1.5 font-urdu">
                      <Award size={14} />
                      منتخب مستند شعر (Poetry Reference)
                    </h5>
                    <div className="text-center space-y-2">
                      <p className="text-xl font-bold font-urdu text-neutral-850 dark:text-white leading-loose">
                        "{aiResult.poetry.verse1}" <br />
                        "{aiResult.poetry.verse2}"
                      </p>
                      <span className="inline-block bg-neutral-100 dark:bg-neutral-800 px-3 py-1 rounded-full text-xs text-neutral-600 dark:text-neutral-300 font-urdu font-bold">
                        {aiResult.poetry.poet}
                      </span>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-4 border-t border-dashed border-neutral-150 dark:border-neutral-800 justify-end">
                  <button
                    onClick={() => {
                      const text = `کلمہ: ${aiResult.word}\nمادہ: ${aiResult.root}\nاصل: ${aiResult.origin}\nمعنی: ${aiResult.meaning}\nمشتقات: ${aiResult.derivedWords}\nوضاحت: ${aiResult.explanation}\nبشکریہ: اے آئی مادہ شناس نسفی اکیڈمی`;
                      navigator.clipboard.writeText(text);
                      if (soundEnabled) chimeAudio();
                      alert('معلومات کاپی کر دی گئی ہیں!');
                    }}
                    className="px-4 py-2 rounded-xl text-xs font-bold border border-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/5 transition font-urdu flex items-center gap-1.5 cursor-pointer"
                  >
                    <Copy size={13} />
                    نتائج کاپی کریں
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* MODE 3: PRACTICE QUIZ */}
        {activeMode === 'quiz' && (
          <motion.div
            key="quiz-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="max-w-xl mx-auto rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-6 shadow-xl space-y-6"
          >
            <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-3">
              <h3 className="font-extrabold text-base font-urdu text-neutral-800 dark:text-white flex items-center gap-2">
                <HelpCircle className="text-emerald-600" size={18} />
                اردو مادوں کی مشق اور جانچ
              </h3>
              <button 
                onClick={() => setActiveMode('directory')}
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

                  {!currentQuestion.questionText.includes('مادہ') && (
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
                    <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-[11px] font-urdu text-neutral-600 dark:text-neutral-350 leading-relaxed text-right">
                      <strong>علمی تشریح:</strong> اردو مادہ <strong className="text-red-500 font-mono">{currentQuestion.rootObj.root}</strong> کا مخرج <strong className="text-neutral-800 dark:text-white">"{currentQuestion.rootObj.origin}"</strong> ہے جس کا لغوی معنی <strong>"{currentQuestion.rootObj.meaning}"</strong> ہے۔ اس سے ماخوذ الفاظ یہ ہیں: <strong>{currentQuestion.rootObj.derivedWords}</strong>۔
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
          </motion.div>
        )}

      </AnimatePresence>

      {/* ADMIN ADD/EDIT MODAL */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto" dir="rtl">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl text-right"
          >
            <h3 className="text-lg font-bold font-urdu text-neutral-800 dark:text-white border-b pb-2">
              {editingRoot ? 'اردو مادہ میں ترمیم کریں' : 'نیا اردو مادہ شامل کریں'}
            </h3>

            <form onSubmit={handleSaveRoot} className="space-y-3 text-xs font-urdu text-neutral-600 dark:text-neutral-300">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-bold">مادہ حروف (جیسے: ع ش ق)</label>
                  <input
                    type="text"
                    required
                    value={formRoot}
                    onChange={(e) => setFormRoot(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 font-bold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="font-bold">اصل مخرج</label>
                  <select
                    value={formOrigin}
                    onChange={(e: any) => setFormOrigin(e.target.value)}
                    className="w-full p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 font-bold"
                  >
                    <option value="عربی الاصل">عربی الاصل</option>
                    <option value="فارسی الاصل">فارسی الاصل</option>
                    <option value="خالص اردو / سنسکرت الاصل">خالص اردو / سنسکرت الاصل</option>
                    <option value="دیگر">دیگر</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-bold">بنیادی معنی و مفہوم</label>
                <input
                  type="text"
                  required
                  value={formMeaning}
                  onChange={(e) => setFormMeaning(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold">مشتق اردو کلمات (جیسے: عشق، عاشق، معشوق)</label>
                <input
                  type="text"
                  required
                  value={formDerived}
                  onChange={(e) => setFormDerived(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-emerald-600 font-bold"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold">مثالی جملہ (اختیاری)</label>
                <input
                  type="text"
                  value={formSentence}
                  onChange={(e) => setFormSentence(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950"
                />
              </div>

              <div className="space-y-1">
                <label className="font-bold">شعری یا ادبی حوالہ (مثال: شاعر: پہلا مصرعہ / دوسرا مصرعہ)</label>
                <input
                  type="text"
                  value={formPoet}
                  onChange={(e) => setFormPoet(e.target.value)}
                  className="w-full p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950"
                />
              </div>

              <div className="flex gap-2.5 pt-3 border-t">
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold cursor-pointer"
                >
                  محفوظ کریں
                </button>
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-500 font-bold cursor-pointer"
                >
                  کینسل
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

    </div>
  );
};
