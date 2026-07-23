import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Sparkles, Award, ArrowLeftRight, HelpCircle, CheckCircle, XCircle, RotateCcw, ChevronLeft, ChevronRight, Hash, Filter, GraduationCap, ArrowRight, ChevronDown, ChevronUp, ArrowUpDown, Search, Info, SlidersHorizontal } from 'lucide-react';

interface LexiconWord {
  id: string;
  word: string;
  pronunciation: string;
  translation: string;
  frequency: number;
  wordType: 'ism' | 'fi\'l' | 'harf';
  typeLabel: string;
  rootLetters: string;
  exampleAyat: string;
  exampleTranslation: string;
  additionalContext?: string;
  grammaticalNote?: string;
}

interface SynonymGroup {
  id: string;
  concept: string;
  words: {
    word: string;
    meaning: string;
    frequency: number;
    nuance: string;
  }[];
  explanation: string;
}

export const QuranicLexicon: React.FC = () => {
  const { language, soundEnabled, clickAudio, chimeAudio } = useApp();
  const [activeSubTab, setActiveSubTab] = useState<'grid' | 'synonyms' | 'flashcards'>('grid');
  
  // Lexicon filter & sort state
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all' | 'ism' | 'fi\'l' | 'harf'>('all');
  const [sortOrder, setSortOrder] = useState<'frequency-desc' | 'alphabetical-az'>('frequency-desc');
  const [expandedWordId, setExpandedWordId] = useState<string | null>(null);

  // Flashcards state
  const [currentCardIdx, setCurrentCardIdx] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [knownCards, setKnownCards] = useState<string[]>([]);
  const [learningCards, setLearningCards] = useState<string[]>([]);

  const playClick = () => {
    if (soundEnabled && clickAudio) clickAudio();
  };

  const playChime = () => {
    if (soundEnabled && chimeAudio) chimeAudio();
  };

  // Highly researched Quranic High Frequency Word Dataset with extra educational details
  const lexiconWords: LexiconWord[] = [
    { 
      id: 'lex-1', 
      word: 'اللهُ', 
      pronunciation: 'Allah', 
      translation: 'خالقِ کائنات، یکتا معبود (اللہ عزوجل)', 
      frequency: 2697, 
      wordType: 'ism', 
      typeLabel: 'اسمِ ذات', 
      rootLetters: 'أ ل ه', 
      exampleAyat: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ', 
      exampleTranslation: 'تمام تعریفیں اللہ ہی کے لیے ہیں جو تمام جہانوں کا پالنے والا ہے۔',
      additionalContext: 'یہ اسمِ جلالہ قرآن مجید میں سب سے زیادہ مکرر آنے والا مبارک نام ہے۔ یہ تمام صفاتِ کمالیہ کا جامع اور خاص نام ہے جو کائنات کی کسی اور ہستی کے لیے استعمال نہیں ہو سکتا۔',
      grammaticalNote: 'اسمِ علم، مفرَد غیر مشتق (یا بعض مفسرین کے نزدیک الہ سے مشتق)۔'
    },
    { 
      id: 'lex-2', 
      word: 'مِنْ', 
      pronunciation: 'Min', 
      translation: 'سے / متعلق / بعض / جنس واضح کرنا', 
      frequency: 3226, 
      wordType: 'harf', 
      typeLabel: 'حرفِ جار', 
      rootLetters: '-', 
      exampleAyat: 'مِنَ الْجِنَّةِ وَالنَّاسِ', 
      exampleTranslation: 'جناں اور انسانوں میں سے۔',
      additionalContext: 'یہ عربی زبان کا بنیادی حرفِ جار ہے۔ اس کا استعمال کثیر الجہتی ہے۔ یہ کبھی "کچھ حصہ" (تبعیض) ظاہر کرتا ہے، کبھی "شروع کا نقطہ" (ابتداءِ غایت)، اور کبھی کسی چیز کی جنس کو کھول کر بیان کرتا ہے۔',
      grammaticalNote: 'حرفِ جار، مبنی بر سکون۔ اگر مابعد لفظ پر ال ہو تو نون پر زبر آ جاتا ہے۔'
    },
    { 
      id: 'lex-3', 
      word: 'فِي', 
      pronunciation: 'Fi', 
      translation: 'میں / اندر / درمیان / متعلق', 
      frequency: 1701, 
      wordType: 'harf', 
      typeLabel: 'حرفِ جار', 
      rootLetters: '-', 
      exampleAyat: 'فِي صُدُورِ النَّاسِ', 
      exampleTranslation: 'لوگوں کے سینوں میں۔',
      additionalContext: 'یہ حرفِ جار ظرفیت (کوزہ میں پانی کی طرح اندر ہونا) ظاہر کرنے کے لیے آتا ہے۔ یہ ظرفیت حقیقی بھی ہو سکتی ہے اور ظرفیتِ مجازی بھی (جیسے حالت یا وقت میں غرق ہونا)۔',
      grammaticalNote: 'حرفِ جار، مبنی بر سکون۔ مابعد آنے والے اسم کو حالتِ جر (زیر) دیتا ہے۔'
    },
    { 
      id: 'lex-4', 
      word: 'لَا', 
      pronunciation: 'La', 
      translation: 'نہ / نہیں / نفی / ممانعت', 
      frequency: 1872, 
      wordType: 'harf', 
      typeLabel: 'حرفِ نفی / نہی', 
      rootLetters: '-', 
      exampleAyat: 'لَا إِكْرَاهَ فِي الدِّينِ', 
      exampleTranslation: 'دین میں کوئی زبردستی نہیں۔',
      additionalContext: 'قرآن مجید میں "لا" کبھی نفیِ جنس کے لیے آتا ہے (جیسے لا الہ الا اللہ میں، جو کسی قسم کے امکان کی بھی یکسر نفی کر دے) اور کبھی فعلِ مضارع پر داخل ہو کر ممانعت (کام سے روکنے) کا مفہوم دیتا ہے۔',
      grammaticalNote: 'حرفِ نفی (لا النافیۃ) یا حرفِ نہی (لا الناہیۃ) جو فعل کو مجزوم کرتا ہے۔'
    },
    { 
      id: 'lex-5', 
      word: 'قَالَ', 
      pronunciation: 'Qala', 
      translation: 'اس ایک مرد نے کہا (He said)', 
      frequency: 1709, 
      wordType: 'fi\'l', 
      typeLabel: 'فعلِ ماضی (واحد مذکر غائب)', 
      rootLetters: 'ق و ل', 
      exampleAyat: 'قَالَ إِنِّي عَبْدُ اللَّهِ', 
      exampleTranslation: 'اس (عیسیٰ) نے کہا: بیشک میں اللہ کا بندہ ہوں۔',
      additionalContext: 'قرآنِ مجید کے قصوں، انبیاء علیہم السلام کے مکالموں، اور احکام کی گفتگو میں یہ کلمہ کثرت سے استعمال ہوا ہے تاکہ مخاطب اور قائل کے درمیان ابلاغ کو واضح کیا جا سکے۔',
      grammaticalNote: 'فعلِ ماضی معروف، باب نصر ینصر، ثلاثی مجرد، معتل العین (اجوفِ واوی - اصل مادہ قَوَلَ تھا)۔'
    },
    { 
      id: 'lex-6', 
      word: 'عَلَى', 
      pronunciation: 'Ala', 
      translation: 'پر / اوپر / لازم / برتری', 
      frequency: 1445, 
      wordType: 'harf', 
      typeLabel: 'حرفِ جار', 
      rootLetters: '-', 
      exampleAyat: 'عَلَى صِرَاطٍ مُسْتَقِيمٍ', 
      exampleTranslation: 'سیدھے راستے پر۔',
      additionalContext: 'یہ حرفِ جار استعلاء (اوپر ہونا یا غلبہ پانا) کے مفہوم کے لیے مخصوص ہے۔ جب اللہ تعالیٰ فرماتا ہے "علی ھدًی" تو گویا ہدایت ان کے اوپر ایک سواری کی طرح مضبوطی سے جمی ہوئی ہے۔',
      grammaticalNote: 'حرفِ جار، مبنی بر الفِ مقصورہ۔ ضمیر کے ساتھ ملنے پر "علیہ" بن جاتا ہے۔'
    },
    { 
      id: 'lex-7', 
      word: 'إِلَى', 
      pronunciation: 'Ila', 
      translation: 'طرف / تک / انتہائے حد', 
      frequency: 742, 
      wordType: 'harf', 
      typeLabel: 'حرفِ جار', 
      rootLetters: '-', 
      exampleAyat: 'إِلَى اللَّهِ الْمَصِيرُ', 
      exampleTranslation: 'اللہ ہی کی طرف لوٹ کر جانا ہے۔',
      additionalContext: 'یہ حرفِ جار "انتہائے غایت" یعنی کسی فاصلے یا عمل کی آخری حد کو ظاہر کرتا ہے۔ جیسے مغرب سے مشرق تک یا انسان کے آخری ٹھکانے کی طرف سفر۔',
      grammaticalNote: 'حرفِ جار، مبنی بر سکون۔ ضمیر کے ساتھ ملنے پر الف مقصورہ "یا" میں بدل جاتا ہے (جیسے الیک)۔'
    },
    { 
      id: 'lex-8', 
      word: 'رَبّ', 
      pronunciation: 'Rabb', 
      translation: 'پروردگار، پالنے والا، تدریجی مالک', 
      frequency: 975, 
      wordType: 'ism', 
      typeLabel: 'اسمِ صفت / جامد', 
      rootLetters: 'ر ب ب', 
      exampleAyat: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ', 
      exampleTranslation: 'آپ فرما دیجیے: میں صبح کے رب کی پناہ مانگتا ہوں۔',
      additionalContext: 'رب اس ذات کو کہتے ہیں جو کسی چیز کو اس کی ابتدائی حالت سے لے کر اس کے نقطہ کمال تک بتدریج، پیار اور حکمت کے ساتھ پالتی اور پروان چڑھاتی ہے۔ یہ صرف اللہ کی شان ہے۔',
      grammaticalNote: 'اسمِ صفت مشبہ، مادہ ر-ب-ب (مضاعف ثلاثی مجرد)۔ قرآن میں اکثر مضاف بن کر آتا ہے۔'
    },
    { 
      id: 'lex-9', 
      word: 'آمَنَ', 
      pronunciation: 'Amana', 
      translation: 'وہ ایمان لایا / اس نے تصدیق کی / امن دیا', 
      frequency: 537, 
      wordType: 'fi\'l', 
      typeLabel: 'فعلِ ماضی (باب افعال)', 
      rootLetters: 'أ م ن', 
      exampleAyat: 'الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ', 
      exampleTranslation: 'وہ لوگ جو ایمان لائے اور انہوں نے نیک اعمال کیے۔',
      additionalContext: 'ایمان کا مادہ "امن" ہے جس کا مطلب ہے دل کو کسی وسوسے سے خالی کرنا، اطمینان بخشنا اور سچے دل سے غیب کی باتوں پر یقین کر کے تسلیم کرنا۔',
      grammaticalNote: 'فعلِ ماضی معروف، بابِ افعال، واحد مذکر غائب۔ مادہ أ-م-ن (مہموز الفاء)۔'
    },
    { 
      id: 'lex-10', 
      word: 'يَوْم', 
      pronunciation: 'Yawm', 
      translation: 'دن / عہد / طویل وقت / روزِ جزا', 
      frequency: 405, 
      wordType: 'ism', 
      typeLabel: 'اسمِ ظرفِ زمان', 
      rootLetters: 'ي و م', 
      exampleAyat: 'مَالِكِ يَوْمِ الدِّينِ', 
      exampleTranslation: 'روزِ جزاء (انصاف کے دن) کا مالک۔',
      additionalContext: 'قرآن کریم میں لفظ "یوم" چوبیس گھنٹے کے روایتی دن کے علاوہ عہود، ادوار، قیامت کے طویل اوقات اور مراحل کو ظاہر کرنے کے لیے بھی کثرت سے استعمال ہوا ہے۔',
      grammaticalNote: 'اسمِ ظرفِ زمان، معرب، جمع سالم یا تکسیر کے طور پر "ایام" استعمال ہوتا ہے۔'
    },
    { 
      id: 'lex-11', 
      word: 'كِتَاب', 
      pronunciation: 'Kitab', 
      translation: 'کتاب / مکتوب / فرض کردہ حکم', 
      frequency: 260, 
      wordType: 'ism', 
      typeLabel: 'اسمِ مفعول (بمعنی مکتوب)', 
      rootLetters: 'ك ت ب', 
      exampleAyat: 'ذَٰلِكَ الْكِتَابُ لَا رَيْبَ ۛ فِيهِ', 
      exampleTranslation: 'یہ وہ بلند مرتبہ کتاب ہے جس میں کوئی شک کا مقام نہیں۔',
      additionalContext: 'عربی زبان میں کتب کا مادہ سینے، جوڑنے یا باندھنے کو ظاہر کرتا ہے۔ مکتوبات یا شریعت الہیٰ کو کتاب اس لیے کہا گیا کیونکہ یہ بکھرے ہوئے مضامین اور قوانین کو ایک لڑی میں جوڑ دیتی ہے۔',
      grammaticalNote: 'اسم، ثلاثی مجرد (مادہ ک-ت-ب)، بمعنی مفعول (لکھا ہوا)۔'
    },
    { 
      id: 'lex-12', 
      word: 'نَاس', 
      pronunciation: 'Nas', 
      translation: 'لوگ / انسان / بھولنے والی مخلوق', 
      frequency: 241, 
      wordType: 'ism', 
      typeLabel: 'اسمِ جمع', 
      rootLetters: 'ن و س', 
      exampleAyat: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ', 
      exampleTranslation: 'آپ کہہ دیجیے کہ میں لوگوں کے پروردگار کی پناہ میں آتا ہوں۔',
      additionalContext: 'بنی نوع انسان کا اجتماعی تذکرہ کرنے کے لیے یہ لفظ استعمال کیا جاتا ہے۔ مفسرین فرماتے ہیں کہ اس میں حرکت (ناسَ ینوسُ) یا بھولنے کا مادہ (نسیان) بھی پوشیدہ ہے۔',
      grammaticalNote: 'اسمِ جمع، جس کا کوئی مفرد اپنے لفظ سے نہیں ہوتا۔ اس کا مادہ ن-و-س ہے۔'
    }
  ];

  // Unique Deeply Researched Quranic Synonyms (Mutaradif Words) Dataset
  const synonymsList: SynonymGroup[] = [
    {
      id: 'syn-1',
      concept: 'بارش کے مترادفات (Rain)',
      words: [
        { word: 'مَطَر', meaning: 'آزمائش یا عذاب کی بارش', frequency: 9, nuance: 'قرآن مجید میں یہ لفظ اکثر عذاب، پتھروں کی بارش یا آزمائشی حالات کے لیے استعمال ہوا ہے۔' },
        { word: 'غَيْث', meaning: 'رحمت اور نفع بخش بارش', frequency: 6, nuance: 'یہ لفظ ہمیشہ قحط سالی کے بعد آنے والی نفع بخش، سکون آور اور حیات بخش بارش کے لیے بولا جاتا ہے۔' }
      ],
      explanation: 'عربی زبان میں ہر لفظ کا ایک مخصوص استعمال ہے۔ سورہ شوریٰ آیت ۲۸ میں ہے: "وَهُوَ الَّذِي يُنَزِّلُ الْغَيْثَ مِن بَعْدِ مَا قَنَطُوا" (اور وہی ہے جو لوگوں کے ناامید ہو جانے کے بعد نفع بخش بارش برساتا ہے)۔ جبکہ لفظ "مطر" غضب الہیٰ کے کوڑوں میں استعمال ہوا: "وَأَمْطَرْنَا عَلَيْهِم مَّطَرًا"۔'
    },
    {
      id: 'syn-2',
      concept: 'خوف اور ڈر کے مترادفات (Fear)',
      words: [
        { word: 'خَوْف', meaning: 'طبعی یا ظاہری ڈر', frequency: 124, nuance: 'یہ ایک عام طبعی ڈر ہے جو کسی ظائری دشمن، شیر، یا دنیوی نقصان کی وجہ سے انسان کو لاحق ہوتا ہے۔' },
        { word: 'خَشْيَة', meaning: 'علم و ہیبت پر مبنی تعظیمی خوف', frequency: 48, nuance: 'یہ وہ ڈر ہے جو کسی ہستی کی عظمت، وقار اور علم کے احساس کی وجہ سے دل میں پیدا ہوتا ہے۔' }
      ],
      explanation: 'قرآنِ حکیم نے علماء کے لیے خشیت کا لفظ بولا ہے کیونکہ وہ اللہ کی عظمت سے واقف ہیں: "إِنَّمَا يَخْشَى اللَّهَ مِنْ عِبَادِهِ الْعُلَمَاءُ" (اللہ سے تو اس کے صرف وہی بندے ڈرتے ہیں جو علم رکھنے والے ہیں)۔ جبکہ طبعی خوف کے لیے فرمایا: "فَخَرَجَ مِنْهَا خَائِفًا يَتَرَقَّبُ" (موسیٰ علیہ السلام وہاں سے ڈرتے ہوئے نکل کھڑے ہوئے)۔'
    },
    {
      id: 'syn-3',
      concept: 'سال اور سالانہ مدت کے مترادفات (Year)',
      words: [
        { word: 'سَنَة', meaning: 'مشقت، قحط اور آزمائش کا سال', frequency: 7, nuance: 'قحط سالی، محنت یا جنگ کے سالوں کو ظاہر کرنے کے لیے یہ لفظ استعمال کیا جاتا ہے۔' },
        { word: 'عَام', meaning: 'راحت، فراخی اور خوشحالی کا سال', frequency: 9, nuance: 'سکون، زرخیزی، کثرتِ اناج اور عافیت والے سال کو عام کہتے ہیں۔' }
      ],
      explanation: 'قرآن کریم میں حضرت یوسف علیہ السلام کے خواب کی تعبیر کے سلسلے میں ہے: "ثُمَّ يَأْتِي مِن بَعْدِ ذَٰلِكَ عَامٌ فِيهِ يُغَاثُ النَّاسُ" (پھر اس کے بعد ایک ایسا سال آئے گا جس میں لوگوں پر خوب بارش برسائی جائے گی)۔ جبکہ عذاب یا طویل مشقت کے سالوں کو سَنۃ کہا گیا جیسے نوح علیہ السلام کی تبلیغی مدت: "أَلْفَ سَنَةٍ إِلَّا خَمْسِينَ عَامًا" (ہزار سال سوائے پچاس عافیت کے سالوں کے)۔'
    },
    {
      id: 'syn-4',
      concept: 'بیٹھنے کے مترادفات (Sitting)',
      words: [
        { word: 'قُعُود', meaning: 'کھڑے ہونے کے بعد نیچے بیٹھنا', frequency: 111, nuance: 'جب کوئی شخص پہلے سے کھڑا ہو اور پھر نیچے بیٹھے تو اس کے لیے قعود کا مادہ استعمال ہوتا ہے۔' },
        { word: 'جُلُوس', meaning: 'لیٹے ہوئے سے اٹھ کر بیٹھنا', frequency: 1, nuance: 'جب کوئی شخص لیٹا ہوا ہو یا ٹیک لگائے ہو اور پھر سیدھا ہو کر بیٹھ جائے، تو اسے جلوس کہتے ہیں۔' }
      ],
      explanation: 'قرآن میں ہے: "الَّذِينَ يَذْكُرُونَ اللَّهَ قِيَامًا وَقُعُودًا" (جو اللہ کو یاد کرتے ہیں کھڑے ہو کر اور بیٹھ کر) چونکہ قیام (کھڑے ہونے) کے بعد بیٹھنے کا تذکرہ تھا، اس لیے یہاں "قعود" موزوں ترین لفظ تھا۔'
    }
  ];

  // Filtering Logic
  const filteredWords = lexiconWords.filter(w => {
    const matchesSearch = 
      w.word.includes(searchTerm) || 
      w.translation.includes(searchTerm) || 
      w.pronunciation.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'all' || w.wordType === typeFilter;
    return matchesSearch && matchesType;
  });

  // Sorting Logic
  const sortedWords = [...filteredWords].sort((a, b) => {
    if (sortOrder === 'frequency-desc') {
      return b.frequency - a.frequency;
    } else {
      // Arabic locale alphabetical comparison
      return a.word.localeCompare(b.word, 'ar');
    }
  });

  // Counters for the filter tags
  const getWordCount = (type: 'all' | 'ism' | 'fi\'l' | 'harf') => {
    if (type === 'all') return lexiconWords.length;
    return lexiconWords.filter(w => w.wordType === type).length;
  };

  // Flashcards navigation
  const handleCardNext = () => {
    playClick();
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIdx((prev) => (prev + 1) % lexiconWords.length);
    }, 200);
  };

  const handleCardPrev = () => {
    playClick();
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIdx((prev) => (prev - 1 + lexiconWords.length) % lexiconWords.length);
    }, 200);
  };

  const markKnown = (wordId: string) => {
    playChime();
    if (!knownCards.includes(wordId)) {
      setKnownCards(prev => [...prev, wordId]);
      setLearningCards(prev => prev.filter(id => id !== wordId));
    }
    handleCardNext();
  };

  const markLearning = (wordId: string) => {
    playClick();
    if (!learningCards.includes(wordId)) {
      setLearningCards(prev => [...prev, wordId]);
      setKnownCards(prev => prev.filter(id => id !== wordId));
    }
    handleCardNext();
  };

  const resetFlashcards = () => {
    playClick();
    setCurrentCardIdx(0);
    setIsFlipped(false);
    setKnownCards([]);
    setLearningCards([]);
  };

  const currentFlashcard = lexiconWords[currentCardIdx];

  const toggleExpandWord = (id: string) => {
    playClick();
    setExpandedWordId(prev => prev === id ? null : id);
  };

  return (
    <div className="w-full rounded-3xl border border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 md:p-8 space-y-8 shadow-xl text-right font-urdu" dir="rtl">
      
      {/* Tab Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-neutral-100 dark:border-neutral-800 pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2.5 text-emerald-800 dark:text-emerald-400">
            <div className="h-9 w-9 bg-emerald-500/10 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 shrink-0">
              <GraduationCap size={18} />
            </div>
            <h2 className="text-xl sm:text-2xl font-black font-urdu leading-none">قاموس ومترادفاتِ قرآن (Quranic Lexicon & Synonyms)</h2>
          </div>
          <p className="text-[11px] text-neutral-400 tracking-wide uppercase font-serif">Deep dive into Quranic Vocabulary, Usage frequency, and exact shades of synonyms</p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex bg-neutral-100 dark:bg-neutral-950 p-1.5 rounded-2xl gap-1 text-xs font-bold w-full md:w-auto">
          <button
            onClick={() => { playClick(); setActiveSubTab('grid'); }}
            className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl transition cursor-pointer text-center ${activeSubTab === 'grid' ? 'bg-emerald-600 text-white shadow font-black' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-white'}`}
          >
            📖 قرآنی کلمات گراڈ
          </button>
          <button
            onClick={() => { playClick(); setActiveSubTab('synonyms'); }}
            className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl transition cursor-pointer text-center ${activeSubTab === 'synonyms' ? 'bg-emerald-600 text-white shadow font-black' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-white'}`}
          >
            ⚖️ مترادفاتِ قرآن (Mutaradif)
          </button>
          <button
            onClick={() => { playClick(); setActiveSubTab('flashcards'); }}
            className={`flex-1 md:flex-none px-4 py-2.5 rounded-xl transition cursor-pointer text-center ${activeSubTab === 'flashcards' ? 'bg-emerald-600 text-white shadow font-black' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-white'}`}
          >
            🎴 تعلیمی فلیش کارڈز
          </button>
        </div>
      </div>

      {/* SUB TAB CONTENT: 1. WORDS GRID */}
      {activeSubTab === 'grid' && (
        <div className="space-y-6">
          <div className="bg-emerald-50/50 dark:bg-emerald-950/10 p-4 rounded-2xl border border-emerald-100/40 text-neutral-600 dark:text-neutral-300 text-xs leading-relaxed space-y-1">
            <span className="font-extrabold text-emerald-900 dark:text-emerald-400 block mb-1">القاموس القرآنی کا مقصد:</span>
            <p>قرآن کریم میں کُل تقریباً 77,800 کلمات ہیں۔ لیکن حیرت انگیز بات یہ ہے کہ چند سو بنیادی کلمات بار بار دہرائے جاتے ہیں۔ ذیل میں سب سے زیادہ فریکوئنسی (تکرارِ لفظی) کے ساتھ استعمال ہونے والے مبارک کلمات کی فہرست درج ہے جس کے مطالعے سے فہمِ قرآن انتہائی آسان ہو جاتا ہے۔</p>
          </div>

          {/* Filters, Search & Sort Controls (Modern Layout) */}
          <div className="space-y-4 bg-neutral-50 dark:bg-neutral-950/40 p-4 rounded-2xl border border-neutral-105 dark:border-neutral-800">
            
            {/* Search Input and Sort selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Real-time search with glass icon */}
              <div className="relative md:col-span-2">
                <span className="absolute inset-y-0 right-3.5 flex items-center text-neutral-400">
                  <Search size={14} />
                </span>
                <input
                  type="text"
                  placeholder="مبارک کلمہ، تلفظ یا اردو معنی تلاش کریں (مثلاً: الله، مِن، کتاب)..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none text-right font-serif"
                />
              </div>

              {/* Sorting selector with ArrowUpDown icon */}
              <div className="relative">
                <span className="absolute inset-y-0 right-3.5 flex items-center text-neutral-400 pointer-events-none">
                  <ArrowUpDown size={13} />
                </span>
                <select
                  value={sortOrder}
                  onChange={(e) => { playClick(); setSortOrder(e.target.value as any); }}
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs text-neutral-700 dark:text-neutral-300 outline-none focus:border-emerald-500 appearance-none cursor-pointer font-bold font-urdu"
                >
                  <option value="frequency-desc">تکرارِ لفظی: کثیر سے قلیل (Most Frequent)</option>
                  <option value="alphabetical-az">حروفِ تہجی: الف سے یہ (Arabic A-Z)</option>
                </select>
              </div>
            </div>

            {/* Category Tags chips selector (e.g., 'Verbs', 'Nouns', 'Particles') */}
            <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-neutral-150/40 dark:border-neutral-800/40">
              <span className="text-[10.5px] font-bold text-neutral-400 dark:text-neutral-500 flex items-center gap-1 ml-2 font-urdu">
                <Filter size={12} />
                کلمات کی درجہ بندی:
              </span>

              {/* Tag 'All' */}
              <button
                onClick={() => { playClick(); setTypeFilter('all'); }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer ${typeFilter === 'all' ? 'bg-emerald-600 text-white font-black' : 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-neutral-500 hover:text-neutral-850 dark:hover:text-white'}`}
              >
                <span>تمام کلمات</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${typeFilter === 'all' ? 'bg-emerald-700 text-emerald-100' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400'}`}>
                  {getWordCount('all')}
                </span>
              </button>

              {/* Tag 'Ism' */}
              <button
                onClick={() => { playClick(); setTypeFilter('ism'); }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer ${typeFilter === 'ism' ? 'bg-emerald-600 text-white font-black' : 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-neutral-500 hover:text-neutral-850 dark:hover:text-white'}`}
              >
                <span>اسماء (Nouns)</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${typeFilter === 'ism' ? 'bg-emerald-700 text-emerald-100' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400'}`}>
                  {getWordCount('ism')}
                </span>
              </button>

              {/* Tag 'Fi'l' */}
              <button
                onClick={() => { playClick(); setTypeFilter('fi\'l'); }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer ${typeFilter === 'fi\'l' ? 'bg-emerald-600 text-white font-black' : 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-neutral-500 hover:text-neutral-850 dark:hover:text-white'}`}
              >
                <span>افعال (Verbs)</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${typeFilter === 'fi\'l' ? 'bg-emerald-700 text-emerald-100' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400'}`}>
                  {getWordCount('fi\'l')}
                </span>
              </button>

              {/* Tag 'Harf' */}
              <button
                onClick={() => { playClick(); setTypeFilter('harf'); }}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-bold transition flex items-center gap-1.5 cursor-pointer ${typeFilter === 'harf' ? 'bg-emerald-600 text-white font-black' : 'bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-850 text-neutral-500 hover:text-neutral-850 dark:hover:text-white'}`}
              >
                <span>حروف (Particles)</span>
                <span className={`text-[9px] px-1.5 py-0.2 rounded-full ${typeFilter === 'harf' ? 'bg-emerald-700 text-emerald-100' : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400'}`}>
                  {getWordCount('harf')}
                </span>
              </button>
            </div>
          </div>

          {/* Lexicon Words Grid */}
          {sortedWords.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {sortedWords.map((item) => {
                const isExpanded = expandedWordId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border ${isExpanded ? 'border-emerald-500 dark:border-emerald-600 shadow-md ring-1 ring-emerald-500/20' : 'border-neutral-105 dark:border-neutral-800'} p-5 bg-white dark:bg-neutral-900 flex flex-col justify-between space-y-4 hover:shadow-md transition-all hover:border-emerald-200`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 font-bold">
                          {item.typeLabel}
                        </span>
                        <span className="text-[11px] font-mono font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                          <Hash size={11} />
                          {item.frequency} مرتبہ تکرار
                        </span>
                      </div>

                      <div className="py-2 text-center">
                        <h3 className="text-3xl font-black font-arabic text-emerald-900 dark:text-emerald-300 leading-normal">{item.word}</h3>
                        <p className="text-[10px] text-neutral-400 font-serif">Phonetic: [{item.pronunciation}]</p>
                      </div>

                      <div className="space-y-1 pt-1 border-t border-neutral-50 dark:border-neutral-850">
                        <p className="text-xs text-neutral-700 dark:text-neutral-200">
                          <strong className="text-emerald-800 dark:text-emerald-400 font-bold">اردو مفہوم:</strong> {item.translation}
                        </p>
                        {item.rootLetters !== '-' && (
                          <p className="text-[11px] text-neutral-500">
                            <strong>مادہ حروف (Root):</strong> {item.rootLetters}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Expandable Details Button */}
                    <button
                      onClick={() => toggleExpandWord(item.id)}
                      className="w-full py-1.5 bg-neutral-50 dark:bg-neutral-850 hover:bg-emerald-500/10 hover:text-emerald-700 transition rounded-xl text-[10.5px] font-bold flex items-center justify-center gap-1 cursor-pointer text-neutral-500 dark:text-neutral-400 border border-neutral-150/40 dark:border-neutral-800/40"
                    >
                      <Info size={11} className="text-emerald-600 dark:text-emerald-400" />
                      <span>{isExpanded ? 'تفصیلی تجزیہ بند کریں' : 'صرفی نحوی گہرائی و سیاق دیکھیں'}</span>
                      {isExpanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                    </button>

                    {/* Expandable Panel for Additional Educational Value */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden border-t border-neutral-100 dark:border-neutral-850 pt-3 space-y-2.5 text-right text-xs"
                        >
                          {item.additionalContext && (
                            <div className="p-2.5 rounded-xl bg-amber-500/5 border border-amber-500/10 space-y-1">
                              <span className="text-[9.5px] font-black text-amber-700 dark:text-amber-400 block">قرآنی سیاق و اطلاق (Usage Context):</span>
                              <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed font-serif text-[11px]">
                                {item.additionalContext}
                              </p>
                            </div>
                          )}

                          {item.grammaticalNote && (
                            <div className="p-2.5 rounded-xl bg-purple-500/5 border border-purple-500/10 space-y-1">
                              <span className="text-[9.5px] font-black text-purple-700 dark:text-purple-400 block">صرفی و نحوی حاشیہ (Grammar Note):</span>
                              <p className="text-neutral-600 dark:text-neutral-300 font-serif text-[11px]">
                                {item.grammaticalNote}
                              </p>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Quranic Example Verse */}
                    <div className="p-3 bg-neutral-50 dark:bg-neutral-950/40 rounded-xl space-y-1.5 text-right border border-neutral-100 dark:border-neutral-850/60">
                      <span className="text-[9px] text-amber-750 font-bold bg-amber-500/10 px-1.5 py-0.5 rounded">مثالِ قرآن:</span>
                      <p className="text-xs font-black font-arabic text-neutral-850 dark:text-neutral-100 leading-relaxed">{item.exampleAyat}</p>
                      <p className="text-[10px] text-neutral-400 leading-relaxed font-serif">{item.exampleTranslation}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-10 space-y-2">
              <span className="text-2xl">🔍</span>
              <p className="text-sm text-neutral-400">کوئی قرآنی کلمہ اس تلاش یا درجہ بندی کے مطابقت میں نہیں ملا۔</p>
            </div>
          )}
        </div>
      )}
      {/* SUB TAB CONTENT: 2. SYNONYMS */}
      {activeSubTab === 'synonyms' && (
        <div className="space-y-6">
          <div className="bg-amber-500/5 dark:bg-amber-500/10 p-5 rounded-2xl border border-amber-500/10 text-neutral-700 dark:text-neutral-300 text-xs leading-relaxed space-y-1">
            <span className="font-extrabold text-amber-800 dark:text-amber-400 block mb-1">عربی مترادفاتِ قرآن (Mutaradif Words):</span>
            <p>قرآن کریم میں بظاہر ایک ہی معنی رکھنے والے الفاظ کے درمیان نہایت باریک اور بلیغ فرق پایا جاتا ہے۔ فہمِ قرآن کو معراج پر پہنچانے کے لیے مترادف الفاظ کے ان باہمی تفاوتی علمی خزانوں کو سمجھنا انتہائی ضروری ہے، تاکہ اللہ رب العزت کے کلامِ معجز کی اصل گہرائی کا احاطہ ہو سکے۔</p>
          </div>

          <div className="space-y-6">
            {synonymsList.map((group) => (
              <div
                key={group.id}
                className="rounded-2xl border border-neutral-105 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-xs"
              >
                {/* Synonym Title Banner */}
                <div className="bg-neutral-50 dark:bg-neutral-950 p-4 border-b border-neutral-105 dark:border-neutral-850 flex items-center justify-between">
                  <h3 className="text-sm font-black text-emerald-950 dark:text-emerald-100 font-urdu">{group.concept}</h3>
                  <span className="text-[10px] text-neutral-400 font-mono">Synonym Group</span>
                </div>

                <div className="p-5 space-y-5">
                  {/* Words Breakdown Comparison */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {group.words.map((item, i) => (
                      <div
                        key={i}
                        className="p-4 rounded-xl border border-neutral-100 dark:border-neutral-800 bg-emerald-500/5 hover:bg-emerald-500/10 transition space-y-2"
                      >
                        <div className="flex items-center justify-between">
                          <h4 className="text-2xl font-black font-arabic text-emerald-900 dark:text-emerald-400">{item.word}</h4>
                          <span className="text-[10px] bg-amber-500/10 text-amber-850 dark:text-amber-400 px-2.5 py-0.5 rounded-full font-bold">
                            تکرار: {item.frequency} مرتبہ
                          </span>
                        </div>
                        <div className="space-y-1">
                          <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200">بنیادی معنی: {item.meaning}</p>
                          <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-relaxed font-serif">{item.nuance}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Scholarly nuance explanation */}
                  <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/10 space-y-1.5">
                    <span className="text-[10px] font-extrabold text-amber-900 dark:text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded">علمی حاشیہ و تفریق:</span>
                    <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-serif">{group.explanation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB TAB CONTENT: 3. FLASHCARDS */}
      {activeSubTab === 'flashcards' && (
        <div className="space-y-6 max-w-xl mx-auto text-center">
          
          {/* Instructions and study score */}
          <div className="flex items-center justify-between bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-105 dark:border-neutral-800 text-xs">
            <div className="text-right">
              <span className="font-extrabold text-emerald-850 dark:text-emerald-400 block mb-0.5">فلیش کارڈ اسٹڈی موڈ</span>
              <p className="text-[10.5px] text-neutral-400">کارڈ پر کلک کر کے پلٹیں اور معنی کا موازنہ کریں!</p>
            </div>
            <div className="flex gap-2 text-[10.5px] font-bold">
              <span className="bg-emerald-500/15 text-emerald-900 dark:text-emerald-300 px-2.5 py-1 rounded-lg">یاد ہیں: {knownCards.length}</span>
              <span className="bg-amber-500/15 text-amber-900 dark:text-amber-300 px-2.5 py-1 rounded-lg">سیکھ رہے ہیں: {learningCards.length}</span>
            </div>
          </div>

          {/* Flashcard container with 3D Flip style */}
          {currentFlashcard ? (
            <div className="space-y-6">
              <div 
                className="w-full min-h-[250px] relative cursor-pointer"
                style={{ perspective: '1000px' }}
                onClick={() => { playClick(); setIsFlipped(!isFlipped); }}
              >
                <motion.div
                  className="w-full h-full min-h-[250px] relative rounded-3xl"
                  style={{ transformStyle: 'preserve-3d' }}
                  animate={{ rotateY: isFlipped ? 180 : 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                >
                  
                  {/* CARD FRONT SIDE */}
                  <div 
                    className="absolute inset-0 w-full h-full min-h-[250px] bg-white dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-6 flex flex-col justify-between shadow-lg"
                    style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  >
                    <div className="flex justify-between items-center text-neutral-400 text-[10px]">
                      <span className="bg-emerald-50 dark:bg-emerald-950/60 text-emerald-850 px-2.5 py-0.5 rounded-full font-bold">
                        {currentFlashcard.typeLabel}
                      </span>
                      <span className="font-mono">کارڈ {currentCardIdx + 1} از {lexiconWords.length}</span>
                    </div>

                    <div className="space-y-2 py-4">
                      <h3 className="text-5xl font-black font-arabic text-emerald-950 dark:text-emerald-100 tracking-wide">
                        {currentFlashcard.word}
                      </h3>
                      <p className="text-xs text-neutral-400 font-serif">تلفظ: [{currentFlashcard.pronunciation}]</p>
                    </div>

                    <div className="text-[10px] text-amber-600 dark:text-amber-400 font-bold bg-amber-500/5 py-1 rounded-xl">
                      💡 قرآن مجید میں تکرار: {currentFlashcard.frequency} مرتبہ
                    </div>

                    <p className="text-[10px] text-neutral-400 animate-pulse mt-2">معنی جاننے کے لیے کارڈ پر کلک کریں 🔄</p>
                  </div>

                  {/* CARD BACK SIDE */}
                  <div 
                    className="absolute inset-0 w-full h-full min-h-[250px] bg-emerald-900 dark:bg-emerald-950 text-white rounded-3xl p-6 flex flex-col justify-between shadow-2xl"
                    style={{ 
                      backfaceVisibility: 'hidden', 
                      WebkitBackfaceVisibility: 'hidden',
                      transform: 'rotateY(180deg)' 
                    }}
                  >
                    <div className="flex justify-between items-center text-emerald-200 text-[10px]">
                      <span className="bg-white/10 px-2.5 py-0.5 rounded-full font-bold">مفہوم ومعنی</span>
                      <span className="font-mono">معنی پینل</span>
                    </div>

                    <div className="space-y-3 py-2 text-center">
                      <h4 className="text-xl font-black font-urdu text-amber-300">
                        {currentFlashcard.translation}
                      </h4>
                      {currentFlashcard.rootLetters !== '-' && (
                        <p className="text-xs text-emerald-100">
                          <strong>مادہ حروف:</strong> {currentFlashcard.rootLetters}
                        </p>
                      )}
                    </div>

                    {/* Example ayat on back */}
                    <div className="bg-black/20 p-2.5 rounded-xl text-right space-y-1">
                      <span className="text-[8px] bg-amber-500 text-emerald-950 px-1 rounded font-bold">مثال:</span>
                      <p className="text-xs font-arabic font-bold text-white leading-relaxed">{currentFlashcard.exampleAyat}</p>
                      <p className="text-[9px] text-emerald-200 font-serif">{currentFlashcard.exampleTranslation}</p>
                    </div>

                    <p className="text-[9px] text-emerald-300 animate-pulse mt-2">واپس جانے کے لیے کلک کریں 🔄</p>
                  </div>

                </motion.div>
              </div>

              {/* Assessment Buttons */}
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => markLearning(currentFlashcard.id)}
                  className="flex-1 px-4 py-2.5 bg-amber-500 text-emerald-950 font-bold hover:bg-amber-600 rounded-2xl text-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <XCircle size={14} />
                  سیکھ رہا ہوں
                </button>
                <button
                  onClick={() => markKnown(currentFlashcard.id)}
                  className="flex-1 px-4 py-2.5 bg-emerald-600 text-white font-bold hover:bg-emerald-700 rounded-2xl text-xs transition active:scale-95 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <CheckCircle size={14} />
                  مجھے یاد ہے!
                </button>
              </div>

              {/* Navigation Indicators */}
              <div className="flex justify-between items-center px-2 text-xs">
                <button
                  onClick={handleCardPrev}
                  className="p-2 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 rounded-full cursor-pointer"
                >
                  <ChevronRight size={16} />
                </button>
                <button
                  onClick={resetFlashcards}
                  className="px-3 py-1.5 rounded-xl border border-neutral-200 text-[10px] font-bold text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw size={11} />
                  دوبارہ شروع کریں
                </button>
                <button
                  onClick={handleCardNext}
                  className="p-2 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 rounded-full cursor-pointer"
                >
                  <ChevronLeft size={16} />
                </button>
              </div>

              {/* Quick Checklist */}
              {knownCards.length === lexiconWords.length && (
                <div className="p-4 bg-emerald-500/10 text-emerald-950 dark:text-emerald-300 rounded-2xl border border-emerald-500/20">
                  <span className="text-xl">🏆</span>
                  <p className="text-xs font-bold font-urdu">مبارک ہو! آپ نے تمام کارڈز کا دورہ مکمل کر لیا اور فہمِ قرآن کے بنیادی کلمات سیکھ لیے۔</p>
                </div>
              )}
            </div>
          ) : null}

        </div>
      )}

    </div>
  );
};
