import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { BookOpen, Star, Eye, Calendar, User, Search, Play, FileDown, GraduationCap, ChevronLeft, ChevronRight, Printer, Share2, Check, Smartphone, Compass, Layers, Sparkles, Gamepad2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import { QuranicLexicon } from './QuranicLexicon';
import { QuranicRoots } from './QuranicRoots';
import { QuranicSeegahs } from './QuranicSeegahs';
import { QuranicTaraqeeb } from './QuranicTaraqeeb';
import { ArabicTextResolver } from './ArabicTextResolver';
import { UrduRoots } from './UrduRoots';
import { GamesSection } from './GamesSection';

interface AcademySectionProps {
  subject: 'quran' | 'arabic' | 'urdu' | 'math' | 'physics';
}

export const AcademySection: React.FC<AcademySectionProps> = ({ subject }) => {
  const { language, lessons, user, addBookmark, removeBookmark, setActiveTab, activeTab, clickAudio, chimeAudio, toggleLessonCompleted } = useApp();

  const [searchText, setSearchText] = useState('');
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [readingLessonId, setReadingLessonId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const subjectLessons = lessons.filter((l) => l.subject === subject);

  // Derive unique subCategories for this subject (e.g., 'Nahw', 'Sarf', 'Tafseer')
  const subCategories = Array.from(new Set(subjectLessons.map((l) => l.category)));

  const filteredLessons = subjectLessons.filter((lesson) => {
    const matchesSearch =
      lesson.title[language].toLowerCase().includes(searchText.toLowerCase()) ||
      lesson.content[language].toLowerCase().includes(searchText.toLowerCase());

    const matchesCategory = selectedSubCategory ? lesson.category === selectedSubCategory : true;

    return matchesSearch && matchesCategory;
  });

  const toggleBookmark = (lessonId: string, event: React.MouseEvent) => {
    event.stopPropagation();
    clickAudio?.();
    if (user.bookmarks.includes(lessonId)) {
      removeBookmark(lessonId);
    } else {
      addBookmark(lessonId);
    }
  };

  const handlePrintLesson = (lesson: any) => {
    clickAudio?.();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${lesson.title[language] || lesson.title['ur']}</title>
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Noto+Nastaliq+Urdu:wght@400;700&display=swap');
              body {
                font-family: 'Amiri', 'Noto Nastaliq Urdu', serif;
                direction: rtl;
                text-align: right;
                padding: 40px;
                color: #1f2937;
                background-color: #fcfcfc;
              }
              .card {
                border: 6px double #059669;
                padding: 30px;
                border-radius: 16px;
                background: #fff;
                max-width: 650px;
                margin: 0 auto;
                box-shadow: 0 4px 12px rgba(0,0,0,0.05);
              }
              .badge {
                display: inline-block;
                background: #059669;
                color: white;
                padding: 4px 12px;
                border-radius: 6px;
                font-size: 11px;
                font-weight: bold;
              }
              .title {
                font-size: 24px;
                color: #047857;
                margin: 20px 0;
              }
              .content {
                font-size: 14px;
                line-height: 2;
                margin: 20px 0;
                white-space: pre-wrap;
              }
              .footer {
                margin-top: 30px;
                border-top: 1px solid #eee;
                padding-top: 15px;
                font-size: 11px;
                color: #666;
              }
              .site-link {
                margin-top: 8px;
                font-size: 10px;
                color: #059669;
                font-weight: bold;
              }
            </style>
          </head>
          <body>
            <div class="card">
              <span class="badge">سبق کی نوعیت: ${lesson.category}</span>
              <h1 class="title">${lesson.title[language]}</h1>
              <div class="content">
                ${lesson.content[language]}
              </div>
              <div class="footer">
                <p>مدرس و سرپرست: <strong>قاری محمد سلیم نسفی</strong></p>
                <p class="site-link">آن لائن اکیڈمی پورٹل: <strong>${window.location.origin}</strong></p>
              </div>
            </div>
            <script>
              window.onload = function() {
                window.print();
                setTimeout(() => { window.close(); }, 500);
              };
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  const handleShareLesson = (lesson: any) => {
    clickAudio?.();
    if (navigator.clipboard) {
      const siteUrl = window.location.origin;
      const shareText = `📚 *نسفی ڈیجیٹل اکیڈمی - علمی سبق* ✨\n\n📖 *عنوان:* ${lesson.title[language]}\n🔖 *شعبہ:* ${lesson.category}\n\n📲 مکمل سبق پڑھنے اور رجسٹریشن کے لیے لاگ ان کریں:\n🔗 ${siteUrl}`;
      navigator.clipboard.writeText(shareText).then(() => {
        setCopiedId(lesson.id);
        chimeAudio?.();
        setTimeout(() => setCopiedId(null), 2500);
      });
    }
  };

  const activeReadingLesson = lessons.find((l) => l.id === readingLessonId);

  // Render sub-components inside AcademySection if activeTab matches Quranic or Urdu sub-tabs
  const renderQuranicSubContent = () => {
    if (activeTab === 'quranic_lexicon') {
      return <QuranicLexicon />;
    }
    if (activeTab === 'quranic_roots') {
      return <QuranicRoots />;
    }
    if (activeTab === 'quranic_seegahs') {
      return <QuranicSeegahs />;
    }
    if (activeTab === 'quranic_taraqeeb') {
      return <QuranicTaraqeeb />;
    }
    if (activeTab === 'arabic_resolver') {
      return <ArabicTextResolver />;
    }
    if (activeTab === 'quran_games') {
      return <GamesSection hideHeader={true} />;
    }
    return null;
  };

  const renderUrduSubContent = () => {
    if (activeTab === 'urdu_roots') {
      return <UrduRoots />;
    }
    return null;
  };

  const quranicSubContent = subject === 'quran' ? renderQuranicSubContent() : null;
  const urduSubContent = subject === 'urdu' ? renderUrduSubContent() : null;
  const activeSubView = quranicSubContent || urduSubContent;

  const renderSubTabsHeader = () => {
    const getTabColorClasses = (tabId: string, isActive: boolean) => {
      const styles: Record<string, { active: string; inactive: string }> = {
        quran: {
          active: 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20',
          inactive: 'border border-emerald-600/30 bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
        },
        quranic_lexicon: {
          active: 'bg-gradient-to-r from-violet-600 to-indigo-700 text-white shadow-md shadow-violet-600/20',
          inactive: 'border border-violet-600/30 bg-violet-50/60 dark:bg-violet-950/30 text-violet-850 dark:text-violet-300 hover:bg-violet-100 dark:hover:bg-violet-900/50'
        },
        quranic_roots: {
          active: 'bg-gradient-to-r from-blue-600 to-cyan-700 text-white shadow-md shadow-blue-600/20',
          inactive: 'border border-blue-600/30 bg-blue-50/60 dark:bg-blue-950/30 text-blue-850 dark:text-blue-300 hover:bg-blue-100 dark:hover:bg-blue-900/50'
        },
        quranic_seegahs: {
          active: 'bg-gradient-to-r from-amber-600 to-orange-700 text-white shadow-md shadow-amber-600/20',
          inactive: 'border border-amber-600/30 bg-amber-50/60 dark:bg-amber-950/30 text-amber-850 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-900/50'
        },
        quranic_taraqeeb: {
          active: 'bg-gradient-to-r from-rose-600 to-pink-700 text-white shadow-md shadow-rose-600/20',
          inactive: 'border border-rose-600/30 bg-rose-50/60 dark:bg-rose-950/30 text-rose-850 dark:text-rose-300 hover:bg-rose-100 dark:hover:bg-rose-900/50'
        },
        arabic_resolver: {
          active: 'bg-gradient-to-r from-teal-600 to-emerald-700 text-white shadow-md shadow-teal-600/20',
          inactive: 'border border-teal-600/30 bg-teal-50/60 dark:bg-teal-950/30 text-teal-850 dark:text-teal-300 hover:bg-teal-100 dark:hover:bg-teal-900/50'
        },
        quran_games: {
          active: 'bg-gradient-to-r from-emerald-500 to-teal-600 text-white shadow-md shadow-emerald-500/20',
          inactive: 'border border-emerald-500/30 bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
        },
        urdu: {
          active: 'bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-md shadow-emerald-600/20',
          inactive: 'border border-emerald-600/30 bg-emerald-50/60 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/50'
        },
        urdu_roots: {
          active: 'bg-gradient-to-r from-cyan-600 to-indigo-700 text-white shadow-md shadow-cyan-600/20',
          inactive: 'border border-cyan-600/30 bg-cyan-50/60 dark:bg-cyan-950/30 text-cyan-850 dark:text-cyan-300 hover:bg-cyan-100 dark:hover:bg-cyan-900/50'
        }
      };
      const key = styles[tabId] ? tabId : 'quran';
      return isActive ? styles[key].active : styles[key].inactive;
    };

    if (subject === 'quran') {
      const quranSubTabs = [
        { id: 'quran', label: 'اسباق و مشقیں', icon: <BookOpen size={14} /> },
        { id: 'quranic_lexicon', label: 'قاموس ومترادفاتِ قرآن', icon: <GraduationCap size={14} /> },
        { id: 'quranic_roots', label: 'قرآنی عربی مادے', icon: <Compass size={14} /> },
        { id: 'quranic_seegahs', label: 'قرآنی مشکل صیغے', icon: <Layers size={14} /> },
        { id: 'quranic_taraqeeb', label: 'قرآنی مشکل تراکیب', icon: <FileDown size={14} /> },
        { id: 'arabic_resolver', label: 'رہنمائے ترکیب و ترجمہ', icon: <Sparkles size={14} /> },
        { id: 'quran_games', label: 'تعلیمی گیمز', icon: <Gamepad2 size={14} /> },
      ];

      return (
        <div className="flex items-center gap-2 overflow-x-auto pb-3.5 pt-1.5 border-b border-neutral-100 dark:border-neutral-850 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {quranSubTabs.map((tab) => {
            const isActive = activeTab === tab.id || (tab.id === 'quran' && activeTab === 'quran');
            return (
              <button
                key={tab.id}
                onClick={() => {
                  clickAudio?.();
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-2 px-4.5 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-200 cursor-pointer font-urdu ${
                  getTabColorClasses(tab.id, isActive)
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (subject === 'urdu') {
      const urduSubTabs = [
        { id: 'urdu', label: 'اسباق و مشقیں', icon: <BookOpen size={14} /> },
        { id: 'urdu_roots', label: 'ایک ہزار اردو مادے', icon: <Compass size={14} /> },
      ];

      return (
        <div className="flex items-center gap-2 overflow-x-auto pb-3.5 pt-1.5 border-b border-neutral-100 dark:border-neutral-850 scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0">
          {urduSubTabs.map((tab) => {
            const isActive = activeTab === tab.id || (tab.id === 'urdu' && activeTab === 'urdu');
            return (
              <button
                key={tab.id}
                onClick={() => {
                  clickAudio?.();
                  setActiveTab(tab.id);
                }}
                className={`flex items-center gap-2 px-4.5 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all duration-200 cursor-pointer font-urdu ${
                  getTabColorClasses(tab.id, isActive)
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      );
    }

    return null;
  };

  if (activeSubView) {
    return (
      <div className="space-y-6 md:space-y-8">
        {/* Subject Header */}
        <div className="border-b border-neutral-150 dark:border-neutral-800 pb-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[10px] uppercase font-black bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
              {subject} Academy Hub
            </span>
            <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-100 font-urdu leading-tight">
              {subject === 'quran' ? translations[language].nav_quran : translations[language].nav_urdu}
            </h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-0.5">
              {subject === 'quran' 
                ? 'قرآن مجید کے تمام علوم و تعلیمی ٹولز ایک جگہ (All Quranic Sciences consolidated here)' 
                : 'اردو زبان و ادب کے علوم اور بنیادی اصول (Consolidated Urdu Literature & Tools)'}
            </p>
          </div>
        </div>

        {/* Sub-Tabs selection bar for Quran/Urdu */}
        {renderSubTabsHeader()}

        {/* Dynamic sub-view content */}
        <div>
          {activeSubView}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8">
      
      {/* Subject Header */}
      <div className="border-b border-neutral-150 dark:border-neutral-800 pb-3 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] uppercase font-black bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
            {subject} Academy Hub
          </span>
          <h2 className="text-2xl font-bold text-neutral-800 dark:text-neutral-100 font-urdu leading-tight">
            {subject === 'quran' ? translations[language].nav_quran :
             subject === 'arabic' ? translations[language].nav_arabic :
             subject === 'urdu' ? translations[language].nav_urdu :
             subject === 'math' ? translations[language].nav_math :
             translations[language].nav_physics}
          </h2>
          <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu mt-0.5">
            قاری محمد سلیم نسفی کے جامع تصنیف کردہ تعلیمی اسباق اور مشقیں۔
          </p>
        </div>
      </div>

      {/* Sub-Tabs selection bar for Quran/Urdu */}
      {!activeReadingLesson && renderSubTabsHeader()}

      {/* 1. LESSON READER CANVAS SCREEN OR LIST VIEW */}
      {activeReadingLesson ? (
        <div className="max-w-3xl mx-auto rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 md:p-8 shadow-xl space-y-6 text-right">
          
          <button
            id="back-to-lesson-list"
            onClick={() => {
              clickAudio?.();
              setReadingLessonId(null);
            }}
            className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-450 hover:underline"
          >
            <ChevronRight size={16} />
            تمام اسباق کی فہرست پر واپس (Back to Lessons List)
          </button>

          {/* Lesson Main Cover Details */}
          <div className="space-y-3.5 border-b border-neutral-100 dark:border-neutral-850 pb-5">
            <div className="flex items-center justify-between">
              <span className="text-[9.5px] uppercase font-black text-amber-600 px-2.5 py-0.5 bg-amber-500/5 rounded-md text-right">
                {activeReadingLesson.category}
              </span>
              <div className="flex items-center gap-2.5 text-[10px] text-neutral-400">
                <span className="flex items-center gap-1">
                  <Calendar size={12} /> {activeReadingLesson.createdAt}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Eye size={12} /> {activeReadingLesson.views} مناظر
                </span>
              </div>
            </div>

            <h3 className="text-xl md:text-2xl font-black font-urdu text-neutral-850 dark:text-neutral-100 leading-normal">
              {activeReadingLesson.title[language]}
            </h3>
          </div>

          {/* Complex Text Formatting Block (Parchment Styled Reading Box!) */}
          <div className="rounded-2xl border border-[#e2d5bd]/30 bg-[#fbf9f4] dark:bg-neutral-950 p-6 md:p-8 transition-all">
            <div 
              className="prose prose-sm sm:prose-base dark:prose-invert max-w-none font-urdu leading-loose text-neutral-800 dark:text-neutral-300 text-right"
              dangerouslySetInnerHTML={{ __html: activeReadingLesson.content[language] }}
            />
          </div>

          {/* Practice/Exercises Board */}
          {activeReadingLesson.exercises && activeReadingLesson.exercises.length > 0 && (
            <div className="rounded-xl border border-dashed border-emerald-500/10 p-5 bg-emerald-500/5 space-y-3 text-right">
              <h4 className="font-bold text-xs font-urdu text-emerald-800 dark:text-emerald-400">
                {translations[language].exercises} (Practice Questions)
              </h4>
              <div className="flex flex-col gap-2.5">
                {activeReadingLesson.exercises.map((ex, idx) => (
                  <div key={idx} className="flex gap-2 text-xs font-urdu text-neutral-600 dark:text-neutral-350 bg-white dark:bg-neutral-900/60 p-2.5 border border-neutral-100 dark:border-neutral-850 rounded-xl text-right">
                    <span className="font-bold text-amber-500">{idx + 1}.</span>
                    <span>{ex}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Lesson Footer Links */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-850 justify-between items-center">
            
            <div className="flex flex-wrap gap-2.5">
              {activeReadingLesson.videoUrl && (
                <button
                  id="lesson-lecture-watch"
                  onClick={() => {
                    clickAudio?.();
                    setActiveTab('videos');
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-650 hover:bg-red-700 transition cursor-pointer"
                >
                  <Play size={14} fill="currentColor" />
                  لیکچر ویڈیو دیکھیں
                </button>
              )}
              {activeReadingLesson.pdfUrl && (
                <button
                  id="lesson-pdf-download"
                  onClick={() => {
                    clickAudio?.();
                    setActiveTab('pdfs');
                  }}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-emerald-500/10 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/5 transition font-urdu cursor-pointer"
                >
                  <FileDown size={14} />
                  پی ڈی ایف نوٹ کتب
                </button>
              )}
            </div>

            {/* Print PDF and Share Button directly attached to feature */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                id={`complete-lesson-btn-${activeReadingLesson.id}`}
                onClick={() => {
                  clickAudio?.();
                  if (toggleLessonCompleted) {
                    toggleLessonCompleted(activeReadingLesson.id);
                  }
                }}
                className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer font-urdu ${
                  (user.completedLessons || []).includes(activeReadingLesson.id)
                    ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                    : 'border border-neutral-300 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-800'
                }`}
              >
                <Check size={14} className={(user.completedLessons || []).includes(activeReadingLesson.id) ? 'text-white' : 'text-neutral-400'} />
                {(user.completedLessons || []).includes(activeReadingLesson.id) ? 'مکمل ہو گیا (Completed)' : 'سبق مکمل کریں'}
              </button>
              <button
                id={`print-lesson-pdf-${activeReadingLesson.id}`}
                onClick={() => handlePrintLesson(activeReadingLesson)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold border border-amber-500/20 text-amber-800 bg-amber-50 hover:bg-amber-100/60 transition cursor-pointer font-urdu"
              >
                <Printer size={14} />
                محفوظ / پرنٹ سبق
              </button>
              <button
                id={`share-lesson-btn-${activeReadingLesson.id}`}
                onClick={() => handleShareLesson(activeReadingLesson)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 transition cursor-pointer font-urdu"
              >
                {copiedId === activeReadingLesson.id ? (
                  <>
                    <Check size={14} className="text-emerald-600" />
                    لنک کاپی ہو گیا!
                  </>
                ) : (
                  <>
                    <Share2 size={14} />
                    سبق شیئر کریں
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Controls list */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* Search inputs */}
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
              <input
                id="lesson-search"
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="اسباق میں تلاوت یا نام تلاش کریں..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs outline-none focus:border-emerald-500 select-all font-urdu"
              />
            </div>

            {/* SubCategories filter tabs */}
            <div className="flex flex-wrap gap-2">
              <button
                id="subcategory-all"
                onClick={() => setSelectedSubCategory(null)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold font-urdu cursor-pointer transition ${
                  selectedSubCategory === null
                    ? 'bg-emerald-600 text-white font-black'
                    : 'bg-neutral-105 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                تمام اسباق (All)
              </button>
              {subCategories.map((cat, idx) => (
                <button
                  key={idx}
                  id={`subcategory-${cat}`}
                  onClick={() => setSelectedSubCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold font-urdu cursor-pointer transition ${
                    selectedSubCategory === cat
                      ? 'bg-emerald-600 text-white font-black'
                      : 'bg-neutral-105 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Lessons List Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredLessons.map((lesson) => {
              const isBookmarked = user.bookmarks.includes(lesson.id);
              return (
                <div
                  key={lesson.id}
                  id={`lesson-card-${lesson.id}`}
                  onClick={() => setReadingLessonId(lesson.id)}
                  className="rounded-3xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-5 hover:border-emerald-500/20 shadow-sm cursor-pointer hover:shadow-lg transition-all relative overflow-hidden flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Header Details */}
                    <div className="flex items-center justify-between">
                      <span className="text-[9px] uppercase font-black text-amber-600 bg-amber-500/5 px-2.5 py-0.5 rounded-md">
                        {lesson.category}
                      </span>

                      {/* Bookmark Star Indicator */}
                      <button
                        id={`lesson-star-${lesson.id}`}
                        onClick={(e) => toggleBookmark(lesson.id, e)}
                        className="p-1.5 rounded-full text-amber-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition"
                      >
                        <Star fill={isBookmarked ? 'currentColor' : 'none'} size={15} />
                      </button>
                    </div>

                    {/* Lesson Title */}
                    <h3 className="font-bold text-xs font-urdu text-neutral-800 dark:text-neutral-100 leading-snug line-clamp-2">
                      {lesson.title[language]}
                    </h3>

                    {/* Preview of text */}
                    <p className="text-[11px] text-neutral-550 dark:text-neutral-450 line-clamp-2 font-urdu">
                      {lesson.content[language].replace(/<[^>]*>?/gm, '').substring(0, 150)}...
                    </p>
                  </div>

                  {/* Lesson footer meta info */}
                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-850 flex items-center justify-between text-[10px] text-neutral-450">
                    <span className="flex items-center gap-1.5">
                      <User size={11} /> {lesson.author}
                    </span>
                    <span className="text-[10px] text-emerald-804 font-bold hover:underline">
                      سبق پڑھیں (Read Lesson) →
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Educational Games Section */}
          {subject === 'quran' && (
            <div className="pt-10 border-t border-neutral-100 dark:border-neutral-800/80 space-y-6">
              <div className="text-right space-y-1.5" dir="rtl">
                <span className="text-[10px] uppercase font-black bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
                  Interactive Learning
                </span>
                <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100 font-urdu leading-tight">
                  🎮 قرآنی تعلیمی گیمز (Interactive Quranic Games)
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu">
                  کھیل ہی کھیل میں تجوید، عربی گرامر اور اسلامی معلومات سیکھیں۔ یہ گیمز مکمل طور پر فعال ہیں اور آپ کے دماغ کو تیز کرنے کے لیے بنائی گئی ہیں۔
                </p>
              </div>

              <GamesSection hideHeader={true} />
            </div>
          )}
        </>
      )}
    </div>
  );
};
