import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Gamepad2, BrainCircuit, Type, Puzzle, Play, Trophy, Sparkles, RefreshCw, CheckCircle, ArrowRight, User, Cpu, AlertCircle, HelpCircle, Volume2, VolumeX, Clock } from 'lucide-react';
import { translations } from '../translations';
import { QuranTajweedLevelGame } from './QuranTajweedLevelGame';
import { ArabicRootsGame } from './ArabicRootsGame';
import { ArabicLearningGames } from './ArabicLearningGames';
import { generateMixedDuelQuestions, PlayGameMusic, StopGameMusic } from '../data/gameQuestions';


// Custom Confetti Particle component for win screens
const MiniConfetti: React.FC = () => {
  const particles = Array.from({ length: 40 });
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-40">
      {particles.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 2;
        const duration = 2 + Math.random() * 2;
        const size = 6 + Math.random() * 8;
        const color = ['#10b981', '#f59e0b', '#3b82f6', '#ec4899', '#8b5cf6'][Math.floor(Math.random() * 5)];
        return (
          <motion.div
            key={i}
            className="absolute top-0 rounded-sm"
            style={{
              left: `${left}%`,
              width: size,
              height: size,
              backgroundColor: color,
            }}
            animate={{
              y: ['0vh', '100vh'],
              rotate: [0, 360 * (Math.random() > 0.5 ? 1 : -1)],
            }}
            transition={{
              duration: duration,
              delay: delay,
              repeat: Infinity,
              ease: 'linear',
            }}
          />
        );
      })}
    </div>
  );
};

interface GamesSectionProps {
  hideHeader?: boolean;
}

export const GamesSection: React.FC<GamesSectionProps> = ({ hideHeader = false }) => {
  const { language, soundEnabled, clickAudio, chimeAudio, gameMusicEnabled, setGameMusicEnabled } = useApp();
  const [activeGame, setActiveGame] = useState<string | null>(null);
  const [selectedArabicSubGameId, setSelectedArabicSubGameId] = useState<number | null>(null);

  // Sound handlers
  const playClick = () => {
    if (soundEnabled && clickAudio) clickAudio();
  };

  const playChime = () => {
    if (soundEnabled && chimeAudio) chimeAudio();
  };

  // ==========================================
  // GAME 1: ISLAMIC QUIZ DUEL STATE & LOGIC
  // ==========================================
  const [duelQuestions, setDuelQuestions] = useState<any[]>([]);
  const [duelLevel, setDuelLevel] = useState<number>(1);
  const [duelStep, setDuelStep] = useState<number>(0);
  const [playerScore, setPlayerScore] = useState<number>(0);
  const [botScore, setBotScore] = useState<number>(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [botOpt, setBotOpt] = useState<number | null>(null);
  const [duelStatus, setDuelStatus] = useState<'playing' | 'revealed' | 'level_completed' | 'finished'>('playing');
  const [botThinking, setBotThinking] = useState<boolean>(false);
  const [timeLeft, setTimeLeft] = useState<number>(20);

  // Background Music Sync Effect for active games
  useEffect(() => {
    if (activeGame) {
      if (gameMusicEnabled) {
        PlayGameMusic();
      } else {
        StopGameMusic();
      }
    } else {
      StopGameMusic();
    }
    return () => {
      StopGameMusic();
    };
  }, [activeGame, gameMusicEnabled]);

  // 20-second countdown timer for Islamic Quiz Duel
  useEffect(() => {
    if (activeGame !== 'islamic_quiz' || duelStatus !== 'playing' || botThinking) return;

    setTimeLeft(20);

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          // Time's up! Force players to select -1 (timed out)
          handlePlayerAnswer(-1);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeGame, duelStep, duelLevel, duelStatus, botThinking]);

  const startDuelGame = () => {
    setDuelLevel(1);
    setDuelStep(0);
    setPlayerScore(0);
    setBotScore(0);
    setSelectedOpt(null);
    setBotOpt(null);
    setDuelStatus('playing');
    setBotThinking(false);
    setTimeLeft(20);

    // Dynamic mixed questions from all games: Quran, Tajweed, Nahw, Sarf
    const compiled = generateMixedDuelQuestions(20);
    setDuelQuestions(compiled);
  };

  const startNextDuelLevel = () => {
    playClick();
    const nextLvl = duelLevel + 1;
    setDuelLevel(nextLvl);
    setDuelStep(0);
    setSelectedOpt(null);
    setBotOpt(null);
    setDuelStatus('playing');
    setBotThinking(false);
    setTimeLeft(20);

    const compiled = generateMixedDuelQuestions(20);
    setDuelQuestions(compiled);
  };

  const handlePlayerAnswer = (idx: number) => {
    if (duelStatus !== 'playing') return;
    if (idx !== -1) playClick();
    setSelectedOpt(idx);
    setBotThinking(true);

    // Bot chooses after a 1-second delay
    setTimeout(() => {
      const q = duelQuestions[duelStep];
      if (!q) return;
      let chosenByBot = q.ansIdx;

      // 80% chance bot chooses correctly, 20% chooses random other
      if (Math.random() > 0.8) {
        const incorrectOpts = [0, 1, 2, 3].filter(o => o !== q.ansIdx && o < q.options.length);
        if (incorrectOpts.length > 0) {
          chosenByBot = incorrectOpts[Math.floor(Math.random() * incorrectOpts.length)];
        }
      }

      setBotOpt(chosenByBot);
      setBotThinking(false);
      setDuelStatus('revealed');

      // Update scores
      const playerCorrect = idx === q.ansIdx;
      const botCorrect = chosenByBot === q.ansIdx;

      if (playerCorrect) {
        setPlayerScore(p => p + 10);
        playChime();
      }
      if (botCorrect) {
        setBotScore(b => b + 10);
      }
    }, 1000);
  };

  const handleNextDuelStep = () => {
    playClick();
    if (duelStep < duelQuestions.length - 1) {
      setDuelStep(s => s + 1);
      setSelectedOpt(null);
      setBotOpt(null);
      setDuelStatus('playing');
    } else {
      // 20 questions finished
      if (duelLevel < 3) {
        setDuelStatus('level_completed');
      } else {
        setDuelStatus('finished');
        playChime();
      }
    }
  };


  // ==========================================
  // GAME 2: QURANIC WORD SEARCH STATE & LOGIC
  // ==========================================
  const gridLetters = [
    ['ا', 'ل', 'ل', 'ہ', 'ر', 'م'],
    ['ک', 'ت', 'ا', 'ب', 'س', 'ن'],
    ['ن', 'و', 'ر', 'ج', 'ع', 'خ'],
    ['د', 'ص', 'م', 'ع', 'ل', 'م'],
    ['ق', 'م', 'ر', 'ط', 'ف', 'ی'],
    ['س', 'ب', 'ی', 'ل', 'و', 'ن']
  ];

  const targetWords = [
    { word: "اللہ", letters: ['ا', 'ل', 'ل', 'ہ'], coords: [[0,0], [0,1], [0,2], [0,3]] },
    { word: "کتاب", letters: ['ک', 'ت', 'ا', 'ب'], coords: [[1,0], [1,1], [1,2], [1,3]] },
    { word: "نور", letters: ['ن', 'و', 'ر'], coords: [[2,0], [2,1], [2,2]] },
    { word: "علم", letters: ['ع', 'ل', 'م'], coords: [[3,3], [3,4], [3,5]] }
  ];

  const [selectedCells, setSelectedCells] = useState<Array<[number, number]>>([]);
  const [foundWords, setFoundWords] = useState<string[]>([]);
  const [wordSearchFinished, setWordSearchFinished] = useState<boolean>(false);
  const [wordSearchTimeLeft, setWordSearchTimeLeft] = useState<number>(20);
  const [wordSearchTimedOut, setWordSearchTimedOut] = useState<boolean>(false);

  // 20-second countdown timer for Quranic Word Search
  useEffect(() => {
    if (activeGame !== 'word_search' || wordSearchFinished) return;

    setWordSearchTimeLeft(20);

    const interval = setInterval(() => {
      setWordSearchTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setWordSearchTimedOut(true);
          setWordSearchFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeGame, foundWords, wordSearchFinished]);

  const startWordSearchGame = () => {
    setSelectedCells([]);
    setFoundWords([]);
    setWordSearchFinished(false);
    setWordSearchTimeLeft(20);
    setWordSearchTimedOut(false);
  };

  const handleCellClick = (row: number, col: number) => {
    playClick();
    // Check if cell is already selected
    const isSelected = selectedCells.some(([r, c]) => r === row && c === col);
    let newSelection: Array<[number, number]>;

    if (isSelected) {
      newSelection = selectedCells.filter(([r, c]) => !(r === row && c === col));
    } else {
      newSelection = [...selectedCells, [row, col]];
    }

    setSelectedCells(newSelection);

    // Form word from selection (by reading letters of coordinates)
    const formedWord = newSelection.map(([r, c]) => gridLetters[r][c]).join('');
    const reversedFormedWord = [...newSelection].reverse().map(([r, c]) => gridLetters[r][c]).join('');

    // Check if matching any target word
    targetWords.forEach((target) => {
      if (foundWords.includes(target.word)) return;

      // Check coordinates exact matching (or simple letter matching of the coordinates length)
      const hasCorrectCoords = target.coords.every(([tr, tc]) => 
        newSelection.some(([sr, sc]) => sr === tr && sc === tc)
      ) && newSelection.length === target.coords.length;

      if (hasCorrectCoords) {
        setFoundWords(prev => {
          const updated = [...prev, target.word];
          if (updated.length === targetWords.length) {
            setWordSearchFinished(true);
            playChime();
          } else {
            playChime();
          }
          return updated;
        });
        setSelectedCells([]);
      }
    });
  };

  // ==========================================
  // GAME 3: MEMORY MATCH STATE & LOGIC
  // ==========================================
  const initialMemoryPairs = [
    { text: "القرآن", id: 1 },
    { text: "القرآن", id: 2 },
    { text: "التجوید", id: 3 },
    { text: "التجوید", id: 4 },
    { text: "الحدیث", id: 5 },
    { text: "الحدیث", id: 6 },
    { text: "الفقه", id: 7 },
    { text: "الفقه", id: 8 },
    { text: "الصلوٰۃ", id: 9 },
    { text: "الصلوٰۃ", id: 10 },
    { text: "الزکوٰۃ", id: 11 },
    { text: "الزکوٰۃ", id: 12 },
    { text: "الصوم", id: 13 },
    { text: "الصوم", id: 14 },
    { text: "الحج", id: 15 },
    { text: "الحج", id: 16 }
  ];

  interface Card {
    index: number;
    text: string;
    pairId: number;
    isFlipped: boolean;
    isMatched: boolean;
  }

  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [movesCount, setMovesCount] = useState<number>(0);
  const [memoryFinished, setMemoryFinished] = useState<boolean>(false);
  const [memoryTimeLeft, setMemoryTimeLeft] = useState<number>(20);
  const [memoryTimedOut, setMemoryTimedOut] = useState<boolean>(false);

  // 20-second countdown timer for Memory Match
  useEffect(() => {
    if (activeGame !== 'memory_game' || memoryFinished) return;

    setMemoryTimeLeft(20);

    const interval = setInterval(() => {
      setMemoryTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          setMemoryTimedOut(true);
          setMemoryFinished(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [activeGame, movesCount, memoryFinished]);

  const startMemoryGame = () => {
    // Shuffle cards
    const shuffled = [...initialMemoryPairs]
      .sort(() => Math.random() - 0.5)
      .map((item, idx) => ({
        index: idx,
        text: item.text,
        pairId: Math.ceil(item.id / 2),
        isFlipped: false,
        isMatched: false,
      }));
    
    setCards(shuffled);
    setFlippedIndices([]);
    setMovesCount(0);
    setMemoryFinished(false);
    setMemoryTimeLeft(20);
    setMemoryTimedOut(false);
  };


  const handleCardClick = (idx: number) => {
    if (cards[idx].isMatched || cards[idx].isFlipped || flippedIndices.length >= 2) return;
    playClick();

    const newCards = [...cards];
    newCards[idx].isFlipped = true;
    setCards(newCards);

    const newFlipped = [...flippedIndices, idx];
    setFlippedIndices(newFlipped);

    if (newFlipped.length === 2) {
      setMovesCount(m => m + 1);
      const [firstIdx, secondIdx] = newFlipped;

      if (cards[firstIdx].pairId === cards[secondIdx].pairId) {
        // Match found!
        setTimeout(() => {
          newCards[firstIdx].isMatched = true;
          newCards[secondIdx].isMatched = true;
          setCards(newCards);
          setFlippedIndices([]);
          
          // Check if all matched
          const allMatched = newCards.every(c => c.isMatched);
          if (allMatched) {
            setMemoryFinished(true);
            playChime();
          } else {
            playChime();
          }
        }, 500);
      } else {
        // No match, flip back
        setTimeout(() => {
          newCards[firstIdx].isFlipped = false;
          newCards[secondIdx].isFlipped = false;
          setCards(newCards);
          setFlippedIndices([]);
        }, 1000);
      }
    }
  };

  // Initialize games on load
  useEffect(() => {
    if (activeGame === 'islamic_quiz') startDuelGame();
    if (activeGame === 'word_search') startWordSearchGame();
    if (activeGame === 'memory_game') startMemoryGame();
  }, [activeGame]);

  const coreGames = [
    {
      id: 'quran_level_game',
      title: 'قرآن پاک لیول گیم (Quran Game)',
      desc: 'دس منفرد لیولز پر مشتمل شاندار قرآنی معلومات کی گیم۔ ہر لیول میں 20 تفصیلی سوالات، گفٹ ٹوکنز اور خصوصی انعامات۔',
      icon: <Trophy size={40} className="text-emerald-500 animate-pulse" />,
      color: 'from-emerald-600 to-teal-700',
      shadow: 'shadow-emerald-500/10',
      difficulty: 'پریمیم',
    },
    {
      id: 'tajweed_level_game',
      title: 'تجوید القواعد لیول گیم (Tajweed Game)',
      desc: 'تجوید اور مخارجِ حروف سیکھنے کی پریمیم 10 لیول گیم۔ ہر لیول میں 10 تعلیمی سوالات، ہیلپ لائن ٹوکنز اور خوبصورت اینیمیشنز۔',
      icon: <Sparkles size={40} className="text-amber-500 animate-pulse" />,
      color: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/10',
      difficulty: 'پریمیم',
    },
    {
      id: 'seerat_level_game',
      title: 'سیرت النبی ﷺ لیول گیم (Seerat Game)',
      desc: 'سیرت النبی ﷺ (آپ ﷺ کی زندگی مبارک اور اخلاقِ حسنہ) پر مبنی 10 لیول گیم۔ ہر لیول میں 20 انتہائی با ادب اور محترم سوالات۔',
      icon: <Sparkles size={40} className="text-amber-500 animate-pulse" />,
      color: 'from-amber-600 to-yellow-600',
      shadow: 'shadow-amber-500/10',
      difficulty: 'پریمیم',
    },
    {
      id: 'arabic_roots_game',
      title: 'عربی حروف اصلی پہچان (Arabic Roots)',
      desc: 'عربی الفاظ کے حروف اصلی کو پہچاننے کی خوبصورت گیم۔ 5 منفرد لیولز، ٹائمر اور گفٹ ٹوکنز۔',
      icon: <BrainCircuit size={40} className="text-amber-400 animate-pulse" />,
      color: 'from-amber-500 to-yellow-600',
      shadow: 'shadow-amber-500/10',
      difficulty: 'پریمیم',
    },
    {
      id: 'nahw_level_game',
      title: 'علم النحو لیول گیم (Nahw Game)',
      desc: 'علمِ نحو (عربی جملوں کی بناوٹ) سیکھنے کی 10 لیول گیم۔ ہر لیول میں 20 تفصیلی سوالات، انعامات اور کوائنز۔',
      icon: <Sparkles size={40} className="text-violet-500 animate-pulse" />,
      color: 'from-violet-600 to-purple-800',
      shadow: 'shadow-violet-600/10',
      difficulty: 'پریمیم',
    },
    {
      id: 'sarf_level_game',
      title: 'علم الصرف لیول گیم (Sarf Game)',
      desc: 'علمِ صرف (عربی گردانیں اور الفاظ کی بناوٹ) سیکھنے کی 10 لیول گیم۔ ہر لیول میں 20 تعلیمی سوالات اور کوائنز۔',
      icon: <Gamepad2 size={40} className="text-pink-500 animate-pulse" />,
      color: 'from-pink-600 to-rose-700',
      shadow: 'shadow-pink-600/10',
      difficulty: 'پریمیم',
    },
    {
      id: 'islamic_quiz',
      title: 'اسلامی کوئز ڈوئل (Quiz Duel)',
      desc: 'تلمیذ باٹ (AI Robot) کے خلاف علمِ تجوید اور قرآن کا مقابلہ کریں اور پوائنٹس جیتیں۔',
      icon: <BrainCircuit size={40} className="text-purple-500" />,
      color: 'from-purple-600 to-indigo-600',
      shadow: 'shadow-purple-500/10',
      difficulty: 'عام',
    },
    {
      id: 'word_search',
      title: 'قرآنی الفاظ تلاشیں (Word Search)',
      desc: 'بکھرے ہوئے خوبصورت حروف میں سے چھپے قرآنی الفاظ (اللہ، کتاب، نور، علم) تلاش کریں۔',
      icon: <Type size={40} className="text-sky-500" />,
      color: 'from-sky-500 to-teal-500',
      shadow: 'shadow-sky-500/10',
      difficulty: 'آسان',
    },
    {
      id: 'memory_game',
      title: 'میموری میچ (Memory Game)',
      desc: 'کارڈز پلٹیں اور ایک جیسے بنیادی اسلامی ارکان و کلمات کے جوڑے آپس میں ملائیں۔',
      icon: <Puzzle size={40} className="text-emerald-500" />,
      color: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/10',
      difficulty: 'آسان',
    }
  ];

  const arabicSubGames = [
    {
      id: 1,
      title: 'عربی لفظ کا ترجمہ پہچان (Vocabulary Match)',
      desc: 'اوپر ایک عربی لفظ لکھا ہوگا، نیچے 4 اردو ترجمے ہوں گے۔ صحیح ترجمہ چنیں۔',
      icon: <Gamepad2 size={40} className="text-emerald-500 animate-pulse" />,
      color: 'from-emerald-500 to-teal-600',
      shadow: 'shadow-emerald-500/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 2,
      title: 'جملے کو مکمل کریں (Sentence Completion)',
      desc: 'نامکمل عربی جملے میں موزوں ترین لفظ فٹ کر کے جملے کو مکمل کریں۔',
      icon: <Gamepad2 size={40} className="text-sky-500 animate-pulse" />,
      color: 'from-sky-500 to-blue-600',
      shadow: 'shadow-sky-500/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 3,
      title: 'حروفِ تہجی اور ان کی آوازیں (Alphabet Recognition)',
      desc: 'عربی حروف کے مخارج، صفات اور ان کی مختلف آوازوں کی خوبصورت پہچان۔',
      icon: <Gamepad2 size={40} className="text-amber-500 animate-pulse" />,
      color: 'from-amber-500 to-orange-600',
      shadow: 'shadow-amber-500/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 4,
      title: 'مخالف الفاظ - متضاد (Arabic Antonyms)',
      desc: 'دیئے گئے عربی لفظ کا الٹ (ضد/مخالف) لفظ تلاش کر کے پہچانیں۔',
      icon: <Gamepad2 size={40} className="text-rose-500 animate-pulse" />,
      color: 'from-rose-500 to-pink-600',
      shadow: 'shadow-rose-500/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 5,
      title: 'جملے کی ترتیب درست کریں (Sentence Reorder)',
      desc: 'بکھرے ہوئے عربی الفاظ کو ترتیب دے کر مکمل بامعنی عربی جملہ بنائیں۔',
      icon: <Gamepad2 size={40} className="text-violet-500 animate-pulse" />,
      color: 'from-violet-500 to-purple-600',
      shadow: 'shadow-violet-600/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 6,
      title: 'عربی ضمائر کی پہچان (Pronoun Identification)',
      desc: 'عربی کے منفصل اور متصل ضمائر (جیسے ھو، ھما، ھم، انت) کی درست پہچان۔',
      icon: <Gamepad2 size={40} className="text-indigo-500 animate-pulse" />,
      color: 'from-indigo-500 to-blue-700',
      shadow: 'shadow-indigo-500/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 7,
      title: 'واحد اور جمع کی پہچان (Arabic Plurals)',
      desc: 'عربی اسماء کے واحد (Singular) اور جمع سالم یا جمع تکسیر کی پہچان۔',
      icon: <Gamepad2 size={40} className="text-teal-500 animate-pulse" />,
      color: 'from-teal-500 to-emerald-600',
      shadow: 'shadow-teal-500/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 8,
      title: 'فعل کی پہچان - ماضی، مضارع، امر (Verb Identification)',
      desc: 'دیئے گئے جملے میں سے فعل کی قسم (ماضی، مضارع، یا امر) کو پہچانیں۔',
      icon: <Gamepad2 size={40} className="text-pink-500 animate-pulse" />,
      color: 'from-pink-500 to-red-600',
      shadow: 'shadow-pink-500/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 9,
      title: 'حروفِ جر کی پہچان (Particle Identification)',
      desc: 'قرآنی اور عربی جملوں میں موجود حروفِ جر (جیسے فی، علی، من، الی) کی پہچان۔',
      icon: <Gamepad2 size={40} className="text-purple-500 animate-pulse" />,
      color: 'from-purple-500 to-fuchsia-600',
      shadow: 'shadow-purple-500/10',
      difficulty: 'لیول ۱ تا ۵',
    },
    {
      id: 10,
      title: 'عربی اسم کی پہچان - مذکر/مؤنث (Gender Identification)',
      desc: 'ایک عربی لفظ دیا جائے گا، بتائیں کہ وہ لفظ جنس کے اعتبار سے مذکر ہے یا مؤنث۔',
      icon: <Gamepad2 size={40} className="text-sky-500 animate-pulse" />,
      color: 'from-sky-500 to-teal-500',
      shadow: 'shadow-sky-500/10',
      difficulty: 'لیول ۱ تا ۵',
    }
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* HEADER SECTION */}
      {!activeGame && !hideHeader && (
        <div className="flex flex-col items-center justify-center text-center space-y-3 mb-10">
          <div className="h-16 w-16 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-3xl flex items-center justify-center shadow-lg shadow-emerald-500/20 mb-2">
            <Gamepad2 size={32} className="text-white animate-bounce" />
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-neutral-800 dark:text-white font-urdu tracking-tight">
            🎮 تعلیمی تعامل اور اسلامی گیمز
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-2xl font-urdu leading-relaxed">
            کھیل ہی کھیل میں تجوید، عربی گرامر اور اسلامی معلومات سیکھیں۔ یہ گیمز مکمل طور پر فعال ہیں اور آپ کے دماغ کو تیز کرنے کے لیے بنائی گئی ہیں۔
          </p>
        </div>
      )}

      {/* GAMES SELECTION GRID */}
      {!activeGame ? (
        <div className="space-y-16">
          {/* Section 1: Core Games */}
          <div className="space-y-6">
            <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-3 max-w-5xl mx-auto" dir="rtl">
              <span className="p-2 bg-emerald-500/10 text-emerald-600 rounded-xl">
                <Trophy size={20} />
              </span>
              <h3 className="text-xl font-bold font-urdu text-neutral-800 dark:text-white">
                قرآنی، تجوید اور اسلامی معلومات کی گیمز (Core Islamic Games)
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {coreGames.map((game, idx) => (
                <motion.div
                  key={game.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className="rounded-3xl border border-neutral-100 dark:border-neutral-800/60 bg-white dark:bg-neutral-900 p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden relative group"
                  onClick={() => {
                    playClick();
                    setActiveGame(game.id);
                  }}
                >
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${game.color} opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-[100px]`} />
                  
                  <div className="z-10 space-y-4 text-right" dir="rtl">
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-2xl shadow-xs group-hover:scale-110 transition-transform duration-300">
                        {game.icon}
                      </div>
                      <div className="flex gap-1 items-center px-2.5 py-1 bg-amber-500/10 text-amber-600 dark:text-amber-400 rounded-lg text-[9px] font-bold">
                        <Trophy size={10} />
                        <span>{game.difficulty}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-base font-black text-neutral-800 dark:text-neutral-100 font-urdu mb-2">{game.title}</h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed">{game.desc}</p>
                    </div>
                  </div>

                  <div className="mt-8 z-10 w-full pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <button className="flex w-full items-center justify-center gap-2 text-xs font-black text-white bg-gradient-to-r from-orange-500 via-rose-500 to-violet-600 shadow-md shadow-rose-500/20 hover:shadow-lg hover:shadow-rose-500/30 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] transition-all py-3 rounded-2xl cursor-pointer">
                       <Play size={12} fill="currentColor" className="animate-pulse" />
                       کھیلنا شروع کریں (Play Now)
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Section 2: Arabic Learning Games */}
          <div className="space-y-6 pt-6 border-t border-neutral-150 dark:border-neutral-800/60">
            <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-3 max-w-5xl mx-auto" dir="rtl">
              <span className="p-2 bg-emerald-500/10 text-emerald-600 rounded-xl animate-pulse">
                <Gamepad2 size={20} />
              </span>
              <h3 className="text-xl font-bold font-urdu text-neutral-800 dark:text-white">
                عربی گرامر، لغت اور زبان سیکھنے کی پریمیم ۱۰ گیمز (Arabic Grammar & Learning Games)
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {arabicSubGames.map((subGame, idx) => (
                <motion.div
                  key={`sub_game_${subGame.id}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.05 }}
                  className="rounded-3xl border border-neutral-100 dark:border-neutral-800/60 bg-white dark:bg-neutral-900 p-6 flex flex-col justify-between hover:-translate-y-1 hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden relative group"
                  onClick={() => {
                    playClick();
                    setSelectedArabicSubGameId(subGame.id);
                    setActiveGame('arabic_learning_games');
                  }}
                >
                  <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl ${subGame.color} opacity-5 group-hover:opacity-10 transition-opacity rounded-bl-[100px]`} />
                  
                  <div className="z-10 space-y-4 text-right" dir="rtl">
                    <div className="flex justify-between items-start">
                      <div className="p-3 bg-neutral-50 dark:bg-neutral-800 rounded-2xl shadow-xs group-hover:scale-110 transition-transform duration-300">
                        {subGame.icon}
                      </div>
                      <div className="flex gap-1 items-center px-2.5 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-lg text-[9px] font-bold">
                        <Sparkles size={10} className="text-emerald-500 animate-spin" />
                        <span>{subGame.difficulty}</span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-base font-black text-neutral-800 dark:text-neutral-100 font-urdu mb-2">{subGame.title}</h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed">{subGame.desc}</p>
                    </div>
                  </div>

                  <div className="mt-8 z-10 w-full pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <button className="flex w-full items-center justify-center gap-2 text-xs font-black text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-md shadow-emerald-500/20 hover:shadow-lg hover:shadow-emerald-500/30 hover:scale-[1.02] hover:brightness-110 active:scale-[0.98] transition-all py-3 rounded-2xl cursor-pointer">
                       <Play size={12} fill="currentColor" className="animate-pulse" />
                       گیم شروع کریں (Start Game)
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      ) : ['quran_level_game', 'tajweed_level_game', 'seerat_level_game', 'nahw_level_game', 'sarf_level_game', 'arabic_roots_game', 'arabic_learning_games'].includes(activeGame || '') ? (
        <div className="max-w-5xl mx-auto">
          {activeGame === 'quran_level_game' && (
            <QuranTajweedLevelGame gameType="quran" onBack={() => setActiveGame(null)} />
          )}
          {activeGame === 'tajweed_level_game' && (
            <QuranTajweedLevelGame gameType="tajweed" onBack={() => setActiveGame(null)} />
          )}
          {activeGame === 'seerat_level_game' && (
            <QuranTajweedLevelGame gameType="seerat" onBack={() => setActiveGame(null)} />
          )}
          {activeGame === 'nahw_level_game' && (
            <QuranTajweedLevelGame gameType="nahw" onBack={() => setActiveGame(null)} />
          )}
          {activeGame === 'sarf_level_game' && (
            <QuranTajweedLevelGame gameType="sarf" onBack={() => setActiveGame(null)} />
          )}
          {activeGame === 'arabic_roots_game' && (
            <ArabicRootsGame onBack={() => setActiveGame(null)} />
          )}
          {activeGame === 'arabic_learning_games' && (
            <ArabicLearningGames 
              initialGameId={selectedArabicSubGameId || undefined} 
              onBack={() => {
                setActiveGame(null);
                setSelectedArabicSubGameId(null);
              }} 
            />
          )}
        </div>
      ) : (
        /* ACTIVE GAME CONTAINER */
        <div className="max-w-4xl mx-auto">
          {/* Back Button and Music Toggle Row */}
          <div className="flex justify-between items-center mb-6" dir="rtl">
            <button
              onClick={() => {
                playClick();
                setActiveGame(null);
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-750 font-urdu text-xs font-bold transition cursor-pointer"
            >
              <ArrowRight size={14} className="rotate-180" />
              گیمز مینیو میں واپس جائیں
            </button>

            {/* Music On/Off Toggle Button */}
            <button
              onClick={() => {
                playClick();
                const nextState = !gameMusicEnabled;
                setGameMusicEnabled(nextState);
              }}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl font-urdu text-xs font-bold transition cursor-pointer shadow-xs ${
                gameMusicEnabled
                  ? 'bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 hover:bg-emerald-500/15'
                  : 'bg-rose-50/80 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border border-rose-500/10 dark:border-rose-500/20 hover:bg-rose-100/60'
              }`}
            >
              {gameMusicEnabled ? <Volume2 size={14} className="animate-pulse" /> : <VolumeX size={14} />}
              <span>{gameMusicEnabled ? "بیک گراؤنڈ میوزک: آن" : "بیک گراؤنڈ میوزک: آف"}</span>
            </button>
          </div>

          {/* ==========================================
              GAME SCREEN 1: ISLAMIC QUIZ DUEL
             ========================================== */}
          {activeGame === 'islamic_quiz' && (
            <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 md:p-8 shadow-xl text-right relative overflow-hidden font-urdu" dir="rtl">
              {duelStatus === 'finished' && <MiniConfetti />}
              
              {/* Scoreboard and Opponent Header */}
              <div className="grid grid-cols-3 items-center gap-4 bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-2xl mb-6">
                <div className="text-center space-y-1">
                  <div className="flex justify-center mb-1">
                    <div className="h-10 w-10 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-600 dark:text-neutral-400">
                      <User size={20} />
                    </div>
                  </div>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400">آپ (You)</p>
                  <p className="text-lg font-black text-emerald-600 dark:text-emerald-400">{playerScore} pts</p>
                </div>
                
                <div className="text-center">
                  <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider">لیول {duelLevel} / 3</span>
                  <p className="text-[10px] text-neutral-400 mt-2">سوال {duelStep + 1} / {duelQuestions.length || 20}</p>
                </div>

                <div className="text-center space-y-1">
                  <div className="flex justify-center mb-1">
                    <div className="h-10 w-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-600 dark:text-purple-400">
                      <Cpu size={20} />
                    </div>
                  </div>
                  <p className="text-[10px] text-purple-600 dark:text-purple-400 font-bold">تلمیذ باٹ (AI Bot)</p>
                  <p className="text-lg font-black text-purple-600 dark:text-purple-400">{botScore} pts</p>
                </div>
              </div>

              {/* Timer Bar */}
              {duelStatus === 'playing' && !botThinking && duelQuestions.length > 0 && (
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center text-xs font-bold text-neutral-500 dark:text-neutral-400" dir="rtl">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className={timeLeft <= 5 ? "animate-ping text-rose-500" : "text-emerald-500"} />
                      <span className={timeLeft <= 5 ? "text-rose-500 font-extrabold" : "text-emerald-600"}>وقت باقی ہے: {timeLeft} سیکنڈ</span>
                    </div>
                  </div>
                  <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full ${timeLeft <= 5 ? 'bg-rose-500' : 'bg-emerald-500'}`}
                      initial={{ width: '100%' }}
                      animate={{ width: `${(timeLeft / 20) * 100}%` }}
                      transition={{ duration: 1, ease: 'linear' }}
                    />
                  </div>
                </div>
              )}

              {/* GAME STAGES */}
              {duelQuestions.length === 0 ? (
                <div className="text-center py-10 space-y-4">
                  <h3 className="text-lg font-black">سوالات لوڈ کیے جا رہے ہیں...</h3>
                  <button onClick={startDuelGame} className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl">دوبارہ کوشش کریں</button>
                </div>
              ) : duelStatus === 'level_completed' ? (
                <div className="text-center py-10 space-y-6">
                  <div className="text-5xl animate-bounce">🎉</div>
                  <h3 className="text-2xl font-black text-neutral-850 dark:text-white font-urdu">لیول {duelLevel} مکمل ہو گیا!</h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 max-w-md mx-auto leading-relaxed">
                     شاندار! آپ نے کامیابی سے لیول {duelLevel} کے تمام 20 سوالات کا مقابلہ مکمل کر لیا ہے۔ تلمیذ باٹ کے خلاف اب آپ کا سکور درج ذیل ہے:
                  </p>

                  <div className="max-w-xs mx-auto p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 space-y-2">
                    <p className="text-xs font-bold text-neutral-600 dark:text-neutral-300">مجموعی کارکردگی:</p>
                    <div className="flex justify-between items-center text-xs font-mono font-bold border-b pb-1">
                      <span>آپ کا حاصل کردہ سکور:</span>
                      <span className="text-emerald-600">{playerScore} پوائنٹس</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-mono font-bold">
                      <span>تلمیذ باٹ کا سکور:</span>
                      <span className="text-purple-600">{botScore} پوائنٹس</span>
                    </div>
                  </div>

                  <button
                    onClick={startNextDuelLevel}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black text-xs font-urdu shadow-md hover:shadow-lg transition cursor-pointer"
                  >
                    لیول {duelLevel + 1} کا مقابلہ شروع کریں
                  </button>
                </div>
              ) : duelStatus === 'finished' ? (
                <div className="text-center py-10 space-y-6">
                  <div className="text-5xl">🏆</div>
                  <h3 className="text-2xl font-black text-neutral-800 dark:text-white font-urdu">گرینڈ فائنل مقابلہ مکمل!</h3>
                  
                  <div className="max-w-xs mx-auto p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 space-y-2">
                    <p className="text-sm font-bold text-neutral-600 dark:text-neutral-300">حتمی سکور کارڈ:</p>
                    <div className="flex justify-between items-center text-xs font-mono font-bold border-b pb-1">
                      <span>آپ کا حتمی سکور:</span>
                      <span className="text-emerald-600">{playerScore} پوائنٹس</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-mono font-bold">
                      <span>تلمیذ باٹ کا حتمی سکور:</span>
                      <span className="text-purple-600">{botScore} پوائنٹس</span>
                    </div>
                  </div>

                  <p className="text-xs text-neutral-500 font-urdu max-w-sm mx-auto">
                    {playerScore > botScore 
                      ? "🎉 ماشاء اللہ! آپ نے تلمیذ باٹ کو گرینڈ فائنل میں شکست دے دی! آپ کی عربی، تجوید اور اسلامی معلومات غیر معمولی ہیں۔" 
                      : playerScore === botScore 
                      ? "🤝 مقابلہ برابر رہا! تلمیذ باٹ اور آپ نے کڑی ٹکر دی ہے۔ دوبارہ کوشش کریں۔" 
                      : "🤖 تلمیذ باٹ گرینڈ فائنل جیت گیا! کوئی بات نہیں، معلومات بہتر کرنے کے لیے دوبارہ کھیلیں۔"}
                  </p>

                  <button
                    onClick={startDuelGame}
                    className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black text-xs font-urdu shadow-md hover:shadow-lg transition cursor-pointer"
                  >
                    دوبارہ گرینڈ مقابلہ شروع کریں
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Question Box */}
                  <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                    <h4 className="text-base sm:text-lg font-black text-neutral-800 dark:text-neutral-100 font-urdu leading-relaxed">
                      {duelQuestions[duelStep].q}
                    </h4>
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {duelQuestions[duelStep].options.map((opt, oIdx) => {
                      const isCorrect = oIdx === duelQuestions[duelStep].ansIdx;
                      const isSelectedByPlayer = oIdx === selectedOpt;
                      const isSelectedByBot = oIdx === botOpt;

                      let btnStyle = "border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-950";
                      
                      if (duelStatus === 'revealed') {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-400";
                        } else if (isSelectedByPlayer) {
                          btnStyle = "bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-400";
                        }
                      }

                      return (
                        <button
                          key={oIdx}
                          disabled={duelStatus !== 'playing'}
                          onClick={() => handlePlayerAnswer(oIdx)}
                          className={`p-4 rounded-xl border text-right font-urdu font-bold text-xs transition-all relative flex justify-between items-center cursor-pointer ${btnStyle}`}
                        >
                          <span>{opt}</span>
                          
                          {/* Answer badges during reveal */}
                          {duelStatus === 'revealed' && (
                            <div className="flex gap-1">
                              {isSelectedByPlayer && (
                                <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-neutral-200 text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">آپ</span>
                              )}
                              {isSelectedByBot && (
                                <span className="px-1.5 py-0.5 rounded text-[8px] font-bold bg-purple-500/10 text-purple-600">بوٹ</span>
                              )}
                            </div>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Bot thinking placeholder */}
                  {botThinking && (
                    <p className="text-xs text-purple-500 text-center animate-pulse font-urdu">
                      🤖 تلمیذ باٹ سوچ رہا ہے اور اپنا جواب منتخب کر رہا ہے...
                    </p>
                  )}

                  {/* Next Step Control */}
                  {duelStatus === 'revealed' && (
                    <div className="flex flex-col gap-4 pt-4 border-t border-neutral-100 dark:border-neutral-850">
                      <div className="text-right space-y-1">
                        <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200">
                          درست جواب: <span className="font-black text-emerald-600">{duelQuestions[duelStep].options[duelQuestions[duelStep].ansIdx]}</span>
                        </p>
                        {duelQuestions[duelStep].explanation && (
                          <p className="text-[11px] text-neutral-500 dark:text-neutral-450 italic leading-relaxed">
                            {duelQuestions[duelStep].explanation}
                          </p>
                        )}
                      </div>
                      <div className="flex justify-end">
                        <button
                          onClick={handleNextDuelStep}
                          className="px-5 py-2 rounded-xl bg-neutral-900 text-white dark:bg-white dark:text-black font-black text-xs font-urdu cursor-pointer hover:opacity-90"
                        >
                          اگلا سوال
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* ==========================================
              GAME SCREEN 2: QURANIC WORD SEARCH
             ========================================== */}
          {activeGame === 'word_search' && (
            <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 md:p-8 shadow-xl text-right font-urdu" dir="rtl">
              {!wordSearchTimedOut && wordSearchFinished && <MiniConfetti />}

              {/* Timer Bar */}
              {!wordSearchFinished && (
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center text-xs font-bold text-neutral-500 dark:text-neutral-400" dir="rtl">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className={wordSearchTimeLeft <= 5 ? "animate-ping text-rose-500" : "text-amber-500"} />
                      <span className={wordSearchTimeLeft <= 5 ? "text-rose-500 font-extrabold" : "text-amber-600"}>وقت باقی ہے (ہر لفظ تلاش کرنے کے لئے): {wordSearchTimeLeft} سیکنڈ</span>
                    </div>
                  </div>
                  <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full ${wordSearchTimeLeft <= 5 ? 'bg-rose-500' : 'bg-amber-500'}`}
                      initial={{ width: '100%' }}
                      animate={{ width: `${(wordSearchTimeLeft / 20) * 100}%` }}
                      transition={{ duration: 1, ease: 'linear' }}
                    />
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Words to Find Checklist (Left Side on Large Screens) */}
                <div className="md:col-span-4 space-y-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 p-4 border border-neutral-100 dark:border-neutral-850">
                  <h4 className="font-black text-xs text-neutral-800 dark:text-neutral-200 font-urdu border-b pb-2 flex items-center justify-between">
                    <span>🔍 یہ الفاظ تلاش کریں:</span>
                    <span className="text-[10px] text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">{foundWords.length} / {targetWords.length}</span>
                  </h4>
                  
                  <div className="space-y-2.5">
                    {targetWords.map((target) => {
                      const isFound = foundWords.includes(target.word);
                      return (
                        <div
                          key={target.word}
                          className={`p-3 rounded-xl border flex justify-between items-center transition ${
                            isFound 
                              ? 'bg-emerald-500/5 border-emerald-500/20 text-emerald-600 line-through' 
                              : 'bg-white dark:bg-neutral-900 border-neutral-100 dark:border-neutral-850 text-neutral-700 dark:text-neutral-300'
                          }`}
                        >
                          <span className="font-black text-sm font-urdu">{target.word}</span>
                          {isFound ? (
                            <CheckCircle size={16} className="text-emerald-500 shrink-0" />
                          ) : (
                            <span className="text-[9px] text-neutral-400 font-mono">({target.letters.join(' + ')})</span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {wordSearchFinished && (
                    <div className="pt-2 text-center space-y-3">
                      {wordSearchTimedOut ? (
                        <>
                          <p className="text-xs text-rose-600 font-urdu font-bold">⏰ وقت ختم ہو گیا!</p>
                          <p className="text-[10px] text-neutral-500 leading-relaxed">افسوس! آپ 20 سیکنڈ کی کڑی حد میں اگلا لفظ تلاش نہیں کر سکے۔ دوبارہ کوشش کریں۔</p>
                          <button
                            onClick={startWordSearchGame}
                            className="w-full py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs rounded-xl cursor-pointer"
                          >
                            دوبارہ کوشش کریں
                          </button>
                        </>
                      ) : (
                        <>
                          <p className="text-xs text-emerald-600 font-urdu font-bold">🎉 زبردست! آپ نے تمام قرآنی الفاظ کامیابی سے تلاش کر لیے!</p>
                          <button
                            onClick={startWordSearchGame}
                            className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl cursor-pointer"
                          >
                            دوبارہ کھیلیں
                          </button>
                        </>
                      )}
                    </div>
                  )}
                </div>

                {/* 6x6 Letter Grid (Right Side) */}
                <div className="md:col-span-8 flex flex-col items-center">
                  <p className="text-[10px] text-neutral-400 font-urdu mb-3 text-center">
                    طریقہ کار: باری باری حروف پر کلک کر کے اوپر دی گئی لسٹ کے مطابق کلمہ مکمل کریں۔
                  </p>

                  <div className="grid grid-cols-6 gap-2 w-full max-w-[360px] aspect-square p-2 bg-neutral-50 dark:bg-neutral-950 rounded-2xl border border-neutral-100 dark:border-neutral-850">
                    {gridLetters.map((rowArr, rIdx) => 
                      rowArr.map((letter, cIdx) => {
                        const isSelected = selectedCells.some(([r, c]) => r === rIdx && c === cIdx);
                        
                        // Check if this letter is part of any ALREADY FOUND word coordinates to paint it green permanently
                        const isPartofFoundWord = targetWords.some((target) => 
                          foundWords.includes(target.word) &&
                          target.coords.some(([tr, tc]) => tr === rIdx && tc === cIdx)
                        );

                        return (
                          <button
                            key={`${rIdx}-${cIdx}`}
                            disabled={wordSearchFinished}
                            onClick={() => handleCellClick(rIdx, cIdx)}
                            className={`w-full aspect-square rounded-xl text-md font-black flex items-center justify-center transition-all cursor-pointer ${
                              isPartofFoundWord
                                ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/10'
                                : isSelected
                                ? 'bg-amber-500 text-white shadow-md shadow-amber-500/10 scale-95'
                                : 'bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 text-neutral-800 dark:text-neutral-100 hover:border-amber-500/40'
                            }`}
                          >
                            {letter}
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Reset button */}
                  {!wordSearchFinished && (
                    <button
                      onClick={() => setSelectedCells([])}
                      className="mt-4 px-4 py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 hover:text-neutral-700 text-[10px] font-bold inline-flex items-center gap-1 cursor-pointer font-urdu"
                    >
                      <RefreshCw size={10} />
                      انتخاب صاف کریں (Reset Selection)
                    </button>
                  )}
                </div>

              </div>
            </div>
          )}

          {/* ==========================================
              GAME SCREEN 3: MEMORY MATCH
             ========================================== */}
          {activeGame === 'memory_game' && (
            <div className="bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 md:p-8 shadow-xl text-right font-urdu" dir="rtl">
              {!memoryTimedOut && memoryFinished && <MiniConfetti />}

              <div className="flex justify-between items-center mb-6 bg-emerald-500/5 border border-emerald-500/10 p-4 rounded-2xl">
                <div>
                  <p className="text-[10px] text-neutral-400">کل چالیں (Moves)</p>
                  <p className="text-lg font-black text-neutral-800 dark:text-white font-mono">{movesCount}</p>
                </div>
                <div className="text-center font-urdu font-black text-sm">
                  🧠 اسلامی کلمات یادداشت کھیل
                </div>
                <div>
                  <button
                    onClick={startMemoryGame}
                    className="px-3.5 py-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-lg text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 text-xs font-bold font-urdu cursor-pointer inline-flex items-center gap-1"
                  >
                    <RefreshCw size={12} />
                    دوبارہ شروع
                  </button>
                </div>
              </div>

              {/* Timer Bar */}
              {!memoryFinished && (
                <div className="space-y-2 mb-6">
                  <div className="flex justify-between items-center text-xs font-bold text-neutral-500 dark:text-neutral-400" dir="rtl">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className={memoryTimeLeft <= 5 ? "animate-ping text-rose-500" : "text-purple-500"} />
                      <span className={memoryTimeLeft <= 5 ? "text-rose-500 font-extrabold" : "text-emerald-600"}>وقت باقی ہے (ہر اقدام کے لئے): {memoryTimeLeft} سیکنڈ</span>
                    </div>
                  </div>
                  <div className="w-full bg-neutral-100 dark:bg-neutral-800 h-1.5 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full ${memoryTimeLeft <= 5 ? 'bg-rose-500' : 'bg-purple-500'}`}
                      initial={{ width: '100%' }}
                      animate={{ width: `${(memoryTimeLeft / 20) * 100}%` }}
                      transition={{ duration: 1, ease: 'linear' }}
                    />
                  </div>
                </div>
              )}

              {memoryFinished ? (
                <div className="text-center py-10 space-y-4">
                  {memoryTimedOut ? (
                    <>
                      <div className="text-5xl">⏰</div>
                      <h3 className="text-xl font-black text-rose-600">وقت ختم ہو گیا!</h3>
                      <p className="text-xs text-neutral-500 font-urdu max-w-sm mx-auto leading-relaxed">
                        افسوس! آپ ہر اقدام کے لیے مقرر کردہ 20 سیکنڈ کی حد میں اگلا اقدام نہیں لے سکے۔ دوبارہ کوشش کریں۔
                      </p>
                      <button
                        onClick={startMemoryGame}
                        className="px-5 py-2.5 bg-rose-600 text-white text-xs font-bold font-urdu rounded-xl hover:bg-rose-700 cursor-pointer"
                      >
                        دوبارہ کوشش کریں
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="text-5xl">🎉</div>
                      <h3 className="text-xl font-black text-emerald-600">ماشاء اللہ! آپ جیت گئے!</h3>
                      <p className="text-xs text-neutral-500 font-urdu max-w-sm mx-auto">
                        آپ نے صرف <strong>{movesCount} چالوں</strong> میں تمام 8 اسلامی تصورات کے کارڈز کامیابی سے جوڑ دیے۔
                      </p>
                      <button
                        onClick={startMemoryGame}
                        className="px-5 py-2.5 bg-emerald-600 text-white text-xs font-bold font-urdu rounded-xl hover:bg-emerald-700 cursor-pointer"
                      >
                        دوبارہ کھیلیں
                      </button>
                    </>
                  )}
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2 sm:gap-3 max-w-[420px] mx-auto">
                  {cards.map((card) => {
                    const isOpen = card.isFlipped || card.isMatched;
                    return (
                      <button
                        key={card.index}
                        disabled={isOpen || memoryFinished}
                        onClick={() => handleCardClick(card.index)}
                        className={`aspect-square rounded-2xl font-black text-xs transition-all duration-300 transform select-none cursor-pointer flex items-center justify-center border ${
                          card.isMatched
                            ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400 opacity-80'
                            : card.isFlipped
                            ? 'bg-white dark:bg-neutral-900 border-amber-500 text-neutral-800 dark:text-white rotate-y-180'
                            : 'bg-neutral-50 dark:bg-neutral-950 border-neutral-200 dark:border-neutral-850 text-neutral-400 hover:border-emerald-500/40 text-center flex flex-col gap-1'
                        }`}
                      >
                        {isOpen ? (
                          <span className="font-urdu text-[11px] sm:text-xs text-center px-1 leading-tight">{card.text}</span>
                        ) : (
                          <div className="flex flex-col items-center gap-1">
                            <span className="text-neutral-300 dark:text-neutral-700">❓</span>
                            <span className="text-[8px] text-neutral-400 font-urdu leading-none">کھولیں</span>
                          </div>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

        </div>
      )}

    </div>
  );
};
