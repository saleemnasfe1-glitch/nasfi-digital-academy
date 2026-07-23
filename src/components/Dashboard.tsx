import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { Award, Star, History, Bookmark, LogIn, Trophy, Clock, CheckCircle2, UserCheck, Compass, BookOpen, GraduationCap, Download, Users, FileText, Sparkles, XCircle, Heart, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { UserProfile } from './UserProfile';

export const Dashboard: React.FC = () => {
  const { language, user, lessons, quizzes, setActiveTab, removeBookmark, quranicWords, tajweedSamples, quranicSentences, leaderboard, lastLeaderboardUpdated, books, videos, apps, purchaseRequests, awardTokens } = useApp();
  const [dashboardAdActive, setDashboardAdActive] = React.useState(false);
  const [dashboardAdCountdown, setDashboardAdCountdown] = React.useState(4);

  // Simulated Dashboard Ad timer to award +30 tokens
  React.useEffect(() => {
    let timer: any;
    if (dashboardAdActive) {
      timer = setInterval(() => {
        setDashboardAdCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            awardTokens(30);
            setDashboardAdActive(false);
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [dashboardAdActive, awardTokens]);

  const triggerDashboardAd = () => {
    setDashboardAdActive(true);
    setDashboardAdCountdown(4);
  };

  // Filter purchase requests for current logged-in user
  const userRequests = (purchaseRequests || []).filter(
    (req) => req.userId === (user?.email || 'guest')
  );

  const approvedRequests = userRequests.filter((req) => req.status === 'approved');
  const pendingOrRejectedRequests = userRequests.filter((req) => req.status !== 'approved');

  const safeBookmarks = user.bookmarks || [];
  const safeQuizHistory = user.quizHistory || [];

  const bookmarkedLessons = lessons.filter((lesson) => safeBookmarks.includes(lesson.id));
  const bookmarkedWords = quranicWords.filter((word) => safeBookmarks.includes(`word-${word.id}`));
  const bookmarkedTajweed = tajweedSamples.filter((sample) => safeBookmarks.includes(`tajweed-${sample.id}`));
  const bookmarkedSentences = quranicSentences.filter((sentence) => safeBookmarks.includes(`sentence-${sentence.id}`));
  const bookmarkedBooks = books.filter((book) => safeBookmarks.includes(book.id));
  const bookmarkedVideos = videos.filter((vid) => safeBookmarks.includes(vid.id));

  const totalBookmarksCount = bookmarkedLessons.length + bookmarkedWords.length + bookmarkedTajweed.length + bookmarkedSentences.length + bookmarkedBooks.length + bookmarkedVideos.length;

  // Certificate trigger condition: at least 1 completed quiz with a score >= 75%
  const eligibleForCertificate = safeQuizHistory.some((history) => history.percentage >= 75);
  const bestQuiz = [...safeQuizHistory].sort((a, b) => b.score - a.score)[0];

  const handlePrintCertificate = () => {
    window.print();
  };

  if (!user.isLoggedIn) {
    return (
      <div className="rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-8 text-center max-w-lg mx-auto my-6 shadow-xl">
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 mx-auto mb-4">
          <LogIn size={32} />
        </div>
        <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100 font-urdu mb-2">
          {translations[language].student_dashboard}
        </h3>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed mb-6">
          {translations[language].login_required_quiz}
        </p>
        <button
          id="dashboard-login-btn"
          onClick={() => {
            // Trigger login modal by opening header trigger or focusing
            const trigger = document.getElementById('login-trigger');
            if (trigger) trigger.click();
          }}
          className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 shadow-md hover:bg-emerald-700 transition-all font-urdu cursor-pointer"
        >
          {translations[language].login}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      
      {/* Student Welcome Banner */}
      <div className="rounded-3xl border border-emerald-500/15 bg-gradient-to-r from-emerald-800 to-emerald-700 text-white p-6 md:p-8 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 h-44 w-44 rounded-full bg-white/5 blur-2xl -z-10" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <UserCheck size={20} className="text-amber-500" />
              <span className="text-xs font-bold bg-white/10 px-2 py-0.5 rounded-md uppercase tracking-wider">
                {user.role === 'admin' ? 'Super Admin' : 'Active Student'}
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold font-urdu flex flex-wrap items-center gap-2">
              <span>{translations[language].welcome_back} {user.name}!</span>
              {user.role === 'admin' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-400 text-neutral-950 border border-amber-300 shadow-xs font-urdu">
                  <ShieldCheck size={14} className="fill-amber-400 text-neutral-950" />
                  <span>تصدیق شدہ ایڈمن</span>
                </span>
              )}
            </h2>
            <p className="text-xs text-emerald-100 font-urdu">
              {translations[language].app_name} پر آپ کا سیکھنے کا سفر جاری ہے۔ اپنے اسکورز، سرٹیفکیٹ اور اکاؤنٹ پروفائل کا اسٹیٹس یہاں چیک کریں۔
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="text-right">
              <p className="text-[10px] text-emerald-200">حل شدہ ٹیسٹس (Quizzes Completed)</p>
              <p className="text-2xl font-black">{safeQuizHistory.length}</p>
            </div>
            <div className="h-10 w-0.5 bg-white/20" />
            <div className="text-right">
              <p className="text-[10px] text-emerald-200">محفوظ کردہ اسباق و کلمات</p>
              <p className="text-2xl font-black">{totalBookmarksCount}</p>
            </div>
          </div>
        </div>
      </div>

      {/* User Profile Component with Firestore Admin Badge & Admin Access Request Button */}
      <UserProfile />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column containing Premium Access & Quiz History */}
        <div className="lg:col-span-7 space-y-6">

          {/* MY STUDY PROGRESS CARD */}
          <div className="rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-4 text-right">
            <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-2">
              <GraduationCap className="text-emerald-600" size={20} />
              <h3 className="font-bold text-md text-neutral-800 dark:text-neutral-200 font-urdu leading-none">
                میرا تعلیمی سفر (My Study Progress)
              </h3>
            </div>

            {/* Progress Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Completed Lessons Card */}
              <div className="p-4 rounded-2xl bg-emerald-50/30 dark:bg-emerald-950/20 border border-emerald-500/10 text-right space-y-1">
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-bold font-urdu uppercase">مکمل شدہ اسباق</p>
                <div className="flex items-baseline justify-end gap-1 font-mono">
                  <span className="text-2xl font-black text-emerald-700 dark:text-emerald-400">{(user.completedLessons || []).length}</span>
                  <span className="text-xs text-neutral-400">/ {lessons.length}</span>
                </div>
                <p className="text-[10px] text-neutral-500 dark:text-neutral-450 font-urdu">مجموعی تعلیمی اسباق</p>
              </div>

              {/* Quizzes Passed Card */}
              <div className="p-4 rounded-2xl bg-amber-50/30 dark:bg-amber-955/10 border border-amber-500/10 text-right space-y-1">
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-bold font-urdu uppercase">پاس کردہ کوئز</p>
                <div className="flex items-baseline justify-end gap-1 font-mono">
                  <span className="text-2xl font-black text-amber-600 dark:text-amber-500">
                    {(user.quizHistory || []).filter(h => h.percentage >= 60).length}
                  </span>
                  <span className="text-xs text-neutral-400">/ {quizzes?.length || 5}</span>
                </div>
                <p className="text-[10px] text-neutral-500 dark:text-neutral-450 font-urdu">اسکور 60% یا زائد</p>
              </div>

              {/* Quranic Audio Listening Card */}
              <div className="p-4 rounded-2xl bg-blue-50/30 dark:bg-blue-955/15 border border-blue-500/10 text-right space-y-1">
                <p className="text-[10px] text-neutral-400 dark:text-neutral-500 font-bold font-urdu uppercase font-sans">قرآنی سماعت کا وقت</p>
                <div className="text-right">
                  <span className="text-md sm:text-base font-black text-blue-600 dark:text-blue-400 font-urdu block">
                    {(() => {
                      const sec = user.audioListeningTime || 0;
                      if (!sec) return "0 سیکنڈ";
                      const m = Math.floor(sec / 60);
                      const s = sec % 60;
                      if (m > 0) return `${m} منٹ ${s} سیکنڈ`;
                      return `${s} سیکنڈ`;
                    })()}
                  </span>
                </div>
                <p className="text-[10px] text-neutral-500 dark:text-neutral-450 font-urdu">قرآن آڈیو پلیئر</p>
              </div>
            </div>

            {/* Progress Bar & Milestone Section */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-urdu">
                <span className="text-neutral-500">تعلیمی منزل کا ہدف (Milestone)</span>
                <span className="font-bold text-emerald-600">
                  {(() => {
                    const lessonsWeight = (user.completedLessons || []).length;
                    const quizzesWeight = (user.quizHistory || []).filter(h => h.percentage >= 60).length * 2;
                    const audioWeight = Math.min(10, Math.floor((user.audioListeningTime || 0) / 30)); // 30s per unit, max 10
                    const numerator = lessonsWeight + quizzesWeight + audioWeight;
                    const denominator = Math.max(1, lessons.length + (quizzes?.length || 5) * 2 + 10);
                    return Math.min(100, Math.round((numerator / denominator) * 100));
                  })()}%
                </span>
              </div>
              <div className="h-2.5 w-full bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{
                    width: `${(() => {
                      const lessonsWeight = (user.completedLessons || []).length;
                      const quizzesWeight = (user.quizHistory || []).filter(h => h.percentage >= 60).length * 2;
                      const audioWeight = Math.min(10, Math.floor((user.audioListeningTime || 0) / 30));
                      const numerator = lessonsWeight + quizzesWeight + audioWeight;
                      const denominator = Math.max(1, lessons.length + (quizzes?.length || 5) * 2 + 10);
                      return Math.min(100, Math.round((numerator / denominator) * 100));
                    })()}%`
                  }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full"
                />
              </div>
              <p className="text-[10px] text-neutral-400 font-urdu text-right leading-relaxed">
                * نوٹ: آپ کا مجموعی تعلیمی گراف مکمل شدہ اسباق، پاس شدہ کوئزز اور آڈیو سماعت کی بنیاد پر تیار ہوتا ہے۔
              </p>
            </div>
          </div>

          {/* PREMIUM STATUS & REQUESTS CONTROL PANEL */}
          <div className="space-y-4 rounded-3xl border border-amber-500/10 bg-white dark:bg-neutral-900 p-5 shadow-sm">
            <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-2">
              <Sparkles className="text-amber-500 animate-pulse" size={18} />
              <h3 className="font-bold text-md text-neutral-800 dark:text-neutral-200 font-urdu leading-none">
                پریمیم ایکسس اور درخواستیں (Premium Status & Requests)
              </h3>
            </div>

            {userRequests.length === 0 ? (
              <div className="rounded-2xl border border-neutral-100 dark:border-neutral-800 p-4 bg-neutral-50/50 dark:bg-neutral-900/20 text-right space-y-3">
                <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed">
                  آپ نے ابھی تک کسی پریمیم کتاب یا ویڈیو لیکچر کے لیے درخواست نہیں بھیجی ہے۔ لائبریری یا ویڈیو لیکچرز میں کسی بھی پریمیم آئٹم پر کلک کر کے آپ خریداری کی درخواست جمع کروا سکتے ہیں۔
                </p>
                <div className="flex justify-end gap-2">
                  <button
                    onClick={() => setActiveTab('pdfs')}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 text-[10px] font-bold font-urdu transition-all cursor-pointer"
                  >
                    پریمیم کتب دیکھیں
                  </button>
                  <button
                    onClick={() => setActiveTab('videos')}
                    className="px-3.5 py-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 text-[10px] font-bold font-urdu transition-all cursor-pointer"
                  >
                    پریمیم ویڈیوز دیکھیں
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {/* 1. Unlocked Premium Items */}
                {approvedRequests.length > 0 && (
                  <div className="space-y-2 text-right">
                    <h4 className="text-[10px] font-extrabold text-emerald-700 dark:text-emerald-400 font-urdu uppercase tracking-wider">
                      ● آپ کی منظور شدہ پریمیم اشیاء (Unlocked Premium Items)
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {approvedRequests.map((req) => (
                        <div
                          key={req.id}
                          className="rounded-2xl border border-emerald-100 dark:border-emerald-950 bg-emerald-500/5 p-4 flex flex-col justify-between shadow-sm relative overflow-hidden text-right"
                        >
                          <div className="space-y-1">
                            <span className="text-[8px] uppercase font-extrabold bg-emerald-100 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 px-2 py-0.5 rounded-md inline-block">
                              {req.itemType === 'book' ? 'پریمیم کتاب' : req.itemType === 'video' ? 'پریمیم ویڈیو' : 'پریمیم فیچر'}
                            </span>
                            <h5 className="font-bold text-xs font-urdu text-neutral-800 dark:text-neutral-100 leading-snug line-clamp-2">
                              {req.itemTitle}
                            </h5>
                          </div>
                          
                          <button
                            onClick={() => {
                              if (req.itemType === 'book') setActiveTab('pdfs');
                              else if (req.itemType === 'video') setActiveTab('videos');
                              else setActiveTab('apps');
                            }}
                            className="mt-3 w-full py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-[10px] font-bold text-white transition-all text-center font-urdu shadow-sm hover:shadow-md cursor-pointer flex items-center justify-center gap-1"
                          >
                            <span>کھولیں اور پڑھیں/دیکھیں</span>
                            <span>→</span>
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Pending or Rejected requests */}
                {pendingOrRejectedRequests.length > 0 && (
                  <div className="space-y-2 text-right">
                    <h4 className="text-[10px] font-extrabold text-neutral-500 dark:text-neutral-400 font-urdu uppercase tracking-wider">
                      ● درخواستوں کا اسٹیٹس (Pending/Rejected Requests)
                    </h4>
                    <div className="flex flex-col gap-2.5">
                      {pendingOrRejectedRequests.map((req) => (
                        <div
                          key={req.id}
                          className="rounded-xl border border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/40 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-right"
                        >
                          <div className="space-y-1 text-right">
                            <h5 className="font-bold text-xs font-urdu text-neutral-800 dark:text-neutral-100 line-clamp-1">
                              {req.itemTitle}
                            </h5>
                            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[9.5px] text-neutral-500 justify-end sm:justify-start">
                              <span>طریقہ: {req.paymentMethod === 'easypaisa' ? 'ایزی پیسہ' : 'جاز کیش'}</span>
                              <span>رقم: Rs. {req.amount}</span>
                              <span className="font-mono">ID: {req.transactionId}</span>
                              <span>تاریخ: {req.createdAt?.slice(0, 10) || req.createdAt}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 self-end sm:self-center">
                            {req.status === 'pending' ? (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-955/20 border border-amber-200 text-amber-700 text-[10px] font-bold font-urdu">
                                <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-pulse" />
                                زیرِ غور (Pending)
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-red-50 dark:bg-red-955/25 border border-red-200 text-red-600 text-[10px] font-bold font-urdu">
                                <XCircle size={10} />
                                مسترد شدہ (Rejected)
                              </span>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* GAME CARKARDAGI & QUIZ HISTORY CARD */}
          <div className="rounded-3xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 shadow-sm space-y-6 text-right">
            
            {/* Header */}
            <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-2.5 justify-between" dir="rtl">
              <div className="flex items-center gap-2">
                <History className="text-emerald-700" size={20} />
                <h3 className="font-black text-md text-neutral-800 dark:text-neutral-200 font-urdu leading-none">
                  گیم کارکردگی اور ٹیسٹ ہسٹری (Game Stats & History)
                </h3>
              </div>
              <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-xs font-black text-amber-700 dark:text-amber-400 font-urdu">
                <span>🪙 {user.tokens ?? 150} دستیاب ٹوکنز</span>
              </div>
            </div>

            {/* Dashboard Tokens & Ad Refill Widget */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/5 via-yellow-500/5 to-transparent border border-amber-500/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-right" dir="rtl">
              <div className="space-y-1">
                <h4 className="font-extrabold text-xs text-neutral-800 dark:text-neutral-100 font-urdu">🪙 مددگار سکے اور گیم ٹوکنز (Coins Panel)</h4>
                <p className="text-[10px] text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed">
                  مشکل سوالات کے دوران مدد لینے کے لیے ٹوکن استعمال کریں۔ اگر ٹوکن ختم ہو جائیں تو دائیں بٹن دبا کر مفت اشتہار دیکھیں اور فوری <strong>+30 ٹوکنز</strong> بالکل مفت حاصل کریں!
                </p>
                <div className="flex flex-wrap gap-3 text-[10px] font-bold text-neutral-400 font-urdu pt-1">
                  <span>کل خرچ شدہ ٹوکنز: <strong className="text-rose-500">{user.gameTokenUsage ?? 0} سکے</strong></span>
                </div>
              </div>

              <button
                disabled={dashboardAdActive}
                onClick={triggerDashboardAd}
                className="shrink-0 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:opacity-95 text-white font-black text-xs font-urdu shadow-sm transition-all animate-bounce cursor-pointer disabled:opacity-50 flex items-center gap-1.5"
              >
                {dashboardAdActive ? (
                  <span>لوڈ ہو رہا ہے... {dashboardAdCountdown}s</span>
                ) : (
                  <span>📺 اشتہار دیکھیں (+30 سکے)</span>
                )}
              </button>
            </div>

            {/* Simulated Dashboard Ad overlay */}
            <AnimatePresence>
              {dashboardAdActive && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
                  <div className="w-full max-w-sm bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800 rounded-3xl p-6 shadow-2xl text-center space-y-5">
                    <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[9px] font-black uppercase tracking-wider animate-pulse">
                      SPONSORED ACADEMY PROMO
                    </span>
                    <h4 className="text-sm font-black text-neutral-800 dark:text-white font-urdu">
                      آسان تجوید القوانیین موبائل سافٹ ویئر
                    </h4>
                    <p className="text-xs text-neutral-550 dark:text-neutral-400 font-urdu leading-relaxed italic">
                      "قاری محمد سلیم نسفی صاحب کی مرتب کردہ مایہ ناز تجوید ایپ، جس میں مخارج تصویری خاکوں سے سیکھیں۔ اب پلے سٹور سے مفت حاصل کریں!"
                    </p>
                    <div className="space-y-2">
                      <div className="h-1.5 w-32 bg-neutral-100 dark:bg-neutral-950 rounded-full mx-auto overflow-hidden">
                        <motion.div 
                          className="h-full bg-amber-500"
                          initial={{ width: 0 }}
                          animate={{ width: "100%" }}
                          transition={{ duration: 4, ease: "linear" }}
                        />
                      </div>
                      <p className="text-lg font-mono font-black text-amber-500">
                        {dashboardAdCountdown}s
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </AnimatePresence>

            {/* Game Levels Completed Visual Roadmap Timeline */}
            <div className="space-y-4 border-t border-neutral-100 dark:border-neutral-850 pt-4 text-right" dir="rtl">
              <h4 className="font-extrabold text-xs text-neutral-800 dark:text-neutral-200 font-urdu flex items-center gap-1.5">
                🏆 کھیلے گئے لیولز روڈ میپ (Game Levels Completed Timeline)
              </h4>

              {/* Quran game timeline */}
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <span className="text-neutral-550 font-urdu">📖 قرآن فہم لیولز کارکردگی:</span>
                  <span className="text-emerald-600 font-mono font-black">{(user.gameLevelsCompleted?.quran || []).length} / 10 مکمل</span>
                </div>
                
                {/* 10 dots timeline */}
                <div className="flex items-center justify-between gap-1 pt-1">
                  {Array.from({ length: 10 }).map((_, idx) => {
                    const lNum = idx + 1;
                    const isCompleted = (user.gameLevelsCompleted?.quran || []).includes(lNum);
                    const isUnlocked = lNum === 1 || (user.gameLevelsCompleted?.quran || []).includes(lNum - 1);
                    
                    return (
                      <div 
                        key={lNum}
                        className={`flex-1 h-7 rounded-lg flex flex-col items-center justify-center text-[9px] font-black font-mono transition-all ${
                          isCompleted 
                            ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-500/20' 
                            : isUnlocked 
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-300/30' 
                            : 'bg-neutral-100 text-neutral-400 dark:bg-neutral-900'
                        }`}
                        title={`لیول ${lNum}: ${isCompleted ? 'مکمل شدہ' : isUnlocked ? 'غیر مقفل' : 'لاک'}`}
                      >
                        <span>{lNum}</span>
                        <span className="text-[7px]">
                          {isCompleted ? "🏆" : isUnlocked ? "▶" : "🔒"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Tajweed game timeline */}
              <div className="space-y-2.5 p-3.5 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-850">
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <span className="text-neutral-550 font-urdu">⭐ تجوید القواعد لیولز کارکردگی:</span>
                  <span className="text-blue-600 font-mono font-black">{(user.gameLevelsCompleted?.tajweed || []).length} / 10 مکمل</span>
                </div>
                
                {/* 10 dots timeline */}
                <div className="flex items-center justify-between gap-1 pt-1">
                  {Array.from({ length: 10 }).map((_, idx) => {
                    const lNum = idx + 1;
                    const isCompleted = (user.gameLevelsCompleted?.tajweed || []).includes(lNum);
                    const isUnlocked = lNum === 1 || (user.gameLevelsCompleted?.tajweed || []).includes(lNum - 1);
                    
                    return (
                      <div 
                        key={lNum}
                        className={`flex-1 h-7 rounded-lg flex flex-col items-center justify-center text-[9px] font-black font-mono transition-all ${
                          isCompleted 
                            ? 'bg-blue-500 text-white shadow-sm shadow-blue-500/20' 
                            : isUnlocked 
                            ? 'bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400 border border-amber-300/30' 
                            : 'bg-neutral-100 text-neutral-400 dark:bg-neutral-900'
                        }`}
                        title={`لیول ${lNum}: ${isCompleted ? 'مکمل شدہ' : isUnlocked ? 'غیر مقفل' : 'لاک'}`}
                      >
                        <span>{lNum}</span>
                        <span className="text-[7px]">
                          {isCompleted ? "🏆" : isUnlocked ? "▶" : "🔒"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Traditional Quiz / Game Level Quiz History List */}
            <div className="space-y-3.5 border-t border-neutral-100 dark:border-neutral-850 pt-4" dir="rtl">
              <h4 className="font-extrabold text-xs text-neutral-800 dark:text-neutral-200 font-urdu flex items-center gap-1.5">
                📝 کوئز اور امتحانات کا تاریخی ریکارڈ (Quiz History Log)
              </h4>

              {safeQuizHistory.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-neutral-200 dark:border-neutral-800 p-6 text-center text-neutral-400">
                  <p className="text-xs font-urdu">{translations[language].no_history}</p>
                </div>
              ) : (
                <div className="flex flex-col gap-3 max-h-80 overflow-y-auto pr-1">
                  {safeQuizHistory.map((history, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-neutral-100 dark:border-neutral-800 bg-neutral-50/50 dark:bg-neutral-900/30 p-4 flex items-center justify-between hover:border-emerald-500/10 transition-all shadow-sm"
                    >
                      <div className="space-y-1 text-right">
                        <p className="font-bold text-xs text-neutral-800 dark:text-neutral-200">
                          {history.quizTitle || history.subject}
                        </p>
                        <p className="text-[10px] text-neutral-450 font-urdu">
                          حاصل کردہ اسکور: <span className="font-mono font-bold text-emerald-600">{history.score} / {history.totalQuestions}</span> درست جوابات
                        </p>
                      </div>
                      <div className="flex items-center gap-3.5">
                        <div className="text-right">
                          <p className={`text-sm font-black ${history.percentage >= 50 ? 'text-emerald-600' : 'text-red-500'}`}>
                            {history.percentage}%
                          </p>
                          <p className="text-[8px] text-neutral-400 font-mono">{history.date}</p>
                        </div>
                        <div className={`h-8 w-8 rounded-xl flex items-center justify-center ${history.percentage >= 50 ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' : 'bg-red-50 text-red-500'}`}>
                          {history.percentage >= 50 ? <CheckCircle2 size={14} /> : <Clock size={14} />}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

      {/* Right Column containing Certificate & Leaderboard */}
      <div className="lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-2">
            <Trophy className="text-amber-500" size={18} />
            <h3 className="font-bold text-md text-neutral-800 dark:text-neutral-200 font-urdu">
              تعلیمی سند (Digital Certificate)
            </h3>
          </div>

          <div className="mt-4 rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-5 shadow-lg space-y-4">
            
            {eligibleForCertificate ? (
              <>
                {/* Print Ready Certificate Frame */}
                <div id="printable-certificate-frame" className="border-4 border-double border-amber-500/40 p-4 rounded-2xl bg-amber-500/5 text-center relative font-serif class-print-full">
                  
                  {/* Decorative Borders */}
                  <div className="absolute top-1 left-1 border-t-2 border-l-2 border-amber-600 h-6 w-6" />
                  <div className="absolute top-1 right-1 border-t-2 border-r-2 border-amber-600 h-6 w-6" />
                  <div className="absolute bottom-1 left-1 border-b-2 border-l-2 border-amber-600 h-6 w-6" />
                  <div className="absolute bottom-1 right-1 border-b-2 border-r-2 border-amber-600 h-6 w-6" />

                  <span className="text-[12px] text-emerald-800 dark:text-emerald-500 font-bold font-urdu tracking-widest leading-none">
                    {translations[language].app_name}
                  </span>
                  
                  <h4 className="text-neutral-700 dark:text-neutral-200 text-xs font-bold my-1 tracking-wider uppercase font-serif">
                    Certificate of Achievement
                  </h4>
                  <p className="text-[9.5px] text-neutral-450 font-serif">This is proudly presented to</p>
                  
                  <p className="text-lg font-bold text-emerald-800 dark:text-emerald-400 font-urdu my-3 underline decoration-amber-500 decoration-double">
                    {user.name}
                  </p>

                  <p className="text-[10px] text-neutral-500 dark:text-neutral-300 leading-relaxed px-2 font-urdu">
                    انہوں نے نہایت ایمانداری کے ساتھ قرآن مجید و عربی گرامر کے آن لائن کوئزز کو حل کر کے کامیابی حاصل کی اور اکیڈمی کی شرائط کو تسلی بخش پورا کیا ہے۔
                  </p>

                  <div className="mt-4 flex items-center justify-between text-[8px] border-t border-amber-500/20 pt-1.5 px-4">
                    <div>
                      <p className="font-bold text-neutral-600 dark:text-neutral-400">سند نمبر: NDA-{Date.now().toString().slice(-5)}</p>
                    </div>
                    <div>
                      <p className="font-extrabold text-emerald-805 font-serif">Qari Saleem Nasfi</p>
                      <p className="text-neutral-450">نظامتِ امتحانات</p>
                    </div>
                  </div>
                </div>

                <button
                  id="print-certificate-action"
                  onClick={handlePrintCertificate}
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-amber-600 hover:bg-amber-600 shadow-md transition-all font-urdu text-center flex items-center justify-center gap-1.5"
                >
                  <Award size={14} />
                  پرنٹ سرٹیفکیٹ ڈاؤن لوڈ (Download E-Certificate)
                </button>
              </>
            ) : (
              <div className="text-center py-6 space-y-3">
                <div className="h-12 w-12 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center text-neutral-450 mx-auto">
                  <Award size={24} />
                </div>
                <h4 className="font-bold text-xs font-urdu text-neutral-700 dark:text-neutral-300">سند کے اصول (Certificate Guidelines)</h4>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed px-4">
                  سندِ کامیابی حاصل کرنے کے لیے آن لائن کوئز سیکشن میں جائیے اور کم از کم ایک کوئز میں <span className="font-bold text-emerald-600">75% فیصد یا اس سے زائد اسکور</span> حاصل کیجیے۔ سند خودکار طور پر یہاں جاری کر دی جائے گی۔
                </p>
                <button
                  id="quiz-goto-dashboard"
                  onClick={() => setActiveTab('quizzes')}
                  className="px-4 py-1.5 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 rounded-lg hover:bg-emerald-500/5 transition-all"
                >
                  ابھی ٹیسٹ شروع کریں
                </button>
              </div>
            )}
          </div>
          
          {/* EXPANDED GLOBAL LEADERBOARD WIDGET */}
          <div className="mt-6 rounded-3xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-lg space-y-0 text-right">
            <div className="bg-gradient-to-r from-emerald-800 to-emerald-700 px-5 py-4 flex items-center justify-between text-white" dir="rtl">
              <div className="flex items-center gap-2">
                <Trophy size={20} className="text-amber-400 animate-bounce" />
                <div>
                  <h3 className="font-black text-sm font-urdu leading-none">مجموعی عالمی لیڈر بورڈ (Global Leaderboard)</h3>
                  <p className="text-[9px] text-emerald-200 font-urdu mt-1">تمام طلبہ کی اصلی درجہ بندی (ہر 2 گھنٹے بعد خودکار تبدیل | آخری اپ ڈیٹ: {lastLeaderboardUpdated || "ابھی"})</p>
                </div>
              </div>
            </div>

            <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {/* Leaderboard Table Column Headers */}
              <div className="flex items-center justify-between px-4 py-2 bg-neutral-50 dark:bg-neutral-950/40 text-[9px] font-bold text-neutral-400 uppercase font-urdu" dir="rtl">
                <div className="flex items-center gap-1.5">
                  <span>درجہ</span>
                  <span className="mr-8">طالب علم کا نام</span>
                </div>
                <div className="flex gap-4">
                  <span>مکمل لیولز</span>
                  <span>ٹوکنز استعمال</span>
                </div>
              </div>

              {leaderboard.length > 0 ? (
                leaderboard.map((student) => {
                  let rankColor = 'bg-neutral-400';
                  let rankIcon = null;
                  if (student.rank === 1) { rankColor = 'bg-yellow-500'; rankIcon = "🥇"; }
                  else if (student.rank === 2) { rankColor = 'bg-slate-400'; rankIcon = "🥈"; }
                  else if (student.rank === 3) { rankColor = 'bg-amber-700'; rankIcon = "🥉"; }

                  const isCurrentUser = user.isLoggedIn && student.name === user.name;

                  return (
                    <div 
                      key={student.rank} 
                      className={`flex items-center justify-between px-4 py-3.5 transition-all duration-205 ${
                        isCurrentUser 
                          ? 'bg-emerald-500/5 border-r-4 border-r-emerald-500 font-extrabold' 
                          : 'hover:bg-neutral-50 dark:hover:bg-neutral-950/25'
                      }`}
                      dir="rtl"
                    >
                      <div className="flex items-center gap-3">
                        {rankIcon ? (
                          <span className="text-sm font-mono flex items-center justify-center w-5 h-5">{rankIcon}</span>
                        ) : (
                          <span className={`text-[9px] font-bold h-5 w-5 rounded-full flex items-center justify-center text-white shadow-sm ${rankColor}`}>
                            {student.rank}
                          </span>
                        )}
                        
                        <div className="h-8 w-8 rounded-full bg-emerald-50 dark:bg-emerald-950/20 flex items-center justify-center border border-emerald-600/20 shadow-inner">
                          <span className="text-[12px] pt-0.5">{student.avatar}</span>
                        </div>
                        
                        <div className="text-right">
                          <span className="text-xs font-bold text-neutral-700 dark:text-neutral-200 font-urdu block">
                            {student.name}
                          </span>
                          {isCurrentUser && (
                            <span className="text-[8px] bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 px-1.5 py-0.2 rounded font-urdu">آپ خود</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-right">
                        {/* Completed Levels count */}
                        <div className="text-center w-14">
                          <span className="text-xs font-black text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-100 dark:border-emerald-900/20">
                            ⭐ {student.completedLevels ?? 0}
                          </span>
                        </div>

                        {/* Token usage amount */}
                        <div className="text-center w-16">
                          <span className="text-xs font-black text-rose-500 dark:text-rose-400 bg-rose-500/5 px-2 py-0.5 rounded border border-rose-500/10">
                            🪙 {student.tokensUsed ?? 0}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="p-4 text-center text-neutral-400 text-xs font-urdu">
                  کوئی طلبہ موجود نہیں۔
                </div>
              )}
            </div>
          </div>
        </div>

      </div>

      {/* Departments Section */}
        <div className="max-w-6xl mx-auto space-y-4 text-right">
          <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2">
            <h3 className="font-bold text-md text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5 font-urdu">
              <Compass size={16} className="text-emerald-600" />
              اکیڈمی کے شعبہ جات (Academy Departments)
            </h3>
          </div>

          <div className="flex overflow-x-auto gap-4 pb-6 snap-x snap-mandatory scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
            {[
              { id: 'quran', title: 'قرآن مجید', subtitle: 'نورانی قاعدہ و ناظرہ', icon: BookOpen, color: 'emerald', bgClass: 'from-emerald-500/10 to-transparent hover:from-emerald-500/20', iconBg: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400', border: 'border-emerald-100 dark:border-emerald-900/30 hover:border-emerald-500/30' },
              { id: 'arabic', title: 'عربی زبان', subtitle: 'صرف اور نحو', icon: Award, color: 'amber', bgClass: 'from-amber-500/10 to-transparent hover:from-amber-500/20', iconBg: 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400', border: 'border-amber-100 dark:border-amber-900/30 hover:border-amber-500/30' },
              { id: 'videos', title: 'ویڈیو لیکچرز', subtitle: 'مفید تعلیمی ویڈیوز', icon: Clock, color: 'red', bgClass: 'from-red-500/10 to-transparent hover:from-red-500/20', iconBg: 'bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400', border: 'border-red-100 dark:border-red-900/30 hover:border-red-500/30' },
              { id: 'pdfs', title: 'لائبریری', subtitle: 'ڈیجیٹل کتب خانہ', icon: BookOpen, color: 'blue', bgClass: 'from-blue-500/10 to-transparent hover:from-blue-500/20', iconBg: 'bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400', border: 'border-blue-100 dark:border-blue-900/30 hover:border-blue-500/30' },
              { id: 'notes', title: 'تعلیمی نوٹس', subtitle: 'پی ڈی ایف نوٹس', icon: Download, color: 'fuchsia', bgClass: 'from-fuchsia-500/10 to-transparent hover:from-fuchsia-500/20', iconBg: 'bg-fuchsia-50 dark:bg-fuchsia-950/40 text-fuchsia-600 dark:text-fuchsia-400', border: 'border-fuchsia-100 dark:border-fuchsia-900/30 hover:border-fuchsia-500/30' },
              { id: 'quizzes', title: 'آن لائن ٹیسٹ', subtitle: 'اپنی قابلیت جانچیں', icon: GraduationCap, color: 'sky', bgClass: 'from-sky-500/10 to-transparent hover:from-sky-500/20', iconBg: 'bg-sky-50 dark:bg-sky-950/40 text-sky-600 dark:text-sky-400', border: 'border-sky-100 dark:border-sky-900/30 hover:border-sky-500/30' },
              { id: 'paper_generator', title: 'پیپر جنریٹر', subtitle: 'امتحانی پرچے بنائیں', icon: FileText, color: 'indigo', bgClass: 'from-indigo-500/10 to-transparent hover:from-indigo-500/20', iconBg: 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400', border: 'border-indigo-100 dark:border-indigo-900/30 hover:border-indigo-500/30' },
              { id: 'bayanat', title: 'جمعہ بیانات', subtitle: 'خطبات و تقاریر', icon: Users, color: 'teal', bgClass: 'from-teal-500/10 to-transparent hover:from-teal-500/20', iconBg: 'bg-teal-50 dark:bg-teal-950/40 text-teal-600 dark:text-teal-400', border: 'border-teal-100 dark:border-teal-900/30 hover:border-teal-500/30' },
              { id: 'dictionary_poetry', title: 'لغت اور اشعار', subtitle: 'ادبیات و فرہنگ', icon: BookOpen, color: 'rose', bgClass: 'from-rose-500/10 to-transparent hover:from-rose-500/20', iconBg: 'bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400', border: 'border-rose-100 dark:border-rose-900/30 hover:border-rose-500/30' },
              { id: 'book_writer', title: 'کتاب لکھیں', subtitle: 'آن لائن کمپوزنگ', icon: FileText, color: 'gray', bgClass: 'from-gray-500/10 to-transparent hover:from-gray-500/20', iconBg: 'bg-gray-100 dark:bg-gray-800/40 text-gray-700 dark:text-gray-300', border: 'border-gray-200 dark:border-gray-800/30 hover:border-gray-550/30' },
              { id: 'apps', title: 'اینڈرائیڈ ایپس', subtitle: 'ہماری مفید ایپس', icon: UserCheck, color: 'green', bgClass: 'from-emerald-500/10 to-transparent hover:from-emerald-500/20', iconBg: 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400', border: 'border-emerald-100 dark:border-emerald-900/30 hover:border-emerald-500/30' },
              { id: 'tools', title: 'تعلیمی ٹولز', subtitle: 'ایڈوانس فیچرز', icon: Compass, color: 'orange', bgClass: 'from-orange-500/10 to-transparent hover:from-orange-500/20', iconBg: 'bg-orange-50 dark:bg-orange-950/40 text-orange-600 dark:text-orange-400', border: 'border-orange-100 dark:border-orange-900/30 hover:border-orange-500/30' },
              { id: 'about', title: 'تعارفی صفحہ', subtitle: 'اکیڈمی کے بارے میں', icon: Users, color: 'slate', bgClass: 'from-slate-500/10 to-transparent hover:from-slate-500/20', iconBg: 'bg-slate-50 dark:bg-slate-950/40 text-slate-600 dark:text-slate-400', border: 'border-slate-100 dark:border-slate-900/30 hover:border-slate-500/30' },
            ].map((feature) => (
              <button
                key={feature.id}
                onClick={() => {
                  setActiveTab(feature.id as any);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`snap-center shrink-0 w-[260px] p-5 rounded-[2rem] border ${feature.border} bg-white dark:bg-neutral-900 group transition-all duration-300 cursor-pointer flex flex-col justify-between h-[180px] shadow-sm hover:shadow-xl relative overflow-hidden`}
              >
                {/* Background ambient light */}
                <div className={`absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br ${feature.bgClass} rounded-full blur-3xl transition-all`} />

                <div className={`w-14 h-14 rounded-2xl ${feature.iconBg} flex flex-col items-center justify-center group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-inner`}>
                  <feature.icon size={28} strokeWidth={1.5} />
                </div>
                <div className="text-right mt-auto space-y-1 z-10 w-full">
                  <h4 className="font-bold text-lg font-urdu text-neutral-800 dark:text-neutral-100 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {feature.title}
                  </h4>
                  <p className="text-xs text-neutral-550 dark:text-neutral-450 font-urdu">{feature.subtitle}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Saved Content Row */}
        <div className="max-w-6xl mx-auto space-y-4 text-right">

          <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-2 pt-4">
            <h3 className="font-bold text-md text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5 font-urdu">
              <Bookmark className="text-emerald-700" size={18} />
              محفوظ شدہ تعلیمی ذخیرہ (Saved Library Collection)
            </h3>
          </div>

          {totalBookmarksCount === 0 ? (
            <div className="rounded-2xl border border-neutral-100 dark:border-neutral-800 p-6 text-center text-neutral-400">
              <p className="text-xs font-urdu">{translations[language].no_bookmarks}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* 1. Academic Lessons */}
              {bookmarkedLessons.map((lesson) => (
                <div
                  key={lesson.id}
                  className="rounded-2xl border border-neutral-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 p-4 relative"
                >
                  <button
                    id={`bookmark-remove-${lesson.id}`}
                    onClick={() => removeBookmark(lesson.id)}
                    className="absolute top-2 left-2 p-1 rounded-full text-amber-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-all cursor-pointer"
                    title="ہٹائیں"
                  >
                    <Star fill="currentColor" size={12} />
                  </button>
                  <span className="text-[9px] uppercase font-bold text-emerald-700 px-1.5 py-0.5 bg-emerald-50 dark:bg-emerald-950/30 rounded-md">
                    {lesson.subject}
                  </span>
                  <h4 className="font-bold font-urdu text-xs text-neutral-800 dark:text-neutral-100 mt-2.5 leading-snug line-clamp-2">
                    {lesson.title[language]}
                  </h4>
                  <button
                    id={`bookmark-jump-${lesson.id}`}
                    onClick={() => setActiveTab(lesson.subject)}
                    className="mt-3.5 w-full py-1.5 rounded-lg bg-neutral-100 dark:bg-neutral-800 text-[10px] font-bold text-neutral-600 dark:text-neutral-300 hover:bg-emerald-600 hover:text-white transition-all text-center cursor-pointer"
                  >
                    {translations[language].explore_lessons}
                  </button>
                </div>
              ))}

              {/* 2. Bookmarked Words */}
              {bookmarkedWords.map((word) => (
                <div
                  key={`word-${word.id}`}
                  className="rounded-2xl border border-emerald-100 dark:border-neutral-850 bg-emerald-500/5 p-4 relative"
                >
                  <button
                    onClick={() => removeBookmark(`word-${word.id}`)}
                    className="absolute top-2 left-2 p-1 rounded-full text-amber-500 hover:bg-emerald-500/10 transition-all cursor-pointer"
                    title="ہٹائیں"
                  >
                    <Star fill="currentColor" size={12} />
                  </button>
                  <span className="text-[9px] uppercase font-bold text-emerald-800 px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/40 rounded-md">
                    قرآنی لفظ
                  </span>
                  <h4 className="font-bold font-arabic text-lg text-emerald-900 dark:text-emerald-300 mt-2">
                    {word.word}
                  </h4>
                  <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-1 font-urdu">
                    معنی: {word.translation[language]} | صیغہ: {word.seegah}
                  </p>
                  <button
                    onClick={() => setActiveTab('home')}
                    className="mt-3 w-full py-1 rounded-lg bg-emerald-600 text-[10px] font-bold text-white transition-all text-center cursor-pointer"
                  >
                    مرکزی صفحہ پر سبق دیکھیں
                  </button>
                </div>
              ))}

              {/* 3. Bookmarked Tajweed Samples */}
              {bookmarkedTajweed.map((sample) => (
                <div
                  key={`tajweed-${sample.id}`}
                  className="rounded-2xl border border-amber-100 dark:border-neutral-850 bg-amber-500/5 p-4 relative"
                >
                  <button
                    onClick={() => removeBookmark(`tajweed-${sample.id}`)}
                    className="absolute top-2 left-2 p-1 rounded-full text-amber-500 hover:bg-amber-500/10 transition-all cursor-pointer"
                    title="ہٹائیں"
                  >
                    <Star fill="currentColor" size={11} />
                  </button>
                  <span className="text-[9px] uppercase font-bold text-amber-800 px-1.5 py-0.5 bg-amber-100 dark:bg-amber-950/40 rounded-md">
                    تجوید قاعدہ
                  </span>
                  <h4 className="font-bold font-arabic text-lg text-amber-900 dark:text-amber-300 mt-2">
                    {sample.text}
                  </h4>
                  <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-1 font-urdu">
                    قانون: {sample.tajweedRule} | مخرج: {sample.pronunciationPoint}
                  </p>
                  <button
                    onClick={() => setActiveTab('home')}
                    className="mt-3 w-full py-1 rounded-lg bg-amber-600 text-[10px] font-bold text-white transition-all text-center cursor-pointer"
                  >
                    قانون دیکھیں
                  </button>
                </div>
              ))}

              {/* 4. Bookmarked Sentences */}
              {bookmarkedSentences.map((sentence) => (
                <div
                  key={`sentence-${sentence.id}`}
                  className="rounded-2xl border border-indigo-100 dark:border-neutral-850 bg-indigo-505/5 p-4 relative"
                >
                  <button
                    onClick={() => removeBookmark(`sentence-${sentence.id}`)}
                    className="absolute top-2 left-2 p-1 rounded-full text-amber-500 hover:bg-indigo-500/10 transition-all cursor-pointer"
                    title="ہٹائیں"
                  >
                    <Star fill="currentColor" size={11} />
                  </button>
                  <span className="text-[9px] uppercase font-bold text-indigo-700 px-1.5 py-0.5 bg-indigo-50 dark:bg-indigo-950/40 rounded-md">
                    ترکیبِ نحوی
                  </span>
                  <h4 className="font-bold font-arabic text-md text-indigo-900 dark:text-indigo-300 mt-2 leading-relaxed">
                    {sentence.sentence}
                  </h4>
                  <p className="text-[11px] text-neutral-600 dark:text-neutral-400 mt-1 font-urdu line-clamp-2">
                    خلاصہ: {sentence.finalCompositionUr}
                  </p>
                  <button
                    onClick={() => setActiveTab('home')}
                    className="mt-3 w-full py-1 rounded-lg bg-indigo-600 text-[10px] font-bold text-white transition-all text-center cursor-pointer"
                  >
                    مکمل ترکیب مطالعہ کریں
                  </button>
                </div>
              ))}

              {/* 5. Bookmarked PDF Books */}
              {bookmarkedBooks.map((book) => (
                <div
                  key={`book-${book.id}`}
                  className="rounded-2xl border border-rose-100 dark:border-rose-950 bg-rose-500/5 p-4 relative"
                >
                  <button
                    onClick={() => removeBookmark(book.id)}
                    className="absolute top-2 left-2 p-1 rounded-full text-rose-500 hover:bg-rose-500/10 transition-all cursor-pointer"
                    title="پسندیدہ سے ہٹائیں"
                  >
                    <Heart fill="currentColor" size={12} className="text-rose-500 animate-pulse" />
                  </button>
                  <span className="text-[9px] uppercase font-bold text-rose-700 dark:text-rose-400 px-1.5 py-0.5 bg-rose-50 dark:bg-rose-950/40 rounded-md">
                    پی ڈی ایف کتاب (Book)
                  </span>
                  <h4 className="font-bold font-urdu text-xs text-neutral-850 dark:text-neutral-150 mt-2.5 leading-relaxed">
                    {book.title[language]}
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-450 mt-1 font-urdu">
                    مصنف: {book.author}
                  </p>
                  <button
                    onClick={() => setActiveTab('pdfs')}
                    className="mt-3.5 w-full py-1.5 rounded-lg bg-rose-600 text-[10px] font-bold text-white transition-all text-center cursor-pointer shadow-sm"
                  >
                    کتاب پڑھیں (Read Book)
                  </button>
                </div>
              ))}

              {/* 6. Bookmarked Video Lectures */}
              {bookmarkedVideos.map((vid) => (
                <div
                  key={`video-${vid.id}`}
                  className="rounded-2xl border border-red-100 dark:border-red-950 bg-red-500/5 p-4 relative"
                >
                  <button
                    onClick={() => removeBookmark(vid.id)}
                    className="absolute top-2 left-2 p-1 rounded-full text-red-500 hover:bg-red-500/10 transition-all cursor-pointer"
                    title="پسندیدہ سے ہٹائیں"
                  >
                    <Heart fill="currentColor" size={12} className="text-red-500 animate-pulse" />
                  </button>
                  <span className="text-[9px] uppercase font-bold text-red-650 dark:text-red-400 px-1.5 py-0.5 bg-red-50 dark:bg-red-950/40 rounded-md">
                    ویڈیو لیکچر (Video)
                  </span>
                  <h4 className="font-bold font-urdu text-xs text-neutral-850 dark:text-neutral-150 mt-2.5 leading-relaxed">
                    {vid.title[language]}
                  </h4>
                  <p className="text-[10px] text-neutral-500 dark:text-neutral-450 mt-1 font-urdu">
                    دورانیہ: {vid.duration}
                  </p>
                  <button
                    onClick={() => setActiveTab('videos')}
                    className="mt-3.5 w-full py-1.5 rounded-lg bg-red-600 text-[10px] font-bold text-white transition-all text-center cursor-pointer shadow-sm"
                  >
                    ویڈیو لیکچر پلے کریں (Watch)
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

    </div>
  );
};
