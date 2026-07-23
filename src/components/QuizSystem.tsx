import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { Award, Clock, HelpCircle, ArrowLeft, Trophy, CheckCircle2, AlertTriangle, Play, RefreshCw, Star, Search, Sparkles, Heart, ThumbsUp, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Confetti } from './Confetti';
import { GamesSection } from './GamesSection';

export const QuizSystem: React.FC = () => {
  const { language, quizzes, user, saveQuizProgress, leaderboard, lastLeaderboardUpdated, recalculateLeaderboard, chimeAudio, clickAudio, quizTimerEnabled, setQuizTimerEnabled } = useApp();

  const [selectedQuizId, setSelectedQuizId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswerIdx, setSelectedAnswerIdx] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  // Gamification & Leaderboard States
  const [leaderboardTab, setLeaderboardTab] = useState<'all' | 'weekly'>('all');
  const [leaderboardSearch, setLeaderboardSearch] = useState('');
  const [cheeredStudents, setCheeredStudents] = useState<Record<string, boolean>>({});
  const [showCheerCelebration, setShowCheerCelebration] = useState<string | null>(null);

  // 20-second countdown states
  const [timeLeft, setTimeLeft] = useState(20);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeQuiz = quizzes.find((q) => q.id === selectedQuizId);

  // Reset timer on moving to next question
  useEffect(() => {
    if (!isPlaying || isCompleted || !activeQuiz) return;

    if (!quizTimerEnabled) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    setTimeLeft(20);

    // Cancel old timer
    if (timerRef.current) clearInterval(timerRef.current);

    // Initiate countdown
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // If timer is expired, auto advance
          handleNextQuestion(true); // timedOut = true
          return 20;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPlaying, currentIdx, selectedQuizId, isCompleted, quizTimerEnabled]);

  // Clean-up on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const handleStartQuiz = (quizId: string) => {
    setSelectedQuizId(quizId);
    setIsPlaying(true);
    setCurrentIdx(0);
    setSelectedAnswerIdx(null);
    setScore(0);
    setCorrectCount(0);
    setWrongCount(0);
    setIsCompleted(false);
    setTimeLeft(20);
  };

  const handleAnswerSelection = (optionIdx: number) => {
    if (selectedAnswerIdx !== null) return; // Prevent double clicking

    // Halt timer
    if (timerRef.current) clearInterval(timerRef.current);

    setSelectedAnswerIdx(optionIdx);
    const correctIdx = activeQuiz?.questions[currentIdx].correctIndex;

    if (optionIdx === correctIdx) {
      setScore((prev) => prev + 1);
      setCorrectCount((prev) => prev + 1);
    } else {
      setWrongCount((prev) => prev + 1);
    }
  };

  const handleNextQuestion = (timedOut = false) => {
    const totalQuestions = activeQuiz?.questions.length || 0;

    if (timedOut) {
      setWrongCount((prev) => prev + 1);
    }

    if (currentIdx + 1 < totalQuestions) {
      setCurrentIdx((prev) => prev + 1);
      setSelectedAnswerIdx(null);
    } else {
      // Quiz complete
      handleFinishQuiz();
    }
  };

  const handleFinishQuiz = () => {
    const totalQuestions = activeQuiz?.questions.length || 0;
    const finalScore = score;
    const percentage = Math.round((finalScore / totalQuestions) * 100);

    // Update global state and save to local logs
    saveQuizProgress({
      quizId: selectedQuizId || 'unknown',
      subject: activeQuiz?.subject || 'general',
      score: finalScore,
      totalQuestions,
      percentage,
    });

    if (percentage >= 50) {
      chimeAudio();
    }

    setIsCompleted(true);
    setIsPlaying(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  return (
    <div className="space-y-6 md:space-y-8 max-w-5xl mx-auto">
      
      {/* Back Button inside active game */}
      {(selectedQuizId || isCompleted) && (
        <button
          id="quiz-leave-btn"
          onClick={() => {
            setSelectedQuizId(null);
            setIsPlaying(false);
            setIsCompleted(false);
          }}
          className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-400 hover:underline"
        >
          <ArrowLeft size={16} />
          {translations[language].back_to_academies}
        </button>
      )}

      {/* 1. QUIZ LIST SELECTOR SCREEN */}
      {!selectedQuizId && !isCompleted && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
          {/* Dynamic Interactive Leaderboard Screen */}
          <div className="max-w-2xl mx-auto">
            <div className="rounded-3xl border border-emerald-500/15 bg-white dark:bg-neutral-900 overflow-hidden shadow-xl flex flex-col">
              
              {/* Leaderboard Title Banner */}
              <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 px-4 py-4 text-white flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Trophy size={18} className="text-amber-400 animate-pulse shrink-0" />
                    <h3 className="font-extrabold text-xs sm:text-sm font-urdu leading-none">طلبہ کا شاندار لیڈر بورڈ</h3>
                  </div>
                  <span className="flex items-center gap-1 text-[9px] bg-emerald-900/40 text-emerald-100 px-2 py-0.5 rounded-full border border-emerald-600/30">
                    <Sparkles size={10} className="text-amber-300" />
                    مسابقتی مقابلہ
                  </span>
                </div>
                <p className="text-[10px] text-emerald-200/90 font-urdu leading-normal text-right">
                  کوئزز حل کریں، ٹاپ سکور حاصل کریں اور یہاں اول درجے پائیں!
                </p>
              </div>

              {/* Filtering and Toggles */}
              <div className="p-3 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 space-y-2">
                {/* All-time vs Weekly tabs */}
                <div className="grid grid-cols-2 gap-1 bg-neutral-200/50 dark:bg-neutral-800/40 p-1 rounded-xl text-center">
                  <button
                    onClick={() => {
                      clickAudio?.();
                      setLeaderboardTab('all');
                    }}
                    className={`py-1.5 text-[11px] font-bold font-urdu rounded-lg transition-all cursor-pointer ${
                      leaderboardTab === 'all'
                        ? 'bg-white dark:bg-neutral-850 text-emerald-800 dark:text-emerald-400 shadow-sm'
                        : 'text-neutral-500 dark:text-neutral-450 hover:text-neutral-700 dark:hover:text-neutral-300'
                    }`}
                  >
                    آل ٹائم (All-Time)
                  </button>
                  <button
                    onClick={() => {
                      clickAudio?.();
                      setLeaderboardTab('weekly');
                    }}
                    className={`py-1.5 text-[11px] font-bold font-urdu rounded-lg transition-all cursor-pointer ${
                      leaderboardTab === 'weekly'
                        ? 'bg-white dark:bg-neutral-850 text-emerald-800 dark:text-emerald-400 shadow-sm'
                        : 'text-neutral-500 dark:text-neutral-450 hover:text-neutral-700 dark:hover:text-neutral-300'
                    }`}
                  >
                    ہفتہ وار مقابلہ
                  </button>
                </div>

                {/* Searching inside leaderboard */}
                <div className="relative">
                  <input
                    type="text"
                    value={leaderboardSearch}
                    onChange={(e) => setLeaderboardSearch(e.target.value)}
                    placeholder="طلبہ کا نام تلاش کریں..."
                    className="w-full pl-3 pr-8 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-800 dark:text-neutral-100 text-[10.5px] font-urdu text-right outline-none focus:border-emerald-500 transition-all"
                  />
                  <Search size={12} className="absolute right-2.5 top-2.5 text-neutral-400" />
                </div>

                {/* 2-Hour Auto Update Status Bar */}
                <div className="flex items-center justify-between text-[9px] text-neutral-500 font-urdu bg-emerald-50/80 dark:bg-emerald-950/20 px-2.5 py-1.5 rounded-xl border border-emerald-500/10">
                  <span className="flex items-center gap-1">
                    <Clock size={10} className="text-emerald-500" />
                    <span>ہر 2 گھنٹے بعد خودکار اپ ڈیٹ | آخری اپ ڈیٹ: <strong>{lastLeaderboardUpdated || "ابھی"}</strong></span>
                  </span>
                  <button
                    onClick={() => {
                      recalculateLeaderboard(true);
                      clickAudio?.();
                    }}
                    className="hover:text-emerald-600 flex items-center gap-1 font-bold cursor-pointer text-emerald-700 dark:text-emerald-400"
                    title="ابھی ڈیٹا ریفریش کریں"
                  >
                    <RefreshCw size={10} />
                    <span>ریفریش</span>
                  </button>
                </div>
              </div>

              {/* Feedback Pop-ups for Clap/Cheer */}
              <AnimatePresence>
                {showCheerCelebration && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="bg-amber-50 dark:bg-amber-950/20 border-b border-amber-200/50 dark:border-amber-900/30 text-amber-800 dark:text-amber-400 text-center py-1 text-[10px] font-urdu flex items-center justify-center gap-1"
                  >
                    <Sparkles size={11} className="text-amber-500 animate-spin" />
                    <span>آپ نے <strong>{showCheerCelebration}</strong> کو شاباش دی! 👏🎉</span>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Leaderboard Lists */}
              <div className="divide-y divide-neutral-100 dark:divide-neutral-800 max-h-[360px] overflow-y-auto">
                {(() => {
                  let renderedList = [...leaderboard];

                  // Filter by search query
                  const filteredList = renderedList.filter((student) => {
                    if (!leaderboardSearch) return true;
                    return student.name.toLowerCase().includes(leaderboardSearch.toLowerCase());
                  });

                  if (filteredList.length === 0) {
                    return (
                      <div className="py-10 px-4 text-center space-y-2 text-neutral-400 dark:text-neutral-500 font-urdu text-xs">
                        <Trophy size={28} className="mx-auto text-neutral-300 dark:text-neutral-700" />
                        <p className="font-bold text-neutral-700 dark:text-neutral-300">کوئی فرضی طالب علم یا رکارڈ موجود نہیں ہے۔</p>
                        <p className="text-[10.5px] text-neutral-500">
                          {leaderboardSearch ? "تلاش کردہ طالبِ علم کا کوئی رکارڈ نہیں ملا۔" : "ابھی تک کسی طالب علم نے امتحانات میں نمبر حاصل نہیں کیے۔ آپ کوئز میں حصہ لیں اور اپنا نام نمبر اول پر لائیں!"}
                        </p>
                      </div>
                    );
                  }

                  return filteredList.map((student) => {
                    let CrownIcon = null;
                    let animClass = '';
                    let rankColor = 'bg-neutral-300 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400';
                    let levelLabel = 'طالبِ علم';

                    if (student.rank === 1) {
                      CrownIcon = <Trophy size={14} className="text-amber-500 drop-shadow-md" />;
                      animClass = 'animate-bounce';
                      rankColor = 'bg-yellow-500 text-white shadow-md shadow-yellow-500/20';
                      levelLabel = 'ممتاز قاری';
                    } else if (student.rank === 2) {
                      CrownIcon = <Award size={14} className="text-slate-400" />;
                      animClass = 'animate-pulse';
                      rankColor = 'bg-slate-400 text-white';
                      levelLabel = 'شاہینِ نصاب';
                    } else if (student.rank === 3) {
                      CrownIcon = <Award size={14} className="text-amber-700" />;
                      animClass = 'opacity-80';
                      rankColor = 'bg-amber-700 text-white';
                      levelLabel = 'ذہین طالب';
                    }

                    const isCurrentUser = user?.isLoggedIn && student.name === user.name;
                    const hasCheered = cheeredStudents[student.name] || false;

                    return (
                      <motion.div
                        key={`${student.name}-${student.rank}`}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className={`flex items-center justify-between px-4 py-3 hover:bg-neutral-50/50 dark:hover:bg-neutral-800/40 transition-colors ${
                          isCurrentUser ? 'bg-emerald-500/10 dark:bg-emerald-500/15 border-y border-emerald-500/20' : student.rank <= 3 ? 'bg-amber-500/5 dark:bg-amber-500/5' : ''
                        }`}
                      >
                        {/* Profile Info */}
                        <div className="flex items-center gap-2.5">
                          {/* Rank badge */}
                          <span className={`text-[10px] font-extrabold h-5 w-5 rounded-full flex items-center justify-center shadow-inner ${rankColor}`}>
                            {student.rank}
                          </span>

                          {/* Avatar with potential crown */}
                          <div className="relative shrink-0">
                            <div className={`h-8 w-8 rounded-full ${
                              isCurrentUser ? 'bg-emerald-150 text-emerald-800 border-emerald-400' : 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-600/20'
                            } border flex flex-col items-center justify-center overflow-hidden`}>
                              <div className="text-[12px] pt-1">{student.avatar}</div>
                            </div>
                            {CrownIcon && (
                              <div className={`absolute -top-2.5 -right-2.5 ${animClass}`}>
                                {CrownIcon}
                              </div>
                            )}
                          </div>

                          {/* Name + Badge */}
                          <div className="flex flex-col text-right">
                            <span className="text-[11px] font-bold text-neutral-800 dark:text-neutral-100 font-urdu leading-none flex items-center gap-1">
                              {student.name}
                              {isCurrentUser && (
                                <span className="bg-emerald-600 text-white text-[8px] px-1 py-0.5 rounded font-bold uppercase shrink-0 font-mono scale-90">Me</span>
                              )}
                            </span>
                            <span className="text-[8px] text-neutral-450 dark:text-neutral-500 font-urdu mt-0.5">
                              {levelLabel}
                            </span>
                          </div>
                        </div>

                        {/* Interactive Cheering Trigger & Engagement Metrics */}
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-bold text-sky-700 dark:text-sky-300 bg-sky-50 dark:bg-sky-950/40 px-1.5 py-0.5 rounded-md border border-sky-200/50 dark:border-sky-800/40" title="مکمل شدہ اسباق">
                            {student.completedLessons || 0} اسباق
                          </span>
                          <span className="text-[10px] font-black text-emerald-800 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30 px-1.5 py-0.5 rounded-md border border-emerald-100 dark:border-emerald-800" title="امتحانی کوئز اسکور">
                            {student.points}%
                          </span>

                          {/* Clapping hand cheer */}
                          {!isCurrentUser && (
                            <button
                              onClick={() => {
                                chimeAudio();
                                setCheeredStudents(prev => ({ ...prev, [student.name]: true }));
                                setShowCheerCelebration(student.name);
                                setTimeout(() => setShowCheerCelebration(null), 2500);
                              }}
                              className={`p-1 rounded-lg transition-all cursor-pointer ${
                                hasCheered
                                  ? 'text-amber-500 bg-amber-50 dark:bg-amber-950/20 scale-110'
                                  : 'text-neutral-300 dark:text-neutral-700 hover:text-amber-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                              }`}
                              title="شاباش دیں (Cheer)"
                            >
                              <Flame size={12} className={hasCheered ? 'fill-current animate-bounce' : ''} />
                            </button>
                          )}
                        </div>
                      </motion.div>
                    );
                  });
                })()}
              </div>

              {/* Bottom Rank Summary for Guest */}
              {(!user?.isLoggedIn || user?.quizHistory?.length === 0) && (
                <div className="p-3 border-t border-neutral-150 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-center space-y-1.5">
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-urdu">
                    آپ فی الحال لیڈر بورڈ میں شامل نہیں ہیں۔
                  </p>
                  <p className="text-[9px] text-emerald-600 dark:text-emerald-400 font-bold font-urdu">
                    سائن ان کریں اور کوئی کوئز پاس کر کے اپنا نام درج کروائیں!
                  </p>
                </div>
              )}
            </div>
          </div>
          
          {/* Interactive Educational Games Panel */}
          <div className="mt-12 pt-10 border-t border-neutral-150 dark:border-neutral-800/80 space-y-6 text-right" dir="rtl">
            <div className="space-y-1.5">
              <span className="text-[10px] uppercase font-black bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
                Gamified Assessment
              </span>
              <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100 font-urdu leading-tight">
                🎮 تعلیمی اور تفریحی گیمز (Educational Games Zone)
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu">
                صرف ٹیسٹ ہی نہیں، آپ مختلف گیمز کھیل کر بھی اپنے علمی لیولز اور معلومات میں شاندار اضافہ کر سکتے ہیں۔
              </p>
            </div>

            <GamesSection hideHeader={true} />
          </div>
        </div>
      )}

      {/* 2. ACTIVE QUIZ PLAYTIME SCREEN */}
      {isPlaying && activeQuiz && (
        <div className="max-w-2xl mx-auto rounded-3xl border border-emerald-500/15 bg-white dark:bg-neutral-900 shadow-2xl p-6 md:p-8 relative">
          
          {/* Header Indicators */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-1.5 text-neutral-400 dark:text-neutral-500 text-xs">
              <HelpCircle size={15} />
              <span>
                {translations[language].question} {currentIdx + 1} / {activeQuiz.questions.length}
              </span>
            </div>

            {/* Countdown timer with on-the-fly toggle button */}
            <button
              id="gameplay-timer-btn"
              onClick={() => {
                clickAudio?.();
                setQuizTimerEnabled(!quizTimerEnabled);
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                quizTimerEnabled
                  ? timeLeft <= 5
                    ? 'bg-red-50 text-red-500 border-red-200 dark:bg-red-950/20 dark:text-red-400 dark:border-red-900/30 animate-pulse'
                    : 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30'
                  : 'bg-neutral-50 text-neutral-450 border-neutral-250 dark:bg-neutral-800/55 dark:text-neutral-400 dark:border-neutral-700/50'
              }`}
              title={quizTimerEnabled ? "ٹائمر بند کریں (Disable Timer)" : "ٹائمر شروع کریں (Enable Timer)"}
            >
              {quizTimerEnabled ? (
                <>
                  <Clock size={14} className={timeLeft <= 5 ? 'animate-spin' : ''} />
                  <span className="font-mono">{timeLeft} {translations[language].seconds}</span>
                </>
              ) : (
                <>
                  <Clock size={14} className="opacity-40" />
                  <span className="font-urdu text-[10.5px]">ٹائمر بند</span>
                </>
              )}
            </button>
          </div>

          {/* Progress bar and time countdown bar */}
          <div className="space-y-2 mb-6">
            <div className="h-1.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-emerald-600 to-amber-500 transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / activeQuiz.questions.length) * 100}%` }}
              />
            </div>
            
            {/* Visual Time Countdown Bar (Sense of Urgency) */}
            {quizTimerEnabled && selectedAnswerIdx === null && (
              <div className="h-1 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: "100%" }}
                  animate={{ width: `${(timeLeft / 20) * 100}%` }}
                  transition={{ duration: 1, ease: "linear" }}
                  className={`h-full ${
                    timeLeft <= 5 
                      ? "bg-gradient-to-r from-red-500 to-orange-500" 
                      : "bg-gradient-to-r from-amber-400 to-emerald-500"
                  }`}
                />
              </div>
            )}
          </div>

          {/* Question Text */}
          <h3 className="text-lg md:text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-150 leading-relaxed mb-6">
            {activeQuiz.questions[currentIdx].text[language]}
          </h3>

          {/* 4 Multi options choices */}
          <div className="grid grid-cols-1 gap-3">
            {activeQuiz.questions[currentIdx].options.map((option, idx) => {
              const isSelected = selectedAnswerIdx === idx;
              const isCorrectOpt = idx === activeQuiz.questions[currentIdx].correctIndex;
              const isWrongOpt = isSelected && !isCorrectOpt;

              let buttonStyle = 'border-neutral-150 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-820 text-neutral-800 dark:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800/60 hover:border-emerald-650';
              if (selectedAnswerIdx !== null) {
                if (isCorrectOpt) {
                  buttonStyle = 'border-green-500 bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-300 font-bold';
                } else if (isWrongOpt) {
                  buttonStyle = 'border-red-500 bg-red-50 text-red-750 dark:bg-red-950/30 dark:text-red-300 font-bold';
                } else {
                  buttonStyle = 'border-neutral-100 dark:border-neutral-800 opacity-50 bg-neutral-50 dark:bg-neutral-850 text-neutral-400 dark:text-neutral-500';
                }
              }

              return (
                <button
                  key={idx}
                  id={`quiz-option-${idx}`}
                  disabled={selectedAnswerIdx !== null}
                  onClick={() => handleAnswerSelection(idx)}
                  className={`w-full text-right p-4 rounded-2xl border text-sm font-urdu leading-normal cursor-pointer transition-all ${buttonStyle}`}
                >
                  <div className="flex items-center justify-between">
                    <span>{option[language]}</span>
                    {selectedAnswerIdx !== null && isCorrectOpt && <CheckCircle2 size={16} className="text-green-600 shrink-0" />}
                    {selectedAnswerIdx !== null && isWrongOpt && <AlertTriangle size={16} className="text-red-605 shrink-0" />}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Next / Submit question actions */}
          {selectedAnswerIdx !== null && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex justify-end"
            >
              <button
                id="quiz-next-action"
                onClick={() => handleNextQuestion(false)}
                className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 shadow-md hover:bg-emerald-700 transition-all font-urdu cursor-pointer"
              >
                {currentIdx + 1 < activeQuiz.questions.length ? 'اگلا سوال (Next Question)' : 'نتیجہ دیکھیں (Submit)'}
              </button>
            </motion.div>
          )}
        </div>
      )}

      {/* 3. COMPLETED SCORE CARD REPORT */}
      {isCompleted && activeQuiz && (
        <div className="relative w-full">
          {Math.round((score / activeQuiz.questions.length) * 100) >= 50 && <Confetti />}
          <div className="max-w-md mx-auto rounded-3xl border border-emerald-500/15 bg-white dark:bg-neutral-900 p-6 md:p-8 shadow-2xl text-center space-y-6">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-tr from-emerald-500 to-amber-500 text-white shadow-lg mx-auto">
              <Award size={32} />
            </div>

            <div>
              <h3 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100">
                {translations[language].quiz_results}
              </h3>
              <p className="text-xs text-neutral-400 mt-1 uppercase">
                {activeQuiz.title[language]}
              </p>
            </div>

            {/* Circular Percentage Graph */}
            <div className="relative h-28 w-28 mx-auto flex items-center justify-center rounded-full border-4 border-emerald-100 dark:border-neutral-800">
              <div>
                <p className="text-2xl font-black text-emerald-700 dark:text-emerald-400">
                  {Math.round((score / activeQuiz.questions.length) * 100)}%
                </p>
                <p className="text-[10px] text-neutral-500 uppercase font-bold">حاصل کردہ مارکس</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 rounded-2xl bg-green-50/50 dark:bg-green-950/10 border border-green-500/10 text-center">
                <p className="text-xs font-bold text-green-700 dark:text-green-400">{translations[language].correct_answers}</p>
                <p className="text-lg font-black text-green-700">{correctCount}</p>
              </div>
              <div className="p-3 rounded-2xl bg-red-50/50 dark:bg-red-950/10 border border-red-500/10 text-center">
                <p className="text-xs font-bold text-red-650 dark:text-red-400">{translations[language].wrong_answers}</p>
                <p className="text-lg font-black text-red-600">{wrongCount}</p>
              </div>
            </div>

            <p className="text-xs text-neutral-500 font-urdu leading-relaxed px-2">
              {translations[language].quiz_completed}
            </p>

            <footer className="grid grid-cols-2 gap-2.5 pt-2">
              <button
                id="quiz-retry-btn"
                onClick={() => handleStartQuiz(activeQuiz.id)}
                className="flex items-center justify-center gap-1 py-2.5 rounded-xl text-xs font-bold border border-emerald-500/20 text-emerald-800 dark:text-emerald-400 hover:bg-emerald-500/5 transition-all font-urdu cursor-pointer"
              >
                <RefreshCw size={12} />
                {translations[language].restart_quiz}
              </button>
              <button
                id="quiz-home-btn"
                onClick={() => {
                  setSelectedQuizId(null);
                  setIsCompleted(false);
                }}
                className="py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:bg-emerald-700 shadow-md transition-all font-urdu text-center cursor-pointer"
              >
                کوئز ہب پر واپس
              </button>
            </footer>
          </div>
        </div>
      )}
    </div>
  );
};
