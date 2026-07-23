import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowRight, Play, Trophy, Sparkles, RefreshCw, Eye, HelpCircle, 
  Heart, Shield, AlertCircle, CheckCircle, Award, Volume2, VolumeX,
  Lock, Unlock, ChevronRight, HelpCircle as Brain, Clock
} from 'lucide-react';
import { 
  generateQuestionsForLevel, Lifelines, Question,
  PlayGameMusic, StopGameMusic, PlayVictoryFanfare, PlayClickSound, PlaySparkleSound,
  setGlobalMusicEnabled
} from '../data/gameQuestions';
import { useApp } from '../context/AppContext';

interface QuranTajweedLevelGameProps {
  gameType: 'quran' | 'tajweed' | 'nahw' | 'sarf' | 'seerat';
  onBack: () => void;
}

export const QuranTajweedLevelGame: React.FC<QuranTajweedLevelGameProps> = ({ gameType, onBack }) => {
  const { user, completeGameLevel, consumeTokens, awardTokens, saveQuizProgress, gameMusicEnabled, setGameMusicEnabled } = useApp();
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [eliminatedOpts, setEliminatedOpts] = useState<number[]>([]);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [protectionActive, setProtectionActive] = useState<boolean>(false);
  const [soundOn, setSoundOn] = useState<boolean>(gameMusicEnabled);
  const [timeLeft, setTimeLeft] = useState<number>(20);

  // Safely stop music on unmount
  useEffect(() => {
    return () => {
      StopGameMusic();
    };
  }, []);
  
  // Lifelines limits state (persisted in localStorage or initial 3)
  const [lifelines, setLifelines] = useState<Lifelines>(() => {
    const saved = localStorage.getItem('nasfi_game_lifelines');
    return saved ? JSON.parse(saved) : { change: 3, fiftyFifty: 3, show: 3, genius: 3, protection: 3 };
  });

  // Completed levels state retrieved from global AppContext user session
  const completedLevels = user.gameLevelsCompleted?.[gameType] || [];

  // Active Ad Refill popup state
  const [activeAdRefill, setActiveAdRefill] = useState<keyof Lifelines | null>(null);
  const [adCountdown, setAdCountdown] = useState<number>(4);
  const [adStep, setAdStep] = useState<number>(0);

  // Genius Modal state
  const [showGeniusModal, setShowGeniusModal] = useState<boolean>(false);

  // Level Victory Modal state
  const [showVictoryModal, setShowVictoryModal] = useState<boolean>(false);
  const [unlockedBonus, setUnlockedBonus] = useState<{ name: string; amount: number; icon: any } | null>(null);

  // 20-second countdown timer effect
  useEffect(() => {
    if (!isPlaying || isAnswered || showVictoryModal || showGeniusModal || activeAdRefill) return;

    setTimeLeft(20);

    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          // Time is up! Force answered state with no correct option
          setIsAnswered(true);
          setSelectedAnswerIdx(-1); // Special value for timed-out/unanswered
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying, currentIdx, isAnswered, showVictoryModal, showGeniusModal, activeAdRefill]);

  // Save lifelines to localstorage when they change
  useEffect(() => {
    localStorage.setItem('nasfi_game_lifelines', JSON.stringify(lifelines));
  }, [lifelines]);

  // Sync local sound state with global background music setting
  useEffect(() => {
    setSoundOn(gameMusicEnabled);
    setGlobalMusicEnabled(gameMusicEnabled);
    if (!gameMusicEnabled) {
      StopGameMusic();
    } else if (isPlaying && !showVictoryModal && !showGeniusModal && !activeAdRefill) {
      PlayGameMusic();
    }
  }, [gameMusicEnabled, isPlaying, showVictoryModal, showGeniusModal, activeAdRefill]);

  // Handle Level Selection and question compilation
  const handleStartLevel = (lvl: number) => {
    PlayClickSound();
    setSelectedLevel(lvl);
    const compiled = generateQuestionsForLevel(gameType, lvl);
    setQuestions(compiled);
    setCurrentIdx(0);
    setSelectedAnswerIdx(null);
    setEliminatedOpts([]);
    setIsAnswered(false);
    setScore(0);
    setProtectionActive(false);
    setIsPlaying(true);
    
    if (soundOn) {
      PlayGameMusic();
    }
  };

  // Sound Toggle Control
  const toggleSound = () => {
    PlayClickSound();
    const nextState = !soundOn;
    setSoundOn(nextState);
    setGameMusicEnabled(nextState);
    setGlobalMusicEnabled(nextState);
    if (!nextState) {
      StopGameMusic();
    } else if (isPlaying) {
      PlayGameMusic();
    }
  };

  // Exit Level Game Safely
  const handleExitGame = () => {
    PlayClickSound();
    StopGameMusic();
    setIsPlaying(false);
    setSelectedLevel(null);
  };

  // -----------------------------------------------------------------
  // LIFELINE TRIGGERS
  // -----------------------------------------------------------------

  const triggerLifelineChange = () => {
    if (lifelines.change <= 0) {
      triggerAdRefillPopup('change');
      return;
    }
    PlaySparkleSound();
    setLifelines(p => ({ ...p, change: p.change - 1 }));
    consumeTokens(5);

    // Generate a new single question to replace the current one
    const randomLvl = selectedLevel || 1;
    const replacementPool = generateQuestionsForLevel(gameType, randomLvl);
    const replacement = replacementPool[Math.floor(Math.random() * replacementPool.length)];
    
    const updated = [...questions];
    updated[currentIdx] = {
      ...replacement,
      id: `replaced-${Date.now()}`
    };
    setQuestions(updated);
    setSelectedAnswerIdx(null);
    setEliminatedOpts([]);
    setIsAnswered(false);
  };

  const triggerLifelineFiftyFifty = () => {
    if (lifelines.fiftyFifty <= 0) {
      triggerAdRefillPopup('fiftyFifty');
      return;
    }
    PlaySparkleSound();
    setLifelines(p => ({ ...p, fiftyFifty: p.fiftyFifty - 1 }));
    consumeTokens(5);

    const correctIdx = questions[currentIdx].correctIndex;
    const incorrectIndices = [0, 1, 2, 3].filter(idx => idx !== correctIdx && idx < questions[currentIdx].options.length);
    
    // Shuffling incorrect ones and taking 2 to eliminate
    const toEliminate = incorrectIndices.sort(() => 0.5 - Math.random()).slice(0, 2);
    setEliminatedOpts(toEliminate);
  };

  const triggerLifelineShow = () => {
    if (lifelines.show <= 0) {
      triggerAdRefillPopup('show');
      return;
    }
    PlaySparkleSound();
    setLifelines(p => ({ ...p, show: p.show - 1 }));
    consumeTokens(5);
    setSelectedAnswerIdx(questions[currentIdx].correctIndex);
    setIsAnswered(true);
    setScore(s => s + 1);
  };

  const triggerLifelineGenius = () => {
    if (lifelines.genius <= 0) {
      triggerAdRefillPopup('genius');
      return;
    }
    PlaySparkleSound();
    setLifelines(p => ({ ...p, genius: p.genius - 1 }));
    consumeTokens(5);
    setShowGeniusModal(true);
  };

  const triggerLifelineProtection = () => {
    if (lifelines.protection <= 0) {
      triggerAdRefillPopup('protection');
      return;
    }
    PlaySparkleSound();
    setLifelines(p => ({ ...p, protection: p.protection - 1 }));
    consumeTokens(5);
    setProtectionActive(true);
  };

  // -----------------------------------------------------------------
  // AD REFILL SIMULATOR LOGIC
  // -----------------------------------------------------------------
  const triggerAdRefillPopup = (type: keyof Lifelines) => {
    PlayClickSound();
    setActiveAdRefill(type);
    setAdCountdown(4);
    setAdStep(0);
  };

  useEffect(() => {
    let timer: any;
    if (activeAdRefill) {
      timer = setInterval(() => {
        setAdCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            // Handle complete reward
            setLifelines(p => ({ ...p, [activeAdRefill]: p[activeAdRefill] + 3 }));
            PlaySparkleSound();
            setActiveAdRefill(null);
            return 4;
          }
          // Randomly change simulated ad slide
          setAdStep(s => (s + 1) % 3);
          return prev - 1;
        });
      }, 1200);
    }
    return () => clearInterval(timer);
  }, [activeAdRefill]);

  // Simulated Ad Contents (Nasfi's Apps Promo)
  const promoSlides = [
    {
      title: "تجوید القوانین موبائل ایپ (مفت ڈاؤن لوڈ)",
      desc: "قاری محمد سلیم نسفی صاحب کی مرتب کردہ مایہ ناز تجوید ایپ، جس میں مخارج اور صفاتِ حروف تصویری خاکہ جات کی مدد سے سکھائے گئے ہیں۔ اب پلے اسٹور سے بالکل مفت حاصل کریں!",
      badge: "سپانسرڈ ایپ"
    },
    {
      title: "آسان قرآنی قاعدہ ڈیجیٹل ایڈیشن",
      desc: "بچوں اور تلامذہ کے لیے آڈیو مخارج کے ساتھ منفرد تعلیمی قاعدہ۔ آڈیو پر کلک کر کے مخارج سنیں اور اپنی تلاوت درست کریں۔",
      badge: "اکیڈمی پروڈکٹ"
    },
    {
      title: "روزمرہ نماز و مسنون دعائیں گائیڈ",
      desc: "نماز کا مکمل عملی طریقہ، طہارت کے اصول، اور صبح و شام کے مستند وظائف پر مشتمل قاری صاحب کی نئی ایپ۔",
      badge: "فری اسلامی ٹول"
    }
  ];

  // -----------------------------------------------------------------
  // ANSWER SUBMISSION & ROUND TRANSITION
  // -----------------------------------------------------------------
  const handleOptionClick = (idx: number) => {
    if (isAnswered) return;
    PlayClickSound();
    setSelectedAnswerIdx(idx);
    setIsAnswered(true);

    const isCorrect = idx === questions[currentIdx].correctIndex;
    if (isCorrect) {
      setScore(s => s + 1);
      PlaySparkleSound();
    } else {
      // Check if protection is active
      if (protectionActive) {
        setProtectionActive(false);
        // Alert protection saved the game
        const dialog = document.createElement('div');
        dialog.className = "fixed top-12 left-1/2 -translate-x-1/2 bg-emerald-600 text-white font-bold text-xs px-6 py-3 rounded-full shadow-xl z-50 animate-bounce font-urdu";
        dialog.innerText = "🛡️ تحفظ چالو تھا! آپ کی باری ضائع ہونے سے بچ گئی۔";
        document.body.appendChild(dialog);
        setTimeout(() => dialog.remove(), 2500);
      }
    }
  };

  const handleNextQuestion = () => {
    PlayClickSound();
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx(prev => prev + 1);
      setSelectedAnswerIdx(null);
      setEliminatedOpts([]);
      setIsAnswered(false);
    } else {
      // Level completed successfully!
      handleLevelCompletion();
    }
  };

  const handleLevelCompletion = () => {
    StopGameMusic();
    PlayVictoryFanfare();
    
    // Unlocking next level and awarding token rewards
    const currentLvl = selectedLevel || 1;
    
    // 1. Notify global AppContext of level completion
    completeGameLevel(gameType, currentLvl);

    // 2. Save level completion score to history (passed if got 15+ answers out of 30)
    const gameTypeLabel = 
      gameType === 'quran' ? 'قرآن فہم' : 
      gameType === 'tajweed' ? 'تجوید القواعد' :
      gameType === 'nahw' ? 'علم النحو' :
      gameType === 'seerat' ? 'سیرت النبی ﷺ' : 'علم الصرف';

    saveQuizProgress({
      quizId: `${gameType}-level-${currentLvl}`,
      quizTitle: `${gameTypeLabel} - لیول ${currentLvl}`,
      subject: gameTypeLabel,
      score: score,
      totalQuestions: questions.length,
      percentage: Math.round((score / questions.length) * 100),
      passed: score >= Math.ceil(questions.length * 0.5),
    });

    // Award custom tokens depending on the level
    let bonusType: keyof Lifelines = 'change';
    let bonusAmount = 2;
    let bonusName = "تبدیلی ٹوکن (Change)";
    let bonusIcon = <RefreshCw className="text-cyan-500" size={24} />;

    if (currentLvl === 1 || currentLvl === 6) {
      bonusType = 'change';
      bonusAmount = 2;
      bonusName = "تبدیلی ٹوکن (Change)";
      bonusIcon = <RefreshCw className="text-cyan-500 animate-spin-slow" size={24} />;
    } else if (currentLvl === 2 || currentLvl === 7) {
      bonusType = 'fiftyFifty';
      bonusAmount = 2;
      bonusName = "50/50 ٹوکن (Choices Split)";
      bonusIcon = <div className="h-6 w-6 rounded-full border-2 border-orange-500 border-r-transparent animate-pulse" />;
    } else if (currentLvl === 3 || currentLvl === 8) {
      bonusType = 'show';
      bonusAmount = 1;
      bonusName = "جواب ظاہر کریں (Show Answer)";
      bonusIcon = <Eye className="text-purple-500" size={24} />;
    } else if (currentLvl === 4 || currentLvl === 9) {
      bonusType = 'genius';
      bonusAmount = 2;
      bonusName = "جینئس امداد (Genius Hint)";
      bonusIcon = <HelpCircle className="text-amber-500" size={24} />;
    } else {
      bonusType = 'protection';
      bonusAmount = 2;
      bonusName = "حفاظتی شیلڈ (Protection Shield)";
      bonusIcon = <Shield className="text-rose-500 animate-bounce" size={24} />;
    }

    setLifelines(p => ({
      ...p,
      [bonusType]: p[bonusType] + bonusAmount
    }));

    // Award varying global tokens as well depending on level
    let tokenReward = 20;
    if (currentLvl === 3 || currentLvl === 7) {
      tokenReward = 40;
    } else if (currentLvl === 5 || currentLvl === 10) {
      tokenReward = 60;
    }
    awardTokens(tokenReward);

    setUnlockedBonus({
      name: `${bonusName} اور +${tokenReward} سکے`,
      amount: bonusAmount,
      icon: bonusIcon
    });

    setShowVictoryModal(true);
  };

  // Theme Variables
  const themeTitle = 
    gameType === 'quran' ? 'قرآن اکیڈمی لیول گیم' : 
    gameType === 'tajweed' ? 'تجوید القواعد لیول گیم' :
    gameType === 'nahw' ? 'علم النحو لیول گیم' :
    gameType === 'seerat' ? 'سیرت النبی ﷺ لیول گیم' : 'علم الصرف لیول گیم';

  const themeHeaderColor = 
    gameType === 'quran' ? 'from-emerald-700 to-teal-800' : 
    gameType === 'tajweed' ? 'from-blue-700 to-indigo-800' :
    gameType === 'nahw' ? 'from-violet-600 to-purple-800' :
    gameType === 'seerat' ? 'from-amber-600 to-yellow-600' : 'from-pink-600 to-rose-700';

  const themeCardBg = 
    gameType === 'quran' ? 'hover:border-emerald-500/30 hover:bg-emerald-500/[0.01]' : 
    gameType === 'tajweed' ? 'hover:border-blue-500/30 hover:bg-blue-500/[0.01]' :
    gameType === 'nahw' ? 'hover:border-violet-500/30 hover:bg-violet-500/[0.01]' :
    gameType === 'seerat' ? 'hover:border-amber-500/30 hover:bg-amber-500/[0.01]' : 'hover:border-rose-500/30 hover:bg-rose-500/[0.01]';

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      
      {/* 1. HUD & TOP GAME CONTROL BAR */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 p-4 rounded-3xl shadow-sm text-right">
        <div className="flex items-center gap-3 w-full sm:w-auto" dir="rtl">
          <button
            onClick={isPlaying ? handleExitGame : onBack}
            className="p-2 rounded-2xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 text-neutral-700 dark:text-neutral-300 transition cursor-pointer shrink-0"
          >
            <ArrowRight size={18} />
          </button>
          <div>
            <span className={`text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
              gameType === 'quran' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400' : 
              gameType === 'tajweed' ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400' :
              gameType === 'nahw' ? 'bg-violet-50 text-violet-700 dark:bg-violet-950/40 dark:text-violet-400' :
              gameType === 'seerat' ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400' :
              'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-400'
            }`}>
              NDA PREMIUM GAME
            </span>
            <h2 className="text-base sm:text-lg font-black text-neutral-800 dark:text-neutral-100 font-urdu leading-none mt-1">
              {themeTitle}
            </h2>
          </div>
        </div>

        {/* Global Sound Toggler & Summary stats */}
        <div className="flex items-center gap-3 self-end sm:self-center" dir="rtl">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs font-black text-amber-700 dark:text-amber-400 font-urdu">
            <span>🪙 {user.tokens ?? 150} ٹوکنز (Coins)</span>
          </div>
          {isPlaying && (
            <div className="px-3 py-1.5 rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850 text-xs font-mono font-bold">
              سکور: <span className="text-emerald-600">{score}</span> / {currentIdx + 1}
            </div>
          )}
          <button
            onClick={toggleSound}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border font-urdu text-xs font-bold transition cursor-pointer shadow-xs ${
              soundOn
                ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 hover:bg-emerald-500/15'
                : 'bg-rose-50/80 dark:bg-rose-950/20 text-rose-600 dark:text-rose-400 border-rose-500/10 dark:border-rose-500/20 hover:bg-rose-100/60'
            }`}
            title={soundOn ? "بیک گراؤنڈ میوزک بند کریں" : "بیک گراؤنڈ میوزک چلائیں"}
          >
            {soundOn ? <Volume2 size={14} className="animate-pulse" /> : <VolumeX size={14} />}
            <span>{soundOn ? "میوزک: آن" : "میوزک: آف"}</span>
          </button>
        </div>
      </div>

      {/* 2. LEVEL SELECTOR CANVAS VIEW */}
      {!isPlaying && (
        <div className="space-y-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <h3 className="text-2xl font-black text-neutral-800 dark:text-white font-urdu">
              {gameType === 'quran' ? "📖 قرآن فہم لیول گیم (10 لیول)" : 
               gameType === 'tajweed' ? "⭐ تجوید القواعد لیول گیم (10 لیول)" :
               gameType === 'nahw' ? "📝 علم النحو لیول گیم (10 لیول)" :
               gameType === 'seerat' ? "🕌 سیرت النبی ﷺ لیول گیم (10 لیول)" :
               "⚙️ علم الصرف لیول گیم (10 لیول)"}
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed">
              ہر لیول میں کل {gameType === 'tajweed' ? '10' : '20'} اہم سوالات شامل ہیں۔ پچھلے لیول مکمل کرنے پر اگلے لیولز ان لاک ہوتے جائیں گے۔ کامیابی پر پریمیم گفٹ ٹوکن حاصل کریں!
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-4xl mx-auto">
            {Array.from({ length: 10 }).map((_, idx) => {
              const levelNum = idx + 1;
              const isCompleted = completedLevels.includes(levelNum);
              // First level is unlocked by default. Later levels are unlocked if the previous one is completed.
              const isUnlocked = levelNum === 1 || completedLevels.includes(levelNum - 1);

              return (
                <motion.div
                  key={levelNum}
                  whileHover={isUnlocked ? { scale: 1.04 } : {}}
                  className={`rounded-2xl border p-5 flex flex-col justify-between text-center relative overflow-hidden transition-all duration-300 ${
                    isUnlocked 
                      ? 'bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 shadow-sm cursor-pointer ' + themeCardBg
                      : 'bg-neutral-100/50 dark:bg-neutral-950/40 border-neutral-200/40 dark:border-neutral-900/40 text-neutral-400 select-none'
                  }`}
                  onClick={() => isUnlocked && handleStartLevel(levelNum)}
                >
                  {/* Glowing background hint for completed */}
                  {isCompleted && (
                    <div className="absolute top-0 right-0 h-16 w-16 bg-gradient-to-bl from-emerald-500/10 to-transparent rounded-bl-full" />
                  )}

                  <div className="space-y-3 py-2 z-10">
                    <div className="flex justify-center">
                      <div className={`h-11 w-11 rounded-2xl flex items-center justify-center font-bold font-mono text-sm shadow-sm ${
                        isCompleted 
                          ? 'bg-emerald-500 text-white shadow-emerald-500/20' 
                          : isUnlocked 
                          ? 'bg-gradient-to-br ' + themeHeaderColor + ' text-white' 
                          : 'bg-neutral-200 dark:bg-neutral-800 text-neutral-400'
                      }`}>
                        {levelNum}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold font-urdu">لیول نمبر {levelNum}</h4>
                      <p className="text-[10px] text-neutral-400 font-urdu mt-0.5">
                        {gameType === 'tajweed' ? '10' : '20'} اہم تعلیمی سوالات
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 pt-3.5 border-t border-neutral-100 dark:border-neutral-850/60 flex items-center justify-center text-[10px] font-bold font-urdu z-10">
                    {isCompleted ? (
                      <span className="text-emerald-600 flex items-center gap-1">
                        <CheckCircle size={12} />
                        مکمل شدہ (Win)
                      </span>
                    ) : isUnlocked ? (
                      <span className="text-amber-500 flex items-center gap-0.5 hover:underline">
                        کھیلیں
                        <ChevronRight size={10} />
                      </span>
                    ) : (
                      <span className="text-neutral-400 flex items-center gap-1">
                        <Lock size={10} />
                        لاک (Locked)
                      </span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* 3. CORE GAMEPLAY INTERACTIVE SCREEN */}
      {isPlaying && questions.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-5xl mx-auto">
          
          {/* Main Gameplay Column (Left Side / Large Area) */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Elegant Header containing progress bars */}
            <div className="bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 rounded-3xl p-5 shadow-sm text-right space-y-3.5">
              <div className="flex justify-between items-center text-xs text-neutral-400 font-urdu gap-3">
                <div className="flex items-center gap-1.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold px-2.5 py-1 rounded-lg">
                  <Clock size={12} className={timeLeft <= 5 ? "animate-ping text-rose-500" : "text-neutral-500"} />
                  <span>وقت: {timeLeft} سیکنڈ</span>
                </div>

                <button
                  onClick={toggleSound}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-bold border transition-all cursor-pointer text-[10px] ${
                    soundOn
                      ? "text-emerald-700 bg-emerald-50 border-emerald-250/50 hover:bg-emerald-100"
                      : "text-neutral-400 bg-neutral-50 hover:bg-neutral-100 hover:text-neutral-600 border-transparent"
                  }`}
                  title={soundOn ? "بیک گراؤنڈ میوزک بند کریں" : "بیک گراؤنڈ میوزک چلائیں"}
                >
                  {soundOn ? (
                    <>
                      <Volume2 size={11} className="animate-pulse" />
                      <span>میوزک آن</span>
                    </>
                  ) : (
                    <>
                      <VolumeX size={11} />
                      <span>میوزک آف</span>
                    </>
                  )}
                </button>

                <div className="flex gap-4">
                  <span>سوال نمبر {currentIdx + 1} / {questions.length}</span>
                  <span>لیول: {selectedLevel}</span>
                </div>
              </div>
              
              {/* Premium Progress Bar */}
              <div className="h-2 w-full bg-neutral-100 dark:bg-neutral-950 rounded-full overflow-hidden">
                <motion.div 
                   className={`h-full bg-gradient-to-r ${
                    gameType === 'quran' ? 'from-emerald-500 to-teal-500' : 
                    gameType === 'tajweed' ? 'from-blue-500 to-indigo-500' :
                    gameType === 'nahw' ? 'from-violet-500 to-purple-500' :
                    gameType === 'seerat' ? 'from-amber-500 to-yellow-500' : 'from-pink-500 to-rose-500'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${((currentIdx + 1) / questions.length) * 100}%` }}
                  transition={{ duration: 0.3 }}
                />
              </div>

              {/* Thin Time Countdown Bar */}
              {!isAnswered && (
                <div className="h-1 w-full bg-neutral-150 dark:bg-neutral-950 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: "100%" }}
                    animate={{ width: `${(timeLeft / 20) * 100}%` }}
                    transition={{ duration: 1, ease: "linear" }}
                    className={`h-full ${
                      timeLeft <= 5 
                        ? "bg-gradient-to-r from-red-500 to-orange-500 animate-pulse" 
                        : "bg-gradient-to-r from-amber-400 to-emerald-500"
                    }`}
                  />
                </div>
              )}

              {/* Protection Shield Overlay Hint */}
              {protectionActive && (
                <div className="flex items-center gap-1.5 text-[10px] text-rose-500 bg-rose-500/5 px-2.5 py-1 rounded-lg font-bold border border-rose-500/10 justify-center">
                  <Shield size={12} className="animate-pulse" />
                  <span>حفاظتی شیلڈ فعال ہے! غلط جواب کی صورت میں باری ضائع نہیں ہوگی۔</span>
                </div>
              )}
            </div>

            {/* Question Card Box */}
            <div className={`p-6 sm:p-8 rounded-3xl bg-white dark:bg-neutral-900 border ${protectionActive ? 'border-rose-500/40 shadow-rose-500/5' : 'border-neutral-150 dark:border-neutral-800'} shadow-sm text-right relative overflow-hidden transition-all duration-300`}>
              
              {/* Shield effect glow on protection */}
              {protectionActive && (
                <div className="absolute inset-0 border-2 border-dashed border-rose-500/20 rounded-3xl pointer-events-none animate-pulse" />
              )}

              {selectedAnswerIdx === -1 && (
                <div className="mb-4 flex items-center justify-center gap-1.5 bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold font-urdu py-2 px-4 rounded-xl animate-bounce">
                  <AlertCircle size={14} />
                  <span>افوہ! وقت ختم ہو گیا۔ صحیح جواب درج ذیل ہے:</span>
                </div>
              )}

              <h4 className="text-base sm:text-lg font-black text-neutral-850 dark:text-neutral-100 font-urdu leading-relaxed">
                {questions[currentIdx].question}
              </h4>
            </div>

            {/* Options List Grid */}
            <div className="grid grid-cols-1 gap-3.5" dir="rtl">
              {questions[currentIdx].options.map((opt, oIdx) => {
                const isCorrect = oIdx === questions[currentIdx].correctIndex;
                const isSelected = oIdx === selectedAnswerIdx;
                const isEliminated = eliminatedOpts.includes(oIdx);

                let optStyle = "border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-white dark:bg-neutral-900";
                
                if (isAnswered) {
                  if (isCorrect) {
                    optStyle = "bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-400 font-extrabold shadow-sm shadow-emerald-500/5";
                  } else if (isSelected) {
                    optStyle = "bg-rose-500/10 border-rose-500 text-rose-700 dark:text-rose-400 font-bold";
                  } else {
                    optStyle = "opacity-50 border-neutral-150 dark:border-neutral-850 bg-neutral-50/50";
                  }
                } else if (isEliminated) {
                  optStyle = "opacity-20 border-dashed border-neutral-150 dark:border-neutral-800 scale-95 pointer-events-none";
                }

                return (
                  <button
                    key={oIdx}
                    disabled={isAnswered || isEliminated}
                    onClick={() => handleOptionClick(oIdx)}
                    className={`w-full p-4.5 rounded-2xl border text-right font-urdu font-bold text-xs sm:text-sm transition-all duration-200 flex justify-between items-center cursor-pointer ${optStyle}`}
                  >
                    <span>{opt}</span>
                    {isAnswered && isCorrect && (
                      <CheckCircle size={16} className="text-emerald-600" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Educational Explanation Box / Next Controls */}
            {isAnswered && (
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-3xl bg-neutral-100/60 dark:bg-neutral-900/60 border border-neutral-150 dark:border-neutral-800 text-right space-y-4"
              >
                <div className="space-y-1" dir="rtl">
                  <span className="text-[10px] font-black uppercase text-amber-500">علمی و عملی تفاصیل / Explanation:</span>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300 font-urdu leading-relaxed font-serif">
                    {questions[currentIdx].explanation}
                  </p>
                </div>

                <div className="flex justify-start">
                  <button
                    onClick={handleNextQuestion}
                    className={`px-6 py-3 rounded-2xl text-white font-black text-xs font-urdu shadow-md hover:shadow-lg transition cursor-pointer flex items-center gap-1.5 ${
                      gameType === 'quran' ? 'bg-emerald-600 hover:bg-emerald-700' : 
                      gameType === 'tajweed' ? 'bg-blue-600 hover:bg-blue-700' :
                      gameType === 'nahw' ? 'bg-violet-600 hover:bg-violet-700' :
                      gameType === 'seerat' ? 'bg-amber-600 hover:bg-amber-700' : 'bg-rose-600 hover:bg-rose-700'
                    }`}
                  >
                    <span>{currentIdx + 1 === questions.length ? "لیول مکمل کریں" : "اگلا سوال تلاشیں"}</span>
                    <ChevronRight size={14} className="rotate-180" />
                  </button>
                </div>
              </motion.div>
            )}

          </div>

          {/* Lifelines HUD Column (Right Side / Sidebar) */}
          <div className="lg:col-span-4 space-y-6 text-right">
            
            <div className="bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 rounded-3xl p-5 shadow-sm space-y-4">
              <div className="border-b border-neutral-100 dark:border-neutral-850 pb-2.5">
                <h4 className="font-black text-sm text-neutral-800 dark:text-neutral-200 font-urdu">
                  ⭐ مددگار گفٹ ٹوکنز (Lifelines)
                </h4>
                <p className="text-[10px] text-neutral-400 font-urdu mt-0.5">مشکل سوالات حل کرنے کے لیے ٹوکن استعمال کریں:</p>
              </div>

              {/* LIFELINE BUTTONS LIST */}
              <div className="flex flex-col gap-3">
                
                {/* 1. CHANGE QUESTION */}
                <div className="flex items-center justify-between gap-2.5 p-2 bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-100 dark:border-neutral-850 rounded-2xl">
                  <button
                    disabled={isAnswered}
                    onClick={triggerLifelineChange}
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-urdu font-black text-[11px] text-white bg-gradient-to-r from-cyan-500 to-sky-600 shadow-sm hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    <RefreshCw size={12} className="animate-spin-slow" />
                    <span>سوال تبدیل کریں</span>
                  </button>
                  <div className="h-9 w-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-xs font-mono font-black text-cyan-600 dark:text-cyan-400">
                    {lifelines.change > 0 ? `${lifelines.change}x` : "+3 Ad"}
                  </div>
                </div>

                {/* 2. FIFTY-FIFTY */}
                <div className="flex items-center justify-between gap-2.5 p-2 bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-100 dark:border-neutral-850 rounded-2xl">
                  <button
                    disabled={isAnswered || eliminatedOpts.length > 0}
                    onClick={triggerLifelineFiftyFifty}
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-urdu font-black text-[11px] text-white bg-gradient-to-r from-orange-500 to-amber-600 shadow-sm hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    <Brain size={12} />
                    <span>50/50 (دو غلط کاٹیں)</span>
                  </button>
                  <div className="h-9 w-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-xs font-mono font-black text-orange-600 dark:text-orange-400">
                    {lifelines.fiftyFifty > 0 ? `${lifelines.fiftyFifty}x` : "+3 Ad"}
                  </div>
                </div>

                {/* 3. SHOW ANSWER */}
                <div className="flex items-center justify-between gap-2.5 p-2 bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-100 dark:border-neutral-850 rounded-2xl">
                  <button
                    disabled={isAnswered}
                    onClick={triggerLifelineShow}
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-urdu font-black text-[11px] text-white bg-gradient-to-r from-purple-500 to-indigo-600 shadow-sm hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    <Eye size={12} />
                    <span>درست جواب دیکھیں</span>
                  </button>
                  <div className="h-9 w-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-xs font-mono font-black text-purple-600 dark:text-purple-400">
                    {lifelines.show > 0 ? `${lifelines.show}x` : "+3 Ad"}
                  </div>
                </div>

                {/* 4. GENIUS */}
                <div className="flex items-center justify-between gap-2.5 p-2 bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-100 dark:border-neutral-850 rounded-2xl">
                  <button
                    disabled={isAnswered}
                    onClick={triggerLifelineGenius}
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-urdu font-black text-[11px] text-white bg-gradient-to-r from-amber-500 to-yellow-600 shadow-sm hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    <Sparkles size={12} />
                    <span>جینئس کی مدد لیں</span>
                  </button>
                  <div className="h-9 w-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-xs font-mono font-black text-amber-600 dark:text-amber-400">
                    {lifelines.genius > 0 ? `${lifelines.genius}x` : "+3 Ad"}
                  </div>
                </div>

                {/* 5. PROTECTION FIELD */}
                <div className="flex items-center justify-between gap-2.5 p-2 bg-neutral-50 dark:bg-neutral-950/40 border border-neutral-100 dark:border-neutral-850 rounded-2xl">
                  <button
                    disabled={isAnswered || protectionActive}
                    onClick={triggerLifelineProtection}
                    className="flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl font-urdu font-black text-[11px] text-white bg-gradient-to-r from-rose-500 to-red-600 shadow-sm hover:opacity-90 disabled:opacity-50 cursor-pointer"
                  >
                    <Shield size={12} />
                    <span>حفاظتی شیلڈ چالو کریں</span>
                  </button>
                  <div className="h-9 w-12 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-xs font-mono font-black text-rose-600 dark:text-rose-400">
                    {lifelines.protection > 0 ? `${lifelines.protection}x` : "+3 Ad"}
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Informational note */}
            <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/10 text-[10px] text-neutral-500 font-urdu leading-relaxed">
              💡 کوئی بھی ٹوکن ختم ہونے پر، آپ <strong>مفت اشتہار دیکھ کر</strong> اس ٹوکن کے 3 مزید کوٹے ان لاک کر سکتے ہیں۔
            </div>

          </div>

        </div>
      )}

      {/* 4. AD REFILL OVERLAY POPUP */}
      <AnimatePresence>
        {activeAdRefill && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-md bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 rounded-3xl p-6 shadow-2xl text-center space-y-6"
            >
              <div className="space-y-1">
                <span className="px-3 py-1 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-black uppercase tracking-wider animate-pulse">
                  {promoSlides[adStep].badge}
                </span>
                <h4 className="text-sm font-black text-neutral-800 dark:text-white font-urdu pt-2">
                  {promoSlides[adStep].title}
                </h4>
              </div>

              {/* Simulated Ad Visual Graphic */}
              <div className="p-5 rounded-2xl bg-gradient-to-br from-emerald-500/5 to-amber-500/5 border border-dashed border-neutral-200 dark:border-neutral-800 min-h-[100px] flex items-center justify-center text-xs font-urdu text-neutral-500 dark:text-neutral-400 leading-relaxed italic">
                "{promoSlides[adStep].desc}"
              </div>

              {/* Countdown Progress */}
              <div className="space-y-2">
                <p className="text-xs text-neutral-400 font-urdu">
                  گفٹ ٹوکن ان لاک ہو رہا ہے... براہ کرم انتظار کریں۔
                </p>
                <div className="h-1.5 w-32 bg-neutral-100 dark:bg-neutral-950 rounded-full mx-auto overflow-hidden">
                  <motion.div 
                    className="h-full bg-emerald-600"
                    initial={{ width: 0 }}
                    animate={{ width: "100%" }}
                    transition={{ duration: 4, ease: "linear" }}
                  />
                </div>
                <p className="text-lg font-mono font-black text-emerald-600">
                  {adCountdown}s
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 5. GENIUS EXPLANATION MODAL */}
      <AnimatePresence>
        {showGeniusModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              className="w-full max-w-lg bg-white dark:bg-neutral-900 border-2 border-amber-500/30 rounded-3xl p-6 shadow-2xl text-right space-y-5"
            >
              <div className="flex items-center gap-3 border-b border-neutral-100 dark:border-neutral-850 pb-3" dir="rtl">
                <div className="h-11 w-11 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 animate-bounce">
                  <Sparkles size={24} />
                </div>
                <div>
                  <h4 className="text-base font-black text-neutral-850 dark:text-white font-urdu">
                    👳 جینئس کی زبردست رہنمائی!
                  </h4>
                  <p className="text-[10px] text-neutral-400 font-urdu">تلمیذ عاقل آپ کی مدد کے لیے حاضر ہیں:</p>
                </div>
              </div>

              <div className="space-y-4">
                {/* Sage Speech bubble */}
                <div className="p-4 rounded-2xl bg-amber-500/[0.03] border border-amber-500/10 text-xs sm:text-sm font-urdu leading-relaxed font-serif text-neutral-800 dark:text-neutral-300">
                  "محترم طالبِ علم! اس سوال کا بالکل درست اور مستند جواب آپشن نمبر <strong>{questions[currentIdx].correctIndex + 1} ("{questions[currentIdx].options[questions[currentIdx].correctIndex]}")</strong> ہے۔ 
                  <br />
                  <span className="text-xs text-neutral-500 dark:text-neutral-450 block mt-2">
                    دلیل: {questions[currentIdx].explanation}
                  </span>
                  "
                </div>

                <div className="flex justify-start">
                  <button
                    onClick={() => {
                      PlayClickSound();
                      setShowGeniusModal(false);
                    }}
                    className="px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs font-urdu shadow cursor-pointer"
                  >
                    جزاک اللہ خیراً (بند کریں)
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 6. LEVEL VICTORY CONGRATS MODAL (WITH PREMIUM GRADING COLORS) */}
      <AnimatePresence>
        {showVictoryModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
            <motion.div 
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="w-full max-w-lg rounded-3xl p-0.5 shadow-2xl overflow-hidden text-center bg-gradient-to-r from-amber-500 via-emerald-500 to-indigo-600 animate-gradient"
            >
              <div className="bg-white dark:bg-neutral-950 p-6 md:p-8 rounded-[22px] space-y-6 text-center relative overflow-hidden">
                
                {/* Floating Confetti Elements inside */}
                <div className="absolute inset-0 pointer-events-none opacity-10">
                  <div className="absolute top-4 left-4 h-20 w-20 rounded-full bg-emerald-500 filter blur-xl animate-pulse" />
                  <div className="absolute bottom-4 right-4 h-24 w-24 bg-amber-500 filter blur-xl animate-pulse delay-700" />
                </div>

                <div className="space-y-3 z-10 relative">
                  <div className="flex justify-center">
                    <div className="h-16 w-16 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500 text-3xl animate-bounce">
                      🏆
                    </div>
                  </div>
                  
                  <h3 className="text-xl sm:text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-amber-500 to-indigo-600 font-urdu leading-tight">
                    بہت بہت مبارک ہو! 🎉
                  </h3>
                  <p className="text-xs sm:text-sm font-urdu leading-relaxed text-neutral-600 dark:text-neutral-300">
                    آپ نے <strong>لیول نمبر {selectedLevel}</strong> کے تمام {questions.length} تعلیمی سوالات کامیابی سے مکمل کر لیے ہیں۔ ماشاء اللہ! آپ کی تعلیمی کارکردگی شاندار رہی۔
                  </p>
                </div>

                {/* Score badge summary */}
                <div className="max-w-xs mx-auto p-4.5 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-850/60 flex justify-between items-center z-10 relative" dir="rtl">
                  <span className="text-xs font-bold font-urdu">درست جوابات کا سکور:</span>
                  <span className="text-sm font-mono font-black text-emerald-600 dark:text-emerald-400">
                    {score} / {questions.length}
                  </span>
                </div>

                {/* Rewarded Token card with Premium Grading styling */}
                {unlockedBonus && (
                  <div className="space-y-3 z-10 relative">
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-500">حاصل کردہ پریمیم بونس گفٹ:</span>
                    
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/5 via-amber-500/5 to-indigo-500/5 border-2 border-emerald-500/20 max-w-sm mx-auto flex items-center justify-between gap-4" dir="rtl">
                      <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-white dark:bg-neutral-900 shadow-sm border border-neutral-100 dark:border-neutral-800">
                          {unlockedBonus.icon}
                        </div>
                        <div className="text-right">
                          <h5 className="text-xs font-extrabold font-urdu text-neutral-800 dark:text-neutral-100">{unlockedBonus.name}</h5>
                          <p className="text-[9px] text-neutral-400 font-urdu">ٹوکن لسٹ میں شامل کر دیا گیا ہے</p>
                        </div>
                      </div>

                      <div className="text-lg font-mono font-black text-emerald-600 dark:text-emerald-400">
                        +{unlockedBonus.amount}
                      </div>
                    </div>
                  </div>
                )}

                {/* Action button inside win popup */}
                <div className="pt-2 z-10 relative flex justify-center gap-3">
                  <button
                    onClick={() => {
                      PlayClickSound();
                      setShowVictoryModal(false);
                      // Start next level automatically if valid
                      const nextLvl = (selectedLevel || 1) + 1;
                      if (nextLvl <= 10) {
                        handleStartLevel(nextLvl);
                      } else {
                        handleExitGame();
                      }
                    }}
                    className="px-6 py-3 rounded-2xl text-white font-black text-xs font-urdu bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 shadow-md hover:shadow-lg transition cursor-pointer"
                  >
                    {(selectedLevel || 1) < 10 ? "اگلا لیول کھیلیں (Play Next)" : "گیم مینو میں واپس"}
                  </button>
                  <button
                    onClick={() => {
                      PlayClickSound();
                      setShowVictoryModal(false);
                      handleExitGame();
                    }}
                    className="px-5 py-3 rounded-2xl border border-neutral-300 dark:border-neutral-700 text-neutral-600 dark:text-neutral-400 font-bold text-xs font-urdu hover:bg-neutral-50 dark:hover:bg-neutral-900 cursor-pointer"
                  >
                    بند کریں
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
