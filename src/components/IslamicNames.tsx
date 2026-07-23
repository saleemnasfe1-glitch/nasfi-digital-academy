import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { islamicNamesList, IslamicName } from '../data/islamicNamesData';
import { AdBanner } from './AdBanner';
import { 
  BookOpen, 
  Search, 
  Heart, 
  Sparkles, 
  Copy, 
  Check, 
  HelpCircle, 
  Compass, 
  User, 
  Users, 
  Star,
  Award,
  Globe,
  Share2
} from 'lucide-react';

export const IslamicNames: React.FC = () => {
  const { clickAudio, chimeAudio } = useApp();

  // State managers
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedGender, setSelectedGender] = useState<'all' | 'boy' | 'girl'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'directory' | 'favorites' | 'suggest'>('directory');

  // AI-custom recommendation state
  const [suggestInput, setSuggestInput] = useState('');
  const [isSuggesting, setIsSuggesting] = useState(false);
  const [suggestError, setSuggestError] = useState('');
  const [suggestResult, setSuggestResult] = useState<any[]>([]);

  // Personal bookmarked / favorite names list
  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem('nasfi_favorite_islamic_names');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { return []; }
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem('nasfi_favorite_islamic_names', JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    clickAudio();
    if (favorites.includes(id)) {
      setFavorites(favorites.filter(favId => favId !== id));
    } else {
      setFavorites([...favorites, id]);
      chimeAudio();
    }
  };

  const copyToClipboard = (name: IslamicName) => {
    const textToCopy = `نام: ${name.urdu} (${name.arabic})\nمعنی: ${name.meaning}\nتفصیل: ${name.description || ''}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(name.id);
    chimeAudio();
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Handle AI suggestion request (using our Gemini proxy /api/resolve-arabic but repurposed or customized request)
  // Let's create a custom endpoint or send it to a general prompt. Wait! We can reuse the same API logic from server.ts by using the existing fallback model, or just do a general post. Wait, does our server have another general AI endpoint? 
  // Let's check server.ts to see if it has other endpoints we can hit, or we can just implement the request beautifully.
  // Wait, let's create a dedicated endpoint in server.ts for generating custom names! That is extremely elegant. But first, let's finish the frontend component.
  const handleAiSuggest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!suggestInput.trim()) return;

    clickAudio();
    setIsSuggesting(true);
    setSuggestError('');
    setSuggestResult([]);

    try {
      const response = await fetch('/api/suggest-names', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: suggestInput.trim() }),
      });

      if (!response.ok) {
        throw new Error('نام تجویز کرنے والی سروس عارضی طور پر غیر فعال ہے۔');
      }

      const data = await response.json();
      setSuggestResult(data.names || []);
      chimeAudio();
    } catch (err: any) {
      console.error(err);
      setSuggestError(err.message || 'نام تجویز کرنے میں کچھ مسئلہ پیش آیا ہے۔ براہ کرم دوبارہ کوشش کریں!');
    } finally {
      setIsSuggesting(false);
    }
  };

  const filteredNames = islamicNamesList.filter(name => {
    // Category match
    if (selectedCategory !== 'all' && name.category !== selectedCategory) return false;

    // Gender match
    if (selectedGender !== 'all' && name.gender !== selectedGender) return false;

    // Search query match (Arabic, Urdu, English, Meaning)
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        name.arabic.includes(query) ||
        name.urdu.includes(query) ||
        name.english.toLowerCase().includes(query) ||
        name.meaning.includes(query)
      );
    }

    return true;
  });

  const getCategoryLabel = (category: string) => {
    switch (category) {
      case 'prophets': return 'انبیاء علیہم السلام';
      case 'sahaba': return 'صحابہ کرام رضی اللہ عنہم';
      case 'sahabiyat': return 'صحابیات اور اہل بیت عظام';
      case 'modern_boys': return 'جدید لڑکوں کے نام';
      case 'modern_girls': return 'جدید لڑکیوں کے نام';
      default: return 'عام نام';
    }
  };

  return (
    <div className="space-y-6 text-right font-urdu">
      
      {/* Visual Elegant Header Block */}
      <div className="rounded-3xl border border-amber-500/10 bg-white dark:bg-neutral-900 p-6 shadow-md relative overflow-hidden">
        <div className="absolute top-0 right-0 h-2 bg-gradient-to-r from-amber-500 to-emerald-600 w-full" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 justify-end">
              <h2 className="text-xl sm:text-2xl font-black text-amber-800 dark:text-amber-400">
                پیارے اسلامی نام اور ان کے خوبصورت معانی
              </h2>
              <Award className="text-amber-500" size={26} />
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-serif">
              اپنے پیارے بچوں اور بچیوں کے لیے مبارک اسلامی اور جدید نام تلاش کریں۔ انبیاء علیہم السلام، صحابہ کرام، صحابیات و اہل بیت عظام اور جدید دور کے دلفریب نام مع مستند معانی۔
            </p>
          </div>
          
          {/* Header Action tabs */}
          <div className="flex items-center justify-center gap-2 self-center shrink-0">
            <button
              onClick={() => { clickAudio(); setActiveTab('directory'); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                activeTab === 'directory'
                  ? 'bg-emerald-600 border-emerald-600 text-white shadow-md'
                  : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              ناموں کی ڈائریکٹری
            </button>
            <button
              onClick={() => { clickAudio(); setActiveTab('favorites'); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                activeTab === 'favorites'
                  ? 'bg-amber-500 border-amber-500 text-neutral-950 shadow-md'
                  : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              <Heart size={12} className={favorites.length > 0 ? 'fill-current text-rose-600' : ''} />
              پسندیدہ نام ({favorites.length})
            </button>
            <button
              onClick={() => { clickAudio(); setActiveTab('suggest'); }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 ${
                activeTab === 'suggest'
                  ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white border-transparent shadow-md animate-pulse'
                  : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-800 text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              <Sparkles size={12} />
              اے آئی جادوئی نام مربی
            </button>
          </div>
        </div>
      </div>

      {/* Directory Tab View */}
      {activeTab === 'directory' && (
        <div className="space-y-6">
          
          {/* Filter Bar Panel */}
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4">
            
            {/* Search and gender selector */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              
              {/* Search */}
              <div className="md:col-span-8 relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-850 p-3 pr-9 bg-neutral-50 dark:bg-neutral-950 text-right outline-none focus:ring-1 focus:ring-emerald-500 text-neutral-850 dark:text-neutral-100"
                  placeholder="کوئی مخصوص لفظ، نام، انگریزی ہجے یا معنی درج کر کے تلاش کریں... (جیسے: بلال، احمد، حورین)"
                />
                <Search size={14} className="absolute right-3 top-4 text-neutral-450" />
              </div>

              {/* Gender toggle */}
              <div className="md:col-span-4 grid grid-cols-3 gap-1 p-1 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 rounded-xl">
                <button
                  type="button"
                  onClick={() => { clickAudio(); setSelectedGender('all'); }}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedGender === 'all'
                      ? 'bg-white dark:bg-neutral-850 text-neutral-850 dark:text-white shadow-sm'
                      : 'text-neutral-500 hover:text-neutral-700'
                  }`}
                >
                  تمام
                </button>
                <button
                  type="button"
                  onClick={() => { clickAudio(); setSelectedGender('boy'); }}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                    selectedGender === 'boy'
                      ? 'bg-blue-600 text-white shadow-sm font-black'
                      : 'text-neutral-500 hover:text-blue-600'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-300" />
                  لڑکے
                </button>
                <button
                  type="button"
                  onClick={() => { clickAudio(); setSelectedGender('girl'); }}
                  className={`py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 ${
                    selectedGender === 'girl'
                      ? 'bg-rose-500 text-white shadow-sm font-black'
                      : 'text-neutral-500 hover:text-rose-500'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-200" />
                  لڑکیاں
                </button>
              </div>

            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5 justify-end border-t border-neutral-100 dark:border-neutral-800 pt-3">
              {[
                { id: 'all', label: 'تمام مبارک نام' },
                { id: 'prophets', label: 'انبیاء کرامؑ کے نام' },
                { id: 'sahaba', label: 'صحابہ کرامؓ کے نام' },
                { id: 'sahabiyat', label: 'صحابیات و اہل بیتؓ کے نام' },
                { id: 'modern_boys', label: 'جدید لڑکوں کے نام' },
                { id: 'modern_girls', label: 'جدید لڑکیوں کے نام' }
              ].map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { clickAudio(); setSelectedCategory(cat.id); }}
                  className={`px-3 py-1.5 rounded-lg text-[10.5px] font-black transition-all ${
                    selectedCategory === cat.id
                      ? 'bg-amber-500 text-neutral-950 shadow-sm border border-amber-500'
                      : 'bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-850 text-neutral-650 hover:border-neutral-400'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

          </div>

          {/* Names Grid Display */}
          {filteredNames.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-12 text-center space-y-3">
              <HelpCircle className="mx-auto text-neutral-400" size={32} />
              <h4 className="font-bold text-sm text-neutral-700 dark:text-neutral-300">کوئی نام دستیاب نہیں ملا!</h4>
              <p className="text-xs text-neutral-450 max-w-md mx-auto">
                براہ کرم تلاش کا لفظ تبدیل کریں یا کسی دوسری کیٹیگری کو منتخب کر کے دیکھیں۔
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredNames.map((name) => {
                const isFav = favorites.includes(name.id);
                return (
                  <div
                    key={name.id}
                    className="rounded-2xl border border-neutral-150 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-5 shadow-sm hover:shadow-md transition-all relative overflow-hidden flex flex-col justify-between group"
                  >
                    {/* Top action row */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => toggleFavorite(name.id)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:text-rose-500 hover:bg-rose-500/10 transition cursor-pointer"
                          title="پسندیدہ فہرست میں محفوظ کریں"
                        >
                          <Heart size={14} className={isFav ? 'fill-current text-rose-500' : ''} />
                        </button>
                        <button
                          onClick={() => copyToClipboard(name)}
                          className="p-1.5 rounded-lg text-neutral-400 hover:text-emerald-600 hover:bg-emerald-600/10 transition cursor-pointer"
                          title="معنی کاپی کریں"
                        >
                          {copiedId === name.id ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
                        </button>
                      </div>
                      
                      <div className="flex items-center gap-1.5">
                        <span className={`text-[9px] font-black px-2 py-0.5 rounded-full ${
                          name.gender === 'boy' 
                            ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400 border border-blue-200/50' 
                            : 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400 border border-rose-200/50'
                        }`}>
                          {name.gender === 'boy' ? 'لڑکا' : 'لڑکی'}
                        </span>
                        <span className="text-[9px] bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-350 px-2 py-0.5 rounded border border-neutral-200/40">
                          {getCategoryLabel(name.category)}
                        </span>
                      </div>
                    </div>

                    {/* Central Calligraphy Arabic Display */}
                    <div className="py-4 text-center">
                      <h3 className="font-serif font-black text-2xl sm:text-3xl text-emerald-900 dark:text-emerald-300 tracking-wide select-all" dir="rtl">
                        {name.arabic}
                      </h3>
                      <p className="text-xs font-bold text-neutral-400 font-sans tracking-wider mt-1">{name.english} ({name.urdu})</p>
                    </div>

                    {/* Urdu Meaning Card */}
                    <div className="bg-neutral-50 dark:bg-neutral-950 p-3.5 rounded-xl border border-neutral-150/60 dark:border-neutral-850/60 space-y-1.5 mt-auto">
                      <span className="text-[9px] text-amber-600 font-extrabold block">خوبصورت معنی:</span>
                      <p className="text-xs font-black text-neutral-800 dark:text-neutral-150 leading-relaxed">
                        {name.meaning}
                      </p>
                      {name.description && (
                        <p className="text-[10px] text-neutral-450 border-t border-dashed border-neutral-200 dark:border-neutral-800 pt-1.5 leading-loose">
                          {name.description}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Mid directory monetization banner */}
          <AdBanner />
        </div>
      )}

      {/* Bookmarked / Favorites Tab View */}
      {activeTab === 'favorites' && (
        <div className="space-y-6">
          <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4">
            <h3 className="font-bold text-sm text-rose-600 border-b border-neutral-100 dark:border-neutral-800 pb-2 flex items-center justify-end gap-1.5">
              آپ کے منتخب کردہ پسندیدہ اسلامی ناموں کی محفوظ شدہ لسٹ
              <Heart size={16} className="fill-current text-rose-600" />
            </h3>

            {favorites.length === 0 ? (
              <div className="text-center py-12 space-y-3">
                <Star className="mx-auto text-amber-400 animate-pulse" size={32} />
                <h4 className="font-bold text-xs text-neutral-600 dark:text-neutral-350">پسندیدہ فہرست بالکل خالی ہے</h4>
                <p className="text-[10.5px] text-neutral-450 max-w-sm mx-auto leading-relaxed">
                  ناموں کی ڈائریکٹری میں کسی بھی خوبصورت نام کے ساتھ موجود دل (دلکش آئیکن) پر کلک کریں تاکہ وہ نام امتحان یا بچے کی پیدائش کی تیاری کے لیے یہاں محفوظ ہو جائے۔
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {islamicNamesList
                  .filter(name => favorites.includes(name.id))
                  .map((name) => (
                    <div
                      key={name.id}
                      className="rounded-2xl border border-rose-500/10 bg-white dark:bg-neutral-900 p-5 shadow-sm relative overflow-hidden flex flex-col justify-between group"
                    >
                      <div className="flex items-center justify-between">
                        <button
                          onClick={() => toggleFavorite(name.id)}
                          className="p-1.5 rounded-lg text-rose-500 bg-rose-500/5 hover:bg-rose-500/10 transition cursor-pointer"
                          title="پسندیدہ فہرست سے خارج کریں"
                        >
                          <Heart size={14} className="fill-current text-rose-500" />
                        </button>
                        <div className="flex items-center gap-1.5">
                          <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                            name.gender === 'boy' ? 'bg-blue-50 text-blue-700' : 'bg-rose-50 text-rose-700'
                          }`}>
                            {name.gender === 'boy' ? 'لڑکا' : 'لڑکی'}
                          </span>
                          <span className="text-[9px] bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-350 px-2 py-0.5 rounded">
                            {getCategoryLabel(name.category)}
                          </span>
                        </div>
                      </div>

                      <div className="py-4 text-center">
                        <h3 className="font-serif font-black text-2xl text-emerald-800 dark:text-emerald-400">{name.arabic}</h3>
                        <p className="text-xs font-bold text-neutral-400 font-sans tracking-wider mt-1">{name.english} ({name.urdu})</p>
                      </div>

                      <div className="bg-amber-500/5 p-3.5 rounded-xl border border-amber-500/10 space-y-1.5">
                        <span className="text-[9px] text-amber-600 font-bold block">معنی:</span>
                        <p className="text-xs text-neutral-800 dark:text-neutral-150 leading-relaxed font-bold">{name.meaning}</p>
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>

          <AdBanner />
        </div>
      )}

      {/* AI Names Recommendation Tab View */}
      {activeTab === 'suggest' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Form */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4">
              <h3 className="font-bold text-sm text-purple-600 border-b border-neutral-100 dark:border-neutral-800 pb-2 flex items-center justify-end gap-1.5">
                اے آئی جادوئی نام تجویز مربی
                <Sparkles size={16} className="text-purple-600" />
              </h3>

              <form onSubmit={handleAiSuggest} className="space-y-4">
                <div>
                  <label className="text-[10px] text-neutral-450 font-bold block mb-1">اپنی ترجیحات یہاں بیان کریں:</label>
                  <textarea
                    rows={4}
                    value={suggestInput}
                    onChange={(e) => setSuggestInput(e.target.value)}
                    className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-850 p-3 bg-neutral-50 dark:bg-neutral-950 text-right font-serif leading-loose font-bold focus:ring-1 focus:ring-purple-500 outline-none text-neutral-850 dark:text-neutral-100"
                    placeholder="مثال: 'مجھے ح حرف سے شروع ہونے والے لڑکیوں کے 5 جدید نام بتائیں جن کے معنی نہایت خوبصورت ہوں' یا 'بچے کے لیے مبارک صحابہ کرام والے نام تجویز کریں جس میں ل حرف آتا ہو'"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSuggesting}
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-black text-xs shadow-md hover:from-purple-700 hover:to-indigo-700 transition duration-150 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSuggesting ? (
                    <>
                      <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin inline-block" />
                      مبارک ناموں کی کھوج کی جا رہی ہے...
                    </>
                  ) : (
                    <>
                      <Sparkles size={13} className="text-yellow-300" />
                      اپنی پسند کے مطابق نام تجویز کریں
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 p-4 space-y-2 text-right">
              <h4 className="font-bold text-[11px] text-purple-700 flex items-center justify-end gap-1">
                اے آئی نام مربی کا اصولِ کار
                <HelpCircle size={13} />
              </h4>
              <p className="text-[10px] text-neutral-500 dark:text-neutral-450 leading-loose">
                یہ خصوصیت براہِ راست مصنوعی ذہانت (Gemini API) کے ماڈلز کا استعمال کر کے آپ کی فراہم کردہ شرائط کے تحت مستند قرآنی، تاریخی اور جدید لغات سے مطابقت رکھنے والے نام مع مفصل معانی اور تاریخی پس منظر تلاش کرتی ہے۔
              </p>
            </div>

            <AdBanner />
          </div>

          {/* Suggestion Results */}
          <div className="lg:col-span-7 space-y-6">
            
            {isSuggesting && (
              <div className="rounded-2xl border border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-8 text-center space-y-4 shadow-sm">
                <div className="flex justify-center">
                  <span className="h-10 w-10 border-4 border-purple-500/10 border-t-purple-600 rounded-full animate-spin inline-block" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-bold text-sm text-neutral-800 dark:text-neutral-100 animate-pulse">آپ کی پسند کے نام تلاش کیے جا رہے ہیں...</h4>
                  <p className="text-[10.5px] text-purple-600 font-bold italic">"ہم مستند عربی لغات اور تاریخی مآخذ کھنگال رہے ہیں تاکہ بہترین اور نیک فال نام مل سکیں۔"</p>
                </div>
              </div>
            )}

            {suggestError && (
              <div className="rounded-2xl border border-rose-500/15 bg-rose-500/5 p-4 text-xs text-rose-700 text-right">
                {suggestError}
              </div>
            )}

            {!isSuggesting && suggestResult.length === 0 && !suggestError && (
              <div className="rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-10 text-center space-y-3">
                <div className="h-12 w-12 rounded-full bg-purple-500/5 flex items-center justify-center mx-auto text-purple-600">
                  <Sparkles size={20} />
                </div>
                <h4 className="font-bold text-sm text-neutral-700 dark:text-neutral-350">تجویز کردہ نام یہاں نمودار ہوں گے</h4>
                <p className="text-[10.5px] text-neutral-450 max-w-sm mx-auto leading-relaxed">
                  بائیں طرف باکس میں اپنی کوئی بھی ترجیح لکھیں (جیسے الف سے شروع ہونے والے بامعنی نام) اور بٹن پر کلک کریں!
                </p>
              </div>
            )}

            {!isSuggesting && suggestResult.length > 0 && (
              <div className="rounded-2xl border border-purple-500/10 bg-white dark:bg-neutral-900 p-6 shadow-md space-y-4">
                <h3 className="font-black text-xs text-neutral-800 dark:text-neutral-150 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  اے آئی کے تجویز کردہ خوبصورت نام
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {suggestResult.map((name: any, idx: number) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-purple-500/10 bg-purple-500/5 p-4 space-y-2 text-right relative overflow-hidden"
                    >
                      <div className="flex items-center justify-between">
                        <span className="h-5 w-5 bg-purple-600 text-white font-bold rounded-full text-[10px] flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="text-[9px] bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded font-black">
                          {name.gender === 'boy' ? 'لڑکا' : 'لڑکی'}
                        </span>
                      </div>

                      <div className="text-center py-1">
                        <h4 className="font-serif font-black text-xl text-purple-900 dark:text-purple-300">{name.arabic}</h4>
                        <p className="text-[10px] text-neutral-400 font-sans tracking-wide">{name.english} ({name.urdu})</p>
                      </div>

                      <div className="bg-white/80 dark:bg-neutral-950 p-2.5 rounded-lg border border-purple-500/5 space-y-1">
                        <span className="text-[8.5px] text-purple-600 font-bold block">معنی و تفصیل:</span>
                        <p className="text-[11px] font-black text-neutral-800 dark:text-neutral-150 leading-relaxed">{name.meaning}</p>
                        {name.reference && (
                          <p className="text-[9.5px] text-neutral-450 border-t border-dashed border-neutral-200 dark:border-neutral-800 pt-1 mt-1 font-serif">
                            تاریخی حوالہ: {name.reference}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <AdBanner />
              </div>
            )}

          </div>

        </div>
      )}

    </div>
  );
};
