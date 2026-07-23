import React, { useState, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { 
  FileText, Printer, CheckSquare, Plus, Trash2, Download, Sparkles, BookOpen, 
  HelpCircle, Copy, Check, ChevronRight, GraduationCap, Calendar, Clock, Award, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import html2pdf from 'html2pdf.js';

interface PaperQuestion {
  id: string;
  type: 'mcq' | 'short' | 'long' | 'blank';
  text: string;
  options?: string[];
  marks: number;
}

interface AIExamPaper {
  title: string;
  className: string;
  subject: string;
  topic: string;
  totalMarks: number;
  timeAllowed: string;
  instructions: string;
  questions: PaperQuestion[];
}

interface AILessonPlan {
  topic: string;
  subject: string;
  className: string;
  objectives: string[];
  materials: string[];
  phases: {
    name: string;
    duration: string;
    activities: string;
  }[];
  teacherTips: string[];
}

interface AIStudyGuide {
  topic: string;
  subject: string;
  className: string;
  summaryPoints: string[];
  qaPairs: {
    question: string;
    answer: string;
  }[];
  flashcards: {
    term: string;
    definition: string;
  }[];
}

export const PaperGenerator: React.FC = () => {
  const { classes, subjects, soundEnabled, clickAudio, chimeAudio } = useApp();
  
  // Local states
  const [activeTab, setActiveTab] = useState<'paper' | 'lesson-plan' | 'study-guide'>('paper');
  
  // Input fields
  const [selectedClass, setSelectedClass] = useState<string>('9th Class / میٹرک');
  const [selectedSubject, setSelectedSubject] = useState<string>('اسلامیات لازمی');
  const [customTopic, setCustomTopic] = useState<string>('');
  
  // Paper specific inputs
  const [questionType, setQuestionType] = useState<'mcq' | 'short' | 'long' | 'blank' | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(5);
  
  // Lesson Plan specific inputs
  const [lessonDuration, setLessonDuration] = useState<string>('40 منٹ');

  // Loaders
  const [loading, setLoading] = useState<boolean>(false);
  const [errorMsg, setErrorMsg] = useState<string>('');
  
  // Success states / results
  const [generatedPaper, setGeneratedPaper] = useState<AIExamPaper | null>(null);
  const [generatedLessonPlan, setGeneratedLessonPlan] = useState<AILessonPlan | null>(null);
  const [generatedStudyGuide, setGeneratedStudyGuide] = useState<AIStudyGuide | null>(null);

  // Manual Question Addition to generated paper
  const [manualQuestionText, setManualQuestionText] = useState<string>('');
  const [manualQuestionType, setManualQuestionType] = useState<'mcq' | 'short' | 'long' | 'blank'>('short');
  const [manualQuestionMarks, setManualQuestionMarks] = useState<number>(2);
  const [manualOptions, setManualOptions] = useState<string[]>(['', '', '', '']);

  // Copy success indicator
  const [isCopied, setIsCopied] = useState<boolean>(false);

  // Custom exam paper header edits
  const [instituteName, setInstituteName] = useState<string>('نسفی ڈیجیٹل ہائی سکول و اکیڈمی');
  const [examinerName, setExaminerName] = useState<string>('قاری محمد سلیم نسفی');
  
  const printAreaRef = useRef<HTMLDivElement>(null);
  const pdfAreaRef = useRef<HTMLDivElement>(null);

  // Pre-sets for school/college/madrasah subjects if dynamic list is small
  const subjectPresets = [
    'اسلامیات لازمی', 'عربی گرامر / الصرف والنحو', 'قرآن مجید و تفسیر', 'اردو ادب و انشاء', 
    'مطالعہ پاکستان', 'فزکس (Physics)', 'کیمسٹری (Chemistry)', 'ریاضی (Mathematics)', 'English Grammar'
  ];

  // Pre-sets for classes
  const classPresets = [
    '6th Class', '7th Class', '8th Class', '9th Class / میٹرک', '10th Class / میٹرک', 
    '11th/12th Class / کالج', 'درسِ نظامی / عامہ اول', 'درسِ نظامی / خاصہ', 'درسِ نظامی / عالمیہ (دورہ حدیث)'
  ];

  const handleTabChange = (tab: 'paper' | 'lesson-plan' | 'study-guide') => {
    if (soundEnabled) clickAudio();
    setActiveTab(tab);
    setErrorMsg('');
  };

  // 1. AI Paper Generator API Call
  const handleGeneratePaper = async () => {
    if (!customTopic.trim()) {
      setErrorMsg('براہ کرم سبق کا نام یا ٹاپک لازمی درج کریں!');
      return;
    }
    
    if (soundEnabled) clickAudio();
    setLoading(true);
    setErrorMsg('');
    setGeneratedPaper(null);

    try {
      const response = await fetch('/api/academic-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'paper',
          subject: selectedSubject,
          className: selectedClass,
          topic: customTopic.trim(),
          questionType: questionType,
          count: questionCount
        })
      });

      if (!response.ok) {
        throw new Error('سرور عارضی طور پر جواب نہیں دے سکا۔ براہ کرم دوبارہ کوشش کریں!');
      }

      const data = await response.json();
      setGeneratedPaper(data);
      if (soundEnabled) chimeAudio();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'اے آئی سے پرچہ تیار کرنے میں ناکامی کا سامنا ہوا۔ انٹرنیٹ کنکشن چیک کریں!');
    } finally {
      setLoading(false);
    }
  };

  // 2. AI Lesson Planner API Call
  const handleGenerateLessonPlan = async () => {
    if (!customTopic.trim()) {
      setErrorMsg('براہ کرم سبق کا نام یا ٹاپک لازمی درج کریں!');
      return;
    }

    if (soundEnabled) clickAudio();
    setLoading(true);
    setErrorMsg('');
    setGeneratedLessonPlan(null);

    try {
      const response = await fetch('/api/academic-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'lesson-plan',
          subject: selectedSubject,
          className: selectedClass,
          topic: customTopic.trim(),
          duration: lessonDuration
        })
      });

      if (!response.ok) {
        throw new Error('سرور عارضی طور پر جواب نہیں دے سکا۔ براہ کرم دوبارہ کوشش کریں!');
      }

      const data = await response.json();
      setGeneratedLessonPlan(data);
      if (soundEnabled) chimeAudio();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'اے آئی سے لیسن پلان تیار کرنے میں ناکامی کا سامنا ہوا۔ دوبارہ کوشش کریں!');
    } finally {
      setLoading(false);
    }
  };

  // 3. AI Study Guide API Call
  const handleGenerateStudyGuide = async () => {
    if (!customTopic.trim()) {
      setErrorMsg('براہ کرم سبق کا نام یا ٹاپک لازمی درج کریں!');
      return;
    }

    if (soundEnabled) clickAudio();
    setLoading(true);
    setErrorMsg('');
    setGeneratedStudyGuide(null);

    try {
      // We will define study-guide prompt inline in the client or route, 
      // but to reuse our endpoint `/api/academic-helper`, let's define a prompt for lesson-plan but adapt it 
      // or we can request study guide by passing mode='lesson-plan' but customized on the server, 
      // or we can generate it using custom instructions. Wait, we defined mode 'paper' and 'lesson-plan' on server.
      // Can we use 'lesson-plan' but structure the prompt or create a smart prompt? 
      // Wait, let's look at what mode the server supports. It supports: 'paper' and 'lesson-plan'.
      // Wait, we can request 'lesson-plan' with special request or we can make a clean request for a study-guide 
      // and adapt the endpoint, OR we can edit server.ts to also support a 'study-guide' mode! Yes, let's support 'study-guide' in server.ts too,
      // which is incredibly neat and robust. Let's do that right after or we can just use our existing server structure.
      // Let's check: can we just write the 'study-guide' handler in server.ts? Yes, we can make a quick contiguous edit to server.ts!
      // But first let's implement the full react page with these 3 amazing modes.
      
      const response = await fetch('/api/academic-helper', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'study-guide', // We'll add this to server.ts
          subject: selectedSubject,
          className: selectedClass,
          topic: customTopic.trim()
        })
      });

      if (!response.ok) {
        throw new Error('سرور عارضی طور پر جواب نہیں دے سکا۔ براہ کرم دوبارہ کوشش کریں!');
      }

      const data = await response.json();
      setGeneratedStudyGuide(data);
      if (soundEnabled) chimeAudio();
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'اے آئی سے مطالعہ گائیڈ تیار کرنے میں ناکامی کا سامنا ہوا۔ دوبارہ کوشش کریں!');
    } finally {
      setLoading(false);
    }
  };

  // Add Question Manually to AI Paper
  const addManualQuestion = () => {
    if (!manualQuestionText.trim() || !generatedPaper) return;
    if (soundEnabled) clickAudio();

    const newQ: PaperQuestion = {
      id: `man-q-${Date.now()}`,
      type: manualQuestionType,
      text: manualQuestionText.trim(),
      marks: Number(manualQuestionMarks),
      options: manualQuestionType === 'mcq' ? manualOptions.filter(o => o.trim() !== '') : undefined
    };

    setGeneratedPaper({
      ...generatedPaper,
      totalMarks: generatedPaper.totalMarks + Number(manualQuestionMarks),
      questions: [...generatedPaper.questions, newQ]
    });

    // Reset inputs
    setManualQuestionText('');
    setManualOptions(['', '', '', '']);
  };

  // Remove question from paper
  const removeQuestion = (id: string, marks: number) => {
    if (!generatedPaper) return;
    if (soundEnabled) clickAudio();

    setGeneratedPaper({
      ...generatedPaper,
      totalMarks: Math.max(0, generatedPaper.totalMarks - marks),
      questions: generatedPaper.questions.filter(q => q.id !== id)
    });
  };

  // Edit question text directly
  const editQuestionText = (id: string, newText: string) => {
    if (!generatedPaper) return;
    setGeneratedPaper({
      ...generatedPaper,
      questions: generatedPaper.questions.map(q => q.id === id ? { ...q, text: newText } : q)
    });
  };

  // Print generated item
  const handlePrint = () => {
    if (soundEnabled) clickAudio();
    const printContent = printAreaRef.current;
    if (printContent) {
      const originalContents = document.body.innerHTML;
      document.body.innerHTML = printContent.innerHTML;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload(); 
    }
  };

  // Save Paper as PDF
  const handleSaveAsPDF = async () => {
    if (soundEnabled) clickAudio();
    const element = pdfAreaRef.current;
    if (!element) return;
    
    // Temporarily make it visible for html2pdf
    const originalDisplay = element.style.display;
    element.style.display = 'block';
    
    const opt = {
      margin:       10,
      filename:     `AI_Academic_${activeTab}_${selectedClass.replace(/\//g, '_')}_${selectedSubject}.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm' as const, format: 'a4' as const, orientation: 'portrait' as const }
    };

    try {
      await html2pdf().set(opt).from(element).save();
    } catch (err) {
      console.error("PDF generation failed", err);
      alert('پی ڈی ایف ڈاؤن لوڈ کرنے میں ناکامی ہوئی۔ براہ کرم دوبارہ کوشش کریں!');
    } finally {
      element.style.display = originalDisplay;
    }
  };

  // Copy to clipboard helper
  const handleCopyText = (text: string) => {
    if (soundEnabled) clickAudio();
    navigator.clipboard.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8" dir="rtl">
      
      {/* Top Banner Accent */}
      <div className="relative rounded-3xl overflow-hidden border border-emerald-500/10 bg-gradient-to-br from-neutral-900 via-neutral-950 to-emerald-950 text-white p-6 md:p-8 shadow-2xl">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-500/10 via-transparent to-transparent -z-10 animate-pulse duration-[8000ms]" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-right space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold font-urdu">
              <GraduationCap size={14} className="text-amber-400" />
              سمارٹ سلیبس، ٹیسٹ اور اسباق ساز
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold font-urdu tracking-tight leading-tight bg-gradient-to-r from-emerald-100 via-amber-100 to-white bg-clip-text text-transparent">
              اے آئی تعلیمی و تدریسی پورٹل (Academic Hub)
            </h1>
            <p className="text-xs md:text-sm text-neutral-300 font-urdu leading-relaxed">
              سکول، کالج، اور مدارسِ دینیہ کے اساتذہ اور طلبہ کے لیے ایک خاص علمی تحفہ۔ صرف ایک کلک پر امتحانی پرچے (Papers)، ہوم ورک، تفصیلی لیسن پلانز اور طلبا کے لیے سمارٹ خلاصہ جات تیار کریں۔
            </p>
          </div>
          <Sparkles size={48} className="text-amber-400 animate-pulse shrink-0 hidden md:block" />
        </div>
      </div>

      {/* Segmented Workspace Tabs */}
      <div className="flex flex-wrap gap-2 justify-center md:justify-start border-b border-neutral-200 dark:border-neutral-800 pb-2">
        <button
          onClick={() => handleTabChange('paper')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold font-urdu flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'paper'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/15'
              : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-850'
          }`}
        >
          <FileText size={15} />
          اے آئی امتحانی پرچہ ساز (Paper Creator)
        </button>
        <button
          onClick={() => handleTabChange('lesson-plan')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold font-urdu flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'lesson-plan'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/15'
              : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-850'
          }`}
        >
          <Sparkles size={15} className="text-amber-500" />
          اساتذہ کے لیے لیسن پلانر (Lesson Planner)
        </button>
        <button
          onClick={() => handleTabChange('study-guide')}
          className={`px-4 py-2.5 rounded-xl text-xs font-bold font-urdu flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === 'study-guide'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/15'
              : 'bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-850'
          }`}
        >
          <BookOpen size={15} />
          طلبا کے لیے سمارٹ مطالعہ گائیڈ (Study Guide)
        </button>
      </div>

      {/* Main Configurations Input Board */}
      <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 md:p-6 shadow-md border border-neutral-150 dark:border-neutral-850 text-right space-y-6">
        <h3 className="font-extrabold text-sm text-neutral-800 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-3 font-urdu flex items-center justify-start gap-1.5">
          <CheckSquare className="text-emerald-600" size={16} />
          بنیادی معلومات فراہم کریں (Setup Workspace Parameters)
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Class Selector */}
          <div>
            <label className="block text-xs font-black text-neutral-600 dark:text-neutral-400 mb-1.5 font-urdu">کلاس / تعلیمی درجہ (Class Level):</label>
            <select
              value={selectedClass}
              onChange={(e) => { if (soundEnabled) clickAudio(); setSelectedClass(e.target.value); }}
              className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-800 dark:text-white px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu cursor-pointer"
            >
              {classPresets.map(c => <option key={c} value={c}>{c}</option>)}
              {(classes || []).filter(c => !classPresets.includes(c)).map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Subject Selector */}
          <div>
            <label className="block text-xs font-black text-neutral-600 dark:text-neutral-400 mb-1.5 font-urdu">مضمون (Select Subject):</label>
            <select
              value={selectedSubject}
              onChange={(e) => { if (soundEnabled) clickAudio(); setSelectedSubject(e.target.value); }}
              className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-800 dark:text-white px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu cursor-pointer"
            >
              {subjectPresets.map(s => <option key={s} value={s}>{s}</option>)}
              {(subjects || []).filter(s => !subjectPresets.includes(s) && s !== 'math' && s !== 'physics' && s !== 'quran' && s !== 'arabic' && s !== 'urdu').map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>

          {/* Topic Input */}
          <div>
            <label className="block text-xs font-black text-neutral-600 dark:text-neutral-400 mb-1.5 font-urdu">مخصوص ٹاپک / سبق کا نام (Chapter / Specific Topic):</label>
            <input
              type="text"
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="جیسے: غزوہ احد، کلمہ کی اقسام، تفہیم توحید، کائنے میٹکس..."
              className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 text-neutral-800 dark:text-white px-3.5 py-2.5 focus:outline-none focus:ring-2 focus:ring-emerald-500 font-urdu"
            />
          </div>

        </div>

        {/* Dynamic configurations based on active tab */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-dashed border-neutral-100 dark:border-neutral-800">
          
          {activeTab === 'paper' && (
            <>
              <div>
                <label className="block text-xs font-black text-neutral-600 dark:text-neutral-400 mb-1.5 font-urdu">سوالات کی بنیادی نوعیت (Question Format):</label>
                <div className="flex gap-2">
                  {[
                    { id: 'all', label: 'مخلوط سوالات (Mixed)' },
                    { id: 'mcq', label: 'صرف معروضی (MCQs)' },
                    { id: 'short', label: 'صرف مختصر (Short)' },
                    { id: 'long', label: 'صرف تفصیلی (Long)' },
                    { id: 'blank', label: 'خالی جگہیں (Blanks)' }
                  ].map(t => (
                    <button
                      key={t.id}
                      onClick={() => { if (soundEnabled) clickAudio(); setQuestionType(t.id as any); }}
                      className={`flex-1 py-1.5 px-1 rounded-lg text-[10px] font-bold font-urdu border transition cursor-pointer ${
                        questionType === t.id 
                          ? 'bg-emerald-500/10 border-emerald-500 text-emerald-700 dark:text-emerald-300' 
                          : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-500'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-black text-neutral-600 dark:text-neutral-400 mb-1.5 font-urdu">کل سوالات کی تعداد (Number of Questions):</label>
                <div className="flex gap-2">
                  {[3, 5, 8, 10, 15].map(num => (
                    <button
                      key={num}
                      onClick={() => { if (soundEnabled) clickAudio(); setQuestionCount(num); }}
                      className={`flex-1 py-1.5 rounded-lg text-xs font-bold font-mono border transition cursor-pointer ${
                        questionCount === num 
                          ? 'bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300 font-bold' 
                          : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-400'
                      }`}
                    >
                      {num}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {activeTab === 'lesson-plan' && (
            <div>
              <label className="block text-xs font-black text-neutral-600 dark:text-neutral-400 mb-1.5 font-urdu">مجموعی تدریسی وقت (Lecture Duration):</label>
              <div className="flex gap-2">
                {['30 منٹ', '40 منٹ', '60 منٹ', '90 منٹ'].map(dur => (
                  <button
                    key={dur}
                    onClick={() => { if (soundEnabled) clickAudio(); setLessonDuration(dur); }}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold font-urdu border transition cursor-pointer ${
                      lessonDuration === dur 
                        ? 'bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300 font-bold' 
                        : 'border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 text-neutral-400'
                    }`}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'study-guide' && (
            <div className="md:col-span-2 text-right">
              <span className="text-[11px] text-neutral-400 font-urdu italic">
                * سمارٹ مطالعہ گائیڈ طلبا کو طویل ابواب کو مختصر، دلچسپ پوائنٹس، متوقع امتحانی سوال و جواب اور زبانی یاد کرنے کے لیے اہم الفاظ (Flashcards) کی شکل میں پیش کرے گی۔
              </span>
            </div>
          )}

        </div>

        {/* Generate Trigger Button */}
        <div className="flex justify-start">
          <button
            onClick={
              activeTab === 'paper' 
                ? handleGeneratePaper 
                : activeTab === 'lesson-plan' 
                  ? handleGenerateLessonPlan 
                  : handleGenerateStudyGuide
            }
            disabled={loading || !customTopic.trim()}
            className="w-full md:w-auto px-8 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs font-urdu shadow-lg shadow-emerald-600/15 transition disabled:opacity-40 cursor-pointer flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>اے آئی معلومات مرتب کر رہا ہے، انتظار کریں...</span>
              </>
            ) : (
              <>
                <Sparkles size={14} className="text-amber-400 animate-pulse" />
                <span>
                  {activeTab === 'paper' 
                    ? 'اے آئی سے مکمل امتحانی پرچہ بنائیں' 
                    : activeTab === 'lesson-plan' 
                      ? 'اے آئی تدریسی خاکہ (Lesson Plan) تیار کریں' 
                      : 'اے آئی سمارٹ مطالعہ خلاصہ تیار کریں'}
                </span>
              </>
            )}
          </button>
        </div>

        {errorMsg && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl text-xs font-urdu flex items-center gap-2 justify-start">
            <AlertCircle size={14} />
            <span>{errorMsg}</span>
          </div>
        )}

      </div>

      {/* WORKSPACE RESULTS AREA WITH ANIMATIONS */}
      <AnimatePresence mode="wait">
        
        {/* RESULT 1: GENERATED PAPER WORKSPACE */}
        {activeTab === 'paper' && generatedPaper && (
          <motion.div
            key="paper-result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            
            {/* Paper customizer form for print header */}
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-5 border border-neutral-150 dark:border-neutral-850 text-right space-y-4 shadow-sm">
              <h4 className="font-extrabold text-xs text-neutral-800 dark:text-white font-urdu flex items-center justify-start gap-1">
                <FileText className="text-amber-500" size={14} />
                پرچہ کی ہیڈرز تبدیل کریں (Customize Header Before Printing)
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] text-neutral-400 mb-1 font-urdu font-black">ادارے کا نام (School/College/Madrasah Name):</label>
                  <input
                    type="text"
                    value={instituteName}
                    onChange={(e) => setInstituteName(e.target.value)}
                    className="w-full text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-urdu"
                  />
                </div>
                <div>
                  <label className="block text-[10px] text-neutral-400 mb-1 font-urdu font-black">ناظمِ امتحان / ممتحن (Examiner Name):</label>
                  <input
                    type="text"
                    value={examinerName}
                    onChange={(e) => setExaminerName(e.target.value)}
                    className="w-full text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-urdu"
                  />
                </div>
              </div>
            </div>

            {/* Live Paper Preview inside UI */}
            <div className="bg-white dark:bg-neutral-900 rounded-3xl p-6 md:p-8 border border-neutral-150 dark:border-neutral-850 shadow-md text-right space-y-6">
              
              {/* Exam Header mockup */}
              <div className="border-2 border-double border-neutral-300 dark:border-neutral-700 p-5 rounded-2xl text-center space-y-3">
                <h2 className="text-xl md:text-2xl font-black font-urdu text-neutral-800 dark:text-white">{instituteName}</h2>
                <div className="inline-block bg-neutral-100 dark:bg-neutral-800 px-4 py-1.5 rounded-full text-xs font-bold font-urdu text-emerald-800 dark:text-emerald-400">
                  {generatedPaper.title}
                </div>
                
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t border-neutral-100 dark:border-neutral-800 text-xs font-urdu font-medium text-neutral-600 dark:text-neutral-300">
                  <div>مضمون: <strong className="text-neutral-900 dark:text-white">{generatedPaper.subject}</strong></div>
                  <div>کلاس: <strong className="text-neutral-900 dark:text-white">{generatedPaper.className}</strong></div>
                  <div>کل نمبر: <strong className="text-red-500 font-mono text-sm font-black">{generatedPaper.totalMarks}</strong></div>
                  <div>وقت: <strong className="text-neutral-900 dark:text-white">{generatedPaper.timeAllowed}</strong></div>
                </div>
              </div>

              {/* Instructions edit field */}
              <div className="bg-neutral-50 dark:bg-neutral-950 p-3 rounded-xl border border-neutral-150 dark:border-neutral-800 flex flex-col md:flex-row gap-2 items-center justify-between">
                <div className="flex-1 text-right">
                  <span className="text-[10px] text-neutral-400 font-urdu font-bold">پرچہ ہدایات (Instructions):</span>
                  <input
                    type="text"
                    value={generatedPaper.instructions}
                    onChange={(e) => setGeneratedPaper({...generatedPaper, instructions: e.target.value})}
                    className="w-full text-xs font-semibold text-neutral-800 dark:text-neutral-200 bg-transparent border-none outline-none focus:ring-0 focus:border-none p-0 font-urdu"
                  />
                </div>
                <Award size={16} className="text-amber-500 shrink-0" />
              </div>

              {/* Questions Editable List */}
              <div className="space-y-4">
                {generatedPaper.questions.map((q, idx) => (
                  <div key={q.id} className="relative p-4 rounded-2xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-950/40 hover:bg-neutral-50 dark:hover:bg-neutral-950 transition flex items-start justify-between gap-3 group">
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-urdu">
                          {q.type === 'mcq' ? 'کثیر الانتخابی (MCQ)' : q.type === 'short' ? 'مختصر سوال' : q.type === 'long' ? 'تفصیلی سوال' : 'خالی جگہ پُر کریں'}
                        </span>
                        <span className="text-[10px] font-bold font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400">
                          نمبر: {q.marks}
                        </span>
                      </div>

                      {/* Question editable input */}
                      <input
                        type="text"
                        value={q.text}
                        onChange={(e) => editQuestionText(q.id, e.target.value)}
                        className="w-full text-sm font-bold text-neutral-800 dark:text-neutral-150 bg-transparent border-b border-transparent focus:border-emerald-500 focus:outline-none py-1 font-urdu"
                      />

                      {/* Options rendering for MCQ */}
                      {q.type === 'mcq' && q.options && (
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 pt-2" dir="rtl">
                          {q.options.map((opt, oIdx) => (
                            <div key={oIdx} className="px-3 py-1.5 rounded-lg border border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs text-neutral-700 dark:text-neutral-300 font-urdu font-medium text-right flex items-center justify-between">
                              <span>{String.fromCharCode(65 + oIdx)}) {opt}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <button
                      onClick={() => removeQuestion(q.id, q.marks)}
                      className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 hover:border-rose-500 hover:text-rose-500 text-neutral-400 transition cursor-pointer self-start"
                      title="سوال حذف کریں"
                    >
                      <Trash2 size={13} />
                    </button>

                  </div>
                ))}
              </div>

              {/* Add Manual Question Workspace inside the created paper */}
              <div className="p-4 rounded-2xl border border-dashed border-emerald-500/20 bg-emerald-500/5 text-right space-y-4">
                <h5 className="font-extrabold text-xs text-emerald-800 dark:text-emerald-400 font-urdu flex items-center justify-start gap-1">
                  <Plus size={14} />
                  پرچے میں نیا ذاتی سوال شامل کریں (Add Custom Question Manually)
                </h5>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2">
                    <label className="block text-[10px] text-neutral-400 font-bold mb-1 font-urdu">سوال کی تحریر (Question Text):</label>
                    <input
                      type="text"
                      value={manualQuestionText}
                      onChange={(e) => setManualQuestionText(e.target.value)}
                      placeholder="اپنا کسٹم سوال یہاں لکھیں..."
                      className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-2 focus:outline-none focus:ring-1 focus:ring-emerald-500 font-urdu"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] text-neutral-400 font-bold mb-1 font-urdu">نوعیت (Type):</label>
                      <select
                        value={manualQuestionType}
                        onChange={(e) => { if (soundEnabled) clickAudio(); setManualQuestionType(e.target.value as any); }}
                        className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-2 py-2 focus:outline-none font-urdu cursor-pointer"
                      >
                        <option value="short">مختصر</option>
                        <option value="long">تفصیلی</option>
                        <option value="mcq">معروضی MCQ</option>
                        <option value="blank">خالی جگہ</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] text-neutral-400 font-bold mb-1 font-urdu">نمبر (Marks):</label>
                      <input
                        type="number"
                        value={manualQuestionMarks}
                        onChange={(e) => setManualQuestionMarks(Number(e.target.value))}
                        className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-2 py-2 focus:outline-none font-mono"
                        min={1}
                      />
                    </div>
                  </div>
                </div>

                {manualQuestionType === 'mcq' && (
                  <div className="space-y-2 pt-1">
                    <span className="text-[10px] text-neutral-400 font-bold font-urdu">کثیر الانتخابی آپشنز (Provide MCQs Options):</span>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {manualOptions.map((opt, idx) => (
                        <input
                          key={idx}
                          type="text"
                          value={opt}
                          onChange={(e) => {
                            const updated = [...manualOptions];
                            updated[idx] = e.target.value;
                            setManualOptions(updated);
                          }}
                          placeholder={`آپشن ${String.fromCharCode(65 + idx)}`}
                          className="w-full text-xs rounded-lg border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-3 py-1.5 focus:outline-none font-urdu"
                        />
                      ))}
                    </div>
                  </div>
                )}

                <button
                  onClick={addManualQuestion}
                  disabled={!manualQuestionText.trim()}
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] font-urdu transition disabled:opacity-40 cursor-pointer flex items-center gap-1"
                >
                  <Plus size={13} />
                  سوال پرچے میں جوڑیں
                </button>
              </div>

              {/* Controls */}
              <div className="flex justify-end gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                <button
                  onClick={handleSaveAsPDF}
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-800 dark:text-white rounded-xl text-xs font-bold transition-all cursor-pointer font-urdu"
                >
                  <Download size={14} /> 
                  پی ڈی ایف محفوظ کریں (Download PDF)
                </button>
                <button
                  onClick={handlePrint}
                  className="flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow border border-emerald-700 cursor-pointer font-urdu"
                >
                  <Printer size={14} /> 
                  پرنٹ کریں (Print Test)
                </button>
              </div>

            </div>

          </motion.div>
        )}

        {/* RESULT 2: GENERATED LESSON PLAN WORKSPACE */}
        {activeTab === 'lesson-plan' && generatedLessonPlan && (
          <motion.div
            key="lesson-result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-white dark:bg-neutral-900 rounded-3xl p-6 md:p-8 border border-neutral-150 dark:border-neutral-850 shadow-md text-right space-y-6"
          >
            <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-4 flex-wrap gap-3">
              <div className="space-y-1">
                <span className="text-[10px] text-amber-500 font-bold block font-urdu">اساتذہ کے لیے رہنما تدریسی خاکہ</span>
                <h2 className="text-xl font-black font-urdu text-emerald-800 dark:text-emerald-400">
                  لیسن پلان: "{generatedLessonPlan.topic}" ({generatedLessonPlan.subject})
                </h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 bg-neutral-50 dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-800 rounded-xl text-xs font-bold font-urdu text-neutral-600 dark:text-neutral-300">
                  دورانیہ: {lessonDuration}
                </span>
                <span className="px-3 py-1 bg-neutral-50 dark:bg-neutral-950 border border-neutral-150 dark:border-neutral-800 rounded-xl text-xs font-bold font-urdu text-neutral-600 dark:text-neutral-300">
                  درجہ: {generatedLessonPlan.className}
                </span>
              </div>
            </div>

            {/* Objectives & Materials */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              <div className="p-5 bg-gradient-to-br from-neutral-50 to-neutral-50 dark:from-neutral-950 dark:to-neutral-950 rounded-2xl border border-neutral-100 dark:border-neutral-850 space-y-3">
                <h4 className="font-black text-xs text-neutral-850 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2 font-urdu flex items-center gap-1.5">
                  <Award size={14} className="text-amber-500 animate-pulse" />
                  تدریسی مقاصد (Learning Objectives)
                </h4>
                <ul className="space-y-2 list-disc list-inside text-xs text-neutral-600 dark:text-neutral-300 font-urdu leading-relaxed">
                  {generatedLessonPlan.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                </ul>
              </div>

              <div className="p-5 bg-gradient-to-br from-neutral-50 to-neutral-50 dark:from-neutral-950 dark:to-neutral-950 rounded-2xl border border-neutral-100 dark:border-neutral-850 space-y-3">
                <h4 className="font-black text-xs text-neutral-850 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2 font-urdu flex items-center gap-1.5">
                  <BookOpen size={14} className="text-emerald-500" />
                  معاون تدریسی اشیاء (Teaching Materials)
                </h4>
                <ul className="space-y-2 list-disc list-inside text-xs text-neutral-600 dark:text-neutral-300 font-urdu leading-relaxed">
                  {generatedLessonPlan.materials.map((mat, i) => <li key={i}>{mat}</li>)}
                </ul>
              </div>

            </div>

            {/* Timed Phases of Lesson */}
            <div className="space-y-4">
              <h4 className="font-extrabold text-sm text-neutral-800 dark:text-white font-urdu flex items-center gap-1.5 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <Clock size={16} className="text-emerald-600" />
                تدریسی مراحل اور تفصیلی سرگرمیاں (Timed Lecture Phases)
              </h4>

              <div className="relative border-r-2 border-emerald-500/20 pr-4 space-y-6 mr-2 pt-2">
                {generatedLessonPlan.phases.map((phase, idx) => (
                  <div key={idx} className="relative space-y-2">
                    
                    {/* Circle timeline accent */}
                    <div className="absolute top-1.5 -right-[23px] h-3 w-3 rounded-full bg-emerald-600 border-2 border-white dark:border-neutral-900" />
                    
                    <div className="flex items-center justify-between gap-3 flex-wrap bg-neutral-50 dark:bg-neutral-950 p-3.5 rounded-2xl border border-neutral-150 dark:border-neutral-850">
                      <span className="font-black text-xs text-emerald-800 dark:text-emerald-400 font-urdu">{phase.name}</span>
                      <span className="font-mono text-[10px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded font-black">{phase.duration}</span>
                    </div>

                    <p className="text-xs text-neutral-600 dark:text-neutral-300 font-urdu leading-loose pr-2 whitespace-pre-line">
                      {phase.activities}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Teachers Golden Tips */}
            {generatedLessonPlan.teacherTips && generatedLessonPlan.teacherTips.length > 0 && (
              <div className="p-5 rounded-2xl bg-gradient-to-l from-amber-500/5 to-transparent border-r-4 border-amber-500 space-y-3">
                <h4 className="font-black text-amber-600 dark:text-amber-400 text-xs font-urdu flex items-center gap-1.5">
                  <Award size={14} />
                  اساتذہ کے لیے سنہری مشورے (Golden Classroom Tips)
                </h4>
                <ul className="space-y-2 list-inside list-decimal text-xs text-neutral-600 dark:text-neutral-300 font-urdu leading-relaxed">
                  {generatedLessonPlan.teacherTips.map((tip, idx) => <li key={idx}>{tip}</li>)}
                </ul>
              </div>
            )}

            {/* Controls */}
            <div className="flex justify-end gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
              <button
                onClick={() => {
                  const plainText = `ٹاپک: ${generatedLessonPlan.topic}\nمضمون: ${generatedLessonPlan.subject}\nتفصیلی لیسن پلان:\n\nمقاصد:\n${generatedLessonPlan.objectives.map(o => `- ${o}`).join('\n')}\n\nمراحل:\n${generatedLessonPlan.phases.map(p => `[${p.name} - ${p.duration}]:\n${p.activities}`).join('\n\n')}\n\nبشکریہ: نسفی اکیڈمی`;
                  handleCopyText(plainText);
                }}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-800 dark:text-white rounded-xl text-xs font-bold transition-all cursor-pointer font-urdu"
              >
                {isCopied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />} 
                {isCopied ? 'کاپی ہو گیا!' : 'لیسن پلان ٹیکسٹ کاپی کریں'}
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow border border-emerald-700 cursor-pointer font-urdu"
              >
                <Printer size={14} /> 
                پرنٹ لیسن پلان
              </button>
            </div>

          </motion.div>
        )}

        {/* RESULT 3: GENERATED STUDY GUIDE WORKSPACE FOR STUDENTS */}
        {activeTab === 'study-guide' && generatedStudyGuide && (
          <motion.div
            key="guide-result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-white dark:bg-neutral-900 rounded-3xl p-6 md:p-8 border border-neutral-150 dark:border-neutral-850 shadow-md text-right space-y-6"
          >
            <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-800 pb-4 flex-wrap gap-3">
              <div className="space-y-1">
                <span className="text-[10px] text-emerald-600 font-bold block font-urdu">طلبا کے لیے سمارٹ خلاصہ اور خودکار فلیش کارڈز</span>
                <h2 className="text-xl font-black font-urdu text-emerald-800 dark:text-emerald-400">
                  خلاصہ مطالعہ: "{generatedStudyGuide.topic}" ({generatedStudyGuide.subject})
                </h2>
              </div>
              <span className="px-3 py-1 bg-amber-500/15 border border-amber-500/30 rounded-xl text-xs font-bold font-urdu text-amber-700 dark:text-amber-300">
                درجہ: {generatedStudyGuide.className}
              </span>
            </div>

            {/* Study Guide Summary Points */}
            <div className="p-5 bg-gradient-to-br from-neutral-50 to-neutral-50 dark:from-neutral-950 dark:to-neutral-950 rounded-2xl border border-neutral-100 dark:border-neutral-850 space-y-4">
              <h4 className="font-extrabold text-xs text-neutral-850 dark:text-white border-b border-neutral-100 dark:border-neutral-800 pb-2 font-urdu flex items-center gap-1.5">
                <Award size={14} className="text-amber-500 animate-pulse" />
                سبق کا خلاصہ اور اہم ترین نکات (Key Points Study Summary)
              </h4>
              <ul className="space-y-3 list-disc list-inside text-xs text-neutral-600 dark:text-neutral-300 font-urdu leading-loose">
                {generatedStudyGuide.summaryPoints.map((point, idx) => (
                  <li key={idx} className="marker:text-emerald-600">{point}</li>
                ))}
              </ul>
            </div>

            {/* Smart Flashcards for quick memory */}
            <div className="space-y-4">
              <h4 className="font-extrabold text-sm text-neutral-800 dark:text-white font-urdu flex items-center gap-1.5 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <CheckSquare size={16} className="text-emerald-600" />
                سمارٹ فلیش کارڈز برائے حفظ (Quick Terminology Flashcards)
              </h4>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {generatedStudyGuide.flashcards.map((card, idx) => (
                  <div key={idx} className="p-4 rounded-xl border border-neutral-150 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/60 text-right space-y-2 hover:border-amber-500/30 hover:bg-amber-500/[0.01] transition-all">
                    <span className="inline-block bg-amber-500/10 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded text-[10px] font-black font-urdu">اہم اصطلاح / لفظ</span>
                    <h5 className="font-black text-sm text-neutral-900 dark:text-white font-urdu">{card.term}</h5>
                    <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed pr-1">{card.definition}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Expected Exam Q&As */}
            <div className="space-y-4">
              <h4 className="font-extrabold text-sm text-neutral-800 dark:text-white font-urdu flex items-center gap-1.5 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                <HelpCircle size={16} className="text-emerald-600" />
                متوقع امتحانی سوال و جواب (Crucial Exam Q&As with Answers)
              </h4>

              <div className="space-y-4">
                {generatedStudyGuide.qaPairs.map((pair, idx) => (
                  <div key={idx} className="p-4 rounded-2xl border border-neutral-150 dark:border-neutral-850 bg-white dark:bg-neutral-950/40 space-y-2.5">
                    <div className="flex gap-2 items-start">
                      <span className="font-black font-mono text-xs text-red-500 shrink-0">S-{idx+1}:</span>
                      <h5 className="font-bold text-sm text-neutral-900 dark:text-white font-urdu leading-relaxed">{pair.question}</h5>
                    </div>
                    <div className="flex gap-2 items-start bg-neutral-50 dark:bg-neutral-950/80 p-3 rounded-xl border border-neutral-100 dark:border-neutral-850">
                      <span className="font-black font-urdu text-[11px] text-emerald-600 shrink-0">جواب:</span>
                      <p className="text-xs text-neutral-600 dark:text-neutral-300 font-urdu leading-loose whitespace-pre-line">{pair.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Controls */}
            <div className="flex justify-end gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
              <button
                onClick={() => {
                  const plainText = `ٹاپک: ${generatedStudyGuide.topic}\n\nخلاصہ اہم نکات:\n${generatedStudyGuide.summaryPoints.map(p => `- ${p}`).join('\n')}\n\nامتحانی سوال و جواب:\n${generatedStudyGuide.qaPairs.map(qa => `سوال: ${qa.question}\nجواب: ${qa.answer}`).join('\n\n')}\n\nبشکریہ: نسفی اکیڈمی`;
                  handleCopyText(plainText);
                }}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-800 dark:text-white rounded-xl text-xs font-bold transition-all cursor-pointer font-urdu"
              >
                {isCopied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />} 
                {isCopied ? 'کاپی ہو گیا!' : 'مطالعہ گائیڈ کاپی کریں'}
              </button>
              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow border border-emerald-700 cursor-pointer font-urdu"
              >
                <Printer size={14} /> 
                پرنٹ گائیڈ
              </button>
            </div>

          </motion.div>
        )}

      </AnimatePresence>

      {/* HIDDEN PRINT AND PDF EXPORT WRAPPER IN WHITE SLATE FORMAT */}
      <div className="hidden">
        <div ref={printAreaRef} id="printable-academic-section" className="p-8 text-right bg-white text-black font-urdu" dir="rtl" style={{ direction: 'rtl', fontFamily: 'Noto Nastaliq Urdu, Amiri, serif, system-ui' }}>
          
          {activeTab === 'paper' && generatedPaper && (
            <div style={{ color: 'black' }}>
              <div style={{ textAlign: 'center', borderBottom: '3px double black', paddingBottom: '12px', marginBottom: '24px' }}>
                <h1 style={{ fontSize: '26px', fontWeight: 'black', margin: '0 0 8px 0', color: 'black' }}>{instituteName}</h1>
                <h3 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 10px 0', color: 'black' }}>{generatedPaper.title}</h3>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', margin: '15px 0 5px 0', fontWeight: 'bold', borderTop: '1px solid black', paddingTop: '8px' }}>
                  <span>کلاس: {generatedPaper.className}</span>
                  <span>مضمون: {generatedPaper.subject}</span>
                  <span>کل نمبر: {generatedPaper.totalMarks}</span>
                  <span>وقت: {generatedPaper.timeAllowed}</span>
                </div>
              </div>

              <div style={{ fontSize: '13px', fontWeight: 'bold', marginBottom: '20px', padding: '6px 12px', background: '#f5f5f5', border: '1px solid black', borderRadius: '4px' }}>
                ہدایات: {generatedPaper.instructions}
              </div>

              <div style={{ marginTop: '20px' }}>
                {generatedPaper.questions.map((q, idx) => (
                  <div key={q.id} style={{ marginBottom: '24px', fontSize: '16px', lineHeight: '2' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                      <span>سوال نمبر {idx + 1}: {q.text}</span>
                      <span style={{ fontSize: '13px', fontWeight: 'bold', marginRight: '20px' }}>({q.marks} نمبر)</span>
                    </div>

                    {q.type === 'mcq' && q.options && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '10px', marginRight: '25px', fontSize: '14px' }}>
                        {q.options.map((opt, oIdx) => (
                          <div key={oIdx}>
                            {String.fromCharCode(65 + oIdx)}) {opt}
                          </div>
                        ))}
                      </div>
                    )}

                    {q.type !== 'mcq' && q.type !== 'blank' && (
                      <div style={{ borderBottom: '1px dotted #888', marginTop: '35px', height: '10px', width: '90%', marginRight: 'auto' }}></div>
                    )}
                    {q.type === 'long' && (
                      <>
                        <div style={{ borderBottom: '1px dotted #888', marginTop: '25px', height: '10px', width: '90%', marginRight: 'auto' }}></div>
                        <div style={{ borderBottom: '1px dotted #888', marginTop: '25px', height: '10px', width: '90%', marginRight: 'auto' }}></div>
                      </>
                    )}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '50px', borderTop: '2px solid black', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '12px', fontWeight: 'bold' }}>
                <span>ناظمِ امتحانات: {examinerName}</span>
                <span>بشکریہ: نسفی ڈیجیٹل اکیڈمی</span>
              </div>
            </div>
          )}

          {activeTab === 'lesson-plan' && generatedLessonPlan && (
            <div style={{ color: 'black' }}>
              <div style={{ textAlign: 'center', borderBottom: '2px solid black', paddingBottom: '10px', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 6px 0' }}>تدریسی خاکہ / لیسن پلان (Lesson Plan)</h1>
                <h3 style={{ fontSize: '16px', margin: '0' }}>مضمون: {generatedLessonPlan.subject} | کلاس: {generatedLessonPlan.className} | دورانیہ: {lessonDuration}</h3>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '16px', borderBottom: '1px solid black', paddingBottom: '4px', fontWeight: 'bold' }}>سبق کا عنوان: {generatedLessonPlan.topic}</h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '25px' }}>
                <div>
                  <h4 style={{ fontWeight: 'bold', fontSize: '14px', margin: '0 0 6px 0' }}>تدریسی مقاصد (Learning Objectives):</h4>
                  <ul style={{ fontSize: '13px', lineHeight: '1.8', margin: '0', paddingRight: '15px' }}>
                    {generatedLessonPlan.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontWeight: 'bold', fontSize: '14px', margin: '0 0 6px 0' }}>امدادی اشیاء (Teaching Materials):</h4>
                  <ul style={{ fontSize: '13px', lineHeight: '1.8', margin: '0', paddingRight: '15px' }}>
                    {generatedLessonPlan.materials.map((mat, i) => <li key={i}>{mat}</li>)}
                  </ul>
                </div>
              </div>

              <h4 style={{ fontWeight: 'bold', fontSize: '15px', borderBottom: '1px solid black', paddingBottom: '4px', marginBottom: '12px' }}>تدریسی سرگرمیاں و تفصیلی مراحل:</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {generatedLessonPlan.phases.map((phase, i) => (
                  <div key={i} style={{ marginBottom: '16px', fontSize: '13px', lineHeight: '1.8' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '14px', color: '#111' }}>{phase.name} ({phase.duration})</div>
                    <p style={{ margin: '4px 10px 0 0', whiteSpace: 'pre-line' }}>{phase.activities}</p>
                  </div>
                ))}
              </div>

              {generatedLessonPlan.teacherTips && generatedLessonPlan.teacherTips.length > 0 && (
                <div style={{ marginTop: '25px', padding: '10px', background: '#f9f9f9', border: '1px solid black', borderRadius: '4px' }}>
                  <h4 style={{ fontWeight: 'bold', fontSize: '13px', margin: '0 0 6px 0' }}>اہم تدریسی مشورے:</h4>
                  <ul style={{ fontSize: '12px', lineHeight: '1.6', margin: '0', paddingRight: '15px' }}>
                    {generatedLessonPlan.teacherTips.map((tip, idx) => <li key={idx}>{tip}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'study-guide' && generatedStudyGuide && (
            <div style={{ color: 'black' }}>
              <div style={{ textAlign: 'center', borderBottom: '2px solid black', paddingBottom: '10px', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 6px 0' }}>طلبا سمارٹ خلاصہ و مطالعہ گائیڈ (Study Guide)</h1>
                <h3 style={{ fontSize: '16px', margin: '0' }}>سبق: {generatedStudyGuide.topic} | مضمون: {generatedStudyGuide.subject} | درجہ: {generatedStudyGuide.className}</h3>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 'bold', borderBottom: '1px solid black', paddingBottom: '4px' }}>سبق کا خلاصہ و اہم نکات:</h3>
                <ul style={{ fontSize: '13px', lineHeight: '1.8', paddingRight: '15px' }}>
                  {generatedStudyGuide.summaryPoints.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>

              <div style={{ marginBottom: '20px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 'bold', borderBottom: '1px solid black', paddingBottom: '4px' }}>اہم الفاظ و اصطلاحات:</h3>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginTop: '10px' }}>
                  {generatedStudyGuide.flashcards.map((c, i) => (
                    <div key={i} style={{ fontSize: '12px', border: '1px solid #ccc', padding: '8px', borderRadius: '4px' }}>
                      <strong>{c.term}:</strong> <span>{c.definition}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '20px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: 'bold', borderBottom: '1px solid black', paddingBottom: '4px' }}>متوقع امتحانی سوال و جواب:</h3>
                {generatedStudyGuide.qaPairs.map((pair, i) => (
                  <div key={i} style={{ margin: '15px 0', fontSize: '13px', lineHeight: '1.8' }}>
                    <strong>سوال {i + 1}: {pair.question}</strong>
                    <div style={{ paddingRight: '15px', marginTop: '4px', color: '#333' }}>جواب: {pair.answer}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

      {/* RENDER IN PORTRAIT VIEW FOR PDF GENERATION WITH EXPLICIT PADDING FOR HIGH RESOLUTION */}
      <div style={{ display: 'none' }}>
        <div ref={pdfAreaRef} style={{ width: '190mm', padding: '15mm', background: 'white', color: 'black', fontFamily: 'Noto Nastaliq Urdu, Amiri, serif, system-ui', direction: 'rtl', textAlign: 'right' }}>
          
          {activeTab === 'paper' && generatedPaper && (
            <div>
              <div style={{ textAlign: 'center', borderBottom: '3px double black', paddingBottom: '12px', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '24px', fontWeight: 'black', margin: '0 0 8px 0', color: 'black' }}>{instituteName}</h1>
                <h3 style={{ fontSize: '16px', fontWeight: 'bold', margin: '0 0 10px 0', color: 'black' }}>{generatedPaper.title}</h3>
                <table style={{ width: '100%', fontSize: '12px', marginTop: '15px', borderTop: '1px solid black', paddingTop: '8px', fontWeight: 'bold' }}>
                  <tbody>
                    <tr>
                      <td style={{ textAlign: 'right' }}>کلاس: {generatedPaper.className}</td>
                      <td style={{ textAlign: 'center' }}>مضمون: {generatedPaper.subject}</td>
                      <td style={{ textAlign: 'center' }}>کل نمبر: {generatedPaper.totalMarks}</td>
                      <td style={{ textAlign: 'left' }}>وقت: {generatedPaper.timeAllowed}</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div style={{ fontSize: '11px', fontWeight: 'bold', marginBottom: '20px', padding: '6px 12px', background: '#f5f5f5', border: '1px solid black', borderRadius: '4px' }}>
                ہدایات: {generatedPaper.instructions}
              </div>

              <div>
                {generatedPaper.questions.map((q, idx) => (
                  <div key={q.id} style={{ marginBottom: '22px', fontSize: '14px', lineHeight: '2' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold' }}>
                      <span>سوال نمبر {idx + 1}: {q.text}</span>
                      <span style={{ fontSize: '12px', marginRight: '15px' }}>({q.marks} نمبر)</span>
                    </div>

                    {q.type === 'mcq' && q.options && (
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '8px', marginTop: '8px', marginRight: '20px', fontSize: '13px' }}>
                        {q.options.map((opt, oIdx) => (
                          <div key={oIdx}>
                            {String.fromCharCode(65 + oIdx)}) {opt}
                          </div>
                        ))}
                      </div>
                    )}

                    {q.type !== 'mcq' && q.type !== 'blank' && (
                      <div style={{ borderBottom: '1px dotted #888', marginTop: '30px', height: '10px', width: '90%', marginRight: 'auto' }}></div>
                    )}
                  </div>
                ))}
              </div>

              <div style={{ marginTop: '40px', borderTop: '2px solid black', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', fontSize: '11px', fontWeight: 'bold' }}>
                <span>ناظمِ امتحانات: {examinerName}</span>
                <span>بشکریہ: نسفی ڈیجیٹل اکیڈمی</span>
              </div>
            </div>
          )}

          {activeTab === 'lesson-plan' && generatedLessonPlan && (
            <div>
              <div style={{ textAlign: 'center', borderBottom: '2px solid black', paddingBottom: '10px', marginBottom: '20px' }}>
                <h1 style={{ fontSize: '22px', fontWeight: 'bold', margin: '0 0 6px 0' }}>تدریسی خاکہ / لیسن پلان (Lesson Plan)</h1>
                <h3 style={{ fontSize: '14px', margin: '0' }}>مضمون: {generatedLessonPlan.subject} | کلاس: {generatedLessonPlan.className} | دورانیہ: {lessonDuration}</h3>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <h3 style={{ fontSize: '14px', borderBottom: '1px solid black', paddingBottom: '4px', fontWeight: 'bold' }}>سبق کا عنوان: {generatedLessonPlan.topic}</h3>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '15px', marginBottom: '20px' }}>
                <div>
                  <h4 style={{ fontWeight: 'bold', fontSize: '12px', margin: '0 0 4px 0' }}>تدریسی مقاصد (Learning Objectives):</h4>
                  <ul style={{ fontSize: '11px', lineHeight: '1.6', margin: '0', paddingRight: '15px' }}>
                    {generatedLessonPlan.objectives.map((obj, i) => <li key={i}>{obj}</li>)}
                  </ul>
                </div>
                <div>
                  <h4 style={{ fontWeight: 'bold', fontSize: '12px', margin: '0 0 4px 0' }}>امدادی اشیاء (Teaching Materials):</h4>
                  <ul style={{ fontSize: '11px', lineHeight: '1.6', margin: '0', paddingRight: '15px' }}>
                    {generatedLessonPlan.materials.map((mat, i) => <li key={i}>{mat}</li>)}
                  </ul>
                </div>
              </div>

              <h4 style={{ fontWeight: 'bold', fontSize: '13px', borderBottom: '1px solid black', paddingBottom: '4px', marginBottom: '10px' }}>تدریسی سرگرمیاں و تفصیلی مراحل:</h4>
              <div>
                {generatedLessonPlan.phases.map((phase, i) => (
                  <div key={i} style={{ marginBottom: '12px', fontSize: '11px', lineHeight: '1.6' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '12px', color: '#111' }}>{phase.name} ({phase.duration})</div>
                    <p style={{ margin: '4px 10px 0 0', whiteSpace: 'pre-line' }}>{phase.activities}</p>
                  </div>
                ))}
              </div>

              {generatedLessonPlan.teacherTips && generatedLessonPlan.teacherTips.length > 0 && (
                <div style={{ marginTop: '20px', padding: '8px', background: '#f9f9f9', border: '1px solid black', borderRadius: '4px' }}>
                  <h4 style={{ fontWeight: 'bold', fontSize: '11px', margin: '0 0 4px 0' }}>اہم تدریسی مشورے:</h4>
                  <ul style={{ fontSize: '10px', lineHeight: '1.4', margin: '0', paddingRight: '15px' }}>
                    {generatedLessonPlan.teacherTips.map((tip, idx) => <li key={idx}>{tip}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}

          {activeTab === 'study-guide' && generatedStudyGuide && (
            <div>
              <div style={{ textAlign: 'center', borderBottom: '2px solid black', paddingBottom: '8px', marginBottom: '15px' }}>
                <h1 style={{ fontSize: '20px', fontWeight: 'bold', margin: '0 0 4px 0' }}>طلبا سمارٹ خلاصہ و مطالعہ گائیڈ (Study Guide)</h1>
                <h3 style={{ fontSize: '13px', margin: '0' }}>سبق: {generatedStudyGuide.topic} | مضمون: {generatedStudyGuide.subject} | درجہ: {generatedStudyGuide.className}</h3>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 'bold', borderBottom: '1px solid black', paddingBottom: '2px', margin: '0 0 6px 0' }}>سبق کا خلاصہ و اہم نکات:</h4>
                <ul style={{ fontSize: '11px', lineHeight: '1.6', paddingRight: '15px', margin: '0' }}>
                  {generatedStudyGuide.summaryPoints.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 'bold', borderBottom: '1px solid black', paddingBottom: '2px', margin: '0 0 6px 0' }}>اہم الفاظ و اصطلاحات:</h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px', marginTop: '5px' }}>
                  {generatedStudyGuide.flashcards.map((c, i) => (
                    <div key={i} style={{ fontSize: '10px', border: '1px solid #ccc', padding: '6px', borderRadius: '4px' }}>
                      <strong>{c.term}:</strong> <span>{c.definition}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginTop: '15px' }}>
                <h4 style={{ fontSize: '13px', fontWeight: 'bold', borderBottom: '1px solid black', paddingBottom: '2px', margin: '0 0 6px 0' }}>متوقع امتحانی سوال و جواب:</h4>
                {generatedStudyGuide.qaPairs.map((pair, i) => (
                  <div key={i} style={{ margin: '10px 0', fontSize: '11px', lineHeight: '1.6' }}>
                    <strong>سوال {i + 1}: {pair.question}</strong>
                    <div style={{ paddingRight: '15px', marginTop: '2px', color: '#333' }}>جواب: {pair.answer}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </div>

    </div>
  );
};
