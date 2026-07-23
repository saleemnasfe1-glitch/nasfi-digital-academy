import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AcademicNote, Language } from '../types';
import { GiftDonation } from './GiftDonation';
import { Search, Scroll, Award, HelpCircle, BookOpen, Printer, Check, X, FileText, ChevronRight, Hash, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const AcademicNotesSection: React.FC = () => {
  const { language, academicNotes, user, clickAudio, chimeAudio, classes, subjects } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedClass, setSelectedClass] = useState<string>('all');

  // Tracking interactive MCQ answers: { noteId: selectedOptionIndex }
  const [mcqAnswers, setMcqAnswers] = useState<Record<string, number>>({});
  
  // Track which notes are expanded (Read More / Read Less)
  const [expandedNotes, setExpandedNotes] = useState<Record<string, boolean>>({});

  const categories = [
    { id: 'all', label: { ur: 'تمام نوٹس', ar: 'جميع المذكرات', en: 'All Notes' } },
    { id: 'detailed', label: { ur: 'تفصیلی سوالات', ar: 'أسئلة تفصيلية', en: 'Long Questions' } },
    { id: 'short', label: { ur: 'مختصر سوالات', ar: 'أسئلة مختصرة', en: 'Short Questions' } },
    { id: 'objective', label: { ur: 'معروضی سوالات (MCQ)', ar: 'أسئلة اختيار من متعدد', en: 'Quizzes / MCQs' } },
    { id: 'hadith', label: { ur: 'احادیث مبارکہ', ar: 'الأحاديث النبوية', en: 'Prophetic Hadiths' } },
    { id: 'ayat', label: { ur: 'قرآنی آیات و ترجمہ', ar: 'آيات قرآنية', en: 'Quranic Verses' } },
    { id: 'vocabulary', label: { ur: 'الفاظ و معانی', ar: 'المفردات والمعاني', en: 'Vocabulary' } },
  ];

  // Dynamic subjects list mapping from the database
  const uniqueSubjects = Array.from(new Set(subjects));
  const subjectsList = [
    { id: 'all', label: 'تمام مضامین' },
    ...uniqueSubjects.map(s => {
      let label = s;
      if (s === 'quran') label = 'قرآن اکیڈمی';
      else if (s === 'arabic') label = 'عربی گرامر';
      else if (s === 'urdu') label = 'اردو زبان';
      else if (s === 'islamiyat') label = 'اسلامیات (Islamic)';
      else if (s === 'math') label = 'ریاضی';
      else if (s === 'physics') label = 'فزکس';
      else label = s.toUpperCase();
      return { id: s, label };
    })
  ];

  // Get dynamic classes defined in the database
  const classesList = ['all', ...classes];

  const filteredNotes = academicNotes.filter((note) => {
    const matchesSearch = 
      note.title[language]?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.topic[language]?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content[language]?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.classLevel.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'all' || note.category === selectedCategory;
    const matchesSubject = selectedSubject === 'all' || note.subject === selectedSubject;
    const matchesClass = selectedClass === 'all' || note.classLevel === selectedClass;

    return matchesSearch && matchesCategory && matchesSubject && matchesClass;
  });

  const handleMcqSelect = (noteId: string, optionIdx: number, correctIdx: number) => {
    // Play interaction click sound
    clickAudio();
    setMcqAnswers({ ...mcqAnswers, [noteId]: optionIdx });
    
    // Play chime on success
    if (optionIdx === correctIdx) {
      setTimeout(() => {
        chimeAudio();
      }, 100);
    }
  };

  const triggerPrint = (note: AcademicNote) => {
    clickAudio();
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      const dir = language === 'en' ? 'ltr' : 'rtl';
      const heading = note.title[language] || note.title['ur'];
      const details = note.content[language] || note.content['ur'];
      const originalSubject = note.subject.toUpperCase();

      printWindow.document.write(`
        <html>
          <head>
            <title>${heading} - Nasfi Digital Academy</title>
            <style>
              @import url('https://fonts.googleapis.com/css2?family=Noto+Nastaliq+Urdu:wght@400;700&family=Inter:wght@400;700&display=swap');
              body {
                font-family: 'Noto Nastaliq Urdu', 'Inter', sans-serif;
                margin: 40px;
                color: #262626;
                direction: ${dir};
                line-height: 1.8;
                background-color: #ffffff;
              }
              .header {
                text-align: center;
                border-bottom: 3px double #059669;
                padding-bottom: 20px;
                margin-bottom: 30px;
              }
              .header h1 {
                margin: 0;
                color: #047857;
                font-size: 26px;
              }
              .meta-pill {
                display: inline-block;
                background: #f3f4f6;
                color: #374151;
                padding: 4px 15px;
                border-radius: 9999px;
                font-size: 0.85em;
                margin: 5px;
                border: 1px solid #e5e7eb;
              }
              .content-box {
                background: #fafaf9;
                border-left: 4px solid #d97706;
                border-right: 4px solid #d97706;
                padding: 25px;
                border-radius: 12px;
                font-size: 1.1em;
                white-space: pre-wrap;
              }
              .footer {
                margin-top: 50px;
                text-align: center;
                font-size: 0.8em;
                color: #6b7280;
                border-top: 1px solid #e5e7eb;
                padding-top: 15px;
              }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>${heading}</h1>
              <p style="color:#d97706; font-weight:bold; margin-top:5px;">نسفی ڈیجیٹل اکیڈمی (Qari M. Saleem Nasfi)</p>
              <div>
                <span class="meta-pill">کلا‌س: ${note.classLevel}</span>
                <span class="meta-pill">شعبة: ${originalSubject}</span>
                <span class="meta-pill">بمطابق: ${note.createdAt}</span>
                <span class="meta-pill">استاد: ${note.author}</span>
              </div>
            </div>
            
            <div class="content-box">
              <h3>${note.topic[language] || note.topic['ur']}</h3>
              <p>${details}</p>
            </div>

            <div class="footer">
              <p>© ${new Date().getFullYear()} نسفی ڈیجیٹل اکیڈمی | usamasarsari.com طرز پر تیار کردہ بہترین تعلیمی پورٹل</p>
            </div>
            <script>
              window.onload = function() {
                window.print();
              }
            </script>
          </body>
        </html>
      `);
      printWindow.document.close();
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6 px-1 md:px-0 font-urdu" style={{ direction: 'rtl' }}>
      
      {/* Search and Header Banner */}
      <div className="rounded-3xl border border-emerald-100 bg-white p-6 md:p-8 shadow-[0_4px_25px_rgba(16,185,129,0.03)] text-right relative overflow-hidden">
        <div className="absolute top-0 left-0 bg-emerald-500/5 h-44 w-44 rounded-full blur-3xl -z-10" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 rounded-full border border-amber-200/50 text-amber-800 text-[10.5px] font-bold">
              <Scroll size={12} className="text-amber-600 animate-pulse" />
              تعلیمی و درسی نوٹس (Academic Lectures Hub)
            </div>
            <h2 className="text-2xl md:text-3xl font-black text-emerald-800">
              سکول، کالج اور درسِ نظامی کے مکمل نوٹس
            </h2>
            <p className="text-xs text-neutral-500 leading-relaxed max-w-2xl">
              قاری محمد سلیم نسفی صاحب کی زیر نگرانی تیار کردہ تفصیلی، مختصر، اور کثیر الانتخابی امتحانی سوالات یہاں یکجا دستیاب ہیں۔ آپ ان نوٹس کو آن لائن کورسز کے دوران زبانی یاد کرنے، یا ڈاؤن لوڈ کر کے پرنٹ لینے کے لیے استعمال کر سکتے ہیں۔
            </p>
          </div>

          {/* Clean Rounded Search Bar */}
          <div className="relative max-w-sm w-full">
            <span className="absolute inset-y-0 right-3.5 flex items-center pr-1 pointer-events-none text-neutral-400">
              <Search size={16} />
            </span>
            <input
              id="notes-search-query"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="درسی عنوان یا کلا‌س تلاش کریں..."
              className="w-full rounded-2xl border border-neutral-200 pr-11 pl-4 py-3 text-xs bg-neutral-50/70 outline-none focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500/20 shadow-inner float-right transition"
            />
          </div>
        </div>
      </div>

      {/* Axis Filters Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        
        {/* Right Rail: Category Filter list */}
        <div className="lg:col-span-3 space-y-4">
          <div className="rounded-2xl border border-neutral-100 bg-white p-4.5 shadow-sm space-y-3">
            <h4 className="text-xs font-black text-emerald-800 border-b border-neutral-100 pb-2">
              نوٹس کی اقسام (Categories)
            </h4>
            <div className="flex flex-row flex-wrap lg:flex-col gap-1.5">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  id={`cat-filter-${cat.id}`}
                  onClick={() => { clickAudio(); setSelectedCategory(cat.id); }}
                  className={`w-auto lg:w-full text-right px-3.5 py-2.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center justify-between ${
                    selectedCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-md shadow-emerald-700/10'
                      : 'text-neutral-600 bg-neutral-50 hover:bg-neutral-100'
                  }`}
                >
                  <span>{cat.label[language] || cat.label['ur']}</span>
                  {selectedCategory === cat.id && <Check size={12} />}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Stats Widget */}
          <div className="rounded-2xl border border-emerald-500/10 bg-gradient-to-br from-emerald-50/70 to-amber-50/30 p-4 shadow-sm text-center">
            <Award className="mx-auto text-amber-500 mb-1" size={24} />
            <h5 className="text-[11.5px] font-black text-neutral-800 leading-none">تعلیمی سند فاؤنڈیشن</h5>
            <p className="text-[10px] text-neutral-500 mt-1 leading-relaxed">
              اگر آپ ان نوٹس کی باقاعدہ فزیکل سند چاہتے ہیں تو ہوم پیج پر دیے گئے واٹس ایپ کے ذریعے رابطہ کریں۔
            </p>
          </div>
        </div>

        {/* Center / Left Content: Notes Feed */}
        <div className="lg:col-span-9 space-y-5">
          
          {/* Secondary Filters Horizontal Rail */}
          <div className="rounded-2xl border border-neutral-100 bg-white p-3 shadow-sm flex flex-wrap items-center justify-between gap-3 text-right">
            
            {/* Subject selector filter */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-neutral-450 font-bold">مضمون:</span>
              <div className="flex flex-wrap gap-1">
                {subjectsList.map((sub) => (
                  <button
                    key={sub.id}
                    id={`sub-filter-${sub.id}`}
                    onClick={() => { clickAudio(); setSelectedSubject(sub.id); }}
                    className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold transition cursor-pointer ${
                      selectedSubject === sub.id
                        ? 'bg-emerald-50 text-emerald-850 ring-1 ring-emerald-500/20'
                        : 'text-neutral-500 hover:text-neutral-800 hover:bg-neutral-50'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Class level filter dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] text-neutral-450 font-bold">درجہ / کلا‌س:</span>
              <select
                id="notes-class-selector"
                value={selectedClass}
                onChange={(e) => { clickAudio(); setSelectedClass(e.target.value); }}
                className="bg-neutral-50 border border-neutral-200 text-neutral-700 text-xs px-2.5 py-1.5 rounded-lg outline-none cursor-pointer font-bold focus:border-emerald-500"
              >
                <option value="all">{language === 'en' ? 'All Classes' : 'تمام درجات'}</option>
                {classesList.filter(c => c !== 'all').map((cl) => (
                  <option key={cl} value={cl}>{cl}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Notes Cards Stream */}
          <div className="space-y-4">
            {filteredNotes.length === 0 ? (
              <div className="rounded-2xl border border-neutral-100 bg-white p-12 text-center shadow-sm space-y-3">
                <FileText className="mx-auto text-neutral-300 animate-bounce" size={44} />
                <h4 className="text-sm font-bold text-neutral-700">مطلوبہ معیار کے مطابق کوئی درسی نوٹس نہیں ملے۔</h4>
                <p className="text-xs text-neutral-400">برائے مہربانی تلاش کا نام یا درسی فلٹر تبدیل کر کے دوبارہ کوشش کیجیے۔</p>
              </div>
            ) : (
              filteredNotes.map((note) => {
                const isMcq = note.category === 'objective';
                const userChoice = mcqAnswers[note.id];
                const cleanSubject = note.subject.toUpperCase();

                return (
                  <div
                    key={note.id}
                    id={`note-block-${note.id}`}
                    className="rounded-3xl border border-neutral-100 bg-white p-5 md:p-6 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgba(16,185,129,0.04)] transition-all space-y-4 relative"
                  >
                    {/* Corner class meta ribbon */}
                    <div className="flex flex-wrap items-center justify-between gap-2.5">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200/60 text-[10.5px] font-extrabold">
                          {note.classLevel}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200/50 text-[10.5px] font-bold uppercase tracking-wide">
                          شعبہ: {cleanSubject}
                        </span>
                        <span className="text-[10px] text-neutral-400">
                          نشر شدہ: {note.createdAt}
                        </span>
                      </div>

                      {/* Print study notes button */}
                      <button
                        id={`print-note-${note.id}`}
                        onClick={() => triggerPrint(note)}
                        className="flex items-center gap-1 text-[10.5px] font-black text-amber-700 hover:text-amber-800 bg-amber-50 hover:bg-amber-100/70 border border-amber-200 px-3 py-1 rounded-lg cursor-pointer transition"
                      >
                        <Printer size={13} />
                        پرنٹ کریں / فزیکل نوٹس
                      </button>
                    </div>

                    {/* Note Content display */}
                    <div className="space-y-2">
                      <h3 className="text-lg md:text-xl font-bold font-urdu text-neutral-900 leading-tight">
                        {note.title[language] || note.title['ur']}
                      </h3>
                      <p className="text-xs text-amber-600 font-urdu italic leading-relaxed">
                        بابت عنوان: <span className="text-neutral-600 font-bold font-serif not-italic">{note.topic[language] || note.topic['ur']}</span>
                      </p>
                    </div>

                    {/* Main Core Body */}
                    {!isMcq ? (() => {
                      const noteHtml = note.content[language] || note.content['ur'] || '';
                      // Strip HTML tags to get pure text content for length calculation
                      const plainText = noteHtml.replace(/<[^>]*>/g, '');
                      const isLongNote = plainText.length > 180;
                      const isExpanded = expandedNotes[note.id] || false;

                      return (
                        <div className="space-y-2">
                          <div className="relative">
                            <div 
                              className={`p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 text-sm text-neutral-700 dark:text-neutral-300 font-urdu leading-loose html-content-container prose prose-sm sm:prose-base dark:prose-invert max-w-none text-right transition-all duration-300 ${
                                isLongNote && !isExpanded ? 'max-h-36 overflow-hidden' : ''
                              }`}
                              dangerouslySetInnerHTML={{ __html: noteHtml }}
                            />
                            {isLongNote && !isExpanded && (
                              <div className="absolute bottom-0 inset-x-0 h-16 bg-gradient-to-t from-white via-white/95 dark:from-neutral-900 dark:via-neutral-900/95 to-transparent pointer-events-none rounded-b-2xl" />
                            )}
                          </div>
                          
                          {isLongNote && (
                            <div className="flex justify-center pt-1">
                              <button
                                onClick={() => {
                                  clickAudio();
                                  setExpandedNotes(prev => ({ ...prev, [note.id]: !isExpanded }));
                                }}
                                className="px-5 py-1.5 rounded-full border border-emerald-500/25 text-emerald-800 dark:text-emerald-400 text-xs font-bold font-urdu bg-emerald-50 hover:bg-emerald-100/80 dark:bg-emerald-950/20 dark:hover:bg-emerald-950/45 transition-colors flex items-center gap-1.5 shadow-xs cursor-pointer select-none"
                              >
                                {isExpanded ? 'کم پڑھیں (Read Less) ▴' : 'مزید پڑھیں (Read More) ▾'}
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })() : (
                      // Interactive Objective MCQ block
                      <div className="p-4 rounded-2xl bg-slate-50/50 border border-slate-100 space-y-4">
                        <div className="flex items-start gap-2.5">
                          <span className="h-6 w-6 rounded-lg bg-emerald-50 text-emerald-800 flex items-center justify-center text-[10.5px] font-black shrink-0 shadow-sm">
                            ?
                          </span>
                          <p className="text-xs font-black font-urdu text-neutral-800 leading-relaxed [word-spacing:0.5px]">
                            {note.content[language] || note.content['ur']}
                          </p>
                        </div>

                        {/* MCQ Options with live answer simulator */}
                        {note.options && (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                            {note.options.map((opt, idx) => {
                              const isSelected = userChoice === idx;
                              const isThisCorrect = note.correctIndex === idx;

                              let bgClass = 'bg-white border-neutral-200 hover:bg-neutral-50 text-neutral-800';
                              let icon = null;

                              if (userChoice !== undefined) {
                                if (isThisCorrect) {
                                  bgClass = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                                  icon = <Check size={14} className="text-emerald-700 shrink-0" />;
                                } else if (isSelected) {
                                  bgClass = 'bg-rose-50 border-rose-300 text-rose-900 font-medium';
                                  icon = <X size={14} className="text-rose-700 shrink-0" />;
                                } else {
                                  bgClass = 'opacity-60 bg-white border-neutral-100 text-neutral-400';
                                }
                              }

                              return (
                                <button
                                  key={idx}
                                  id={`mcq-opt-${note.id}-${idx}`}
                                  disabled={userChoice !== undefined}
                                  onClick={() => handleMcqSelect(note.id, idx, note.correctIndex || 0)}
                                  className={`p-3 rounded-xl border text-right text-[11.5px] font-urdu transition shadow-sm leading-relaxed cursor-pointer flex items-center justify-between ${bgClass}`}
                                >
                                  <span>{opt[language] || opt['ur']}</span>
                                  {icon}
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* Interactive state hints */}
                        {userChoice !== undefined && (() => {
                          const isCorrect = userChoice === note.correctIndex;
                          const currentIndex = filteredNotes.findIndex(n => n.id === note.id);
                          const nextNote = filteredNotes.slice(currentIndex + 1).find(n => n.category === 'objective') || filteredNotes[currentIndex + 1];
                          
                          return (
                            <div className={`p-3 rounded-xl text-[11px] font-bold font-urdu flex flex-col sm:flex-row items-center gap-3 leading-snug justify-between ${
                              isCorrect 
                                ? 'bg-emerald-600/10 text-emerald-800' 
                                : 'bg-rose-600/10 text-rose-800'
                            }`}>
                              <span className="flex-1 text-center sm:text-right">
                                {isCorrect ? 'ماشاءاللہ! آپ کا جواب بالکل درست ہے۔ علم میں اضافے کے لیے آگے بڑھیں 📖' : 'افسوس! آپ کا منتخب کردہ جواب درست نہیں ہے۔ صحیح جواب کو سبز رنگ سے نشان لگا دیا گیا ہے۔ 💡'}
                              </span>
                              {nextNote && (
                                <button
                                  onClick={() => {
                                    clickAudio();
                                    const nextEl = document.getElementById(`note-block-${nextNote.id}`);
                                    if (nextEl) nextEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
                                  }}
                                  className={`px-4 py-2 rounded-lg font-bold shadow-sm transition-colors whitespace-nowrap ${isCorrect ? 'bg-emerald-600 text-white hover:bg-emerald-700' : 'bg-rose-600 text-white hover:bg-rose-700'}`}
                                >
                                  اگلا سوال دیکھیں
                                </button>
                              )}
                            </div>
                          );
                        })()}
                      </div>
                    )}

                    {/* Author Stamp */}
                    <div className="flex items-center justify-between pt-3 border-t border-neutral-100 text-[10.5px] text-neutral-500">
                      <div className="flex items-center gap-1">
                        <span className="h-6 w-6 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center text-[10px] font-serif uppercase">
                          S
                        </span>
                        <strong className="text-neutral-700 font-urdu">مفت نوٹس کاپی رائٹ: {note.author}</strong>
                      </div>
                      <span className="italic opacity-85 text-[9px] text-[#059669]">نسفی ڈیجیٹل اکیڈمی پورٹل</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
          
          <div className="mt-8">
            <GiftDonation />
          </div>
        </div>
      </div>
    </div>
  );
};
