import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { AdBanner } from './AdBanner';
import { AdBlock } from './AdBlock';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  HelpCircle, 
  BookOpen, 
  Save, 
  Trash2, 
  Search, 
  Bookmark, 
  Globe, 
  Compass, 
  BrainCircuit, 
  ArrowLeftRight,
  Clipboard,
  Check,
  AlertCircle
} from 'lucide-react';

interface SolvedItem {
  id: string;
  ibarat: string;
  mode: 'resolve' | 'wordByWord' | 'translate';
  title: string;
  timestamp: string;
  vocalized?: string;
  translation?: string;
  syntaxAnalysis?: { element: string; syntacticRole: string; irabStatus: string }[];
  finalComposition?: string;
  vocalizationTips?: string;
  words?: { arabic: string; type: string; maddah: string; bab: string; urduMeaning: string; explanation: string }[];
  urduTranslation?: string;
  grammaticalTricks?: string[];
  commonPitfalls?: string;
}

export const ArabicTextResolver: React.FC = () => {
  const { language, clickAudio, chimeAudio } = useApp();

  // State managers
  const [inputText, setInputText] = useState('');
  const [selectedMode, setSelectedMode] = useState<'resolve' | 'wordByWord' | 'translate'>('resolve');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [resolvedResult, setResolvedResult] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'resolver' | 'library'>('resolver');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Counters for tracking every 3rd resolve action
  const [actionCounts, setActionCounts] = useState<{
    resolve: number;
    wordByWord: number;
    translate: number;
  }>(() => {
    const saved = localStorage.getItem('nasfi_resolver_counts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        // ignore
      }
    }
    return { resolve: 0, wordByWord: 0, translate: 0 };
  });

  const [adPopupOpen, setAdPopupOpen] = useState(false);
  const [adPopupType, setAdPopupType] = useState<'resolve' | 'wordByWord' | 'translate'>('resolve');
  const [adPopupCountdown, setAdPopupCountdown] = useState(5);

  // Ad popup countdown timer
  useEffect(() => {
    let timer: any;
    if (adPopupOpen && adPopupCountdown > 0) {
      timer = setInterval(() => {
        setAdPopupCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [adPopupOpen, adPopupCountdown]);

  // Library State (persisted via localStorage)
  const [savedLibrary, setSavedLibrary] = useState<SolvedItem[]>(() => {
    const saved = localStorage.getItem('nasfi_solved_arabic_library');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('nasfi_solved_arabic_library', JSON.stringify(savedLibrary));
  }, [savedLibrary]);

  // Quick template phrases for students to try instantly
  const templates = [
    {
      title: 'بغیر اعراب حدیث',
      text: 'انما الاعمال بالنيات وانما لكل امرئ ما نوى',
    },
    {
      title: 'صرفی و نحوی کہاوت',
      text: 'من جد وجد ومن زرع حصد ومن سار على الدرب وصل',
    },
    {
      title: 'جامع قرآنی دعا',
      text: 'ربنا اتنا في الدنيا حسنة وفي الاخرة حسنة وقنا عذاب النار',
    },
    {
      title: 'نحوی شعر و حکمت',
      text: 'اذا رايت نيوب الليث بارزة فلا تظن ان الليث يبتسم',
    },
  ];

  const handleTemplateClick = (text: string) => {
    clickAudio();
    setInputText(text);
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    chimeAudio();
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Resolve Arabic logic (hits our server proxy endpoint /api/resolve-arabic)
  const handleResolve = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) {
      setErrorMsg('براہ کرم کوئی عربی فقرہ یا عبارت یہاں درج کریں!');
      return;
    }

    clickAudio();
    setIsLoading(true);
    setErrorMsg('');
    setResolvedResult(null);

    try {
      const response = await fetch('/api/resolve-arabic', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ibarat: inputText.trim(),
          mode: selectedMode,
        }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'سرور سے رابطہ قائم نہیں ہو سکا۔');
      }

      const data = await response.json();
      setResolvedResult(data);
      chimeAudio();

      // Increment mode-specific action counter to trigger Ad after every 3rd chat/request
      const modeKey = selectedMode;
      setActionCounts((prev) => {
        const nextCount = (prev[modeKey] || 0) + 1;
        const updated = { ...prev, [modeKey]: nextCount };
        localStorage.setItem('nasfi_resolver_counts', JSON.stringify(updated));

        // Trigger Google AdSense ad modal if the count is a multiple of 3
        if (nextCount % 3 === 0) {
          setAdPopupType(modeKey);
          setAdPopupCountdown(5);
          setAdPopupOpen(true);
        }
        return updated;
      });
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'عربی عبارت کا حل نکالنے میں ایک غیر متوقع خرابی پیش آئی ہے۔');
    } finally {
      setIsLoading(false);
    }
  };

  // Save resolved results to personal library
  const handleSaveToLibrary = () => {
    if (!resolvedResult) return;
    clickAudio();

    // Check if already exists to avoid duplicates
    const isAlreadySaved = savedLibrary.some(
      (item) => item.ibarat.trim() === inputText.trim() && item.mode === selectedMode
    );

    if (isAlreadySaved) {
      alert('یہ عبارت پہلے سے ہی آپ کی محفوظ کردہ لائبریری میں موجود ہے!');
      return;
    }

    const newItem: SolvedItem = {
      id: 'solved-' + Date.now(),
      ibarat: inputText.trim(),
      mode: selectedMode,
      title: inputText.trim().split(' ').slice(0, 4).join(' ') + '...',
      timestamp: new Date().toLocaleDateString('ur-PK', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      ...resolvedResult,
    };

    setSavedLibrary([newItem, ...savedLibrary]);
    chimeAudio();
    alert('عبارت اور اس کا مفصل حل کامیابی سے آپ کی پرسنل لائبریری میں محفوظ کر دیا گیا ہے!');
  };

  // Load a saved item from local library back to the interactive view
  const handleLoadSavedItem = (item: SolvedItem) => {
    clickAudio();
    setInputText(item.ibarat);
    setSelectedMode(item.mode);
    setResolvedResult(item);
    setActiveTab('resolver');
  };

  const handleDeleteSavedItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    clickAudio();
    if (window.confirm('کیا آپ واقعی اس محفوظ کردہ حل کو حذف کرنا چاہتے ہیں؟')) {
      setSavedLibrary(savedLibrary.filter((item) => item.id !== id));
    }
  };

  const filteredLibrary = savedLibrary.filter(
    (item) =>
      item.ibarat.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.urduTranslation && item.urduTranslation.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (item.translation && item.translation.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6 text-right font-urdu">
      {/* Title Header with Icon */}
      <div className="rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-6 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 h-2 bg-gradient-to-r from-emerald-600 to-amber-500 w-full" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 justify-end">
              <h2 className="text-xl sm:text-2xl font-black text-emerald-800 dark:text-emerald-400">
                رہنمائے ترکیب و ترجمہ (Arabic Text Syntax Coach)
              </h2>
              <BrainCircuit className="text-emerald-600" size={26} />
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-serif leading-relaxed">
              مدارس کے تلامذہ اور عربی عبارت میں خوف محسوس کرنے والے طلبہ کے لیے جادوئی حل! اب کسی بھی بغیر اعراب والی مشکل عربی عبارت کا صرفی و نحوی تجزیہ، ترکیبِ نحوی اور با محاورہ ترجمہ منٹوں میں حل کریں۔
            </p>
          </div>
          <div className="flex items-center justify-center gap-2 self-center shrink-0">
            <button
              onClick={() => {
                clickAudio();
                setActiveTab('resolver');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                activeTab === 'resolver'
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                  : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-350 hover:bg-neutral-100'
              }`}
            >
              عبارت حل کریں
            </button>
            <button
              onClick={() => {
                clickAudio();
                setActiveTab('library');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                activeTab === 'library'
                  ? 'bg-amber-500 border-amber-500 text-neutral-950 shadow-md'
                  : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-350 hover:bg-neutral-100'
              }`}
            >
              <Bookmark size={13} />
              میری لائبریری ({savedLibrary.length})
            </button>
          </div>
        </div>
      </div>

      {/* Main Tab Views */}
      {activeTab === 'resolver' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Form & Tools */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-neutral-250 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-neutral-800 dark:text-neutral-100 border-b border-neutral-100 dark:border-neutral-800 pb-2 flex items-center justify-end gap-1.5">
                اپنی عربی عبارت یہاں پیسٹ کریں
                <Compass size={16} className="text-emerald-600" />
              </h3>

              {/* Quick try-out templates */}
              <div>
                <span className="text-[10px] text-neutral-450 block mb-1.5 font-bold">جلدی سے تجربہ کرنے کے لیے نمونے پر کلک کریں:</span>
                <div className="flex flex-wrap gap-1.5 justify-end">
                  {templates.map((tpl, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleTemplateClick(tpl.text)}
                      className="text-[10px] px-2.5 py-1 rounded-lg bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 text-emerald-700 dark:text-emerald-400 hover:border-emerald-500 transition cursor-pointer font-bold"
                    >
                      {tpl.title}
                    </button>
                  ))}
                </div>
              </div>

              <form onSubmit={handleResolve} className="space-y-4">
                <div>
                  <textarea
                    rows={4}
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    className="w-full text-sm rounded-xl border border-neutral-200 dark:border-neutral-850 p-3 bg-neutral-50 dark:bg-neutral-950 text-right font-serif leading-loose font-bold focus:ring-1 focus:ring-emerald-500 outline-none text-neutral-850 dark:text-neutral-100"
                    placeholder="کتاب یا سبق سے وہ عربی فقرہ یا عبارت یہاں لکھیں جس کو حل کرنا چاہتے ہیں... (مثال: العلم في الصغر كالنقش على الحجر)"
                    dir="rtl"
                  />
                </div>

                {/* Mode Tabs inside form */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-neutral-450 font-bold block">مطلوبہ حل کی نوعیت کا انتخاب کریں:</label>
                  <div className="grid grid-cols-3 gap-1 p-1 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 rounded-xl">
                    <button
                      type="button"
                      onClick={() => { clickAudio(); setSelectedMode('resolve'); }}
                      className={`py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                        selectedMode === 'resolve'
                          ? 'bg-white dark:bg-neutral-850 text-emerald-700 dark:text-emerald-400 shadow-sm'
                          : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700'
                      }`}
                    >
                      اعراب و ترکیبِ نحوی
                    </button>
                    <button
                      type="button"
                      onClick={() => { clickAudio(); setSelectedMode('wordByWord'); }}
                      className={`py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                        selectedMode === 'wordByWord'
                          ? 'bg-white dark:bg-neutral-850 text-emerald-700 dark:text-emerald-400 shadow-sm'
                          : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700'
                      }`}
                    >
                      کلمہ کلمہ صرفی حل
                    </button>
                    <button
                      type="button"
                      onClick={() => { clickAudio(); setSelectedMode('translate'); }}
                      className={`py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                        selectedMode === 'translate'
                          ? 'bg-white dark:bg-neutral-850 text-emerald-700 dark:text-emerald-400 shadow-sm'
                          : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700'
                      }`}
                    >
                      با محاورہ اردو ترجمہ
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 text-white font-black text-xs shadow-md hover:from-emerald-700 hover:to-emerald-800 transition duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isLoading ? (
                    <>
                      <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                      عبارت کا جادوئی حل نکالا جا رہا ہے...
                    </>
                  ) : (
                    <>
                      <Sparkles size={14} className="animate-pulse text-amber-300" />
                      عبارت حل کریں (Solve Ibarat)
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Quick coaching guide */}
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 p-4 space-y-2.5">
              <h4 className="font-extrabold text-[11.5px] text-amber-600 flex items-center justify-end gap-1">
                عبارت حل کرنے کے بعد کے اہم اقدامات
                <HelpCircle size={13} />
              </h4>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-400 leading-loose">
                1۔ عبارت کو آواز کے ساتھ پڑھنے کی مشق کریں تاکہ تلفظ کی کمزوری ختم ہو۔
                <br />
                2۔ کلمہ بہ کلمہ ٹیبل کو دیکھ کر اسم، فعل اور حرف کی تمیز کرنا سیکھیں۔
                <br />
                3۔ حل کو <strong>محفوظ کریں</strong> بٹن سے اپنی پرسنل لائبریری میں شامل کر لیں تاکہ امتحان کی تیاری کے وقت بنا انٹرنیٹ کے اس کا مطالعہ کیا جا سکے۔
              </p>
            </div>

            {/* Google AdSense container inside left sidebar */}
            <AdBanner />
          </div>

          {/* Right Column: Displaying results of resolving */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* If loading subtext */}
            {isLoading && (
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-8 text-center space-y-4 shadow-sm">
                <div className="flex justify-center">
                  <div className="relative h-12 w-12 flex items-center justify-center">
                    <span className="absolute inset-0 border-4 border-emerald-500/10 rounded-full" />
                    <span className="absolute inset-0 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin" />
                    <BrainCircuit size={18} className="text-emerald-600" />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-bold text-sm text-neutral-800 dark:text-neutral-100 animate-pulse">عبارت کا جادوئی حل تیار کیا جا رہا ہے...</h4>
                  <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium italic">"پریشان نہ ہوں! ہم عربی زبان کے صرفی و نحوی قواعد کے مطابق اعراب اور ترکیب مرتب کر رہے ہیں۔"</p>
                </div>
                <div className="text-[10px] text-neutral-450 leading-relaxed max-w-sm mx-auto">
                  یہ اے آئی نظام عربی عبارت کو حرف بہ حرف پرکھتا ہے، مشکل ابواب کا تعین کرتا ہے اور ایک ماہر استاد کی طرح جملے کا تانا بانا حل کرتا ہے۔
                </div>
              </div>
            )}

            {/* Error handling */}
            {errorMsg && (
              <div className="rounded-2xl border border-rose-500/10 bg-rose-500/5 p-4 flex items-center gap-3 justify-end text-right">
                <div className="space-y-0.5">
                  <h4 className="font-bold text-xs text-rose-700 dark:text-rose-400">عبارت حل کرنے میں رکاوٹ آئی ہے</h4>
                  <p className="text-[10px] text-neutral-500">{errorMsg}</p>
                </div>
                <AlertCircle className="text-rose-600" size={18} />
              </div>
            )}

            {/* If no result yet */}
            {!isLoading && !resolvedResult && !errorMsg && (
              <div className="rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-10 text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-emerald-500/5 flex items-center justify-center mx-auto text-emerald-600">
                  <BookOpen size={20} />
                </div>
                <h4 className="font-bold text-sm text-neutral-700 dark:text-neutral-200">حل شدہ عبارت یہاں نمودار ہوگی</h4>
                <p className="text-[10.5px] text-neutral-450 max-w-md mx-auto leading-relaxed">
                  بائیں ہاتھ پر کوئی بھی عبارت یا جملہ لکھیں، مطلوبہ طریقہ کار چنیں اور "عبارت حل کریں" پر کلک کریں۔ ہمارا خودکار استاد آپ کو اس کا مکمل حل، ترکیبِ نحوی اور مادہ بتائے گا!
                </p>
              </div>
            )}

            {/* RESOLVED RESULT DISPLAY PANEL */}
            {!isLoading && resolvedResult && (
              <div className="rounded-2xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-6 shadow-md space-y-6">
                
                {/* Result header & Save option */}
                <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
                  <button
                    onClick={handleSaveToLibrary}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-amber-500 hover:bg-amber-600 text-neutral-950 rounded-lg text-[10.5px] font-bold cursor-pointer transition shadow-sm"
                  >
                    <Save size={12} />
                    اس حل کو پرسنل لائبریری میں محفوظ کریں
                  </button>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] uppercase font-black text-emerald-700 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                      {selectedMode === 'resolve' && 'اعراب و ترکیبِ نحوی'}
                      {selectedMode === 'wordByWord' && 'صرفی کلمہ تجزیہ'}
                      {selectedMode === 'translate' && 'با محاورہ اردو مربی'}
                    </span>
                    <h3 className="font-black text-xs text-neutral-800 dark:text-neutral-150">عربی عبارت کا تفصیلی حاصلِ مطالعہ</h3>
                  </div>
                </div>

                {/* Vocalized arabic block with full diacritics */}
                <div className="p-5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 space-y-3 relative overflow-hidden">
                  <span className="absolute top-2 left-2 text-[8px] font-black uppercase text-neutral-400 select-none">Vocalized Text</span>
                  <div className="text-center space-y-2">
                    <span className="text-[10px] text-neutral-500 block">زیر، زبر، پیش کے ساتھ عبارت (مفتوح و مجرور):</span>
                    <p 
                      className="font-serif font-bold text-lg sm:text-2xl text-emerald-900 dark:text-emerald-300 leading-loose select-all tracking-wide text-center"
                      dir="rtl"
                    >
                      {resolvedResult.ibarat || inputText}
                    </p>
                  </div>
                  <div className="flex justify-center">
                    <button
                      onClick={() => copyToClipboard(resolvedResult.ibarat || inputText, 'main-ar')}
                      className="flex items-center gap-1 text-[9px] font-bold text-neutral-450 hover:text-emerald-600 transition"
                    >
                      {copiedId === 'main-ar' ? (
                        <>
                          <Check size={10} className="text-emerald-600" />
                          نقل کر لیا گیا!
                        </>
                      ) : (
                        <>
                          <Clipboard size={10} />
                          عبارت کاپی کریں
                        </>
                      )}
                    </button>
                  </div>
                </div>

                {/* Mode-specific content displays */}

                {/* MODE: RESOLVE (SYNTAX) */}
                {selectedMode === 'resolve' && (
                  <div className="space-y-6">
                    
                    {/* Sincere Translation */}
                    <div className="space-y-1">
                      <span className="text-[10px] text-neutral-450 font-bold block">آسان اردو ترجمہ:</span>
                      <p className="text-xs text-neutral-800 dark:text-neutral-100 font-bold bg-amber-500/5 p-3 rounded-xl border border-amber-500/10">
                        {resolvedResult.translation}
                      </p>
                    </div>

                    {/* Syntax Table */}
                    {resolvedResult.syntaxAnalysis && resolvedResult.syntaxAnalysis.length > 0 && (
                      <div className="space-y-2.5">
                        <span className="text-[10px] text-neutral-450 font-bold block">ترکیبِ نحوی کا تفصیلی نقشہ (Syntactic Breakdown Table):</span>
                        <div className="overflow-x-auto rounded-xl border border-neutral-105">
                          <table className="w-full text-xs text-right" dir="rtl">
                            <thead>
                              <tr className="bg-neutral-50 dark:bg-neutral-950 text-neutral-600 border-b border-neutral-105">
                                <th className="p-2.5 font-extrabold">کلمہ / کلمہ جز</th>
                                <th className="p-2.5 font-extrabold">نحوی کردار (Sytactic Role)</th>
                                <th className="p-2.5 font-extrabold">اعرابی حالت اور وجہ</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-neutral-105">
                              {resolvedResult.syntaxAnalysis.map((row: any, i: number) => (
                                <tr key={i} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50">
                                  <td className="p-2.5 font-serif font-bold text-neutral-900 dark:text-neutral-100 text-sm">{row.element}</td>
                                  <td className="p-2.5 text-emerald-800 dark:text-emerald-400 font-bold">{row.syntacticRole}</td>
                                  <td className="p-2.5 text-neutral-500">{row.irabStatus}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    )}

                    {/* Final sentence composition structure */}
                    {resolvedResult.finalComposition && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] text-neutral-450 font-bold block">آخری نحوی خلاصہ (Final Composition Summary):</span>
                        <div className="bg-neutral-50 dark:bg-neutral-950 p-3.5 rounded-xl border border-neutral-200 dark:border-neutral-850 text-xs leading-relaxed text-neutral-700 dark:text-neutral-300">
                          {resolvedResult.finalComposition}
                        </div>
                      </div>
                    )}

                    {/* Vocalization tips and pronunciation guides */}
                    {resolvedResult.vocalizationTips && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] text-neutral-450 font-bold block">طلبہ کے لیے اہم اعرابی اشارے و معاون تجاویز (Reading Tricks):</span>
                        <div className="bg-emerald-500/5 p-3.5 rounded-xl border border-emerald-500/10 text-xs leading-loose text-emerald-900 dark:text-emerald-400">
                          {resolvedResult.vocalizationTips}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* MODE: WORD BY WORD */}
                {selectedMode === 'wordByWord' && resolvedResult.words && resolvedResult.words.length > 0 && (
                  <div className="space-y-4">
                    <span className="text-[10px] text-neutral-450 font-bold block">لفظ بہ لفظ صرفی و لغوی نقشہ (Word-by-word Morphological analysis):</span>
                    <div className="overflow-x-auto rounded-xl border border-neutral-105">
                      <table className="w-full text-xs text-right" dir="rtl">
                        <thead>
                          <tr className="bg-neutral-50 dark:bg-neutral-950 text-neutral-600 border-b border-neutral-105">
                            <th className="p-2.5 font-extrabold">کلمہ مبارکہ</th>
                            <th className="p-2.5 font-extrabold">نوعیت</th>
                            <th className="p-2.5 font-extrabold">مادہ اصلی / Root</th>
                            <th className="p-2.5 font-extrabold">صرفی باب / Bab</th>
                            <th className="p-2.5 font-extrabold">اردو معنی</th>
                            <th className="p-2.5 font-extrabold">نحوی یا کلماتی کردار</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-neutral-105">
                          {resolvedResult.words.map((w: any, i: number) => (
                            <tr key={i} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-900/50">
                              <td className="p-2.5 font-serif font-bold text-neutral-900 dark:text-neutral-100 text-sm bg-neutral-50/20">{w.arabic}</td>
                              <td className="p-2.5">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                                  w.type === 'اسم' ? 'bg-blue-50 text-blue-700 border border-blue-100' :
                                  w.type === 'فعل' ? 'bg-amber-50 text-amber-700 border border-amber-100' :
                                  'bg-neutral-50 text-neutral-600 border border-neutral-200'
                                }`}>
                                  {w.type}
                                </span>
                              </td>
                              <td className="p-2.5 text-center font-bold font-mono text-emerald-800 dark:text-emerald-400" dir="ltr">{w.maddah}</td>
                              <td className="p-2.5 text-amber-700 dark:text-amber-400 font-bold">{w.bab}</td>
                              <td className="p-2.5 text-neutral-900 dark:text-neutral-150 font-bold">{w.urduMeaning}</td>
                              <td className="p-2.5 text-neutral-500 leading-relaxed text-[10.5px]">{w.explanation}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* MODE: TRANSLATE */}
                {selectedMode === 'translate' && (
                  <div className="space-y-6">
                    
                    {/* Sincere Sourced translation */}
                    <div className="space-y-1.5">
                      <span className="text-[10px] text-neutral-450 font-bold block">با محاورہ خوبصورت اردو ترجمہ (Fluent Literary Translation):</span>
                      <div className="bg-amber-550/5 p-4 rounded-xl border border-amber-550/20 text-center space-y-1">
                        <p className="text-sm font-extrabold text-neutral-850 dark:text-neutral-100 italic font-serif leading-loose">
                          " {resolvedResult.urduTranslation} "
                        </p>
                      </div>
                    </div>

                    {/* Translation tricks */}
                    {resolvedResult.grammaticalTricks && resolvedResult.grammaticalTricks.length > 0 && (
                      <div className="space-y-2.5">
                        <span className="text-[10px] text-neutral-450 font-bold block">مترجمین کے لیے اہم صرفی و نحوی ٹرکس (Translation Tricks):</span>
                        <div className="grid grid-cols-1 gap-2.5">
                          {resolvedResult.grammaticalTricks.map((trick: string, idx: number) => (
                            <div key={idx} className="flex gap-2.5 items-start bg-neutral-50 dark:bg-neutral-950 p-3 rounded-xl border border-neutral-150 justify-end">
                              <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed text-right">{trick}</p>
                              <span className="h-5 w-5 bg-emerald-600 text-white font-bold rounded-full text-[10px] flex items-center justify-center shrink-0">
                                {idx + 1}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Common Pitfalls to avoid */}
                    {resolvedResult.commonPitfalls && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] text-neutral-450 font-bold block">ترجمہ کرتے ہوئے طلبہ کی عام غلطیاں اور ان کا حل (Pitfalls to Avoid):</span>
                        <div className="bg-rose-500/5 p-4 rounded-xl border border-rose-500/10 text-xs leading-loose text-rose-800 dark:text-rose-400">
                          {resolvedResult.commonPitfalls}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Additional Google AdSense inside the active result panel */}
                <AdBanner />
              </div>
            )}
          </div>
        </div>
      ) : (
        /* LIBRARY VIEW */
        <div className="space-y-6">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-b border-neutral-150 pb-3">
              <span className="text-xs text-neutral-500 dark:text-neutral-450 font-bold font-urdu">
                کل {savedLibrary.length} حل شدہ قرآنی و نحوی عبارتیں آپ کی پرسنل ڈیوائس میں محفوظ ہیں۔
              </span>
              <div className="relative w-full sm:w-72">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-850 p-2.5 pr-8 bg-neutral-50 dark:bg-neutral-950 text-right outline-none focus:border-emerald-500"
                  placeholder="محفوظ کردہ عبارات یا تراجم میں تلاش کریں..."
                />
                <Search size={14} className="absolute right-2.5 top-3.5 text-neutral-400" />
              </div>
            </div>

            {filteredLibrary.length === 0 ? (
              <div className="text-center py-12 space-y-2">
                <div className="h-10 w-10 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-400 flex items-center justify-center mx-auto">
                  <Bookmark size={16} />
                </div>
                <h4 className="font-bold text-xs text-neutral-600 dark:text-neutral-350">کوئی محفوظ شدہ حل نہیں ملا</h4>
                <p className="text-[10.5px] text-neutral-450">جب آپ عبارت حل کریں گے، تو "اس حل کو پرسنل لائبریری میں محفوظ کریں" پر کلک کر کے اسے یہاں دیکھ سکتے ہیں۔</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredLibrary.map((item) => (
                  <div
                    key={item.id}
                    onClick={() => handleLoadSavedItem(item)}
                    className="p-4 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-950/60 hover:bg-neutral-50 dark:hover:bg-neutral-950 cursor-pointer shadow-sm hover:shadow transition-all space-y-3 relative group"
                  >
                    {/* Floating delete button */}
                    <button
                      onClick={(e) => handleDeleteSavedItem(item.id, e)}
                      className="absolute left-2.5 top-2.5 p-1.5 rounded-lg text-rose-500 hover:bg-rose-500/10 cursor-pointer transition md:opacity-0 group-hover:opacity-100"
                      title="محفوظ کردہ فقرہ حذف کریں"
                    >
                      <Trash2 size={13} />
                    </button>

                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 justify-end">
                        <span className="text-[8px] uppercase font-black text-emerald-700 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                          {item.mode === 'resolve' && 'ترکیبِ نحوی'}
                          {item.mode === 'wordByWord' && 'کلمہ بہ کلمہ'}
                          {item.mode === 'translate' && 'ترجمہ مربی'}
                        </span>
                        <span className="text-[8px] text-neutral-400 font-mono">{item.timestamp}</span>
                      </div>
                      <p className="font-serif font-black text-sm text-emerald-800 dark:text-emerald-400 line-clamp-2 leading-loose text-right pt-1 select-all" dir="rtl">
                        {item.ibarat}
                      </p>
                    </div>

                    <p className="text-[10.5px] text-neutral-500 line-clamp-2 leading-relaxed text-right border-t border-neutral-100 pt-2">
                      {item.translation || item.urduTranslation || 'مفصل تجزیہ محفوظ شدہ ہے'}
                    </p>

                    <div className="text-[9.5px] text-amber-600 dark:text-amber-500 font-black text-left font-sans italic">
                      مطالعہ کے لیے کلک کریں &rarr;
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <AdBanner />
        </div>
      )}

      {/* 3rd Chat/Request Google AdSense interstitial-like Modal popup */}
      <AnimatePresence>
        {adPopupOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              className="w-full max-w-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-2xl space-y-5 text-center relative"
            >
              <div className="flex flex-col items-center gap-1.5 pb-2 border-b border-neutral-100 dark:border-neutral-800">
                <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[10px] font-black uppercase tracking-wider animate-pulse font-sans">
                  SPONSORED GOOGLE ADSENSE SUPPORT
                </span>
                <h3 className="text-md sm:text-lg font-black text-emerald-800 dark:text-emerald-400 font-urdu">
                  نسفی اکیڈمی - تعلیمی اشتہار
                </h3>
              </div>

              <div className="text-right space-y-2 font-urdu">
                <p className="text-xs text-neutral-750 dark:text-neutral-100 leading-relaxed font-bold">
                  {adPopupType === 'resolve' && 'ماشاء اللہ! آپ نے 3 عربی عبارتوں کا اعراب اور ترکیبِ نحوی کامیابی سے مکمل کر لی ہے۔'}
                  {adPopupType === 'translate' && 'ماشاء اللہ! آپ نے 3 عربی عبارتوں کا با محاورہ اردو ترجمہ کامیابی سے مکمل کر لیا ہے۔'}
                  {adPopupType === 'wordByWord' && 'ماشاء اللہ! آپ نے 3 عربی عبارتوں کا کلمہ کلمہ صرفی حل کامیابی سے مکمل کر لیا ہے۔'}
                </p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-450 leading-loose">
                  علم دین کی تعلیمات کو طلبہ تک مفت پہنچانے اور اکیڈمی کے سرور و اے آئی (AI) ٹیکنالوجی کے اخراجات برداشت کرنے کے لیے یہ مختصر اسپانسرڈ اشتہار دکھایا جا رہا ہے۔ آپ کے تعاون اور مطالعہ کا شکریہ!
                </p>
              </div>

              {/* Real Google AdSense ad inside the modal */}
              <div className="border border-neutral-100 dark:border-neutral-800 rounded-2xl p-2 bg-neutral-50 dark:bg-neutral-950">
                <AdBlock slotId="RESOLVER_POPUP_AD_SLOT" format="rectangle" responsive={true} />
              </div>

              {/* Close Button / Timer */}
              <div className="flex justify-center pt-2">
                <button
                  disabled={adPopupCountdown > 0}
                  onClick={() => {
                    clickAudio();
                    setAdPopupOpen(false);
                  }}
                  className={`w-full sm:w-48 py-2.5 rounded-xl font-black text-xs transition duration-150 flex items-center justify-center gap-2 shadow-md ${
                    adPopupCountdown > 0
                      ? 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400 cursor-not-allowed'
                      : 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white cursor-pointer'
                  }`}
                >
                  {adPopupCountdown > 0 ? (
                    <>
                      <span>برائے مہربانی انتظار کریں... ({adPopupCountdown}s)</span>
                    </>
                  ) : (
                    <>
                      <span>اشتہار بند کریں اور جاری رکھیں</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
