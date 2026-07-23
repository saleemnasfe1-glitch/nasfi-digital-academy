import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, Clock, RefreshCw, ArrowRight, Gamepad2, CheckCircle, 
  AlertCircle, BookOpen, ChevronLeft, ArrowLeft, RotateCcw, Sparkles,
  Volume2, VolumeX
} from 'lucide-react';
import { 
  RAW_ARABIC_ROOT_QUESTIONS, 
  ARABIC_ROOT_LEVELS, 
  generateLetterPoolForQuestion, 
  ArabicRootQuestion 
} from '../data/arabicRootsQuestions';

interface ArabicRootsGameProps {
  onBack: () => void;
}

export const ArabicRootsGame: React.FC<ArabicRootsGameProps> = ({ onBack }) => {
  const { 
    user, 
    completeGameLevel, 
    soundEnabled, 
    clickAudio, 
    chimeAudio,
    gameMusicEnabled,
    setGameMusicEnabled
  } = useApp();

  // Core Game State
  const [currentLvl, setCurrentLvl] = useState<number>(1);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [gameState, setGameState] = useState<'intro' | 'playing' | 'answered' | 'level_complete' | 'game_complete'>('intro');
  
  // Timer state
  const [timeLeft, setTimeLeft] = useState<number>(60);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Question & Selection State
  const [questions, setQuestions] = useState<ArabicRootQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState<ArabicRootQuestion | null>(null);
  
  // New Interactive Mechanic State
  const [letterPool, setLetterPool] = useState<string[]>([]);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]); // Indexes of selected letters from letterPool
  
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | 'timeout' | null>(null);
  const [shakeError, setShakeError] = useState<boolean>(false);
  
  // Notification banner
  const [bannerMsg, setBannerMsg] = useState<string | null>(null);

  // Sound play wrappers
  const playClick = () => {
    if (soundEnabled && clickAudio) clickAudio();
  };

  const playChime = () => {
    if (soundEnabled && chimeAudio) chimeAudio();
  };

  // Setup questions when Level changes
  useEffect(() => {
    const list = RAW_ARABIC_ROOT_QUESTIONS[currentLvl] || [];
    setQuestions(list);
    setCurrentIdx(0);
  }, [currentLvl]);

  // Load specific question
  useEffect(() => {
    if (questions.length > 0 && currentIdx < questions.length) {
      const q = questions[currentIdx];
      setCurrentQuestion(q);
      
      // Generate letter pool of 9-10 letters containing root letters hidden inside
      const pool = generateLetterPoolForQuestion(q);
      setLetterPool(pool);
      setSelectedIndices([]);
      
      setFeedback(null);
      setTimeLeft(60);
      setShakeError(false);
      setBannerMsg(null);
    }
  }, [questions, currentIdx]);

  // Timer Countdown Effect
  useEffect(() => {
    if (gameState !== 'playing') {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [gameState, currentIdx, currentLvl]);

  const handleTimeout = () => {
    setFeedback('timeout');
    setGameState('answered');
    
    // Play subtle alert tone if enabled
    if (soundEnabled && typeof AudioContext !== 'undefined') {
      try {
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(220, ctx.currentTime); // Low warning note
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
        osc.start();
        osc.stop(ctx.currentTime + 0.4);
      } catch (e) {}
    }

    setBannerMsg("وقت ختم ہو گیا! اگلا سوال حل کریں۔");
  };

  // Handle Letter click
  const handleLetterClick = (pIdx: number) => {
    if (gameState !== 'playing' || !currentQuestion) return;
    playClick();

    const isAlreadySelected = selectedIndices.includes(pIdx);
    if (isAlreadySelected) {
      // Deselect
      setSelectedIndices(prev => prev.filter(idx => idx !== pIdx));
    } else {
      // Select if not full yet
      if (selectedIndices.length < currentQuestion.correct.length) {
        setSelectedIndices(prev => [...prev, pIdx]);
        setBannerMsg(null);
      } else {
        setBannerMsg(`صرف ${currentQuestion.correct.length} حروف ہی منتخب کیے جا سکتے ہیں!`);
      }
    }
  };

  // Clear selections
  const handleClear = () => {
    if (gameState !== 'playing') return;
    playClick();
    setSelectedIndices([]);
    setBannerMsg(null);
  };

  // Submit Selection
  const handleSubmit = () => {
    if (gameState !== 'playing' || !currentQuestion) return;
    
    if (selectedIndices.length < currentQuestion.correct.length) {
      setBannerMsg(`براہ کرم تمام ${currentQuestion.correct.length} حروفِ اصلی ترتیب سے منتخب کریں!`);
      return;
    }

    if (timerRef.current) clearInterval(timerRef.current);

    const userAnswer = selectedIndices.map(idx => letterPool[idx]);
    const isCorrect = userAnswer.join(",") === currentQuestion.correct.join(",");

    if (isCorrect) {
      setFeedback('correct');
      setScore((prev) => prev + 5);
      playChime();
    } else {
      setFeedback('wrong');
      setShakeError(true);
      if (soundEnabled && typeof AudioContext !== 'undefined') {
        try {
          const ctx = new AudioContext();
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.frequency.setValueAtTime(150, ctx.currentTime);
          gain.gain.setValueAtTime(0.2, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
          osc.start();
          osc.stop(ctx.currentTime + 0.3);
        } catch (e) {}
      }
      setTimeout(() => setShakeError(false), 500);
    }
    
    setGameState('answered');
  };

  // Go to Next Question / Complete Level / Finish Game
  const handleNext = () => {
    playClick();
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((prev) => prev + 1);
      setGameState('playing');
    } else {
      handleLevelComplete();
    }
  };

  const handleLevelComplete = () => {
    // Record level completion progress
    completeGameLevel("arabic_roots", currentLvl);
    
    if (currentLvl < 5) {
      setGameState('level_complete');
    } else {
      setGameState('game_complete');
    }
  };

  const startNextLevel = () => {
    playClick();
    setCurrentLvl((prev) => prev + 1);
    setGameState('playing');
  };

  const restartGame = () => {
    playClick();
    setScore(0);
    setCurrentIdx(0);
    setGameState('playing');
  };

  const startGameFromIntro = () => {
    playClick();
    setScore(0);
    setCurrentIdx(0);
    setGameState('playing');
  };

  // Check if a specific level is unlocked
  const isLevelUnlocked = (lvlId: number) => {
    if (lvlId === 1) return true;
    const completedList = user.gameLevelsCompleted?.arabic_roots ?? [];
    return completedList.includes(lvlId - 1);
  };

  // Custom Confetti for celebrations
  const MiniConfetti: React.FC = () => {
    const particles = Array.from({ length: 30 });
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-40">
        {particles.map((_, i) => {
          const left = Math.random() * 100;
          const delay = Math.random() * 1.5;
          const duration = 1.5 + Math.random() * 1.5;
          const size = 6 + Math.random() * 6;
          const color = ['#f59e0b', '#eab308', '#10b981', '#3b82f6', '#ec4899'][Math.floor(Math.random() * 5)];
          return (
            <motion.div
              key={i}
              className="absolute top-0 rounded-full"
              style={{
                left: `${left}%`,
                width: size,
                height: size,
                backgroundColor: color,
              }}
              animate={{
                y: ['0vh', '100vh'],
                rotate: [0, 360],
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

  return (
    <div className="min-h-[620px] w-full max-w-4xl mx-auto rounded-3xl overflow-hidden shadow-2xl relative border border-slate-800 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-right font-urdu" dir="rtl">
      
      {/* GAME STATUS BAR / HEADER */}
      <div className="bg-slate-900/95 border-b border-slate-800 px-6 py-4 flex flex-wrap justify-between items-center gap-4 relative z-10">
        <div className="flex items-center gap-3">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-slate-800 text-slate-400 hover:text-white rounded-xl transition cursor-pointer"
            title="پیچھے جائیں"
          >
            <ChevronLeft size={20} className="transform rotate-180" />
          </button>
          <div className="h-9 w-9 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center shadow-md">
            <Gamepad2 size={18} className="text-slate-950" />
          </div>
          <div>
            <h1 className="text-sm md:text-base font-black text-amber-400">عربی حروفِ اصلی پہچان گیم</h1>
            <p className="text-[10px] text-slate-400 font-urdu">مادّہ حروف کی تلاش کا خوبصورت پریمیم چیلنج</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Music On/Off Toggle Button */}
          <button
            onClick={() => {
              playClick();
              const nextState = !gameMusicEnabled;
              setGameMusicEnabled(nextState);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-urdu text-xs font-bold transition cursor-pointer shadow-xs border ${
              gameMusicEnabled
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20 hover:bg-emerald-500/15'
                : 'bg-rose-50/10 dark:bg-rose-950/20 text-rose-400 border border-rose-500/20 hover:bg-rose-100/10'
            }`}
            title={gameMusicEnabled ? "بیک گراؤنڈ میوزک بند کریں" : "بیک گراؤنڈ میوزک چلائیں"}
          >
            {gameMusicEnabled ? <Volume2 size={13} className="animate-pulse" /> : <VolumeX size={13} />}
            <span>{gameMusicEnabled ? "میوزک: آن" : "میوزک: آف"}</span>
          </button>

          {gameState !== 'intro' && (
            <div className="flex items-center gap-3 text-xs md:text-sm font-bold">
              <div className="px-3 py-1.5 bg-slate-800 border border-slate-700/50 rounded-xl flex items-center gap-1.5 text-slate-300">
                <Trophy size={14} className="text-amber-400" />
                <span className="font-urdu">اسکور: <strong className="text-amber-400 text-sm md:text-base">{score}</strong></span>
              </div>
              
              <div className={`px-3 py-1.5 bg-slate-800 border border-slate-700/50 rounded-xl flex items-center gap-1.5 text-slate-300 ${timeLeft <= 10 && gameState === 'playing' ? 'text-rose-400 animate-pulse border-rose-500/30 bg-rose-500/5' : ''}`}>
                <Clock size={14} />
                <span className="font-urdu">وقت: <strong className="text-white text-sm md:text-base">{timeLeft}</strong> سیکنڈ</span>
              </div>

              <div className="px-3 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl font-urdu text-[11px] md:text-xs font-bold">
                <span>لیول: {currentLvl}/5</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* CATEGORY (LEVEL) SELECTOR - ONLY SHOWN WHEN IN GAMEPLAY */}
      {gameState !== 'intro' && gameState !== 'game_complete' && (
        <div className="bg-slate-950/60 border-b border-slate-900/80 px-4 py-2.5 flex justify-center gap-1.5 md:gap-3 overflow-x-auto select-none no-scrollbar relative z-10">
          {ARABIC_ROOT_LEVELS.map((lvl) => {
            const isUnlocked = isLevelUnlocked(lvl.id);
            const isActive = currentLvl === lvl.id;
            return (
              <button
                key={lvl.id}
                disabled={!isUnlocked}
                onClick={() => {
                  playClick();
                  setCurrentLvl(lvl.id);
                  setGameState('playing');
                }}
                className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold font-urdu transition-all relative shrink-0 ${
                  isActive 
                    ? 'bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 shadow-md shadow-amber-500/20 scale-105 font-black'
                    : isUnlocked
                      ? 'bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white border border-slate-800'
                      : 'bg-slate-950/40 text-slate-600 border border-slate-900/50 cursor-not-allowed opacity-50'
                }`}
              >
                <span>لیول {lvl.id}</span>
                <span className="text-[10px] opacity-75">({lvl.difficulty})</span>
              </button>
            );
          })}
        </div>
      )}

      {/* MAIN GAME CONTAINER */}
      <div className="p-6 md:p-8 min-h-[480px] flex flex-col justify-between relative z-10">
        
        <AnimatePresence mode="wait">
          
          {/* INTRO SCREEN */}
          {gameState === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="flex flex-col items-center justify-center text-center space-y-6 py-4"
            >
              <div className="relative">
                <div className="h-20 w-20 bg-gradient-to-tr from-amber-400 to-yellow-600 rounded-2xl flex items-center justify-center shadow-lg shadow-amber-500/10">
                  <BookOpen size={40} className="text-slate-950" />
                </div>
                <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-emerald-500 rounded-full flex items-center justify-center text-white text-[11px] font-black shadow">
                  ✓
                </div>
              </div>

              <div className="space-y-2 max-w-xl">
                <h2 className="text-2xl md:text-3xl font-black text-amber-400">حروفِ اصلی اور صیغہ شناسی چیلنج</h2>
                <p className="text-sm text-slate-300 leading-relaxed font-urdu">
                  عربی الفاظ کے مادے (حروفِ اصلی) تلاش کرنے کی خوبصورت گیم۔ آپ کے سامنے عربی لفظ پیش کیا جائے گا۔ نیچے حروفِ تہجی کی پٹی (کم از کم 8 حروف) میں سے لفظ کے اصل حروف ترتیب سے ایک ایک کر کے منتخب کریں!
                </p>
              </div>

              {/* LEVEL INSTRUCTIONS GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl text-right my-2">
                {ARABIC_ROOT_LEVELS.map((lvl) => {
                  const unlocked = isLevelUnlocked(lvl.id);
                  return (
                    <div 
                      key={lvl.id} 
                      className={`p-3.5 rounded-2xl border text-xs flex justify-between items-center transition duration-300 ${
                        unlocked 
                          ? 'bg-slate-900/50 border-slate-800/80 text-slate-300 hover:border-slate-700/60' 
                          : 'bg-slate-950/20 border-slate-950/40 text-slate-600 opacity-60'
                      }`}
                    >
                      <div className="space-y-1">
                        <div className="font-bold text-slate-200 flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${
                            lvl.id === 1 || lvl.id === 2 ? 'bg-emerald-500' :
                            lvl.id === 3 ? 'bg-yellow-500' : 'bg-rose-500'
                          }`} />
                          <span className="font-urdu">لیول {lvl.id}: {lvl.name}</span>
                        </div>
                        <p className="text-[11px] text-slate-400 font-urdu">{lvl.desc}</p>
                      </div>
                      <div className="font-bold text-[10px] text-amber-400 px-2 py-1 bg-amber-500/10 rounded-lg font-urdu">
                        {unlocked ? "کھلا ہے" : "لاک ہے"}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-4">
                <button
                  onClick={startGameFromIntro}
                  className="px-10 py-4 bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-black text-sm rounded-2xl shadow-xl hover:shadow-amber-500/20 hover:scale-[1.03] transition-all cursor-pointer flex items-center gap-2 font-urdu"
                >
                  <Gamepad2 size={16} />
                  <span>چیلنج شروع کریں</span>
                </button>
              </div>
            </motion.div>
          )}

          {/* GAMEPLAY / ANSWERED SCREEN */}
          {(gameState === 'playing' || gameState === 'answered') && currentQuestion && (
            <motion.div 
              key="gameplay"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-6 md:space-y-8 flex-1 flex flex-col justify-between"
            >
              {/* Question Heading */}
              <div className="text-center space-y-3">
                <div className="text-xs md:text-sm font-bold text-slate-400 uppercase tracking-widest font-urdu">
                  سوال نمبر {currentIdx + 1} از {questions.length} • {currentQuestion.typeUrdu}
                </div>
                
                {/* BIG DISPLAY ARABIC WORD */}
                <div className="py-2 flex flex-col justify-center items-center gap-2">
                  <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="px-14 py-4 rounded-3xl bg-slate-900/40 border border-slate-800/80 text-amber-400 font-bold select-none shadow-inner text-center"
                    style={{ 
                      fontSize: '60px', 
                      fontFamily: 'Amiri, "Times New Roman", serif',
                      textShadow: '0 0 15px rgba(245, 158, 11, 0.15)'
                    }}
                  >
                    {currentQuestion.word}
                  </motion.div>
                  <span className="text-[11px] px-3 py-1 bg-amber-500/10 text-amber-300 rounded-full font-urdu">
                    اس لفظ کے اصلی حروف ({currentQuestion.correct.length} حروف) تلاش کریں
                  </span>
                </div>
              </div>

              {/* INTERACTIVE ANSWER SLOTS */}
              <div className="space-y-3 text-center">
                <div className="text-xs font-bold text-slate-400 font-urdu">مادّہ / حروفِ اصلی (ترتیب سے):</div>
                
                <div className="flex justify-center gap-4 py-2" dir="ltr">
                  {currentQuestion.correct.map((char, sIdx) => {
                    const isFilled = sIdx < selectedIndices.length;
                    const filledPoolIndex = isFilled ? selectedIndices[sIdx] : -1;
                    const letter = isFilled ? letterPool[filledPoolIndex] : "";
                    
                    // Style states
                    let slotBorder = "border-slate-700 bg-slate-950/80 text-slate-600";
                    if (isFilled) {
                      slotBorder = "border-amber-500 bg-amber-500/10 text-amber-300 font-black shadow-md shadow-amber-500/5 ring-1 ring-amber-500/20";
                    }
                    if (gameState === 'answered') {
                      const isCorrectSlot = isFilled && letter === currentQuestion.correct[sIdx];
                      if (isCorrectSlot) {
                        slotBorder = "border-emerald-500 bg-emerald-500/10 text-emerald-400 font-black";
                      } else {
                        slotBorder = "border-rose-500 bg-rose-500/10 text-rose-400 font-black";
                      }
                    }

                    return (
                      <motion.button
                        key={sIdx}
                        disabled={gameState !== 'playing' || !isFilled}
                        whileHover={isFilled && gameState === 'playing' ? { scale: 1.05 } : {}}
                        onClick={() => {
                          if (isFilled && gameState === 'playing') {
                            // Deselect this slot
                            setSelectedIndices(prev => prev.filter((_, idx) => idx !== sIdx));
                            playClick();
                          }
                        }}
                        className={`w-14 h-14 rounded-2xl flex flex-col items-center justify-center text-xl border transition-all cursor-pointer ${slotBorder}`}
                      >
                        <span className="text-2xl font-bold font-sans">{isFilled ? letter : "?"}</span>
                        <span className="text-[9px] text-slate-500 font-urdu">{sIdx + 1}</span>
                      </motion.button>
                    );
                  })}
                </div>
                
                {gameState === 'playing' && selectedIndices.length > 0 && (
                  <button
                    onClick={handleClear}
                    className="inline-flex items-center gap-1.5 text-[11px] text-rose-400 hover:text-rose-300 font-bold px-2.5 py-1 bg-rose-500/5 border border-rose-500/10 rounded-lg cursor-pointer transition font-urdu"
                  >
                    <RotateCcw size={10} />
                    <span>انتخاب صاف کریں</span>
                  </button>
                )}
              </div>

              {/* POOL OF LETTERS (8+ LETTERS) */}
              <div className="space-y-3 bg-slate-950/40 border border-slate-900 rounded-3xl p-5 max-w-2xl mx-auto w-full">
                <div className="text-center text-xs font-bold text-slate-400 font-urdu">
                  نیچے دیے گئے حروف میں سے صحیح حروفِ اصلی پر کلک کر کے اوپر جمع کریں:
                </div>

                <div className="flex flex-wrap justify-center gap-2 md:gap-3 py-2" dir="ltr">
                  {letterPool.map((letter, pIdx) => {
                    const isSelected = selectedIndices.includes(pIdx);
                    
                    let letterStyle = "bg-slate-900 border-slate-800 text-slate-200 hover:bg-slate-800 hover:border-slate-700 shadow-sm";
                    if (isSelected) {
                      letterStyle = "bg-amber-500 border-amber-400 text-slate-950 font-black cursor-not-allowed opacity-30 scale-95 shadow-inner";
                    }

                    return (
                      <motion.button
                        key={pIdx}
                        disabled={gameState !== 'playing'}
                        whileHover={gameState === 'playing' && !isSelected ? { scale: 1.08, y: -2 } : {}}
                        whileTap={gameState === 'playing' && !isSelected ? { scale: 0.95 } : {}}
                        onClick={() => handleLetterClick(pIdx)}
                        className={`w-11 h-11 md:w-12 md:h-12 rounded-xl text-lg font-black border flex items-center justify-center transition-all cursor-pointer ${letterStyle}`}
                      >
                        {letter}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* ACTION AREA & FEEDBACK BANNERS */}
              <div className={`space-y-4 max-w-xl mx-auto w-full pt-4 ${shakeError ? 'animate-shake' : ''}`}>
                
                {/* Banner Notifications */}
                <AnimatePresence mode="wait">
                  {bannerMsg && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -5 }}
                      className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-xs text-rose-300 text-center font-bold font-urdu"
                    >
                      {bannerMsg}
                    </motion.div>
                  )}

                  {feedback === 'correct' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-300 text-center font-bold text-sm font-urdu"
                    >
                      🎉 سبحان اللہ! صحیح جواب، <strong>+5 پوائنٹس</strong> حاصل ہوئے!
                      <div className="text-[11px] text-emerald-400 mt-1 font-urdu">
                        تفصیل: یہ لفظ {currentQuestion.typeUrdu} کے تحت آتا ہے۔
                      </div>
                    </motion.div>
                  )}

                  {feedback === 'wrong' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-300 text-center font-bold text-sm font-urdu"
                    >
                      ❌ غلط جواب! 
                      <div className="text-xs text-slate-300 mt-1 font-urdu">
                        اس لفظ کے صحیح حروفِ اصلی یہ تھے: 
                        <strong className="text-amber-400 mx-1 bg-amber-500/10 px-2 py-0.5 rounded font-sans text-sm">
                          {currentQuestion.correct.join(" - ")}
                        </strong>
                      </div>
                      <div className="text-[11px] text-rose-400 mt-1 font-urdu">
                        یہ لفظ {currentQuestion.typeUrdu} کی قسم ہے۔
                      </div>
                    </motion.div>
                  )}

                  {feedback === 'timeout' && (
                    <motion.div 
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-2xl text-amber-300 text-center font-bold text-sm font-urdu"
                    >
                      ⏳ وقت ختم ہو گیا! کوئی حرج نہیں۔ 
                      <div className="text-xs text-slate-300 mt-1 font-urdu">
                        صحیح حروفِ اصلی یہ ہیں: 
                        <strong className="text-amber-400 mx-1 bg-amber-500/10 px-2 py-0.5 rounded font-sans text-sm">
                          {currentQuestion.correct.join(" - ")}
                        </strong>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* GAMEPLAY BUTTONS */}
                <div className="flex flex-wrap gap-3 items-center justify-between">
                  <button
                    onClick={restartGame}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-bold rounded-xl text-slate-300 hover:text-white transition cursor-pointer flex items-center gap-1.5 font-urdu"
                  >
                    <RefreshCw size={12} />
                    <span>دوبارہ شروع کریں</span>
                  </button>

                  <div className="flex gap-2">
                    {gameState === 'playing' ? (
                      <button
                        onClick={handleSubmit}
                        className="px-8 py-3 bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-black text-xs rounded-xl shadow-md hover:shadow-lg transition cursor-pointer font-urdu"
                      >
                        جمع کروائیں
                      </button>
                    ) : (
                      <button
                        onClick={handleNext}
                        className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl shadow-md hover:shadow-lg transition cursor-pointer flex items-center gap-1.5 font-urdu"
                      >
                        <span>{currentIdx + 1 === questions.length ? "لیول مکمل کریں" : "اگلا سوال تلاشیں"}</span>
                        <ArrowRight size={14} />
                      </button>
                    )}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* LEVEL COMPLETE SCREEN */}
          {gameState === 'level_complete' && (
            <motion.div 
              key="level_complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center text-center space-y-6 py-10 relative"
            >
              <MiniConfetti />

              <div className="h-16 w-16 bg-gradient-to-tr from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Trophy size={30} className="text-slate-950" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-black text-emerald-400 font-urdu">ماشاء اللہ! لیول {currentLvl} مکمل ہوا</h2>
                <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed font-urdu">
                  شاندار کارکردگی! آپ نے لیول {currentLvl} کے تمام 20 الفاظ کے حروفِ اصلی کی کامیابی سے پہچان کر لی ہے۔
                </p>
                <div className="inline-block px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-black rounded-xl mt-2 font-urdu">
                  انعام: +30 گفٹ ٹوکنز (سکے) حاصل ہو گئے!
                </div>
              </div>

              {/* Score summary */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 w-full max-w-sm flex justify-around font-urdu">
                <div className="text-center">
                  <div className="text-[10px] text-slate-400 font-urdu">کل سکور</div>
                  <div className="text-2xl font-black text-amber-400">{score}</div>
                </div>
                <div className="border-r border-slate-800" />
                <div className="text-center">
                  <div className="text-[10px] text-slate-400 font-urdu font-bold">اگلا انلاک لیول</div>
                  <div className="text-2xl font-black text-emerald-400">لیول {currentLvl + 1}</div>
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  onClick={restartGame}
                  className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold rounded-2xl transition cursor-pointer font-urdu"
                >
                  یہ لیول دوبارہ کھیلیں
                </button>
                <button
                  onClick={startNextLevel}
                  className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-black text-xs rounded-2xl shadow-xl hover:shadow-amber-500/10 transition cursor-pointer flex items-center gap-1.5 font-urdu"
                >
                  <span>اگلا لیول شروع کریں</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </motion.div>
          )}

          {/* GAME COMPLETE SCREEN (COMPLETED ALL 5 LEVELS) */}
          {gameState === 'game_complete' && (
            <motion.div 
              key="game_complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center justify-center text-center space-y-6 py-10 relative"
            >
              <MiniConfetti />
              
              <div className="relative">
                <div className="h-20 w-20 bg-gradient-to-tr from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg shadow-amber-500/20">
                  <Trophy size={40} className="text-slate-950 animate-bounce" />
                </div>
                <div className="absolute inset-0 rounded-full border border-amber-400 animate-ping opacity-20" />
              </div>

              <div className="space-y-2">
                <h2 className="text-2xl md:text-3xl font-black text-amber-400 font-urdu">مبارک ہو! آپ نے پوری گیم مکمل کر لی</h2>
                <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed font-urdu">
                  ماشاء اللہ! آپ کی عربی حروفِ اصلی، صیغہ شناسی اور مادہ شناسی کی مہارت قابلِ ستائش ہے۔ آپ نے تمام 5 لیولز (100 الفاظ) مکمل کر کے "حروفِ اصلی ماسٹر" کا اعزاز حاصل کر لیا ہے۔
                </p>
                <div className="inline-block px-5 py-2.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-black rounded-2xl mt-4 font-urdu">
                  🏆 حاصل کردہ کل پریمیم اعزاز: +150 گفٹ ٹوکنز!
                </div>
              </div>

              {/* Game Tally */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-3xl p-6 w-full max-w-md grid grid-cols-3 gap-4 text-center my-2 font-urdu">
                <div>
                  <div className="text-[10px] text-slate-400">مکمل کردہ لیولز</div>
                  <div className="text-xl font-black text-emerald-400">5 / 5</div>
                </div>
                <div className="border-r border-slate-800" />
                <div>
                  <div className="text-[10px] text-slate-400 font-urdu">کل الفاظ حل کیے</div>
                  <div className="text-xl font-black text-indigo-400">100</div>
                </div>
                <div className="border-r border-slate-800" />
                <div>
                  <div className="text-[10px] text-slate-400">جمع شدہ اسکور</div>
                  <div className="text-xl font-black text-amber-400">{score}</div>
                </div>
              </div>

              <div className="pt-4 flex gap-3 font-urdu">
                <button
                  onClick={onBack}
                  className="px-6 py-3.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 text-xs font-bold rounded-2xl transition cursor-pointer"
                >
                  دیگر گیمز پر جائیں
                </button>
                <button
                  onClick={restartGame}
                  className="px-8 py-3.5 bg-gradient-to-r from-amber-500 to-yellow-600 text-slate-950 font-black text-xs rounded-2xl shadow-xl hover:shadow-amber-500/10 transition cursor-pointer flex items-center gap-1.5"
                >
                  <RefreshCw size={14} />
                  <span>دوبارہ شروع کریں</span>
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>

      </div>

      {/* FOOTER */}
      <div className="bg-slate-950/80 border-t border-slate-900 px-6 py-3.5 text-center text-[10px] text-slate-500 relative z-10 font-urdu">
        <span>© تمام الفاظ اور قواعد مستند لغات سے تلمیذ باٹ (NDA AI) کی زیر نگرانی تیار کیے گئے ہیں۔</span>
      </div>

    </div>
  );
};
