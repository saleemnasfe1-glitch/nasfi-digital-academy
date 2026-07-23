import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Search, Book as BookIcon, Settings, FileText, Image as ImageIcon, Type, ArrowRight, Save, Trash2, Edit, List, GripVertical, Undo, Redo, Copy, ClipboardPaste, Eraser, AlignLeft, AlignCenter, AlignRight, AlignJustify, Bold, Italic, Underline, Heading1, Heading2, Heading3, Printer } from 'lucide-react';

interface BookSection {
  id: string;
  type: 'chapter' | 'lesson';
  title: string;
  content: string;
  pageNumber: number;
}

interface Book {
  id: string;
  title: string;
  author: string;
  language: 'urdu' | 'arabic';
  sections: BookSection[];
  coverImage?: string;
  globalFont?: string;
  globalFontSize?: number;
}

export const BookWriter: React.FC = () => {
  const [books, setBooks] = useState<Book[]>(() => {
    try {
      const saved = localStorage.getItem('nasfi_book_writer_books');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map((b: any) => {
          // Migration from chapters to sections if needed
          if (b.chapters && !b.sections) {
            b.sections = b.chapters.map((c: any) => ({ ...c, type: 'chapter' }));
            delete b.chapters;
          }
          return b;
        });
      }
      return [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('nasfi_book_writer_books', JSON.stringify(books));
  }, [books]);

  const [searchQuery, setSearchQuery] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [activeBookId, setActiveBookId] = useState<string | null>(null);

  // New Book Form State
  const [newTitle, setNewTitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newLanguage, setNewLanguage] = useState<'urdu' | 'arabic'>('urdu');

  // Editor State
  const [activeTab, setActiveTab] = useState<'title' | 'toc' | 'editor' | 'preview'>('title');
  const [activeSectionId, setActiveSectionId] = useState<string | null>(null);
  
  const editRef = useRef<HTMLDivElement>(null);
  const printAreaRef = useRef<HTMLDivElement>(null);

  const filteredBooks = books.filter(b => b.title.includes(searchQuery));
  const activeBook = books.find(b => b.id === activeBookId);

  const activeSection = activeBook?.sections.find(s => s.id === activeSectionId) || activeBook?.sections[0];

  useEffect(() => {
    if (activeTab === 'editor' && editRef.current && activeSection) {
      if (editRef.current.innerHTML !== activeSection.content) {
        editRef.current.innerHTML = activeSection.content;
      }
    }
  }, [activeSectionId, activeTab]);

  const handleCreateBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    
    const newBook: Book = {
      id: Date.now().toString(),
      title: newTitle,
      author: newAuthor || 'نامعلوم',
      language: newLanguage,
      sections: [
        { id: Date.now().toString() + '-1', type: 'chapter', title: 'پہلا باب', content: '', pageNumber: 1 },
        { id: Date.now().toString() + '-2', type: 'lesson', title: 'پہلا سبق', content: '', pageNumber: 2 }
      ],
      globalFont: 'Jameel Noori Nastaleeq',
      globalFontSize: 24,
    };
    
    setBooks([newBook, ...books]);
    setIsCreating(false);
    setNewTitle('');
    setNewAuthor('');
    setActiveBookId(newBook.id);
  };

  const updateActiveBook = (updates: Partial<Book>) => {
    if (!activeBookId) return;
    setBooks(prev => prev.map(b => b.id === activeBookId ? { ...b, ...updates } : b));
  };

  const addSection = (type: 'chapter' | 'lesson') => {
    if (!activeBook) return;
    const newSec: BookSection = {
      id: Date.now().toString(),
      type,
      title: type === 'chapter' ? `نیا باب` : `نیا سبق`,
      content: '',
      pageNumber: activeBook.sections.length ? Math.max(...activeBook.sections.map(s => s.pageNumber)) + (type === 'chapter' ? 10 : 2) : 1
    };
    updateActiveBook({ sections: [...activeBook.sections, newSec] });
  };

  const updateSection = (secId: string, updates: Partial<BookSection>) => {
    if (!activeBook) return;
    updateActiveBook({
      sections: activeBook.sections.map(s => s.id === secId ? { ...s, ...updates } : s)
    });
  };

  const deleteSection = (secId: string) => {
    if (!activeBook) return;
    if (activeBook.sections.length === 1) return; // keep at least one
    updateActiveBook({
      sections: activeBook.sections.filter(s => s.id !== secId)
    });
    if (activeSectionId === secId) setActiveSectionId(null);
  };

  const handleCoverUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result && activeBookId) {
          updateActiveBook({ coverImage: event.target.result as string });
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleEditorInput = () => {
    if (editRef.current && activeSectionId) {
      updateSection(activeSectionId, { content: editRef.current.innerHTML });
    }
  };

  const execCmd = (cmd: string, val?: string) => {
    document.execCommand(cmd, false, val);
    editRef.current?.focus();
    handleEditorInput();
  };

  const handleCopy = () => {
    document.execCommand('copy');
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      document.execCommand('insertText', false, text);
      handleEditorInput();
    } catch (err) {
      console.error('Failed to read clipboard contents: ', err);
    }
  };

  const handlePrint = async () => {
    // using html2pdf
    if (!printAreaRef.current) return;
    const element = printAreaRef.current;
    
    // Un-hide print container temporally
    const parentDisplay = element.parentElement!.style.display;
    element.parentElement!.classList.remove('hidden');
    element.parentElement!.style.display = 'block';

    const opt = {
      margin:       10,
      filename:     `${activeBook?.title || 'Book'}.pdf`,
      image:        { type: 'jpeg' as const, quality: 0.98 },
      html2canvas:  { scale: 2, useCORS: true },
      jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' as const }
    };

    try {
      // Need dynamic import or use standard browser download if html2pdf isn't imported at top
      // Wait, we can import html2pdf at the top. Let's do that.
      const html2pdf = (await import('html2pdf.js')).default;
      await html2pdf().set(opt).from(element).save();
    } catch(e) {
      console.error('PDF fail', e);
      window.print();
    } finally {
      element.parentElement!.classList.add('hidden');
      element.parentElement!.style.display = parentDisplay;
    }
  };

  if (activeBook) {
    return (
      <div className="max-w-5xl mx-auto space-y-6 print:m-0 print:p-0 print:max-w-none print:w-full" dir="rtl">
        {/* Editor Header */}
        <div className="no-print bg-blue-600 text-white p-4 rounded-2xl flex flex-wrap items-center justify-between shadow-lg gap-4">
          <div className="flex items-center gap-3">
            <button onClick={() => setActiveBookId(null)} className="p-2 hover:bg-blue-700 rounded-full transition-colors">
              <ArrowRight size={24} />
            </button>
            <h2 className="text-xl font-bold font-urdu truncate max-w-[200px] sm:max-w-md">{activeBook.title}</h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button onClick={() => { localStorage.setItem('nasfi_book_writer_books', JSON.stringify(books)); alert('کتاب محفوظ ہو گئی!'); }} className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl font-bold font-urdu hover:bg-emerald-700 transition-colors shadow-sm">
              <Save size={18} /> محفوظ کریں
            </button>
            <button onClick={handlePrint} className="flex items-center gap-2 bg-neutral-800 text-white px-4 py-2 rounded-xl font-bold font-urdu hover:bg-neutral-900 transition-colors shadow-sm">
              <Printer size={18} /> پی ڈی ایف (PDF)
            </button>
            <button onClick={() => setActiveBookId(null)} className="flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-xl font-bold font-urdu hover:bg-blue-50 transition-colors shadow-sm">
              <ArrowRight size={18} /> بند کریں
            </button>
          </div>
        </div>

        {/* Editor Navigation */}
        <div className="no-print flex gap-2 p-1.5 flex-wrap bg-neutral-100 dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700">
          <button
            onClick={() => setActiveTab('title')}
            className={`flex-1 min-w-[120px] py-2 rounded-xl font-bold font-urdu transition-colors flex items-center justify-center gap-2 ${activeTab === 'title' ? 'bg-white dark:bg-neutral-900 shadow text-blue-600' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'}`}
          >
            <BookIcon size={18} /> سرورق
          </button>
          <button
            onClick={() => setActiveTab('toc')}
            className={`flex-1 min-w-[120px] py-2 rounded-xl font-bold font-urdu transition-colors flex items-center justify-center gap-2 ${activeTab === 'toc' ? 'bg-white dark:bg-neutral-900 shadow text-blue-600' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'}`}
          >
            <List size={18} /> فہرست اور ابواب 
          </button>
          <button
            onClick={() => { setActiveTab('editor'); if(!activeSectionId) setActiveSectionId(activeBook.sections[0]?.id); }}
            className={`flex-1 min-w-[120px] py-2 rounded-xl font-bold font-urdu transition-colors flex items-center justify-center gap-2 ${activeTab === 'editor' ? 'bg-white dark:bg-neutral-900 shadow text-blue-600' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'}`}
          >
            <Edit size={18} /> تحریر (Editor)
          </button>
          <button
            onClick={() => setActiveTab('preview')}
            className={`flex-1 min-w-[120px] py-2 rounded-xl font-bold font-urdu transition-colors flex items-center justify-center gap-2 ${activeTab === 'preview' ? 'bg-white dark:bg-neutral-900 shadow text-emerald-600' : 'text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'}`}
          >
            <Search size={18} /> کتاب دیکھیں
          </button>
        </div>

        {/* Editor Body */}
        <div className="no-print bg-white dark:bg-neutral-900 p-6 rounded-3xl shadow-sm border border-neutral-200 dark:border-neutral-800 min-h-[500px]">
          {activeTab === 'title' && (
            <div className="max-w-md mx-auto space-y-6">
               <div className="space-y-2">
                 <label className="text-sm font-bold text-neutral-500 font-urdu dark:text-neutral-400">سرورق کی تصویر (اختیاری)</label>
                 <label className="block border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-2xl p-8 flex flex-col items-center justify-center text-neutral-500 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-800/50 transition-colors cursor-pointer">
                   <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} />
                   <ImageIcon size={32} className="mb-2 text-blue-500" />
                   <span className="font-urdu text-sm">تصویر اپلوڈ کریں</span>
                 </label>
               </div>
               
               <div className="space-y-4 pt-6 border-t border-neutral-100 dark:border-neutral-800 group relative">
                  <h3 className="text-center font-urdu text-xl font-bold text-neutral-800 dark:text-neutral-200">سرورق کا منظر</h3>
                  <div className="aspect-[1/1.4] relative bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg shadow-inner overflow-hidden flex flex-col items-center justify-center">
                    {activeBook.coverImage ? (
                       <img src={activeBook.coverImage} alt="Cover View" className="absolute inset-0 w-full h-full object-cover opacity-40 dark:opacity-50" />
                    ) : null}
                    <div className="relative z-10 flex flex-col items-center justify-center gap-8 p-8 w-full">
                      <h1 className="text-3xl font-bold font-urdu text-center text-neutral-900 dark:text-neutral-100" style={{ fontFamily: activeBook.globalFont }}>{activeBook.title}</h1>
                      <p className="text-lg font-urdu text-neutral-700 dark:text-neutral-300" style={{ fontFamily: activeBook.globalFont }}>{activeBook.author}</p>
                    </div>
                  </div>
               </div>
            </div>
          )}

          {activeTab === 'toc' && (
             <div className="space-y-6">
              <div className="flex flex-wrap justify-between items-center gap-4 mb-6">
                 <h3 className="font-urdu font-bold text-xl text-neutral-800 dark:text-neutral-200">فہرست کی ترتیبات (ابواب اور اسباق)</h3>
                 <div className="flex gap-2">
                   <button onClick={() => addSection('chapter')} className="flex items-center gap-2 bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 px-4 py-2 rounded-xl text-sm font-bold font-urdu hover:bg-blue-200 transition-colors">
                     <Plus size={16} /> نیا باب
                   </button>
                   <button onClick={() => addSection('lesson')} className="flex items-center gap-2 bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300 px-4 py-2 rounded-xl text-sm font-bold font-urdu hover:bg-emerald-200 transition-colors">
                     <Plus size={16} /> نیا سبق
                   </button>
                 </div>
              </div>

              <div className="space-y-3">
                {activeBook.sections.map((sec, idx) => (
                  <div key={sec.id} className={`flex flex-col sm:flex-row gap-3 items-center border p-3 rounded-xl ${sec.type === 'chapter' ? 'bg-blue-50/50 border-blue-200 dark:bg-blue-900/10 dark:border-blue-900/30' : 'bg-neutral-50 dark:bg-neutral-900/50 border-neutral-200 dark:border-neutral-800 sm:mr-8'}`}>
                    <GripVertical size={20} className="text-neutral-400 cursor-grab shrink-0 hidden sm:block" />
                    <span className="text-xs font-bold font-urdu px-2 py-1 rounded bg-white dark:bg-neutral-800 border shrink-0">{sec.type === 'chapter' ? 'باب' : 'سبق'}</span>
                    <input 
                      type="text" 
                      value={sec.title} 
                      onChange={(e) => updateSection(sec.id, { title: e.target.value })}
                      placeholder="عنوان" 
                      className={`flex-1 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg px-3 py-2 font-urdu outline-none focus:border-blue-500 text-neutral-800 dark:text-neutral-200 ${sec.type === 'chapter' ? 'font-bold' : ''}`}
                    />
                    <div className="flex items-center gap-2">
                       <span className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu whitespace-nowrap">صفحہ:</span>
                       <input 
                         type="number" 
                         value={sec.pageNumber} 
                         onChange={(e) => updateSection(sec.id, { pageNumber: parseInt(e.target.value) || 0 })}
                         className="w-20 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg px-3 py-2 text-center outline-none focus:border-blue-500 text-neutral-800 dark:text-neutral-200"
                       />
                    </div>
                    <button onClick={() => { setActiveSectionId(sec.id); setActiveTab('editor'); }} className="p-2 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg" title="لکھیں">
                       <Edit size={18} />
                    </button>
                    <button onClick={() => deleteSection(sec.id)} disabled={activeBook.sections.length === 1} className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg disabled:opacity-50" title="حذف کریں">
                       <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'editor' && (
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-3 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl">
                 <select 
                   value={activeSectionId || ''} 
                   onChange={(e) => setActiveSectionId(e.target.value)}
                   className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg px-3 py-2 font-urdu text-neutral-800 dark:text-neutral-200 focus:outline-none min-w-[200px]"
                 >
                   {activeBook.sections.map(s => (
                     <option key={s.id} value={s.id}>{s.type === 'chapter' ? `باب: ` : `سبق: `}{s.title}</option>
                   ))}
                 </select>
                 
                 <div className="flex flex-wrap gap-2 items-center">
                   <div className="flex items-center bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-700 overflow-hidden">
                     <button onClick={() => updateActiveBook({ globalFont: "Jameel Noori Nastaleeq, 'Noto Nastaliq Urdu', serif" })} className={`px-3 py-1.5 font-urdu text-sm ${activeBook.globalFont?.includes('Jameel') ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-600' : 'text-neutral-700 dark:text-neutral-300'}`}>جمیل</button>
                     <div className="w-px h-5 bg-neutral-200 dark:bg-neutral-700"></div>
                     <button onClick={() => updateActiveBook({ globalFont: "Mehr Nastaliq Web, 'Noto Nastaliq Urdu', serif" })} className={`px-3 py-1.5 font-urdu text-sm ${activeBook.globalFont?.includes('Mehr') ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-600' : 'text-neutral-700 dark:text-neutral-300'}`}>مہر</button>
                     <div className="w-px h-5 bg-neutral-200 dark:bg-neutral-700"></div>
                     <button onClick={() => updateActiveBook({ globalFont: "Al Qalam, 'Noto Sans Arabic', sans-serif" })} className={`px-3 py-1.5 font-urdu text-sm ${activeBook.globalFont?.includes('Qalam') ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-600' : 'text-neutral-700 dark:text-neutral-300'}`}>القلم</button>
                   </div>
                   
                   <div className="flex items-center gap-1 bg-white dark:bg-neutral-900 rounded-lg border border-neutral-200 dark:border-neutral-700 px-2">
                     <button onClick={() => updateActiveBook({ globalFontSize: Math.max(12, (activeBook.globalFontSize || 24) - 2) })} className="px-2 py-1.5 font-bold font-mono text-neutral-600 dark:text-neutral-400 hover:text-blue-600" title="چھوٹا">-A</button>
                     <span className="text-xs text-neutral-500 w-6 text-center tabular-nums">{activeBook.globalFontSize || 24}</span>
                     <button onClick={() => updateActiveBook({ globalFontSize: Math.min(64, (activeBook.globalFontSize || 24) + 2) })} className="px-2 py-1.5 font-bold font-mono text-neutral-600 dark:text-neutral-400 hover:text-blue-600" title="بڑا">+A</button>
                   </div>
                 </div>
              </div>
              
              <div className="flex flex-wrap items-center gap-1.5 p-2 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 toolbar-btn-container relative z-20">
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('undo'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Undo"><Undo size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('redo'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Redo"><Redo size={16} /></button>
                 <div className="w-px h-5 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>
                 <button onMouseDown={(e) => { e.preventDefault(); handleCopy(); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Copy"><Copy size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); handlePaste(); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Paste"><ClipboardPaste size={16} /></button>
                 <div className="w-px h-5 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('bold'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Bold"><Bold size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('italic'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Italic"><Italic size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('underline'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Underline"><Underline size={16} /></button>
                 
                 <div className="w-px h-5 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>
                 <div className="flex items-center gap-1 border border-neutral-200 dark:border-neutral-700 rounded-lg px-1 bg-white dark:bg-neutral-800">
                   <div className="w-4 h-4 rounded-full border border-neutral-300 bg-red-500 cursor-pointer" onMouseDown={(e) => { e.preventDefault(); execCmd('foreColor', '#ef4444'); }} title="Red"></div>
                   <div className="w-4 h-4 rounded-full border border-neutral-300 bg-blue-500 cursor-pointer" onMouseDown={(e) => { e.preventDefault(); execCmd('foreColor', '#3b82f6'); }} title="Blue"></div>
                   <div className="w-4 h-4 rounded-full border border-neutral-300 bg-green-500 cursor-pointer" onMouseDown={(e) => { e.preventDefault(); execCmd('foreColor', '#22c55e'); }} title="Green"></div>
                   <div className="w-4 h-4 rounded-full border border-neutral-300 bg-black dark:bg-white cursor-pointer" onMouseDown={(e) => { e.preventDefault(); execCmd('foreColor', '#000000'); }} title="Black"></div>
                   <input type="color" className="w-6 h-6 p-0 border-0 cursor-pointer rounded overflow-hidden" onInput={(e) => execCmd('foreColor', e.currentTarget.value)} title="Custom Color"/>
                 </div>
                 <div className="w-px h-5 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>

                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('justifyRight'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Align Right"><AlignRight size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('justifyCenter'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Align Center"><AlignCenter size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('justifyLeft'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Align Left"><AlignLeft size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('justifyFull'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Justify"><AlignJustify size={16} /></button>
                 <div className="w-px h-5 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('formatBlock', 'H1'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded flex items-center justify-center font-bold" title="Heading 1"><Heading1 size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('formatBlock', 'H2'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded flex items-center justify-center font-bold" title="Heading 2"><Heading2 size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('formatBlock', 'H3'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded flex items-center justify-center font-bold" title="Heading 3"><Heading3 size={16} /></button>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('formatBlock', 'P'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded flex items-center justify-center text-xs font-bold font-sans" title="Paragraph">P</button>
                 <div className="w-px h-5 bg-neutral-300 dark:bg-neutral-700 mx-1"></div>
                 <button onMouseDown={(e) => { e.preventDefault(); execCmd('removeFormat'); }} className="p-1.5 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800 rounded" title="Clear Format"><Eraser size={16} /></button>
              </div>

              <div className="bg-neutral-200 dark:bg-neutral-800/50 p-6 sm:p-12 rounded-2xl overflow-y-auto max-h-[70vh] flex justify-center shadow-inner relative z-10 w-full" dir="rtl">
                <div
                  ref={editRef}
                  contentEditable
                  onInput={handleEditorInput}
                  className="w-full max-w-[210mm] min-h-[297mm] p-12 sm:p-[20mm] bg-white text-black shadow-xl editor-a4-page focus:outline-none transition-all rich-text-editor"
                  style={{ 
                    fontFamily: activeBook.globalFont,
                    fontSize: `${activeBook.globalFontSize || 24}px`,
                    lineHeight: 2.2,
                    textAlign: 'right'
                  }}
                />
              </div>
              <style dangerouslySetInnerHTML={{__html: `
                .editor-a4-page {
                   box-shadow: 0 10px 30px rgba(0,0,0,0.1);
                   border: 1px solid #e5e5e5;
                   background-image: repeating-linear-gradient(to bottom, transparent, transparent calc(297mm - 2px), #d1d5db calc(297mm - 2px), #d1d5db 297mm);
                   background-size: 100% 297mm;
                   min-height: 297mm;
                }
                @media print {
                  body * { visibility: hidden; }
                  #printable-book, #printable-book * { visibility: visible; }
                  #printable-book {
                    position: absolute;
                    left: 0;
                    top: 0;
                    width: 210mm;
                    margin: 0;
                    padding: 20mm;
                    border: none;
                    box-shadow: none;
                  }
                  .toolbar-btn-container { display: none !important; }
                  .no-print { display: none !important; }
                }
                .rich-text-editor h1 { font-size: 2em; font-weight: bold; margin-bottom: 0.5em; text-align: center; }
                .rich-text-editor h2 { font-size: 1.5em; font-weight: bold; margin-bottom: 0.5em; }
                .rich-text-editor h3 { font-size: 1.17em; font-weight: bold; margin-bottom: 0.5em; }
                .rich-text-editor p { margin-bottom: 1em; }
                .rich-text-editor:empty:before {
                   content: "یہاں لکھنا شروع کریں...";
                   color: #9ca3af;
                }
              `}}/>
            </div>
          )}

          {activeTab === 'preview' && (
             <div className="bg-neutral-100 dark:bg-neutral-800 p-8 rounded-2xl w-full flex flex-col items-center gap-12 overflow-y-auto max-h-[75vh]" dir="rtl">
               <div className="w-full max-w-[210mm] min-h-[297mm] p-12 sm:p-[20mm] bg-white text-black shadow-2xl relative border-[4px] border-double border-neutral-300">
                 {activeBook.coverImage && (
                    <img src={activeBook.coverImage} alt="Cover View" className="absolute inset-0 w-full h-full object-cover opacity-10" />
                 )}
                 <div className="relative z-10 w-full h-full flex flex-col items-center justify-center text-center mt-32">
                   <h1 className="text-5xl font-bold mb-12 leading-tight font-urdu">{activeBook.title}</h1>
                   <div className="mx-auto w-24 h-1 bg-black mb-12"></div>
                   <h2 className="text-3xl text-neutral-800 font-urdu">{activeBook.author}</h2>
                 </div>
               </div>
               
               <div className="w-full max-w-[210mm] min-h-[297mm] p-12 sm:p-[20mm] bg-white text-black shadow-2xl">
                 <h2 className="text-4xl font-bold text-center mb-12 border-b-2 border-neutral-800 pb-4 mx-auto w-max font-urdu">فہرست مضامین</h2>
                 <div className="space-y-4 font-urdu">
                   {activeBook.sections.sort((a,b) => a.pageNumber - b.pageNumber).map(sec => (
                     <div key={'toc-prev-'+sec.id} className="flex items-end justify-between border-b border-dotted border-neutral-400 pb-2">
                       <span className={sec.type === 'chapter' ? 'font-bold text-2xl' : 'text-xl ms-8'}>{sec.title}</span>
                       <span className="font-bold text-lg px-2">{sec.pageNumber}</span>
                     </div>
                   ))}
                 </div>
               </div>

               {activeBook.sections.sort((a,b) => a.pageNumber - b.pageNumber).map((sec, idx) => (
                 <div key={'prev-sec-'+sec.id} className="w-full max-w-[210mm] min-h-[297mm] p-12 sm:p-[20mm] bg-white text-black shadow-2xl flex flex-col">
                   <h2 className={`text-center font-bold mb-8 border-b-2 border-neutral-800 pb-2 mx-auto w-max font-urdu ${sec.type === 'chapter' ? 'text-4xl border-b-[4px]' : 'text-3xl'}`}>
                     {sec.type === 'chapter' ? `باب: ` : ``}{sec.title}
                   </h2>
                   <div 
                     className="mt-6 flex-1 text-justify font-urdu text-[1.2rem] leading-loose"
                     dangerouslySetInnerHTML={{ __html: sec.content || '' }}
                   />
                   <div className="mt-8 pt-4 border-t border-neutral-200 text-center text-sm font-sans font-bold text-neutral-500">
                     {sec.pageNumber}
                   </div>
                 </div>
               ))}
             </div>
          )}
        </div>

        {/* Hidden Printable Book Container */}
        <div id="printable-book" className="hidden print:block text-black bg-white" style={{ fontFamily: activeBook.globalFont, fontSize: `${activeBook.globalFontSize || 24}px`, lineHeight: 2.2 }} dir="rtl">
           {/* Cover Page */}
           <div className="page-break flex flex-col items-center justify-center min-h-[95vh] text-center p-12 relative border-[16px] border-double border-neutral-800 m-8">
             {activeBook.coverImage && (
                <img src={activeBook.coverImage} alt="Cover View" className="absolute inset-0 w-full h-full object-cover opacity-20" />
             )}
             <div className="relative z-10 w-full max-w-2xl p-12 bg-white/90 shadow-2xl border border-neutral-200 rounded-3xl">
               <h1 className="text-7xl font-bold mb-16 leading-tight">{activeBook.title}</h1>
               <div className="mx-auto w-32 h-1 bg-black mb-16"></div>
               <h2 className="text-4xl text-neutral-800">{activeBook.author}</h2>
             </div>
           </div>

           {/* Table of Contents */}
           <div className="page-break p-16">
             <h2 className="text-5xl font-bold text-center mb-16 border-b-2 border-neutral-800 pb-4 mx-auto w-max">فہرست مضامین</h2>
             <div className="space-y-6 max-w-4xl mx-auto mt-8">
               {activeBook.sections.sort((a,b) => a.pageNumber - b.pageNumber).map(sec => (
                 <div key={'toc-'+sec.id} className="flex items-end justify-between border-b border-dotted border-neutral-400 pb-2">
                   <span className={sec.type === 'chapter' ? 'font-bold text-3xl' : 'text-2xl ms-12'}>{sec.title}</span>
                   <span className="font-bold text-xl px-4">{sec.pageNumber}</span>
                 </div>
               ))}
             </div>
           </div>

           {/* Chapters & Lessons Content */}
           {activeBook.sections.sort((a,b) => a.pageNumber - b.pageNumber).map(sec => (
             <div key={'content-'+sec.id} className="page-break p-16 pt-20">
               <h2 className={`text-center font-bold mb-12 border-b-2 border-neutral-800 pb-4 mx-auto w-max ${sec.type === 'chapter' ? 'text-6xl border-b-[6px]' : 'text-5xl'}`}>
                 {sec.type === 'chapter' ? `باب: ` : ``}{sec.title}
               </h2>
               <div 
                 className="mt-12 rich-text-editor text-justify"
                 style={{ textAlign: 'justify' }}
                 dangerouslySetInnerHTML={{ __html: sec.content || '' }}
               />
               <div className="mt-16 pt-8 border-t border-neutral-200 text-center text-lg font-sans font-bold text-neutral-500">{sec.pageNumber}</div>
             </div>
           ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8" dir="rtl">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-700 to-indigo-600 text-white p-8 rounded-[2.5rem] flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-[100px] -translate-y-1/2 -translate-x-1/2 pointer-events-none"></div>
        <div className="flex items-center gap-5 relative z-10 text-center md:text-right w-full">
          <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center shrink-0 hidden md:flex">
             <BookIcon size={32} className="text-white" />
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-extrabold font-urdu mb-2 text-white">نسفی کتاب کاوش</h2>
            <p className="text-blue-100 text-base md:text-lg font-urdu opacity-90 max-w-xl">
              اپنی کتابیں تصنیف کریں، فہرست ترتیب دیں، سرورق شامل کریں، اور کسٹم اردو و عربی فونٹس کا استعمال کرتے ہوئے اپنی تحریر کو خوبصورت بنائیں۔
            </p>
          </div>
        </div>
      </div>

      {/* Main Dashboard */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-4 items-stretch">
          <div className="relative flex-1 group">
            <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-neutral-400 group-focus-within:text-blue-500 transition-colors" size={22} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="اپنی کتابیں تلاش کریں..."
              className="w-full pl-6 pr-14 py-4 bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 rounded-2xl text-lg font-urdu focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none shadow-sm transition-all text-neutral-800 dark:text-neutral-100"
            />
          </div>
          <button
            onClick={() => setIsCreating(true)}
            className="flex items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg font-bold font-urdu transition-colors shadow-lg hover:shadow-blue-600/25 shrink-0"
          >
            <Plus size={24} /> نئی کتاب تصنیف کریں
          </button>
        </div>

        {/* Books Grid */}
        {books.length > 0 ? (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence>
              {filteredBooks.map((book) => (
                <motion.div
                  layout
                  key={book.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  onClick={() => setActiveBookId(book.id)}
                  className="bg-white dark:bg-neutral-900 border-2 border-neutral-200 dark:border-neutral-800 rounded-3xl p-5 flex flex-col gap-4 cursor-pointer hover:border-blue-500 hover:shadow-xl hover:-translate-y-1 transition-all group overflow-hidden relative"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full blur-2xl group-hover:bg-blue-500/10 transition-colors"></div>
                  
                  <div className="aspect-[3/4] bg-neutral-100 dark:bg-neutral-800 rounded-xl flex flex-col items-center justify-center p-4 shadow-inner relative overflow-hidden">
                     {book.coverImage ? (
                        <img src={book.coverImage} alt="Cover" className="absolute inset-0 w-full h-full object-cover" />
                     ) : (
                        <BookIcon size={48} className="text-blue-200 dark:text-neutral-700" />
                     )}
                  </div>
                  
                  <div className="text-center relative z-10">
                    <h3 className="font-bold font-urdu text-lg text-neutral-800 dark:text-neutral-100 line-clamp-1 mb-1">{book.title}</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 font-urdu">{book.author}</p>
                    <div className="mt-3 flex justify-center gap-2">
                       <span className="px-2 py-0.5 bg-blue-50 dark:bg-neutral-800 text-blue-600 dark:text-neutral-300 text-xs rounded-full font-bold">
                         {book.sections.length} ابواب / اسباق
                       </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        ) : (
          <div className="py-24 text-center border-2 border-dashed border-neutral-300 dark:border-neutral-700 rounded-[2.5rem] bg-neutral-50/50 dark:bg-neutral-900/20">
            <div className="w-24 h-24 bg-blue-100 dark:bg-neutral-800 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
               <BookIcon size={48} />
            </div>
            <h3 className="font-bold font-urdu text-2xl text-neutral-800 dark:text-neutral-200 mb-2">کوئی کتاب موجود نہیں</h3>
            <p className="font-urdu text-neutral-500 text-lg">آغاز کرنے کے لیے "نئی کتاب تصنیف کریں" پر کلک کریں۔</p>
          </div>
        )}
      </div>

      {/* Create Book Modal */}
      <AnimatePresence>
        {isCreating && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
              onClick={() => setIsCreating(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white dark:bg-neutral-900 w-full max-w-lg rounded-[2rem] shadow-2xl overflow-hidden border border-neutral-200 dark:border-neutral-800"
            >
              <div className="bg-blue-600 p-6 text-center text-white relative">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl -translate-y-1/2 translate-x-1/2"></div>
                <h2 className="text-3xl font-bold font-urdu relative z-10 mt-2">نئی کتاب</h2>
              </div>
              
              <form onSubmit={handleCreateBook} className="p-8 space-y-6">
                <div>
                  <label className="block text-sm font-bold font-urdu text-neutral-600 dark:text-neutral-400 mb-2">کتاب کا نام</label>
                  <input
                    type="text"
                    required
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="مثال: دیوانِ غالب"
                    className="w-full py-4 px-4 bg-neutral-50 dark:bg-neutral-950 border-2 border-neutral-200 dark:border-neutral-800 rounded-xl text-lg font-urdu focus:border-blue-500 outline-none text-neutral-900 dark:text-neutral-100"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold font-urdu text-neutral-600 dark:text-neutral-400 mb-2">مصنف کا نام</label>
                  <input
                    type="text"
                    value={newAuthor}
                    onChange={(e) => setNewAuthor(e.target.value)}
                    placeholder="مثال: مرزا اسد اللہ خان غالب"
                    className="w-full py-4 px-4 bg-neutral-50 dark:bg-neutral-950 border-2 border-neutral-200 dark:border-neutral-800 rounded-xl text-lg font-urdu focus:border-blue-500 outline-none text-neutral-900 dark:text-neutral-100"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-bold font-urdu text-neutral-600 dark:text-neutral-400">زبان</label>
                  <div className="flex gap-4">
                    <label className={`flex-1 flex items-center justify-center gap-3 py-4 border-2 rounded-xl cursor-pointer transition-colors ${newLanguage === 'urdu' ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20' : 'border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-950'}`}>
                      <input
                        type="radio"
                        name="language"
                        value="urdu"
                        checked={newLanguage === 'urdu'}
                        onChange={() => setNewLanguage('urdu')}
                        className="w-5 h-5 text-blue-600"
                      />
                      <span className="font-urdu text-lg font-bold text-neutral-800 dark:text-neutral-200">اردو</span>
                    </label>
                    <label className={`flex-1 flex items-center justify-center gap-3 py-4 border-2 rounded-xl cursor-pointer transition-colors ${newLanguage === 'arabic' ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20' : 'border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-950'}`}>
                      <input
                        type="radio"
                        name="language"
                        value="arabic"
                        checked={newLanguage === 'arabic'}
                        onChange={() => setNewLanguage('arabic')}
                        className="w-5 h-5 text-blue-600"
                      />
                      <span className="font-urdu text-lg font-bold text-neutral-800 dark:text-neutral-200">عربی</span>
                    </label>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex gap-3">
                  <button
                    type="button"
                    onClick={() => setIsCreating(false)}
                    className="flex-1 px-6 py-4 rounded-xl font-bold font-urdu bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-300 transition-colors"
                  >
                    منسوخ کریں
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl font-bold font-urdu transition-colors shadow-lg hover:shadow-blue-600/30"
                  >
                    محفوظ کریں
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
