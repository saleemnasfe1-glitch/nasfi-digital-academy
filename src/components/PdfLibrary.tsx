import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { BookOpen, Search, DownloadCloud, Eye, Heart, X, ChevronLeft, ChevronRight, Type, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PremiumModal } from './PremiumModal';
import { Book } from '../types';
import { AdBlock } from './AdBlock';

export const PdfLibrary: React.FC = () => {
  const { language, books, incrementBookDownloads, user, addBookmark, removeBookmark, purchaseRequests, previewAsStudent } = useApp();

  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
  // PDF Viewer Modal States
  const [activeViewerBookId, setActiveViewerBookId] = useState<string | null>(null);
  const [viewerPage, setViewerPage] = useState(1);
  const [viewerFontSize, setViewerFontSize] = useState<number>(15);
  const [viewerBg, setViewerBg] = useState<'parchment' | 'white' | 'dark'>('parchment');
  const [premiumModalBook, setPremiumModalBook] = useState<Book | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const selectedBook = books.find((b) => b.id === activeViewerBookId);

  // Check if a book is unlocked for the current user
  const hasBookAccess = (book: Book) => {
    if (user?.role === 'admin' && !previewAsStudent) return true;
    if (!book.isPremium && !book.isPaid) return true;
    return (purchaseRequests || []).some(
      (req) =>
        req.userId === (user?.email || 'guest') &&
        req.itemId === book.id &&
        req.itemType === 'book' &&
        req.status === 'approved'
    );
  };

  // Derive all categories dynamically
  const categories = Array.from(new Set(books.map((b) => b.category?.[language] || 'All')));

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title?.[language]?.toLowerCase().includes(searchText.toLowerCase()) ||
      book.author?.toLowerCase().includes(searchText.toLowerCase());
    
    const matchesCategory = selectedCategory ? book.category[language] === selectedCategory : true;

    return matchesSearch && matchesCategory;
  });

  const handleRead = (book: Book) => {
    if ((book.isPremium || book.isPaid) && !hasBookAccess(book)) {
      setPremiumModalBook(book);
    } else {
      // If it is a real PDF file URL, open it in a new tab for native high-fidelity rendering
      if (book.pdfUrl && book.pdfUrl !== '#' && !book.pdfUrl.includes('images.unsplash.com')) {
        window.open(book.pdfUrl, '_blank');
      }
      setActiveViewerBookId(book.id);
      setViewerPage(1);
    }
  };

  const handleDownload = (book: Book) => {
    if ((book.isPremium || book.isPaid) && !hasBookAccess(book)) {
      setPremiumModalBook(book);
      return;
    }
    incrementBookDownloads(book.id);
    
    // Trigger real browser file download or open-in-tab for genuine PDF URLs
    if (book.pdfUrl && book.pdfUrl !== '#' && !book.pdfUrl.includes('images.unsplash.com')) {
      const link = document.createElement('a');
      link.href = book.pdfUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.download = `${book.title[language] || 'book'}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
    
    // Simulate real file download in the browser safely with alerts or success messages
    const modalFeedback = document.createElement('div');
    modalFeedback.className = "fixed bottom-5 left-5 z-50 bg-emerald-600 text-white text-xs px-4 py-2.5 rounded-xl shadow-xl font-urdu";
    modalFeedback.innerText = translations[language].download_success;
    document.body.appendChild(modalFeedback);
    
    setTimeout(() => {
      modalFeedback.remove();
    }, 3000);
  };

  const toggleFavorite = (bookId: string) => {
    if (user.bookmarks.includes(bookId)) {
      removeBookmark(bookId);
    } else {
      addBookmark(bookId);
    }
  };

  // Simulated content per page of books, matching the targets
  const getBookSimContent = (bookId: string, pageNum: number) => {
    if (bookId === 'pdf-tajweed-guide') {
      return {
        title: `تجوید القرآن - سبق نمبر ${pageNum}`,
        text: `یہ مخرج نمبر ${pageNum} کے احکام ہیں۔ مخارج کی درست ادائیگی نمازِ تلاوت کی روح ہوتی ہے۔ تلاوت کرتے ہوئے لہنِ خفی (چھوٹی غلطیوں) اور لہنِ جلی (بڑی غلطیوں) سے بچنا اہم ترین فریضہ ہے۔\n\nنظم تجوید:\n"مخارج الحروف سبعہ عشر\nعلی الذی یختارہ من اختبر"`,
      };
    } else {
      return {
        title: `عربی قواعد خلاصہ - صفحہ ${pageNum}`,
        text: `عربی گرائمر کے قاعدہ نمبر ${pageNum} کا خلاصہ: جب کوئی حرفِ جر کسی اسم پر داخل ہوتا ہے تو اسے کسرہ (زیر) دیتا ہے۔ اسے مضاف اور مضاف الیہ بنانے کے قوانین کا اطلاق بھی کہا جاتا ہے۔\n\nمثال:\n"بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ"`,
      };
    }
  };

  return (
    <div className="space-y-6 md:space-y-8">
      
      {/* Title block */}
      <div className="border-b border-neutral-100 dark:border-neutral-800 pb-2">
        <h2 className="text-2xl font-bold text-emerald-800 dark:text-emerald-400 font-urdu leading-tight">
          {translations[language].pdf_library_title}
        </h2>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu mt-0.5">
          قاری محمد سلیم نسفی صاحب کی تحریر کردہ منفرد کتب اور درسی نوٹس مفت آن لائن پڑھیں اور پی ڈی ایف فارمیٹ میں ڈاؤن لوڈ کریں۔
        </p>
      </div>

      {/* Search and Filters Hub */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
          <input
            id="pdf-search-input"
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={translations[language].search_pdf}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs outline-none focus:border-emerald-500 select-all font-urdu"
          />
        </div>

        {/* Dynamic Category Tabs */}
        <div className="flex flex-wrap gap-2">
          <button
            id={`pdf-cat-all`}
            onClick={() => setSelectedCategory(null)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-urdu transition-all cursor-pointer ${
              selectedCategory === null
                ? 'bg-emerald-600 text-white font-bold'
                : 'bg-neutral-105 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
            }`}
          >
            تمام کتب
          </button>
          {categories.map((cat, idx) => (
            <button
              key={idx}
              id={`pdf-cat-${idx}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold font-urdu transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-emerald-600 text-white font-bold'
                  : 'bg-neutral-105 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Google AdSense high-conversion ad zone above pdf books */}
      <div className="w-full">
        <AdBlock slotId="8821034567" format="auto" responsive={true} className="shadow-sm border-emerald-500/10" />
      </div>

      {/* Bookcase Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredBooks.map((book) => {
          const isFaved = user.bookmarks.includes(book.id);
          const hasCover = book.coverImage && book.coverImage.trim() !== "" && !brokenImages[book.id];

          return (
            <div
              key={book.id}
              className="rounded-3xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-md flex flex-col justify-between hover:border-emerald-500/10 group transition-all"
            >
              <div className="p-5 flex gap-4">
                
                {/* 3D Book Cover Container with beautiful animated gradient fallback or picture */}
                <div className="relative h-32 w-24 flex-shrink-0 [perspective:800px] select-none">
                  <div className="relative h-full w-full rounded-r-lg rounded-l shadow-[4px_6px_12px_rgba(0,0,0,0.22)] border-y border-r border-neutral-200/25 dark:border-neutral-800/40 bg-neutral-100 dark:bg-neutral-800 transition-all duration-500 ease-out origin-right group-hover:[transform:rotateY(16deg)_translateZ(4px)] group-hover:shadow-[12px_16px_24px_rgba(0,0,0,0.38)] overflow-hidden flex items-center justify-center">
                    
                    {/* Culturally authentic Right-side Spine Crease for Arabic/Urdu Book Binding */}
                    <div className="absolute right-0 top-0 h-full w-2 bg-gradient-to-l from-black/40 via-white/10 to-transparent z-20 border-r border-black/15" />
                    <div className="absolute right-2 top-0 h-full w-[1px] bg-black/15 z-20" />

                    {/* Left Page Edge simulation to give a real 3D depth thickness on rotation */}
                    <div className="absolute left-0 top-0 h-full w-[3px] bg-gradient-to-r from-neutral-300 via-neutral-100 to-transparent dark:from-neutral-700 dark:via-neutral-900 dark:to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {!hasCover ? (
                      /* Stunning Animated Gradient Fallback Leather-bound Cover */
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-800 via-teal-900 to-amber-950 animate-gradient flex flex-col justify-between p-2.5 text-white text-center shadow-inner">
                        {/* Shimmer light sweep overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.8s_infinite] pointer-events-none" />
                        
                        <div className="border border-amber-400/35 rounded-md p-1 flex-1 flex flex-col justify-between h-full relative z-10">
                          <span className="text-[7px] text-amber-300 font-extrabold uppercase tracking-wider block font-mono">
                            {book.category[language]}
                          </span>
                          <div className="text-[10px] font-urdu font-extrabold leading-snug line-clamp-3 text-amber-50 my-auto drop-shadow-sm">
                            {book.title[language]}
                          </div>
                          <span className="text-[7px] text-emerald-200/90 font-urdu block truncate">
                            {book.author}
                          </span>
                        </div>
                      </div>
                    ) : (
                      /* High-fidelity Photo Cover with spine shade overlay */
                      <div className="absolute inset-0 w-full h-full">
                        {/* Subtle inner golden border overlay */}
                        <div className="absolute inset-1.5 border border-white/20 rounded-md pointer-events-none z-10" />
                        {/* Shimmer light sweep overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1.8s_infinite] pointer-events-none z-10" />
                        
                        <img
                          src={book.coverImage}
                          alt={book.title[language]}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover group-hover:scale-105 transition-all duration-500"
                          onError={() => setBrokenImages(prev => ({ ...prev, [book.id]: true }))}
                        />
                      </div>
                    )}
                  </div>

                  {/* Bookmark Heart Button placed on top left of the 3D sleeve */}
                  <button
                    id={`pdf-bookmark-btn-${book.id}`}
                    onClick={() => toggleFavorite(book.id)}
                    className="absolute top-1.5 left-1.5 p-1 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-sm text-rose-500 shadow-md hover:scale-110 transition-all cursor-pointer z-30"
                  >
                    <Heart fill={isFaved ? 'currentColor' : 'none'} size={11} className={isFaved ? 'text-rose-500' : 'text-rose-400'} />
                  </button>
                </div>

                {/* Book Meta Details */}
                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex flex-wrap gap-1">
                    <span className="text-[9px] uppercase font-extrabold text-emerald-700 bg-emerald-50 dark:bg-emerald-955/30 px-2 py-0.5 rounded-md inline-block">
                      {book.category[language]}
                    </span>
                    {book.isPremium && (
                      <span className="text-[9px] uppercase font-extrabold text-amber-600 bg-amber-50 dark:bg-amber-955/30 px-2 py-0.5 rounded-md inline-flex items-center gap-0.5">
                        <Sparkles size={9} className="text-amber-500 animate-pulse" />
                        پریمیم کتاب {book.pricing?.lifetime ? `(Rs. ${book.pricing.lifetime})` : '(Premium)'}
                      </span>
                    )}
                    {book.isPaid && (
                      <span className="text-[9px] uppercase font-extrabold text-rose-600 bg-rose-50 dark:bg-rose-955/30 px-2 py-0.5 rounded-md inline-flex items-center gap-0.5">
                        <Sparkles size={9} className="text-rose-500 animate-pulse" />
                        قیمت کتاب: {book.price ? `Rs. ${book.price}` : 'Paid'}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-xs font-urdu text-neutral-800 dark:text-neutral-100 leading-snug line-clamp-2">
                    {book.title[language]}
                  </h3>
                  <p className="text-[10px] text-neutral-450 dark:text-neutral-400 font-urdu truncate">{translations[language].author}: {book.author}</p>
                  <div 
                    className="text-[11px] text-neutral-500 dark:text-neutral-400 line-clamp-2 font-urdu prose prose-sm dark:prose-invert max-w-none prose-p:my-0 pb-1"
                    dangerouslySetInnerHTML={{ __html: book.description[language] }}
                  />
                </div>
              </div>

              {/* Bottom detail action links - Restructured for spacious design */}
              <div className="border-t border-neutral-100 dark:border-neutral-800/80 px-5 py-3.5 bg-neutral-50/50 dark:bg-neutral-900/40 space-y-3">
                <div className="flex items-center justify-between text-[11px] text-neutral-500 font-medium font-urdu">
                  <div className="flex gap-3">
                    <span>سائز: {book.fileSize}</span>
                    <span>صفحات: {book.pages}</span>
                  </div>
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">ڈاؤن لوڈز: {book.downloadCount}</span>
                </div>
                
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2">
                    <button
                      id={`pdf-read-${book.id}`}
                      onClick={() => handleRead(book)}
                      className="flex-1 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white transition-all text-[11px] font-bold font-urdu flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg cursor-pointer"
                    >
                      <BookOpen size={14} />
                      {(book.isPremium || book.isPaid) && !hasBookAccess(book) 
                        ? (book.isPaid ? `خریدیں (Rs. ${book.price || 0})` : 'پریمیم ایکسس') 
                        : 'کتاب پڑھیں'}
                    </button>
                    <button
                      id={`pdf-download-${book.id}`}
                      onClick={() => handleDownload(book)}
                      className="flex-1 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white transition-all text-[11px] font-bold font-urdu flex items-center justify-center gap-1.5 shadow-md hover:shadow-lg cursor-pointer"
                    >
                      <DownloadCloud size={14} />
                      {book.isPremium && !hasBookAccess(book) ? 'بائی ناؤ (خریدیں)' : 'ڈاؤنلوڈ کریں'}
                    </button>
                  </div>
                  {book.relatedLinkUrl && (
                    <a
                      href={book.relatedLinkUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="w-full py-1.5 rounded-xl border border-rose-200 dark:border-rose-900 bg-rose-50 dark:bg-rose-900/10 hover:bg-rose-100 text-rose-600 dark:text-rose-400 transition-all text-[10px] font-extrabold font-urdu flex items-center justify-center gap-1 cursor-pointer"
                    >
                      <span>▶</span> {book.relatedLinkLabel || 'متعلقہ ویڈیو لیکچر دیکھیں'}
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <PremiumModal
        isOpen={!!premiumModalBook}
        onClose={() => setPremiumModalBook(null)}
        title={premiumModalBook?.title?.[language] || 'Premium Book'}
        type="book"
        itemId={premiumModalBook?.id}
        isSubscription={false}
        priceLifetime={premiumModalBook?.isPaid ? String(premiumModalBook?.price || '') : premiumModalBook?.pricing?.lifetime}
      />

      {/* HIGHLY-POLISHED CUSTOM ONLINE E-BOOK READER MODULE */}
      <AnimatePresence>
        {activeViewerBookId && selectedBook && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl h-[85vh] rounded-3xl border border-amber-500/10 bg-white dark:bg-neutral-900 overflow-hidden flex flex-col justify-between shadow-2xl"
            >
              
              {/* E-book Header Toolbar */}
              <div className="border-b border-neutral-105 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-5 py-3.5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="bg-amber-500/10 p-1.5 rounded-lg text-amber-500">
                    <BookOpen size={16} />
                  </div>
                  <h3 className="font-extrabold text-xs font-urdu text-neutral-800 dark:text-neutral-100 line-clamp-1 max-w-[250px] md:max-w-md">
                    {selectedBook.title[language]}
                  </h3>
                </div>

                {/* Font customization bar */}
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 border border-neutral-200 dark:border-neutral-700 rounded-lg p-0.5">
                    <button
                      id="reader-theme-parchment"
                      onClick={() => setViewerBg('parchment')}
                      className={`h-5 w-5 rounded bg-[#f5efe0] border-2 ${viewerBg === 'parchment' ? 'border-amber-500' : 'border-transparent'}`}
                      title="Parchment Page"
                    />
                    <button
                      id="reader-theme-white"
                      onClick={() => setViewerBg('white')}
                      className={`h-5 w-5 rounded bg-white border-2 border-neutral-250 ${viewerBg === 'white' ? 'border-emerald-600' : 'border-transparent'}`}
                      title="White Page"
                    />
                    <button
                      id="reader-theme-dark"
                      onClick={() => setViewerBg('dark')}
                      className={`h-5 w-5 rounded bg-neutral-850 border-2 ${viewerBg === 'dark' ? 'border-amber-500' : 'border-transparent'}`}
                      title="Dark Page"
                    />
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      id="reader-font-dec"
                      onClick={() => setViewerFontSize(Math.max(12, viewerFontSize - 1.5))}
                      className="p-1 bg-neutral-100 dark:bg-neutral-800 rounded text-xs text-neutral-500"
                    >
                      A-
                    </button>
                    <Type size={12} className="text-neutral-400 mx-0.5" />
                    <button
                      id="reader-font-inc"
                      onClick={() => setViewerFontSize(Math.min(24, viewerFontSize + 1.5))}
                      className="p-1 bg-neutral-100 dark:bg-neutral-800 rounded text-xs text-neutral-500"
                    >
                      A+
                    </button>
                  </div>

                  <button
                    id="close-reader"
                    onClick={() => setActiveViewerBookId(null)}
                    className="p-1 rounded-full text-neutral-450 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    <X size={18} />
                  </button>
                </div>
              </div>

              {/* simulated E-Book canvas or real PDF iframe */}
              {selectedBook.pdfUrl && selectedBook.pdfUrl !== '#' && !selectedBook.pdfUrl.includes('images.unsplash.com') ? (
                <div className="flex-1 flex flex-col bg-neutral-105 dark:bg-neutral-950 relative min-h-[50vh]">
                  <iframe
                    src={selectedBook.pdfUrl}
                    className="w-full h-full border-0 min-h-[50vh]"
                    title={selectedBook.title[language]}
                  />
                  {/* Float fallback link button */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/95 dark:bg-neutral-900/95 backdrop-blur-sm border border-neutral-200 dark:border-neutral-800 px-4 py-2 rounded-xl shadow-xl flex items-center gap-3 z-10">
                    <span className="text-[10px] text-neutral-500 font-urdu hidden md:inline">پی ڈی ایف لوڈ نہیں ہوئی؟</span>
                    <a
                      href={selectedBook.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-bold font-urdu transition-all shadow-sm"
                    >
                      نئے ٹیب میں کھولیں (Open PDF)
                    </a>
                  </div>
                </div>
              ) : (
                <div
                  className={`flex-1 p-6 overflow-y-auto flex flex-col items-center justify-center transition-all ${
                    viewerBg === 'parchment'
                      ? 'bg-[#f7f2e8] text-amber-950 font-serif'
                      : viewerBg === 'white'
                      ? 'bg-white text-neutral-850 font-sans'
                      : 'bg-neutral-950 text-neutral-300 font-sans'
                  }`}
                >
                  <div className="w-full max-w-xl text-center space-y-6">
                    
                    {/* Gold frame decorations */}
                    <div className="inline-flex items-center justify-center gap-2 mx-auto text-amber-500/70">
                      <Sparkles size={14} />
                      <span className="text-[10px] uppercase font-bold tracking-widest font-mono">
                        {getBookSimContent(selectedBook.id, viewerPage).title}
                      </span>
                      <Sparkles size={14} />
                    </div>

                    {/* Body Text */}
                    <blockquote
                      className="font-urdu leading-loose text-center py-6 border-t border-b border-amber-500/10 italic"
                      style={{ fontSize: `${viewerFontSize}px` }}
                    >
                      {getBookSimContent(selectedBook.id, viewerPage).text}
                    </blockquote>

                    <p className="text-[9.5px] italic text-neutral-400">
                      * صفحہ پلٹنے کے لیے نیچے دیے گئے بٹنوں کا استعمال کریں۔
                    </p>
                  </div>
                </div>
              )}

              {/* Bottom Pagination controls */}
              <div className="border-t border-neutral-105 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-5 py-3.5 flex items-center justify-between">
                <button
                  id="reader-page-prev"
                  disabled={viewerPage <= 1}
                  onClick={() => setViewerPage((prev) => Math.max(1, prev - 1))}
                  className="flex items-center gap-1 text-xs font-bold text-neutral-500 disabled:opacity-30 cursor-pointer"
                >
                  <ChevronRight size={16} />
                  پچھلا صفحہ
                </button>

                <span className="text-xs font-bold text-neutral-400 uppercase font-mono">
                  Page {viewerPage} / {selectedBook.pages}
                </span>

                <button
                  id="reader-page-next"
                  disabled={viewerPage >= selectedBook.pages}
                  onClick={() => setViewerPage((prev) => Math.min(selectedBook.pages, prev + 1))}
                  className="flex items-center gap-1 text-xs font-bold text-neutral-500 disabled:opacity-30 cursor-pointer"
                >
                  اگلا صفحہ
                  <ChevronLeft size={16} />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
