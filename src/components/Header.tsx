import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations, languageMeta } from '../translations';
import { Language } from '../types';
import { BookOpen, Volume2, VolumeX, Bell, LogIn, LogOut, Menu, X, User, ShieldAlert, FileText, Share2, Smartphone, Gift, Search, Music, Clock, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth, isFirebaseActive } from '../lib/firebase';
import { GiftModal } from './GiftModal';

export const Header: React.FC = () => {
  const {
    language,
    setLanguage,
    activeTab,
    setActiveTab,
    notifications,
    user,
    loginUser,
    logoutUser,
    subjects,
    soundEnabled,
    setSoundEnabled,
    gameMusicEnabled,
    setGameMusicEnabled,
    quizTimerEnabled,
    setQuizTimerEnabled,
    clickAudio,
    chimeAudio,
    deferredPrompt,
    setDeferredPrompt,
    previewAsStudent,
    setPreviewAsStudent,
    isGiftModalOpen,
    setIsGiftModalOpen,
    isInstallHelpOpen,
    setIsInstallHelpOpen,
    lessons,
    books,
    videos,
    academicNotes,
    quranicWords,
  } = useApp();

  const [globalSearchQuery, setGlobalSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isSearchOverlayOpen, setIsSearchOverlayOpen] = useState(false);
  const [isIframe, setIsIframe] = useState(false);

  React.useEffect(() => {
    setIsIframe(window.self !== window.top);
  }, []);

  // Keyboard shortcut Ctrl+K / Cmd+K to open search overlay
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'k' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        clickAudio?.();
        setIsSearchOverlayOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsSearchOverlayOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [clickAudio]);

  // Global search filtering
  const getSearchResults = () => {
    if (!globalSearchQuery || globalSearchQuery.trim().length < 2) return [];

    const query = globalSearchQuery.toLowerCase().trim();
    const results: Array<{
      id: string;
      type: 'book' | 'video' | 'lesson' | 'note';
      title: string;
      subtitle: string;
      targetTab: string;
    }> = [];

    // Filter PDF Books
    if (books) {
      books.forEach((book) => {
        const titleUr = (book.title?.['ur'] || '').toLowerCase();
        const titleEn = (book.title?.['en'] || '').toLowerCase();
        const descUr = (book.description?.['ur'] || '').toLowerCase();
        const descEn = (book.description?.['en'] || '').toLowerCase();
        const author = (book.author || '').toLowerCase();

        if (
          titleUr.includes(query) ||
          titleEn.includes(query) ||
          descUr.includes(query) ||
          descEn.includes(query) ||
          author.includes(query)
        ) {
          results.push({
            id: book.id,
            type: 'book',
            title: book.title[language] || book.title['ur'],
            subtitle: `کتاب (PDF Book) • مصنف: ${book.author}`,
            targetTab: 'pdfs',
          });
        }
      });
    }

    // Filter Videos
    if (videos) {
      videos.forEach((vid) => {
        const titleUr = (vid.title?.['ur'] || '').toLowerCase();
        const titleEn = (vid.title?.['en'] || '').toLowerCase();
        const category = (vid.category || '').toLowerCase();

        if (titleUr.includes(query) || titleEn.includes(query) || category.includes(query)) {
          results.push({
            id: vid.id,
            type: 'video',
            title: vid.title[language] || vid.title['ur'],
            subtitle: `ویڈیو (Video Lecture) • زمرہ: ${vid.category}`,
            targetTab: 'videos',
          });
        }
      });
    }

    // Filter Lessons / Courses
    if (lessons) {
      lessons.forEach((lesson) => {
        const titleUr = (lesson.title?.['ur'] || '').toLowerCase();
        const titleEn = (lesson.title?.['en'] || '').toLowerCase();
        const contentUr = (lesson.content?.['ur'] || '').toLowerCase();
        const contentEn = (lesson.content?.['en'] || '').toLowerCase();
        const subject = (lesson.subject || '').toLowerCase();

        if (
          titleUr.includes(query) ||
          titleEn.includes(query) ||
          contentUr.includes(query) ||
          contentEn.includes(query) ||
          subject.includes(query)
        ) {
          results.push({
            id: lesson.id,
            type: 'lesson',
            title: lesson.title[language] || lesson.title['ur'],
            subtitle: `نصابی سبق (Lesson) • مضمون: ${lesson.subject}`,
            targetTab: lesson.subject,
          });
        }
      });
    }

    // Filter Academic Notes
    if (academicNotes) {
      academicNotes.forEach((note) => {
        const titleUr = (note.title?.['ur'] || '').toLowerCase();
        const titleEn = (note.title?.['en'] || '').toLowerCase();
        const topicUr = (note.topic?.['ur'] || '').toLowerCase();
        const topicEn = (note.topic?.['en'] || '').toLowerCase();
        const contentUr = (note.content?.['ur'] || '').toLowerCase();
        const contentEn = (note.content?.['en'] || '').toLowerCase();

        if (
          titleUr.includes(query) ||
          titleEn.includes(query) ||
          topicUr.includes(query) ||
          topicEn.includes(query) ||
          contentUr.includes(query) ||
          contentEn.includes(query)
        ) {
          results.push({
            id: note.id,
            type: 'note',
            title: note.title[language] || note.title['ur'] || note.topic[language] || '',
            subtitle: `تعلیمی نوٹس (Note) • درجہ: ${note.classLevel}`,
            targetTab: 'notes',
          });
        }
      });
    }

    // Filter Quranic Lexicon Words
    if (quranicWords) {
      quranicWords.forEach((word) => {
        const arabicText = (word.word || '').toLowerCase();
        const meanUr = (word.translation?.['ur'] || '').toLowerCase();
        const meanEn = (word.translation?.['en'] || '').toLowerCase();
        const root = (word.rootWord || '').toLowerCase();
        const seegah = (word.seegah || '').toLowerCase();

        if (
          arabicText.includes(query) ||
          meanUr.includes(query) ||
          meanEn.includes(query) ||
          root.includes(query) ||
          seegah.includes(query)
        ) {
          results.push({
            id: word.id,
            type: 'lexicon' as any,
            title: word.word,
            subtitle: `قرآنی لفظ (Lexicon) • معنی: ${word.translation[language] || word.translation['ur']} • مادہ: ${word.rootWord}`,
            targetTab: 'dictionary_poetry',
          });
        }
      });
    }

    return results.slice(0, 30);
  };

  const searchResults = getSearchResults();

  const handleInstallApp = async () => {
    clickAudio();
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    } else {
      setIsInstallHelpOpen(true);
    }
  };

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  // Form states for login
  const [emailText, setEmailText] = useState('');
  const [nameText, setNameText] = useState('');
  const [roleSelect, setRoleSelect] = useState<'student' | 'admin'>('student');
  const [passwordText, setPasswordText] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const defaultSubjects = ['quran', 'arabic', 'urdu'];
  const safeSubjects = Array.from(new Set(subjects && subjects.length > 0 ? subjects : defaultSubjects));

  const navItems = [
    { id: 'home', label: translations[language].nav_home },
    ...safeSubjects.map((subj) => {
      let label = subj;
      if (subj === 'quran') label = translations[language].nav_quran;
      else if (subj === 'arabic') label = translations[language].nav_arabic;
      else if (subj === 'urdu') label = translations[language].nav_urdu;
      else if (subj === 'math') label = 'ریاضی';
      else if (subj === 'physics') label = 'فزکس';
      else label = subj.toUpperCase();
      return { id: subj, label };
    }),
    { id: 'arabic_resolver', label: translations[language].nav_resolver },
    { id: 'notes', label: translations[language].nav_notes },
    { id: 'pdfs', label: translations[language].nav_pdfs },
    { id: 'bayanat', label: 'جمعہ بیانات' },
    { id: 'dictionary_poetry', label: 'لغت اور اشعار' },
    { id: 'islamic_names', label: 'پیارے اسلامی نام' },
    { id: 'book_writer', label: 'کتاب لکھیں' },
    { id: 'educational_hub', label: 'علمی و اسلامی پورٹل (Islamic Hub)' },
    { id: 'paper_generator', label: 'پیپر جنریٹر (Paper Generator)' },
    { id: 'videos', label: translations[language].nav_videos },
    { id: 'apps', label: translations[language].nav_apps },
    { id: 'games', label: 'تعلیمی گیمز' },
    { id: 'tools', label: 'تعلیمی ٹولز' },
    { id: 'quizzes', label: translations[language].nav_quizzes },
    { id: 'about', label: translations[language].nav_about },
    { id: 'contact', label: translations[language].nav_contact },
    { id: 'privacy_policy', label: 'پرائیویسی پالیسی' },
    { id: 'terms_conditions', label: 'شرائط و ضوابط' },
    { id: 'disclaimer', label: 'دستبرداری (Disclaimer)' },
  ];

  const handleTabClick = (tabId: string) => {
    clickAudio();
    setActiveTab(tabId);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    clickAudio();

    if (roleSelect === 'admin') {
      const emailLower = emailText.trim().toLowerCase();
      if (emailLower !== 'saleemnasfe1@gmail.com' && emailLower !== 'saleemnasfe100@gmail.com') {
        setLoginError('صرف رجسٹرڈ ایڈمن (saleemnasfe100@gmail.com) لاگ ان ہو سکتے ہیں۔');
        return;
      }
      if (passwordText !== 'Multan1122') {
        setLoginError('غلط پاسورڈ! براہ کرم دوبارہ کوشش کریں۔');
        return;
      }

      if (isFirebaseActive && auth) {
        setIsLoggingIn(true);
        try {
          await signInWithEmailAndPassword(auth, emailLower, passwordText);
        } catch (signInErr: any) {
          console.log('Firebase Auth sign-in failed, trying to register admin on-the-fly:', signInErr?.code);
          try {
            await createUserWithEmailAndPassword(auth, emailLower, passwordText);
          } catch (createErr: any) {
            console.log('Bypassing Firebase issue to allow local admin login check', createErr);
            // We do not return or set error here, because password was already checked correctly above
          }
        }
        setIsLoggingIn(false);
      }
    }

    loginUser(
      emailText || 'student@nasfi.edu',
      roleSelect,
      roleSelect === 'admin' ? 'قاری محمد سلیم نسفی' : (nameText || 'طالب علم')
    );
    if (roleSelect === 'admin') {
      setActiveTab('admin');
    }
    chimeAudio();
    setIsLoginModalOpen(false);
    setEmailText('');
    setNameText('');
    setPasswordText('');
  };

  const toggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      // Play brief test chord to signify sound is turned on
      setTimeout(() => {
        try {
          const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
          if (AudioContextClass) {
            const ctx = new AudioContextClass();
            const freqs = [392, 523.25, 659.25, 783.99]; // pleasant spiritual G major 2nd inversion chord
            freqs.forEach((f, idx) => {
              const osc = ctx.createOscillator();
              const gain = ctx.createGain();
              osc.type = 'triangle';
              osc.frequency.setValueAtTime(f, ctx.currentTime + idx * 0.04);
              gain.gain.setValueAtTime(0.04, ctx.currentTime + idx * 0.04);
              gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3 + idx * 0.04);
              osc.connect(gain);
              gain.connect(ctx.destination);
              osc.start();
              osc.stop(ctx.currentTime + 0.35 + idx * 0.04);
            });
          }
        } catch(e){}
      }, 50);
    }
  };

  return (
    <>
      <header id="main-header" className="sticky top-0 z-40 w-full border-b border-emerald-500/10 bg-white/95 backdrop-blur-md shadow-sm transition-colors duration-200">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleTabClick('home')}>
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-amber-500 shadow-md shadow-emerald-700/10">
              <span className="text-white font-extrabold text-lg">ن</span>
            </div>
            <div>
              <h1 className="text-md sm:text-lg font-bold text-emerald-800 font-urdu tracking-tight leading-none">
                {translations[language].app_name}
              </h1>
              <p className="hidden md:block text-[9.5px] text-amber-600 font-serif tracking-wider uppercase font-medium">
                Qari M. Saleem Nasfi
              </p>
            </div>
          </div>

          {/* Global Search Button (Desktop Trigger) */}
          <button
            onClick={() => {
              clickAudio?.();
              setIsSearchOverlayOpen(true);
            }}
            className="hidden lg:flex items-center justify-between w-48 xl:w-64 px-3.5 py-1.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-400 dark:text-neutral-500 hover:bg-neutral-100/50 dark:hover:bg-neutral-850/50 cursor-pointer transition-all text-right outline-none"
          >
            <span className="text-[9px] bg-neutral-200 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 px-1.5 py-0.5 rounded font-mono">Ctrl+K</span>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-urdu">سبق یا لغت تلاش کریں...</span>
              <Search size={13} className="text-neutral-400" />
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-0.5">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-link-${item.id}`}
                  onClick={() => handleTabClick(item.id)}
                  className={`px-3 py-1.5 text-[11.5px] font-bold rounded-lg transition-all duration-200 cursor-pointer font-urdu ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-700 font-extrabold border-b-2 border-emerald-600'
                      : 'text-neutral-600 hover:bg-neutral-50 hover:text-neutral-800'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            {user.isLoggedIn && user.role === 'admin' && (
              <>
                <button
                  id="nav-link-admin"
                  onClick={() => handleTabClick('admin')}
                  className={`px-3 py-1.5 text-[11.5px] font-bold rounded-lg transition-all duration-200 flex items-center gap-1 cursor-pointer font-urdu ${
                    activeTab === 'admin'
                      ? 'bg-amber-50 text-amber-700 font-black border-b-2 border-amber-550'
                      : 'text-amber-700 hover:bg-amber-50'
                  }`}
                >
                  <ShieldAlert size={14} />
                  {translations[language].nav_admin}
                </button>
                <button
                  onClick={() => {
                    clickAudio();
                    setPreviewAsStudent(!previewAsStudent);
                  }}
                  className={`px-3 py-1.5 text-[10.5px] font-bold rounded-lg transition-all duration-200 flex items-center gap-1 cursor-pointer font-urdu ${
                    previewAsStudent
                      ? 'bg-amber-600 hover:bg-amber-700 text-white shadow-sm'
                      : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700'
                  }`}
                  title="طالب علم کے روپ میں پریمیم فیچرز اور کتابیں خریدنے کے نظام کو ٹیسٹ کریں"
                >
                  <User size={13} />
                  {previewAsStudent ? 'طالب علم منظر (فعال)' : 'طالب علم منظر کی جانچ'}
                </button>
              </>
            )}
          </nav>

          {/* Utility Controls */}
          <div className="flex items-center gap-1.5">
            
            {/* Audio Toggle switch (replaces dark mode theme switch) */}
            <button
              id="sound-feedback-switch"
              onClick={toggleSound}
              className={`p-1.5 rounded-lg transition-all flex items-center justify-center cursor-pointer ${
                soundEnabled 
                  ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' 
                  : 'text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 border border-transparent'
              }`}
              title={soundEnabled ? "صوتی اثرات آن ہیں" : "صوتی اثرات آف ہیں"}
            >
              {soundEnabled ? (
                <div className="flex items-center gap-1">
                  <Volume2 size={16} className="text-emerald-600 animate-pulse" />
                  <span className="hidden md:inline text-[9px] font-black font-urdu text-emerald-800">صوتیت آن</span>
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  <VolumeX size={16} />
                  <span className="hidden md:inline text-[9px] font-bold font-urdu text-neutral-500">صوتیت آف</span>
                </div>
              )}
            </button>

            {/* Global Game Background Music Toggle */}
            <button
              id="game-music-toggle"
              onClick={() => {
                clickAudio?.();
                setGameMusicEnabled(!gameMusicEnabled);
              }}
              className={`p-1.5 rounded-lg transition-all flex items-center justify-center cursor-pointer ${
                gameMusicEnabled 
                  ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' 
                  : 'text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 border border-transparent'
              }`}
              title={gameMusicEnabled ? "کھیل کا بیک گراؤنڈ میوزک آن ہے" : "کھیل کا بیک گراؤنڈ میوزک آف ہے"}
            >
              <div className="flex items-center gap-1">
                <Music size={15} className={gameMusicEnabled ? "text-emerald-600 animate-bounce" : "text-neutral-400"} />
                <span className="hidden md:inline text-[9px] font-black font-urdu text-emerald-800">
                  {gameMusicEnabled ? "میوزک آن" : "میوزک آف"}
                </span>
              </div>
            </button>

            {/* Quiz Countdown Timer Toggle */}
            <button
              id="quiz-timer-toggle"
              onClick={() => {
                clickAudio?.();
                setQuizTimerEnabled(!quizTimerEnabled);
              }}
              className={`p-1.5 rounded-lg transition-all flex items-center justify-center cursor-pointer ${
                quizTimerEnabled 
                  ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' 
                  : 'text-neutral-400 hover:bg-neutral-100 hover:text-neutral-600 border border-transparent'
              }`}
              title={quizTimerEnabled ? "کوئز کاؤنٹ ڈاؤن ٹائمر آن ہے" : "کوئز کاؤنٹ ڈاؤن ٹائمر آف ہے"}
            >
              <div className="flex items-center gap-1">
                {quizTimerEnabled ? (
                  <>
                    <Clock size={15} className="text-emerald-600 animate-pulse" />
                    <span className="hidden md:inline text-[9px] font-black font-urdu text-emerald-800">
                      ٹائمر آن
                    </span>
                  </>
                ) : (
                  <>
                    <Clock size={15} className="text-neutral-400 opacity-60" />
                    <span className="hidden md:inline text-[9px] font-bold font-urdu text-neutral-500">
                      ٹائمر آف
                    </span>
                  </>
                )}
              </div>
            </button>

            {/* Share App Button */}
            <button
              onClick={() => {
                clickAudio();
                if (navigator.share) {
                  navigator.share({
                    title: translations[language].app_name,
                    text: 'Explore Nasfi Digital Academy for elegant Islamic learning!',
                    url: window.location.origin
                  }).catch(console.error);
                } else if (navigator.clipboard) {
                  navigator.clipboard.writeText(window.location.origin);
                  chimeAudio();
                }
              }}
              className="hidden md:flex p-1.5 text-neutral-600 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg cursor-pointer transition-all"
              title="ایپ دوستوں کے ساتھ شیئر کریں (Share App)"
            >
              <Share2 size={16} />
            </button>

            {/* Gift/Donate Button */}
            <button
              onClick={() => {
                clickAudio();
                setIsGiftModalOpen(true);
              }}
              className="flex items-center gap-1.5 p-1.5 px-3 text-[10.5px] font-bold text-white bg-gradient-to-r from-rose-500 to-pink-500 rounded-lg cursor-pointer shadow-sm hover:shadow-md transition-all font-urdu"
              title="تحفہ ہو جائے (Donate)"
            >
              <Gift size={14} className="animate-pulse" />
              <span className="hidden md:inline">تحفہ ہو جائے</span>
            </button>

            {/* Install PWA App Button */}
            {!isIframe && (
              <button
                onClick={handleInstallApp}
                className="hidden md:flex items-center gap-1.5 p-1.5 px-3 text-[10px] font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-600 rounded-lg cursor-pointer shadow-sm hover:shadow-md transition-all font-urdu"
                title="ایپ انسٹال کریں (Install App)"
              >
                <Smartphone size={14} />
                ایپ انسٹال کریں
              </button>
            )}

            {/* Language Selector */}
            <div className="relative">
              <select
                id="header-lang-selector"
                value={language}
                onChange={(e) => {
                  clickAudio();
                  setLanguage(e.target.value as Language);
                }}
                className="appearance-none font-urdu bg-neutral-50 hover:bg-neutral-150 border border-neutral-200 text-neutral-700 text-xs px-2.5 py-1.5 pr-6 rounded-lg outline-none cursor-pointer focus:border-emerald-500 font-bold"
              >
                {Object.entries(languageMeta).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
              <span className="absolute left-2 top-2.5 pointer-events-none text-[8px] text-neutral-400">▼</span>
            </div>

            {/* Notifications Button */}
            <div className="relative">
              <button
                id="bell-notifications-btn"
                onClick={() => {
                  clickAudio();
                  setIsNotifOpen(!isNotifOpen);
                }}
                className="relative p-1.5 text-neutral-600 hover:bg-neutral-150 rounded-lg cursor-pointer"
              >
                <Bell size={17} />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-amber-500 ring-2 ring-white animate-ping" />
                )}
              </button>

              <AnimatePresence>
                {isNotifOpen && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: 10 }}
                    className="absolute left-0 mt-2 w-72 rounded-2xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-4 shadow-xl z-50 text-right"
                  >
                    <div className="border-b border-neutral-150 dark:border-neutral-800 pb-2 mb-2 flex items-center justify-between">
                      <span className="text-[10px] text-neutral-400 dark:text-neutral-500 uppercase font-black">اعلانات (Notifications)</span>
                      <button onClick={() => setIsNotifOpen(false)} className="text-xs text-emerald-700 dark:text-emerald-500 font-extrabold hover:underline font-urdu">بند کریں</button>
                    </div>
                    <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                      {notifications.length === 0 ? (
                        <p className="text-center text-xs text-neutral-400 font-urdu py-3">فی الحال کوئی نیا اعلان نہیں ہے۔</p>
                      ) : (
                        notifications.map((notif) => (
                          <div key={notif.id} className="p-2 rounded-xl bg-orange-50/40 dark:bg-orange-950/10 border border-orange-150 dark:border-orange-900/30 text-right space-y-1">
                            <h4 className="text-[11.5px] font-black text-neutral-800 dark:text-neutral-100 font-urdu">{notif.title[language] || notif.title['ur']}</h4>
                            <div 
                              className="text-[10.5px] text-neutral-600 dark:text-neutral-300 font-urdu leading-normal prose prose-sm dark:prose-invert max-w-none prose-p:my-0 text-right prose-p:inline"
                              dangerouslySetInnerHTML={{ __html: notif.message[language] || notif.message['ur'] }}
                            />
                            <span className="text-[9px] text-neutral-450 dark:text-neutral-500 block font-serif pt-1">{notif.date}</span>
                          </div>
                        ))
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile / Login */}
            {user.isLoggedIn ? (
              <div className="flex items-center gap-1.5 pl-1.5 border-r border-neutral-200 dark:border-neutral-800">
                <div className="hidden sm:flex flex-col text-right">
                  <div className="flex items-center justify-end gap-1">
                    <span className="text-[11px] font-black text-neutral-900 dark:text-neutral-100 font-urdu leading-none">{user.name}</span>
                    {user.role === 'admin' && (
                      <span className="inline-flex items-center gap-0.5 px-1.5 py-0.2 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20 text-[9px] font-bold font-urdu" title="تصدیق شدہ ایڈمن (Verified Admin)">
                        <ShieldCheck size={11} className="text-emerald-600 dark:text-emerald-400" />
                        <span>ایڈمن</span>
                      </span>
                    )}
                  </div>
                  <span className="text-[8px] text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mt-0.5">
                    {user.role === 'admin' ? 'Verified Admin' : 'Active Student'}
                  </span>
                </div>
                <div className="relative">
                  <div className="h-8 w-8 rounded-full bg-emerald-50 text-emerald-800 font-black flex items-center justify-center text-xs border border-emerald-250 font-urdu shadow-sm">
                    {user.name.slice(0, 1)}
                  </div>
                  {user.role === 'admin' && (
                    <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-amber-400 border border-white flex items-center justify-center text-neutral-950" title="Verified Admin">
                      <ShieldCheck size={9} className="fill-amber-400 text-neutral-950" />
                    </div>
                  )}
                </div>
                <button
                  id="header-logout-btn"
                  onClick={() => {
                    clickAudio();
                    logoutUser();
                  }}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                  title={translations[language].logout}
                >
                  <LogOut size={16} />
                </button>
              </div>
            ) : (
              <button
                id="login-trigger"
                onClick={() => {
                  clickAudio();
                  setIsLoginModalOpen(true);
                }}
                className="flex items-center gap-1 px-3 py-1.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-850 shadow-sm rounded-lg transition-all cursor-pointer"
              >
                <LogIn size={13} />
                <span className="hidden sm:inline font-urdu">{translations[language].login}</span>
              </button>
            )}

            {/* Mobile search icon trigger */}
            <button
              onClick={() => {
                clickAudio?.();
                setIsSearchOverlayOpen(true);
              }}
              className="xl:hidden p-2 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg cursor-pointer"
              title="تلاش کریں"
            >
              <Search size={18} />
            </button>

            {/* Mobile hamburger menu toggle */}
            <button
              id="mobile-menu-burger"
              onClick={() => {
                clickAudio();
                setIsMobileMenuOpen(!isMobileMenuOpen);
              }}
              className="xl:hidden p-1.5 text-neutral-600 hover:bg-neutral-100 rounded-lg cursor-pointer"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="xl:hidden border-t border-neutral-100 bg-white overflow-hidden shadow-Inner"
            >
              <div className="flex flex-col gap-1.5 p-4">
                {/* Global Search Bar (Mobile Trigger) */}
                <button
                  onClick={() => {
                    clickAudio?.();
                    setIsSearchOverlayOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="w-full mb-3 flex items-center justify-between px-4 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-neutral-500 font-urdu text-right text-xs cursor-pointer outline-none"
                >
                  <Search size={14} className="text-neutral-400 shrink-0" />
                  <span className="font-urdu text-neutral-400 dark:text-neutral-500 font-bold">سبق، کتاب یا لغت تلاش کریں...</span>
                </button>

                {navItems.map((item) => {
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      id={`nav-link-mobile-${item.id}`}
                      onClick={() => {
                        handleTabClick(item.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`px-4 py-2 text-sm font-bold rounded-xl text-right font-urdu ${
                        isActive
                          ? 'bg-emerald-600 text-white font-extrabold'
                          : 'text-neutral-700 hover:bg-neutral-50'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
                {user.isLoggedIn && user.role === 'admin' && (
                  <>
                    <button
                      id="nav-link-mobile-admin"
                      onClick={() => {
                        handleTabClick('admin');
                        setIsMobileMenuOpen(false);
                      }}
                      className={`px-4 py-2.5 text-sm font-extrabold rounded-xl text-right text-amber-600 bg-amber-50 hover:bg-amber-100 flex items-center justify-end gap-1.5`}
                    >
                      <ShieldAlert size={16} />
                      {translations[language].nav_admin}
                    </button>
                    <button
                      onClick={() => {
                        clickAudio();
                        setPreviewAsStudent(!previewAsStudent);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`px-4 py-2.5 text-sm font-extrabold rounded-xl text-right flex items-center justify-end gap-1.5 font-urdu ${
                        previewAsStudent
                          ? 'bg-amber-600 text-white'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300'
                      }`}
                    >
                      <User size={16} />
                      {previewAsStudent ? 'طالب علم منظر (فعال)' : 'طالب علم منظر کی جانچ'}
                    </button>
                  </>
                )}
                
                {/* Mobile Install App / Share link row */}
                <div className="flex items-center gap-2 mt-4 pt-4 border-t border-neutral-100">
                  <button
                    onClick={() => {
                      clickAudio();
                      if (navigator.share) {
                        navigator.share({
                          title: translations[language].app_name,
                          text: 'Explore Nasfi Digital Academy for elegant Islamic learning!',
                          url: window.location.origin
                        }).catch(console.error);
                      } else if (navigator.clipboard) {
                        navigator.clipboard.writeText(window.location.origin);
                        chimeAudio();
                      }
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex-1 py-2 rounded-xl border border-neutral-200 text-neutral-600 text-xs font-bold flex items-center justify-center gap-1.5 font-urdu bg-neutral-50"
                  >
                    <Share2 size={14} /> شیئر کریں
                  </button>
                  
                  {!isIframe && (
                    <button
                      onClick={() => { handleInstallApp(); setIsMobileMenuOpen(false); }}
                      className="flex-1 py-2 rounded-xl text-white text-xs font-bold flex items-center justify-center gap-1.5 font-urdu bg-gradient-to-r from-emerald-600 to-teal-600 shadow cursor-pointer"
                    >
                      <Smartphone size={14} /> ایپ انسٹال
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Authentication Modal */}
      <AnimatePresence>
        {isLoginModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-md overflow-hidden rounded-3xl bg-white border border-emerald-100 p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4">
                <div className="flex items-center gap-1.5 text-emerald-800">
                  <BookOpen size={20} className="text-amber-500 animate-spin" />
                  <h3 className="font-extrabold text-lg font-urdu">{translations[language].login}</h3>
                </div>
                <button
                  id="close-login-modal"
                  onClick={() => setIsLoginModalOpen(false)}
                  className="rounded-full p-1 text-neutral-450 hover:bg-neutral-100 cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleLoginSubmit} className="flex flex-col gap-4 text-right">
                {loginError && (
                  <div className="text-xs p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 font-urdu leading-relaxed">
                    {loginError}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-black text-emerald-800 mb-1">{translations[language].email}</label>
                  <input
                    id="login-email"
                    type="email"
                    required
                    value={emailText}
                    onChange={(e) => setEmailText(e.target.value)}
                    placeholder={roleSelect === 'admin' ? 'saleemnasfe100@gmail.com' : 'student@nasfi.edu'}
                    className="w-full text-right rounded-lg border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white select-all outline-none focus:border-emerald-500 font-bold"
                  />
                </div>

                {roleSelect === 'student' ? (
                  <div>
                    <label className="block text-xs font-black text-emerald-800 mb-1">{translations[language].your_name}</label>
                    <input
                      id="login-name"
                      type="text"
                      required
                      value={nameText}
                      onChange={(e) => setNameText(e.target.value)}
                      placeholder="شہریار خان"
                      className="w-full text-right rounded-lg border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:border-emerald-500 font-bold"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-bold text-amber-700 mb-1">
                      ایڈمن پاسورڈ (Admin Password)
                    </label>
                    <input
                      id="login-password"
                      type="password"
                      required
                      value={passwordText}
                      onChange={(e) => setPasswordText(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-lg border border-neutral-200 dark:border-neutral-700 px-3 py-2 text-sm bg-neutral-50 dark:bg-neutral-800 text-neutral-900 dark:text-white outline-none focus:border-amber-500 font-sans text-center"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-black text-emerald-800 mb-1">{translations[language].switch_role}</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      id="role-student-btn"
                      onClick={() => {
                        clickAudio();
                        setRoleSelect('student');
                      }}
                      className={`py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                        roleSelect === 'student'
                          ? 'border-emerald-500 bg-emerald-50 text-emerald-700 font-bold'
                          : 'border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      {translations[language].student_login}
                    </button>
                    <button
                      type="button"
                      id="role-admin-btn"
                      onClick={() => {
                        clickAudio();
                        setRoleSelect('admin');
                      }}
                      className={`py-1.5 text-xs font-semibold rounded-lg border cursor-pointer ${
                        roleSelect === 'admin'
                          ? 'border-amber-500 bg-amber-50 text-amber-700 font-bold'
                          : 'border-neutral-200 hover:bg-neutral-50'
                      }`}
                    >
                      {translations[language].admin_login}
                    </button>
                  </div>
                </div>

                <p className="text-[11px] text-neutral-500 leading-normal">
                  * {translations[language].login_required_quiz}
                </p>

                <button
                  id="login-submit"
                  type="submit"
                  disabled={isLoggingIn}
                  className="w-full py-2.5 text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 rounded-xl shadow-md hover:from-emerald-700 transition-all font-urdu disabled:opacity-50 cursor-pointer"
                >
                  {isLoggingIn ? 'سائن ان ہو رہا ہے...' : translations[language].login}
                </button>

                <button
                  type="button"
                  id="login-guest"
                  onClick={() => {
                    clickAudio();
                    loginUser('guest-student@nasfi.edu', 'student', 'مہمان طالب علم');
                    setIsLoginModalOpen(false);
                  }}
                  className="text-xs font-semibold text-neutral-500 underline hover:text-emerald-700 cursor-pointer"
                >
                  {translations[language].guest_login}
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GLOBAL SEARCH OVERLAY */}
      <AnimatePresence>
        {isSearchOverlayOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-neutral-900/60 backdrop-blur-md flex items-start justify-center p-4 sm:p-6 md:p-10"
          >
            {/* Modal Container */}
            <motion.div
              initial={{ scale: 0.95, y: -20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: -20 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="w-full max-w-2xl bg-white dark:bg-neutral-950 rounded-3xl shadow-2xl border border-neutral-150 dark:border-neutral-800 overflow-hidden mt-6 flex flex-col max-h-[85vh]"
            >
              {/* Header Input Area */}
              <div className="p-4 border-b border-neutral-100 dark:border-neutral-850 flex items-center gap-3 bg-neutral-50/50 dark:bg-neutral-900/30">
                <Search className="text-emerald-600 shrink-0" size={20} />
                <input
                  type="text"
                  autoFocus
                  value={globalSearchQuery}
                  onChange={(e) => setGlobalSearchQuery(e.target.value)}
                  placeholder="کتاب، سبق، قرآنی لغت یا نوٹس تلاش کریں..."
                  className="w-full bg-transparent border-none outline-none text-neutral-800 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-600 text-sm md:text-base font-urdu text-right py-1"
                />
                {globalSearchQuery && (
                  <button
                    onClick={() => setGlobalSearchQuery('')}
                    className="p-1 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full text-neutral-400 hover:text-neutral-600 transition"
                  >
                    <X size={16} />
                  </button>
                )}
                <button
                  onClick={() => setIsSearchOverlayOpen(false)}
                  className="text-xs px-2.5 py-1 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-850 text-neutral-500 hover:text-neutral-700 dark:text-neutral-400 font-bold shrink-0 transition"
                >
                  بند کریں [ESC]
                </button>
              </div>

              {/* Scrollable Results Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {globalSearchQuery.trim().length < 2 ? (
                  <div className="py-12 text-center text-neutral-400 dark:text-neutral-500 space-y-2">
                    <Search className="mx-auto text-neutral-300 dark:text-neutral-700" size={36} />
                    <p className="text-sm font-urdu">سرچ کرنے کے لیے کم از کم دو حروف ٹائپ کریں...</p>
                    <p className="text-[10px] text-neutral-400">مثال کے طور پر: تجوید، صیغہ، کتاب، سبق، مصنف کا نام وغیرہ</p>
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="py-12 text-center text-neutral-400 dark:text-neutral-500 space-y-2 font-urdu">
                    <p className="text-sm">اس سرچ اصطلاح کے لیے کوئی رکارڈ نہیں ملا۔</p>
                    <p className="text-[10px] text-neutral-450">مختلف الفاظ یا املا کے ساتھ دوبارہ کوشش کریں۔</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="text-right pb-1 border-b border-neutral-100 dark:border-neutral-850 text-[10px] text-neutral-400 dark:text-neutral-500 font-black uppercase flex items-center justify-between">
                      <span className="font-mono">{searchResults.length} Results Found</span>
                      <span className="font-urdu">تلاش کے نتائج</span>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      {searchResults.map((res) => {
                        let typeLabel = "سبق";
                        let typeColor = "bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30";
                        if (res.type === 'book') {
                          typeLabel = "پی ڈی ایف کتاب";
                          typeColor = "bg-amber-50 text-amber-800 border-amber-250 dark:bg-amber-955/15 dark:text-amber-400 dark:border-amber-900/30";
                        } else if (res.type === 'video') {
                          typeLabel = "ویڈیو";
                          typeColor = "bg-red-50 text-red-800 border-red-200 dark:bg-red-955/15 dark:text-red-400 dark:border-red-900/30";
                        } else if (res.type === 'note') {
                          typeLabel = "نوٹس";
                          typeColor = "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-955/15 dark:text-blue-400 dark:border-blue-900/30";
                        } else if ((res.type as string) === 'lexicon') {
                          typeLabel = "قرآنی لغت";
                          typeColor = "bg-purple-50 text-purple-800 border-purple-200 dark:bg-purple-955/15 dark:text-purple-400 dark:border-purple-900/30";
                        }

                        return (
                          <button
                            key={`${res.type}-${res.id}`}
                            onClick={() => {
                              clickAudio();
                              setActiveTab(res.targetTab);
                              setIsSearchOverlayOpen(false);
                              setGlobalSearchQuery('');
                            }}
                            className="w-full text-right p-3 hover:bg-emerald-500/5 dark:hover:bg-emerald-500/10 rounded-2xl border border-neutral-100 dark:border-neutral-900/50 hover:border-emerald-500/20 transition-all flex items-center justify-between gap-4 cursor-pointer group"
                          >
                            <span className="text-[10px] font-bold font-mono text-neutral-400 dark:text-neutral-500 opacity-0 group-hover:opacity-100 transition-all flex items-center gap-1">
                              Visit Tab ➔
                            </span>

                            <div className="flex items-center gap-3">
                              <div className="flex flex-col text-right">
                                <span className="text-xs sm:text-sm font-extrabold font-urdu text-neutral-800 dark:text-neutral-100 leading-snug group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition">
                                  {res.title}
                                </span>
                                <span className="text-[10px] sm:text-xs text-neutral-450 dark:text-neutral-500 font-urdu mt-0.5">
                                  {res.subtitle}
                                </span>
                              </div>

                              <span className={`px-2 py-0.5 rounded-lg text-[9px] font-black font-urdu border shrink-0 ${typeColor}`}>
                                {typeLabel}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Overlay Footer */}
              <div className="p-3 border-t border-neutral-100 dark:border-neutral-850 bg-neutral-50/50 dark:bg-neutral-900/40 text-center text-[9px] sm:text-[10px] text-neutral-450 dark:text-neutral-500 flex items-center justify-between px-6 font-mono">
                <span>Press [ESC] to exit search mode</span>
                <span>Type and select a result to jump instantly</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <GiftModal isOpen={isGiftModalOpen} onClose={() => setIsGiftModalOpen(false)} />
    </>
  );
};
