import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Book, Feather, Sparkles, AlertCircle, Quote } from 'lucide-react';
import { AdBlock } from './AdBlock';

interface DictResult {
  word: string;
  meaning: string;
  maddah: string;
  origin: string;
  pronunciation: string;
}

interface VerseResult {
  word: string;
  poet: string;
  verse1: string;
  verse2: string;
}

// Simulated data
const mockDictionaryData: Record<string, DictResult> = {
  'عشق': { word: 'عشق', meaning: 'محبت، دلی لگاؤ، پیار کی انتہا', maddah: 'ع ش ق', origin: 'عربی', pronunciation: 'eshq' },
  'محبت': { word: 'محبت', meaning: 'پیار، الفت، چاہت', maddah: 'ح ب ب', origin: 'عربی', pronunciation: 'muḥabbat' },
  'خدا': { word: 'خدا', meaning: 'اللہ، پروردگار، مالکِ حقیقی', maddah: 'خ و د (فارسی)', origin: 'فارسی', pronunciation: 'khudā' },
  'رحمت': { word: 'رحمت', meaning: 'مہربانی، بخشش، کرم', maddah: 'ر ح م', origin: 'عربی', pronunciation: 'raḥmat' },
  'الحمد': { word: 'الحمد', meaning: 'تمام تعریفیں، شکر', maddah: 'ح م د', origin: 'عربی', pronunciation: 'al-ḥamd' }
};

const mockPoetryData: VerseResult[] = [
  { word: 'عشق', poet: 'علامہ اقبال', verse1: 'عشق کی تقویم میں عصر و رواں کے سوا', verse2: 'اور زمانے بھی ہیں جن کا نہیں کوئی نام' },
  { word: 'عشق', poet: 'مرزا غالب', verse1: 'عشق نے غالب نکما کر دیا', verse2: 'ورنہ ہم بھی آدمی تھے کام کے' },
  { word: 'محبت', poet: 'میر تقی میر', verse1: 'محبت نے ظالم دیوانہ کیا ہے', verse2: 'کہ ہر دم مجھے یاد آنا کیا ہے' },
  { word: 'دل', poet: 'مرزا غالب', verse1: 'دلِ ناداں تجھے ہوا کیا ہے؟', verse2: 'آخر اس درد کی دوا کیا ہے' }
];

export const DictionaryAndPoetry: React.FC = () => {
  const [activeMode, setActiveMode] = useState<'dictionary' | 'poetry'>('dictionary');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [dictResult, setDictResult] = useState<DictResult | null>({
    word: 'جستجو', meaning: 'تلاش، کھوج، لگن', maddah: 'ج س ت', origin: 'فارسی', pronunciation: 'jus-tu-joo'
  });
  const [poetryResult, setPoetryResult] = useState<VerseResult[]>([
    { word: 'جستجو', poet: 'علامہ اقبال', verse1: 'جستجو کے در و دیوار میں تنہا تنہا', verse2: 'کب سے میں ڈھونڈ رہا ہوں کوئی سایہ تیرا' }
  ]);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsLoading(true);
    setHasSearched(true);
    
    try {
      const res = await fetch('/api/dictionary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery.trim(), mode: activeMode })
      });

      if (!res.ok) throw new Error('API Request Failed');
      
      const data = await res.json();

      if (activeMode === 'dictionary') {
        if (data.word) {
          setDictResult(data);
        } else {
          setDictResult({
            word: searchQuery,
            meaning: `(آن لائن لغت سے یہ لفظ دریافت نہیں ہو سکا)`,
            maddah: 'غیر معلوم',
            origin: 'غیر معلوم',
            pronunciation: 'N/A'
          });
        }
      } else {
        if (Array.isArray(data) && data.length > 0) {
          setPoetryResult(data);
        } else {
           setPoetryResult([]);
        }
      }
    } catch (err) {
      console.error(err);
      if (activeMode === 'dictionary') {
          setDictResult({
            word: searchQuery,
            meaning: `(آن لائن لغت سے یہ لفظ دریافت نہیں ہو سکا)`,
            maddah: 'غیر معلوم',
            origin: 'غیر معلوم',
            pronunciation: 'N/A'
          });
      } else {
        setPoetryResult([]);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="text-center space-y-3">
        <h2 className="text-3xl md:text-4xl font-extrabold font-urdu text-transparent bg-clip-text bg-gradient-to-l from-emerald-600 via-teal-500 to-amber-500">
          جامع آن لائن لغت اور شعری مجموعہ
        </h2>
        <p className="text-sm font-urdu text-neutral-500 max-w-lg mx-auto">
          عربی اور اردو الفاظ کے مستند معانی، مادہ (Root Words)، اور مشہور شعراء کے کلام میں ان کا استعمال تلاش کریں۔
        </p>
      </div>

      {/* Mode Switches */}
      <div className="flex justify-center p-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-2xl w-fit mx-auto border border-neutral-200 dark:border-neutral-700 shadow-inner">
        <button
          onClick={() => { setActiveMode('dictionary'); setHasSearched(false); }}
          className={`px-6 py-2 rounded-xl text-sm font-bold font-urdu transition-all flex items-center gap-2 ${
            activeMode === 'dictionary'
              ? 'bg-white dark:bg-neutral-900 text-teal-600 shadow-md'
              : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
          }`}
        >
          <Book size={16} /> لغت (Dictionary)
        </button>
        <button
          onClick={() => { setActiveMode('poetry'); setHasSearched(false); }}
          className={`px-6 py-2 rounded-xl text-sm font-bold font-urdu transition-all flex items-center gap-2 ${
            activeMode === 'poetry'
              ? 'bg-white dark:bg-neutral-900 text-amber-600 shadow-md'
              : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'
          }`}
        >
          <Feather size={16} /> اشعار (Poetry)
        </button>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearch} className="relative max-w-2xl mx-auto group">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-500 to-amber-400 rounded-full blur-md opacity-25 group-hover:opacity-40 transition-opacity"></div>
        <div className="relative flex items-center bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-700 focus-within:border-teal-500 rounded-full shadow-lg overflow-hidden transition-colors">
          <input
            type="text"
            dir="rtl"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={activeMode === 'dictionary' ? "کوئی بھی عربی یا اردو لفظ تلاش کریں..." : "اشعار میں لفظ تلاش کریں (جیسے: عشق، دل)..."}
            className="w-full bg-transparent border-none py-4 px-6 text-xl font-urdu text-neutral-800 dark:text-neutral-100 focus:outline-none"
          />
          <button
            type="submit"
            disabled={isLoading || !searchQuery.trim()}
            className="p-3 mr-2 ml-4 rounded-full bg-gradient-to-r from-teal-500 to-emerald-600 text-white hover:shadow-lg disabled:opacity-50 transition-all cursor-pointer flex items-center justify-center min-w-[48px] min-h-[48px]"
          >
            {isLoading ? <Sparkles className="animate-spin text-white" size={20} /> : <Search size={20} />}
          </button>
        </div>
      </form>

      {/* Google AdSense optimization block for Dictionary & Poetry */}
      <div className="w-full max-w-2xl mx-auto">
        <AdBlock slotId="7788990011" format="auto" responsive={true} className="shadow-sm border-teal-500/10" />
      </div>

      {/* Results Area */}
      <div className="min-h-[300px] py-4" dir="rtl">
        <AnimatePresence mode="wait">
          {activeMode === 'dictionary' && dictResult && (
            <motion.div
              key={hasSearched ? dictResult.word : 'default-dict'}
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4, type: 'spring' }}
              className="relative overflow-hidden rounded-3xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 shadow-2xl p-8 max-w-3xl mx-auto"
            >
              <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row gap-8 relative z-10">
                <div className="flex-1 space-y-6 text-right">
                  <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-4">
                    <div>
                      <h3 className="text-5xl font-extrabold font-urdu text-teal-800 dark:text-teal-400 mb-2 leading-tight">
                        {dictResult.word}
                      </h3>
                      <span className="bg-teal-50 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300 px-3 py-1 rounded-full text-xs font-bold font-mono">
                        {dictResult.pronunciation}
                      </span>
                    </div>
                    <div className="text-center bg-amber-50 dark:bg-amber-900/20 px-4 py-2 rounded-2xl border border-amber-100 dark:border-amber-800/50">
                      <span className="block text-xs text-amber-600 dark:text-amber-500 mb-1">زبان / اصل</span>
                      <span className="font-bold text-amber-800 dark:text-amber-300 font-urdu">{dictResult.origin}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-sm font-bold text-neutral-400">معنی و مفہوم</h4>
                    <p className="text-2xl text-neutral-800 dark:text-neutral-100 font-urdu leading-relaxed">
                      {dictResult.meaning}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 bg-neutral-50 dark:bg-neutral-950 p-4 rounded-xl border border-neutral-100 dark:border-neutral-800">
                    <Sparkles className="text-teal-500 shrink-0" size={24} />
                    <div>
                      <div className="text-xs font-bold text-neutral-400 mb-1">مادہ (Root Word)</div>
                      <div className="text-xl font-bold text-emerald-600 font-urdu">{dictResult.maddah}</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tribute / Source acknowledgment */}
              <div className="mt-8 pt-4 border-t border-dashed border-neutral-200 dark:border-neutral-800 flex items-center justify-between opacity-80">
                <p className="text-[10px] text-neutral-500 font-urdu">آن لائن لغت سروس برائے نسفی اکیڈمی</p>
                <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 dark:bg-neutral-800 rounded-full border border-amber-100 dark:border-neutral-700">
                  <span className="text-[10px] text-amber-700 dark:text-amber-400 font-urdu">
                    بہ شکریہ: <strong>Urdu Lughat & Rekhta Dictionary</strong>
                  </span>
                </div>
              </div>
            </motion.div>
          )}

          {activeMode === 'poetry' && poetryResult.length > 0 && (
            <motion.div
              key="poetry-results"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid gap-6 sm:grid-cols-2 max-w-4xl mx-auto"
            >
              {poetryResult.map((p, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  key={idx}
                  className="bg-gradient-to-br from-white to-amber-50/30 dark:from-neutral-900 dark:to-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 shadow-xl relative overflow-hidden group hover:border-amber-400 dark:hover:border-amber-600/50 transition-colors"
                >
                  <Quote className="absolute top-4 left-4 text-amber-500/10 w-16 h-16 transform -scale-x-100" />
                  
                  <div className="text-center space-y-6 relative z-10 pt-4">
                    <p className="text-2xl font-bold font-urdu leading-loose text-neutral-800 dark:text-neutral-100">
                      {p.verse1} <br />
                      {p.verse2}
                    </p>
                    
                    <div className="flex justify-center">
                      <div className="inline-flex items-center gap-2 bg-neutral-100 dark:bg-neutral-800 px-4 py-1.5 rounded-full border border-neutral-200 dark:border-neutral-700">
                        <Feather size={14} className="text-amber-600" />
                        <span className="text-sm font-bold text-neutral-700 dark:text-neutral-300 font-urdu">
                          {p.poet}
                        </span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}

          {activeMode === 'poetry' && hasSearched && poetryResult.length === 0 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center justify-center py-16 text-neutral-400 space-y-4"
            >
              <AlertCircle size={48} className="text-amber-500 opacity-50" />
              <p className="font-urdu text-lg">اس لفظ سے متعلق کوئی شعر نہیں ملا۔</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
