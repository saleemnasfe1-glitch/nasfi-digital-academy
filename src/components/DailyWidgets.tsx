import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { BookOpen, Sparkles, AlertCircle, Headphones, Compass, ArrowRight, HelpCircle, X, ChevronRight, Hash, Share2, Check, Printer, History, Download, Bookmark } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { HijriConverter } from './HijriConverter';

export const DailyWidgets: React.FC = () => {
  const { language, quranicWords, tajweedSamples, quranicSentences, wazaif, academicNotes, dailyDuas, dailyHadiths, clickAudio, chimeAudio, user, addBookmark, removeBookmark } = useApp();

  const [activeWordId, setActiveWordId] = useState<string | null>(null);
  const [activeTajweedId, setActiveTajweedId] = useState<string | null>(null);
  const [activeSentenceId, setActiveSentenceId] = useState<string | null>(null);
  const [activeDuaId, setActiveDuaId] = useState<string | null>(null);
  const [activeWazifaId, setActiveWazifaId] = useState<string | null>(null);

  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showArchive, setShowArchive] = useState(false);
  const [archiveType, setArchiveType] = useState<'word' | 'tajweed' | 'sentence' | 'ayat' | 'hadith' | 'dua' | 'wazifa'>('word');

  // Dynamically resolve details based either on active selection or fallback to current latest index
  const wordDetails = quranicWords.find(w => w.id === activeWordId) || quranicWords[0];
  const tajweedDetails = tajweedSamples.find(t => t.id === activeTajweedId) || tajweedSamples[0];
  const sentenceDetails = quranicSentences.find(s => s.id === activeSentenceId) || quranicSentences[0];
  const activeDuaDetails = dailyDuas.find(d => d.id === activeDuaId);
  const activeWazifaDetails = wazaif.find(w => w.id === activeWazifaId);
  
  const ayatList = academicNotes.filter(n => n.category === 'ayat');
  
  const ayatDetails = ayatList.find(a => true) || ayatList[0];
  const hadithDetails = dailyHadiths[0];
  const duaDetails = dailyDuas[0];
  const wazifaDetails = wazaif[0];

  const handlePrintElement = (title: string, htmlContent: string) => {
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>${title} - نسفی ڈیجیٹل اکیڈمی</title>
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
              .cert-card {
                border: 6px double #059669;
                padding: 30px;
                border-radius: 16px;
                background: #fff;
                max-width: 650px;
                margin: 0 auto;
                box-shadow: 0 4px 10px rgba(0,0,0,0.05);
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
                font-size: 28px;
                color: #047857;
                margin: 20px 0;
              }
              .subtitle {
                font-size: 15px;
                color: #b45309;
              }
              .content {
                font-size: 13px;
                line-height: 1.8;
                margin: 20px 0;
              }
              .footer {
                margin-top: 30px;
                border-top: 1px solid #eee;
                padding-top: 15px;
                font-size: 11px;
                color: #666;
              }
              .noweb {
                margin-top: 10px;
                font-size: 10px;
                color: #999;
                font-style: italic;
              }
            </style>
          </head>
          <body>
            <div class="cert-card">
              ${htmlContent}
              <div class="footer">
                <p>مدرس و سرپرست: <strong>قاری محمد سلیم نسفی</strong></p>
                <p class="noweb">آن لائن اکیڈمی پورٹل: <strong>${window.location.origin}</strong></p>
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

  const handlePrintWord = (word: typeof wordDetails) => {
    if (!word) return;
    const html = `
      <div style="text-align: center;">
        <span class="badge">قرآن مجید کا منتخب کلمہ</span>
        <h1 class="title">${word.word}</h1>
        <p class="subtitle">ترجمہ و معنی: <strong>${word.translation[language]}</strong></p>
      </div>
      <div class="content" style="margin-top: 25px;">
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
          <tr style="background: #f0fdf4;">
            <th style="padding: 10px; border: 1px solid #eee; text-align: right;">کلمہ کی نوعیت (Type)</th>
            <td style="padding: 10px; border: 1px solid #eee;">${word.wordType === 'ism' ? 'اسم (Noun)' : word.wordType === 'fi\'l' ? 'فعل (Verb)' : 'حرف (Particle)'}</td>
          </tr>
          <tr>
            <th style="padding: 10px; border: 1px solid #eee; text-align: right;">عربی صیغہ (Form)</th>
            <td style="padding: 10px; border: 1px solid #eee;">${word.seegah}</td>
          </tr>
          <tr style="background: #f0fdf4;">
            <th style="padding: 10px; border: 1px solid #eee; text-align: right;">مادّہ / جڑ (Root Letters)</th>
            <td style="padding: 10px; border: 1px solid #eee; font-weight: bold;">${word.rootWord || ''}</td>
          </tr>
        </table>
        
        <div style="background: #f0fdf4; padding: 15px; border-radius: 10px; border-right: 5px solid #059669; margin-top: 15px;">
          <strong>تفصیلی نحوی و علمی تشریح:</strong><br/>
          <p style="margin-top: 5px; line-height: 1.8;">${word.rules || ''}</p>
        </div>
      </div>
    `;
    handlePrintElement(`قرآنی لفظ - ${word.word}`, html);
  };

  const handlePrintTajweed = (sample: typeof tajweedDetails) => {
    if (!sample) return;
    const html = `
      <div style="text-align: center;">
        <span class="badge">${sample.ruleType.toUpperCase()} - تجویڈی سبق</span>
        <h1 class="title">${sample.text}</h1>
        <p class="subtitle">تجوید قانون: <strong>${sample.tajweedRule}</strong></p>
      </div>
      <div class="content" style="margin-top: 25px;">
        <div style="padding: 10px; border: 1px solid #eee; border-radius: 8px; margin-bottom: 12px;">
          <strong>مخرجی قانون (Articulation Point):</strong><br/>
          <p style="margin-top: 4px;">${sample.pronunciationPoint}</p>
        </div>
        <div style="padding: 10px; border: 1px solid #eee; border-radius: 8px; margin-bottom: 12px;">
          <strong>صفات (Traits):</strong><br/>
          <p style="margin-top: 4px;">${sample.attributes}</p>
        </div>
        <div style="background: #fdf3e7; padding: 15px; border-radius: 10px; border-right: 5px solid #d97706; margin-top: 15px;">
          <strong>تلفظ کے طریقے اور علمی وضاحت:</strong><br/>
          <p style="margin-top: 5px; line-height: 1.8;">${sample.explanation[language]}</p>
        </div>
      </div>
    `;
    handlePrintElement(`تجوید قاعدہ - ${sample.text}`, html);
  };

  const handlePrintSentence = (sentence: typeof sentenceDetails) => {
    if (!sentence) return;
    let rows = '';
    sentence.wordByWord.forEach(row => {
      rows += `
        <tr>
          <td style="padding: 8px; border: 1px solid #eee; font-weight: bold;">${row.word}</td>
          <td style="padding: 8px; border: 1px solid #eee; color: #4338ca;">${row.role}</td>
        </tr>
      `;
    });
    const html = `
      <div style="text-align: center;">
        <span class="badge">آیت مبارکہ کی ترکیبِ نحوی</span>
        <h1 class="title" style="font-size: 22px;">${sentence.sentence}</h1>
        <p class="subtitle">ترجمہ: <strong>${sentence.translation[language]}</strong></p>
      </div>
      <div class="content" style="margin-top: 25px;">
        <h3 style="color: #4338ca; border-bottom: 2px solid #eee; padding-bottom: 5px;">کلمات کی نحوی تراکیب (Details Breakdown)</h3>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; text-align: right;">
          <thead>
            <tr style="background: #e0e7ff;">
              <th style="padding: 8px; border: 1px solid #eee;">کلمہ مبارکہ</th>
              <th style="padding: 8px; border: 1px solid #eee;">نحوی کردار (Grammar Role)</th>
            </tr>
          </thead>
          <tbody>
            ${rows}
          </tbody>
        </table>
        
        <div style="background: #e0e7ff; padding: 15px; border-radius: 10px; border-right: 5px solid #4338ca; margin-top: 15px;">
          <strong>مجموعی ترکیبِ نحوی حاصل:</strong><br/>
          <p style="margin-top: 5px; line-height: 1.8;">${sentence.finalCompositionUr}</p>
        </div>
        
        <div style="background: #f3f4f6; padding: 15px; border-radius: 10px; margin-top: 15px;">
          <strong>علمی حواشی و نحوی فوائد:</strong><br/>
          <p style="margin-top: 5px; line-height: 1.8;">${sentence.explanation[language]}</p>
        </div>
      </div>
    `;
    handlePrintElement(`ترکیب نحوی - ${sentence.sentence.slice(0, 15)}...`, html);
  };

  const handleSaveAsImage = (e: React.MouseEvent, typeLabel: string, mainArabic: string, subtitle: string, infoRows: { key: string; value: string }[]) => {
    e.stopPropagation(); // Avoid modal opening
    clickAudio();
    
    const canvas = document.createElement('canvas');
    canvas.width = 1000;
    canvas.height = 700;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background Warm Gradient
    const gradient = ctx.createLinearGradient(0, 0, 0, 700);
    gradient.addColorStop(0, '#fbfbf9');
    gradient.addColorStop(1, '#f4f3ee');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 1000, 700);

    // Double Outer Border (Emerald & Amber Style)
    ctx.strokeStyle = '#047857'; // emerald-700
    ctx.lineWidth = 12;
    ctx.strokeRect(20, 20, 960, 660);

    ctx.strokeStyle = '#d97706'; // amber-650
    ctx.lineWidth = 4;
    ctx.strokeRect(35, 35, 930, 630);

    // Header Background Strip
    ctx.fillStyle = '#059669'; // emerald-600
    ctx.fillRect(45, 45, 910, 85);

    // Header Title Text
    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 32px Amiri, "Noto Nastaliq Urdu", serif';
    ctx.fillText("نسفی ڈیجیٹل اکیڈمی (Qari M. Saleem Nasfi)", 500, 87);

    // Lesson Type Subtitle
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 24px "Noto Nastaliq Urdu", sans-serif';
    ctx.fillText(`سبق: ${typeLabel}`, 500, 175);

    // Arabic Term
    ctx.fillStyle = '#047857';
    ctx.font = 'bold 55px Amiri, serif';
    ctx.fillText(mainArabic, 500, 260);

    // Meaning/Subtitle
    ctx.fillStyle = '#d97706';
    ctx.font = 'bold 22px "Noto Nastaliq Urdu", sans-serif';
    ctx.fillText(`${subtitle}`, 500, 335);

    // Draw detail cards/rows
    let startY = 380;
    infoRows.forEach((row, i) => {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(80, startY + (i * 50), 840, 42);
      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      ctx.strokeRect(80, startY + (i * 50), 840, 42);

      // Key (Rightside list in Urdu)
      ctx.fillStyle = '#047857'; // emerald-700
      ctx.font = 'bold 15px "Noto Nastaliq Urdu", sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(row.key, 890, startY + (i * 50) + 21);

      // Value (Leftside list)
      ctx.fillStyle = '#1f2937';
      ctx.font = 'bold 15px "Noto Nastaliq Urdu", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(row.value, 110, startY + (i * 50) + 21);
    });

    // Add visual star shapes / sparkles onto the canvas
    ctx.fillStyle = '#fbbf24';
    ctx.textAlign = 'center';
    ctx.font = 'bold 20px Amiri, serif';
    ctx.fillText("✨ 🕌 ✨", 500, 560);

    // Portal link & Copyright watermark Footer
    ctx.fillStyle = '#6b7280';
    ctx.font = 'bold italic 13px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`Online Academy Portal: ${window.location.origin || 'usamasarsari.com'}`, 500, 600);
    ctx.fillText(`© 2026 Nasfi Digital Academy | Designed for Islamic Growth`, 500, 622);

    // Convert and trigger download
    try {
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `Nasfi_Academy_${typeLabel.replace(/[^a-zA-Z0-9\u0600-\u06FF]/g, '_')}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      chimeAudio();
    } catch (err) {
      console.error('Image render or CORS download blocked:', err);
    }
  };

  const cleanHtmlToPlainText = (html: string) => {
    if (!html) return '';
    return html
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/p>/gi, '\n\n')
      .replace(/<\/li>/gi, '\n')
      .replace(/<[^>]+>/g, '')
      .replace(/\n\s*\n+/g, '\n\n')
      .trim();
  };

  const getSentenceShareText = (sentence: typeof sentenceDetails) => {
    if (!sentence) return '';
    const siteUrl = window.location.origin;
    
    let breakdownText = '';
    if (sentence.wordByWord && sentence.wordByWord.length > 0) {
      breakdownText = `\n📋 *کلمات کی نحوی تراکیب:*\n` + sentence.wordByWord.map(item => `🔹 ${item.word} ➔ ${item.role}`).join('\n');
    }
    
    const finalCompositionText = sentence.finalCompositionUr ? `\n\n✍️ *مجموعی ترکیبِ نحوی خلاصہ:*\n${cleanHtmlToPlainText(sentence.finalCompositionUr)}` : '';
    const commentaryText = sentence.explanation[language] ? `\n\n📖 *علمی و نحوی تفصیلی نکتہ (تفسیر):*\n${cleanHtmlToPlainText(sentence.explanation[language])}` : '';

    return `📚 *نسفی ڈیجیٹل اکیڈمی - آج کا تعلیمی تحفہ* ✨\n\n🔖 *شعبہ:* آیت مبارکہ کی ترکیبِ نحوی\n📖 *آیت مبارکہ:* "${sentence.sentence}"\n\nترجمہ: ${sentence.translation[language]}${breakdownText}${finalCompositionText}${commentaryText}\n\n📲 مزید مطالعہ اور آن لائن کورسز کے لیے وزٹ کریں:\n🔗 ${siteUrl}`;
  };

  const getWordShareText = (word: typeof wordDetails) => {
    if (!word) return '';
    const siteUrl = window.location.origin;
    const wordTypeLabel = word.wordType === 'ism' ? 'اسم (Noun)' : word.wordType === "fi'l" ? 'فعل (Verb)' : 'حرف (Particle)';
    
    const rulesText = word.rules ? `\n\n⚖️ *علمی قاعدہ و صرفی ضابطہ:*\n${cleanHtmlToPlainText(word.rules)}` : '';
    
    return `📚 *نسفی ڈیجیٹل اکیڈمی - آج کا تعلیمی تحفہ* ✨\n\n🔖 *شعبہ:* قرآنی لفظِ مبارک\n📖 *کلمہ مبارکہ:* "${word.word}"\n\nترجمہ و معنی: ${word.translation[language]}\n🔹 کلمہ کی نوعیت: ${wordTypeLabel}\n🔹 صیغہ مبارک: ${word.seegah}\n🔹 مادہ / حروفِ اصلی: ${word.rootWord}\n🔹 وزن / پیمانہ: ${word.scale}${rulesText}\n\n📲 مزید مطالعہ اور آن لائن کورسز کے لیے وزٹ کریں:\n🔗 ${siteUrl}`;
  };

  const getTajweedShareText = (sample: typeof tajweedDetails) => {
    if (!sample) return '';
    const siteUrl = window.location.origin;
    
    const explanationText = sample.explanation[language] ? `\n\n💡 *تلفظ کے طریقے اور علمی وضاحت:*\n${cleanHtmlToPlainText(sample.explanation[language])}` : '';
    
    return `📚 *نسفی ڈیجیٹل اکیڈمی - آج کا تعلیمی تحفہ* ✨\n\n🔖 *شعبہ:* تجوید کا قانون\n📖 *مثال مبارکہ:* "${sample.text}"\n\n🔹 قانونِ تجوید: ${sample.tajweedRule}\n🔹 مخرجِ حروف: ${sample.pronunciationPoint}\n🔹 صفاتِ لازمہ: ${sample.attributes}${explanationText}\n\n📲 مزید مطالعہ اور آن لائن کورسز کے لیے وزٹ کریں:\n🔗 ${siteUrl}`;
  };

  const handleShare = (e: React.MouseEvent, id: string, type: string, content: string, customShareText?: string) => {
    e.stopPropagation(); // Prevent opening modal
    if (navigator.clipboard) {
      const siteUrl = window.location.origin;
      const shareText = customShareText || `📚 *نسفی ڈیجیٹل اکیڈمی - آج کا تعلیمی تحفہ* ✨\n\n🔖 *شعبہ:* ${type}\n📖 *مواد:* ${content}\n\n📲 مزید مطالعہ اور آن لائن کورسز کے لیے وزٹ کریں:\n🔗 ${siteUrl}`;
      navigator.clipboard.writeText(shareText).then(() => {
        setCopiedId(id);
        chimeAudio();
        setTimeout(() => setCopiedId(null), 2500);
      });
    }
  };

  const handleToggleBookmark = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    clickAudio();
    if (user.bookmarks?.includes(id)) {
      removeBookmark(id);
    } else {
      addBookmark(id);
    }
  };

  const openModal = (type: 'word' | 'tajweed' | 'sentence' | 'dua' | 'wazifa', id: string) => {
    clickAudio();
    if (type === 'word') setActiveWordId(id);
    else if (type === 'tajweed') setActiveTajweedId(id);
    else if (type === 'sentence') setActiveSentenceId(id);
    else if (type === 'dua') setActiveDuaId(id);
    else if (type === 'wazifa') setActiveWazifaId(id);
  };

  return (
    <div className="space-y-4 font-urdu" style={{ direction: 'rtl' }}>
      {/* Interactive Hijri Date Converter Widget */}
      <HijriConverter />

      {/* Scroll Tip for Mobile */}
      <div className="flex md:hidden items-center justify-between text-[11px] text-emerald-700 px-1">
        <span className="flex items-center gap-1 opacity-80">
          <Sparkles size={11} className="animate-spin text-amber-500" />
          روزانہ کے منتخب علمی اسباق (آج کا منتخب علمی پینل)
        </span>
        <span className="animate-pulse flex items-center gap-1 font-bold">
          بائیں طرف سوائپ کریں 🧭
        </span>
      </div>

      {/* Swipeable Container */}
      <div className="flex gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide pb-4 pt-1 px-1 -mx-2 md:mx-0 md:pb-4">
        
        {/* 1. Today's Quranic Word Card (Right side in RTL) */}
        {wordDetails && (
          <div className="snap-center shrink-0 w-[88%] md:w-[320px]">
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              onClick={() => openModal('word', wordDetails.id)}
              className="relative group rounded-3xl p-6 bg-white dark:bg-neutral-900 border border-emerald-100 dark:border-emerald-800/60 hover:border-emerald-300 dark:hover:border-emerald-700 cursor-pointer shadow-[0_6px_20px_rgba(5,150,105,0.04)] hover:shadow-[0_12px_28px_rgba(5,150,105,0.08)] transition-all overflow-hidden flex flex-col justify-between min-h-[230px] h-full"
            >
              {/* ambient badge */}
              <div className="absolute top-0 left-0 bg-emerald-500/10 h-28 w-28 rounded-full blur-2xl group-hover:bg-emerald-500/15 transition-all" />

              <div className="space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-emerald-800 dark:text-emerald-400 text-[11.5px] font-extrabold">
                    <Sparkles size={13} className="text-amber-600 animate-pulse" />
                    آج کا قرآنی لفظ (Word)
                  </span>
                  
                  <div className="flex items-center gap-1">
                    {/* Save to Gallery Image Card */}
                    <button
                      onClick={(e) => handleSaveAsImage(e, "آج کا قرآنی لفظ", wordDetails.word, wordDetails.translation[language], [
                        { key: "کلمہ کی نوعیت (Type):", value: wordDetails.wordType === 'ism' ? 'اسم (Noun)' : wordDetails.wordType === "fi'l" ? 'فعل (Verb)' : 'حرف (Particle)' },
                        { key: "مبارک صیغہ (Form):", value: wordDetails.seegah },
                        { key: "مادّہ (Root):", value: wordDetails.rootWord },
                        { key: "قاعدہ و وزن (Scale):", value: wordDetails.scale }
                      ])}
                      className="p-1 text-neutral-400 hover:text-amber-500 transition cursor-pointer"
                      title="تصویر محفوظ کریں"
                    >
                      <Download size={13} />
                    </button>

                    {/* Bookmark Toggle */}
                    <button
                      onClick={(e) => handleToggleBookmark(e, `word-${wordDetails.id}`)}
                      className={`p-1 transition cursor-pointer ${user.bookmarks?.includes(`word-${wordDetails.id}`) ? 'text-amber-500' : 'text-neutral-400 hover:text-amber-550'}`}
                      title={user.bookmarks?.includes(`word-${wordDetails.id}`) ? 'محفوظ شدہ' : 'محفوظ کریں'}
                    >
                      <Bookmark size={13} fill={user.bookmarks?.includes(`word-${wordDetails.id}`) ? 'currentColor' : 'none'} />
                    </button>

                    {/* Share Button */}
                    <button
                      id={`share-word-${wordDetails.id}`}
                      onClick={(e) => handleShare(e, `word-${wordDetails.id}`, "آج کا قرآنی لفظ", `"${wordDetails.word}" - ترجمہ: ${wordDetails.translation[language]}`, getWordShareText(wordDetails))}
                      className="p-1 text-neutral-400 hover:text-emerald-700 transition cursor-pointer"
                      title="شیئر کریں"
                    >
                      {copiedId === `word-${wordDetails.id}` ? <Check size={13} className="text-emerald-600" /> : <Share2 size={13} />}
                    </button>

                    <span className="px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300 text-[9px] font-bold">
                      {wordDetails.wordType === 'ism' ? 'اسم' : wordDetails.wordType === 'fi\'l' ? 'فعل' : 'حرف'}
                    </span>
                  </div>
                </div>

                {/* Copied alert tag */}
                <AnimatePresence>
                  {copiedId === `word-${wordDetails.id}` && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-0 right-0 left-0 bg-emerald-600 text-white text-[10px] py-1 text-center rounded-lg font-bold"
                    >
                      لنک اور سبق کاپی ہو گیا! 📋
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="text-center py-2 space-y-1.5">
                  <h4 className="text-4xl font-black font-arabic text-emerald-900 dark:text-emerald-300 tracking-wide select-none filter drop-shadow-sm group-hover:scale-105 transition duration-300">
                    {wordDetails.word}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450">
                    مختصر معنی: <span className="text-neutral-800 dark:text-neutral-200 font-bold font-urdu">{wordDetails.translation[language]}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-500 dark:text-neutral-400 relative">
                <span className="bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-300 px-2 py-0.5 rounded-md font-medium">صیغہ: {wordDetails.seegah}</span>
                <span className="text-emerald-700 dark:text-emerald-400 font-extrabold group-hover:underline flex items-center gap-1">
                  تفصیل دیکھیں <ArrowRight size={13} className="rotate-180" />
                </span>
              </div>
            </motion.div>
          </div>
        )}

        {/* 2. Today's Tajweed Sample Card (Middle) */}
        {tajweedDetails && (
          <div className="snap-center shrink-0 w-[88%] md:w-[320px]">
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              onClick={() => openModal('tajweed', tajweedDetails.id)}
              className="relative group rounded-3xl p-6 bg-white dark:bg-neutral-900 border border-amber-100 dark:border-amber-800/60 hover:border-amber-300 dark:hover:border-amber-700 cursor-pointer shadow-[0_6px_20px_rgba(217,119,6,0.03)] hover:shadow-[0_12px_28px_rgba(217,119,6,0.06)] transition-all overflow-hidden flex flex-col justify-between min-h-[230px] h-full"
            >
              <div className="absolute top-0 left-0 bg-amber-500/10 h-28 w-28 rounded-full blur-2xl group-hover:bg-amber-500/15 transition-all" />

              <div className="space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-amber-800 dark:text-amber-400 text-[11.5px] font-extrabold">
                    <BookOpen size={13} className="text-amber-600" />
                    آج کا تجویدی لفظ (Tajweed)
                  </span>

                  <div className="flex items-center gap-1">
                    {/* Save to Gallery Image Card */}
                    <button
                      onClick={(e) => handleSaveAsImage(e, "آج کا تجویدی لفظ", tajweedDetails.text, tajweedDetails.tajweedRule, [
                        { key: "قانونِ تجوید (Rule):", value: tajweedDetails.tajweedRule },
                        { key: "مخرجِ حروف (Makhraj):", value: tajweedDetails.pronunciationPoint },
                        { key: "قانونِ قسمتی (Rule Type):", value: tajweedDetails.ruleType.toUpperCase() },
                        { key: "صفاتِ لازمہ (Attributes):", value: tajweedDetails.attributes }
                      ])}
                      className="p-1 text-neutral-400 hover:text-amber-500 transition cursor-pointer"
                      title="تصویر محفوظ کریں"
                    >
                      <Download size={13} />
                    </button>

                    {/* Bookmark Toggle */}
                    <button
                      onClick={(e) => handleToggleBookmark(e, `tajweed-${tajweedDetails.id}`)}
                      className={`p-1 transition cursor-pointer ${user.bookmarks?.includes(`tajweed-${tajweedDetails.id}`) ? 'text-amber-500' : 'text-neutral-400 hover:text-amber-550'}`}
                      title={user.bookmarks?.includes(`tajweed-${tajweedDetails.id}`) ? 'محفوظ شدہ' : 'محفوظ کریں'}
                    >
                      <Bookmark size={13} fill={user.bookmarks?.includes(`tajweed-${tajweedDetails.id}`) ? 'currentColor' : 'none'} />
                    </button>

                    {/* Share Button */}
                    <button
                      id={`share-tailwind-${tajweedDetails.id}`}
                      onClick={(e) => handleShare(e, `tajweed-${tajweedDetails.id}`, "آج کا تجویدی لفظ", `"${tajweedDetails.text}" - قانون: ${tajweedDetails.tajweedRule}`, getTajweedShareText(tajweedDetails))}
                      className="p-1 text-neutral-400 hover:text-amber-700 transition cursor-pointer"
                      title="شیئر کریں"
                    >
                      {copiedId === `tajweed-${tajweedDetails.id}` ? <Check size={13} className="text-amber-600" /> : <Share2 size={13} />}
                    </button>

                    <span className="px-1.5 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300 text-[9px] font-bold">
                      {tajweedDetails.ruleType.toUpperCase()}
                    </span>
                  </div>
                </div>

                {/* Copied alert tag */}
                <AnimatePresence>
                  {copiedId === `tajweed-${tajweedDetails.id}` && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-0 right-0 left-0 bg-amber-600 text-white text-[10px] py-1 text-center rounded-lg font-bold"
                    >
                      لنک اور سبق کاپی ہو گیا! 📋
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="text-center py-2 space-y-1.5">
                  <h4 className="text-4xl font-extrabold font-arabic text-amber-900 dark:text-amber-300 tracking-wide select-none filter drop-shadow-sm group-hover:scale-105 transition duration-300">
                    {tajweedDetails.text}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450">
                    تجوید کا قانون: <span className="text-neutral-800 dark:text-neutral-200 font-bold">{tajweedDetails.tajweedRule}</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-500 dark:text-neutral-400 relative">
                <span className="bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-300 px-2 py-0.5 rounded-md font-medium">مخرج: {tajweedDetails.pronunciationPoint.split(' ')[0]}</span>
                <span className="text-amber-700 dark:text-amber-400 font-extrabold group-hover:underline flex items-center gap-1">
                  مخرج و صفات کھولیں <ArrowRight size={13} className="rotate-180" />
                </span>
              </div>
            </motion.div>
          </div>
        )}

        {/* 3. Today's Quranic Sentence Card (Left side in RTL) */}
        {sentenceDetails && (
          <div className="snap-center shrink-0 w-[88%] md:w-[320px]">
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              onClick={() => openModal('sentence', sentenceDetails.id)}
              className="relative group rounded-3xl p-6 bg-white dark:bg-neutral-900 border border-indigo-100 dark:border-indigo-800/60 hover:border-indigo-300 dark:hover:border-indigo-700 cursor-pointer shadow-[0_6px_20px_rgba(99,102,241,0.03)] hover:shadow-[0_12px_28px_rgba(99,102,241,0.06)] transition-all overflow-hidden flex flex-col justify-between min-h-[230px] h-full"
            >
              <div className="absolute top-0 left-0 bg-indigo-500/10 h-28 w-28 rounded-full blur-2xl group-hover:bg-indigo-500/15 transition-all" />

              <div className="space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-indigo-800 dark:text-indigo-400 text-[11.5px] font-extrabold">
                    <Compass size={13} className="text-indigo-600" />
                    آیت کی ترکیبِ نحوی (Syntax)
                  </span>

                  <div className="flex items-center gap-1">
                    {/* Save to Gallery Image Card */}
                    <button
                      onClick={(e) => handleSaveAsImage(e, "آیت کی ترکیبِ نحوی", sentenceDetails.sentence, sentenceDetails.translation['ur'], [
                        { key: "اردو ترجمہ (Translation):", value: sentenceDetails.translation['ur'] },
                        { key: "تعدادِ الفاظ (Word Count):", value: `${sentenceDetails.wordByWord.length} الفاظ` },
                        { key: "آخری خلاصہ ترکیب (Synthesis):", value: sentenceDetails.finalCompositionUr.slice(0, 48) + "..." },
                        { key: "انگریزی تبصرہ (Notes):", value: sentenceDetails.explanation['en'].slice(0, 48) + "..." }
                      ])}
                      className="p-1 text-neutral-400 hover:text-amber-500 transition cursor-pointer"
                      title="تصویر محفوظ کریں"
                    >
                      <Download size={13} />
                    </button>

                    {/* Bookmark Toggle */}
                    <button
                      onClick={(e) => handleToggleBookmark(e, `sentence-${sentenceDetails.id}`)}
                      className={`p-1 transition cursor-pointer ${user.bookmarks?.includes(`sentence-${sentenceDetails.id}`) ? 'text-amber-500' : 'text-neutral-400 hover:text-amber-550'}`}
                      title={user.bookmarks?.includes(`sentence-${sentenceDetails.id}`) ? 'محفوظ شدہ' : 'محفوظ کریں'}
                    >
                      <Bookmark size={13} fill={user.bookmarks?.includes(`sentence-${sentenceDetails.id}`) ? 'currentColor' : 'none'} />
                    </button>

                    {/* Share Button */}
                    <button
                      id={`share-sentence-${sentenceDetails.id}`}
                      onClick={(e) => handleShare(e, `sentence-${sentenceDetails.id}`, "ترکیبِ نحوی", `"${sentenceDetails.sentence}" - ترجمہ: ${sentenceDetails.translation[language]}`, getSentenceShareText(sentenceDetails))}
                      className="p-1 text-neutral-400 hover:text-indigo-700 transition cursor-pointer"
                      title="شیئر کریں"
                    >
                      {copiedId === `sentence-${sentenceDetails.id}` ? <Check size={13} className="text-indigo-600" /> : <Share2 size={13} />}
                    </button>

                    <span className="px-1.5 py-0.5 rounded bg-indigo-50 dark:bg-indigo-950/50 text-indigo-800 dark:text-indigo-300 text-[9px] font-bold">
                      جملہ اسمیہ
                    </span>
                  </div>
                </div>

                {/* Copied alert tag */}
                <AnimatePresence>
                  {copiedId === `sentence-${sentenceDetails.id}` && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="absolute top-0 right-0 left-0 bg-indigo-600 text-white text-[10px] py-1 text-center rounded-lg font-bold"
                    >
                      لنک اور سبق کاپی ہو گیا! 📋
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="text-center py-1.5 space-y-1">
                  <h4 className="text-xl md:text-2xl font-bold font-arabic text-indigo-900 dark:text-indigo-350 tracking-wide select-all leading-relaxed pr-1 pl-1">
                    {sentenceDetails.sentence}
                  </h4>
                  <p className="text-[11px] text-neutral-550 dark:text-neutral-450 truncate max-w-[240px] mx-auto">
                    {sentenceDetails.translation[language]}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-neutral-100 dark:border-neutral-800 text-[11px] text-neutral-500 dark:text-neutral-400 relative">
                <span className="bg-indigo-50 dark:bg-indigo-950/50 text-indigo-900 dark:text-indigo-300 px-2 py-0.5 rounded-md font-medium">کلمات: {sentenceDetails.wordByWord.length}</span>
                <span className="text-indigo-750 dark:text-indigo-400 font-extrabold group-hover:underline flex items-center gap-1">
                  توجیه و ترکیب کھولیں <ArrowRight size={13} className="rotate-180" />
                </span>
              </div>
            </motion.div>
          </div>
        )}

        {/* 4. Today's Ayat Card */}
        {ayatDetails && (
          <div className="snap-center shrink-0 w-[88%] md:w-[320px]">
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              className="relative group rounded-3xl p-6 bg-white dark:bg-neutral-900 border border-teal-100 dark:border-teal-800/60 hover:border-teal-300 dark:hover:border-teal-700 cursor-pointer shadow-[0_6px_20px_rgba(20,184,166,0.03)] hover:shadow-[0_12px_28px_rgba(20,184,166,0.06)] transition-all overflow-hidden flex flex-col justify-between min-h-[230px] h-full"
            >
              <div className="absolute top-0 left-0 bg-teal-500/10 h-28 w-28 rounded-full blur-2xl group-hover:bg-teal-500/15 transition-all" />
              <div className="space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-teal-800 dark:text-teal-400 text-[11.5px] font-extrabold">
                    <BookOpen size={13} className="text-teal-600" />
                    آج کی آیت اور ترجمہ
                  </span>
                </div>
                <div className="text-center py-2 space-y-1.5">
                  <h4 className="text-2xl font-black font-arabic text-teal-900 dark:text-teal-300 tracking-wide select-none filter drop-shadow-sm group-hover:scale-105 transition duration-300 line-clamp-3">
                    {typeof ayatDetails.content === 'string' ? '' : ayatDetails.content?.['ar'] || ayatDetails.content?.['ur']}
                  </h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450 line-clamp-2">
                    ترجمہ: <span className="text-neutral-800 dark:text-neutral-200 font-bold font-urdu">{ayatDetails.translation?.['ur']}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 5. Today's Hadith Card */}
        {hadithDetails && (
          <div className="snap-center shrink-0 w-[88%] md:w-[320px]">
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              className="relative group rounded-3xl p-6 bg-white dark:bg-neutral-900 border border-rose-100 dark:border-rose-800/60 hover:border-rose-300 dark:hover:border-rose-700 cursor-pointer shadow-[0_6px_20px_rgba(244,63,94,0.03)] hover:shadow-[0_12px_28px_rgba(244,63,94,0.06)] transition-all overflow-hidden flex flex-col justify-between min-h-[230px] h-full"
            >
              <div className="absolute top-0 left-0 bg-rose-500/10 h-28 w-28 rounded-full blur-2xl group-hover:bg-rose-500/15 transition-all" />
              <div className="space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-rose-800 dark:text-rose-400 text-[11.5px] font-extrabold">
                    <Sparkles size={13} className="text-rose-600" />
                    آج کی حدیث اور ترجمہ
                  </span>
                </div>
                <div className="text-center py-2 space-y-1.5">
                  <div 
                    className="text-2xl font-black font-arabic text-rose-900 dark:text-rose-300 tracking-wide select-none filter drop-shadow-sm group-hover:scale-105 transition duration-300 line-clamp-3 prose prose-sm dark:prose-invert max-w-none text-center prose-p:my-0"
                    dangerouslySetInnerHTML={{ __html: hadithDetails.arabic }}
                  />
                  <div className="text-xs text-neutral-500 dark:text-neutral-450 line-clamp-2">
                    ترجمہ: <span className="text-neutral-800 dark:text-neutral-200 font-bold font-urdu prose dark:prose-invert max-w-none prose-p:inline" dangerouslySetInnerHTML={{ __html: hadithDetails.urdu }} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 6. Today's Dua Card */}
        {duaDetails && (
          <div className="snap-center shrink-0 w-[88%] md:w-[320px]">
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              className="relative group rounded-3xl p-6 bg-white dark:bg-neutral-900 border border-sky-100 dark:border-sky-800/60 hover:border-sky-300 dark:hover:border-sky-700 cursor-pointer shadow-[0_6px_20px_rgba(14,165,233,0.03)] hover:shadow-[0_12px_28px_rgba(14,165,233,0.06)] transition-all overflow-hidden flex flex-col justify-between min-h-[230px] h-full"
            >
              <div className="absolute top-0 left-0 bg-sky-500/10 h-28 w-28 rounded-full blur-2xl group-hover:bg-sky-500/15 transition-all" />
              <div className="space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-sky-800 dark:text-sky-400 text-[11.5px] font-extrabold">
                    <AlertCircle size={13} className="text-sky-600" />
                    آج کی دعا اور ترجمہ
                  </span>
                </div>
                <div className="text-center py-2 space-y-1.5">
                  <div 
                    className="text-2xl font-black font-arabic text-sky-900 dark:text-sky-300 tracking-wide select-none filter drop-shadow-sm group-hover:scale-105 transition duration-300 line-clamp-3 prose prose-sm dark:prose-invert max-w-none text-center prose-p:my-0"
                    dangerouslySetInnerHTML={{ __html: duaDetails.arabic }}
                  />
                  <div className="text-xs text-neutral-500 dark:text-neutral-450 line-clamp-2">
                    ترجمہ: <span className="text-neutral-800 dark:text-neutral-200 font-bold font-urdu prose dark:prose-invert max-w-none prose-p:inline" dangerouslySetInnerHTML={{ __html: duaDetails.urdu }} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* 7. Today's Wazifa Card */}
        {wazifaDetails && (
          <div className="snap-center shrink-0 w-[88%] md:w-[320px]">
            <motion.div
              whileHover={{ y: -5, scale: 1.01 }}
              className="relative group rounded-3xl p-6 bg-white dark:bg-neutral-900 border border-fuchsia-100 dark:border-fuchsia-800/60 hover:border-fuchsia-300 dark:hover:border-fuchsia-700 cursor-pointer shadow-[0_6px_20px_rgba(217,70,239,0.03)] hover:shadow-[0_12px_28px_rgba(217,70,239,0.06)] transition-all overflow-hidden flex flex-col justify-between min-h-[230px] h-full"
            >
              <div className="absolute top-0 left-0 bg-fuchsia-500/10 h-28 w-28 rounded-full blur-2xl group-hover:bg-fuchsia-500/15 transition-all" />
              <div className="space-y-4 relative">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-fuchsia-800 dark:text-fuchsia-400 text-[11.5px] font-extrabold">
                    <Compass size={13} className="text-fuchsia-600" />
                    آج کا وظیفہ اور فضیلت
                  </span>
                </div>
                <div className="text-center py-2 space-y-1.5">
                  <div 
                    className="text-2xl font-black font-arabic text-fuchsia-900 dark:text-fuchsia-300 tracking-wide select-none filter drop-shadow-sm group-hover:scale-105 transition duration-300 line-clamp-3 prose prose-sm dark:prose-invert max-w-none text-center prose-p:my-0"
                    dangerouslySetInnerHTML={{ __html: wazifaDetails.arabic }}
                  />
                  <div className="text-xs text-neutral-500 dark:text-neutral-450 line-clamp-2">
                    فضیلت: <span className="text-neutral-800 dark:text-neutral-200 font-bold font-urdu prose dark:prose-invert max-w-none prose-p:inline" dangerouslySetInnerHTML={{ __html: wazifaDetails.benefitUr || '' }} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>

      {/* --- DETAIL DIALOG MODALS --- */}
      <AnimatePresence>
        {/* 1. Modal for Today's Quranic Word details */}
        {activeWordId && wordDetails && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveWordId(null)}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-neutral-900 border border-emerald-100 dark:border-emerald-950/40 p-6 md:p-8 text-right shadow-2xl space-y-6 z-10 text-neutral-800 dark:text-neutral-200"
            >
              <div className="absolute top-0 right-0 h-2 bg-gradient-to-l from-emerald-600 to-amber-500 left-0" />
              
              <button
                id="close-word-modal"
                onClick={() => setActiveWordId(null)}
                className="absolute top-4 left-4 p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition cursor-pointer text-neutral-500 dark:text-neutral-450"
              >
                <X size={16} />
              </button>

              <div className="text-center space-y-2 pt-2">
                <span className="text-[10px] tracking-wide text-emerald-700 dark:text-emerald-450 uppercase font-bold">قرآن مجید کا منتخب لفظِ مبارک</span>
                <h3 className="text-5xl font-black font-arabic text-emerald-900 dark:text-emerald-300 drop-shadow-sm p-1">
                  {wordDetails.word}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-450">
                  معنی و ترجمہ: <span className="font-bold text-neutral-900 dark:text-neutral-100 text-sm">{wordDetails.translation[language]}</span>
                </p>
              </div>

              {/* Grid detail metrics */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[9.5px] text-neutral-450 block">کلمہ کی قسم (Part of Speech)</span>
                  <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-400 capitalize">
                    {wordDetails.wordType === 'ism' ? 'اسم (Noun)' : wordDetails.wordType === 'fi\'l' ? 'فعل (Verb)' : 'حرف (Particle)'}
                  </p>
                </div>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[9.5px] text-neutral-450 block">صیغہ مبارک (Form)</span>
                  <p className="text-xs font-extrabold text-amber-700 dark:text-amber-400">{wordDetails.seegah}</p>
                </div>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[9.5px] text-neutral-450 block">مادہ / حروفِ اصلی (Root)</span>
                  <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{wordDetails.rootWord}</p>
                </div>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[9.5px] text-neutral-450 block">وزن / پیمانہ (Scale)</span>
                  <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200 font-serif">{wordDetails.scale}</p>
                </div>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[9.5px] text-neutral-450 block">مذکر / مؤنث / تعداد (Gender-No)</span>
                  <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{wordDetails.numberAndGender}</p>
                </div>

                <div className="p-3 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[9.5px] text-neutral-450 block">غائب / حاضر / متکلم (Person)</span>
                  <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200">{wordDetails.person}</p>
                </div>
              </div>

              {/* Ism details fields */}
              {wordDetails.wordType === 'ism' && wordDetails.extraDetails && (
                <div className="p-4 rounded-2xl bg-emerald-50/45 dark:bg-emerald-950/20 border border-emerald-100/60 dark:border-emerald-900/30 space-y-2">
                  <span className="text-[10px] text-emerald-800 dark:text-emerald-400 font-extrabold block pb-1 border-b border-neutral-100 dark:border-neutral-800">اسم کی اضافی علامات (Noun Properties):</span>
                  <div className="grid grid-cols-3 gap-2 text-center text-[10px]">
                    <div className="bg-white dark:bg-neutral-800 p-2 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-700">
                      <span className="text-[9px] text-neutral-450 block">معرفہ یا نکرہ</span>
                      <strong className="text-neutral-800 dark:text-neutral-200 block text-xs mt-0.5">{wordDetails.extraDetails.isNominalDefinite || 'معرفہ'}</strong>
                    </div>
                    <div className="bg-white dark:bg-neutral-800 p-2 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-700">
                      <span className="text-[9px] text-neutral-450 block">مرکب تام یا ناقص</span>
                      <strong className="text-neutral-800 dark:text-neutral-200 block text-xs mt-0.5">{wordDetails.extraDetails.nominalCompound || 'مفرد'}</strong>
                    </div>
                    <div className="bg-white dark:bg-neutral-800 p-2 rounded-xl shadow-sm border border-neutral-100 dark:border-neutral-700">
                      <span className="text-[9px] text-neutral-450 block">معرب یا مبنی</span>
                      <strong className="text-neutral-800 dark:text-neutral-200 block text-xs mt-0.5">{wordDetails.extraDetails.nominalDeclension || 'معرب'}</strong>
                    </div>
                  </div>
                </div>
              )}

              {/* Morphological Rules */}
              <div className="p-4 rounded-2xl bg-amber-50/40 dark:bg-amber-950/20 border border-amber-200/40 dark:border-amber-900/30 space-y-1.5 text-right">
                <span className="text-[10px] text-amber-700 dark:text-amber-400 font-bold block">علمی قاعده و صرفی ضابطہ (Morphology Analysis):</span>
                <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-serif">
                  {wordDetails.rules}
                </p>
              </div>

              <div className="flex gap-2 justify-center pt-2">
                <button
                  id="print-word-btn"
                  onClick={() => handlePrintWord(wordDetails)}
                  className="px-4 py-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 text-xs font-bold text-neutral-700 flex items-center gap-1 transition cursor-pointer"
                >
                  <Printer size={13} />
                  محفوظ / پرنٹ PDF
                </button>
                <button
                  id="share-word-btn"
                  onClick={(e) => handleShare(e, `word-${wordDetails.id}`, "قرآنی لفظ مبارک", `"${wordDetails.word}" - معنی: ${wordDetails.translation[language]}`, getWordShareText(wordDetails))}
                  className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-xs font-bold text-emerald-800 flex items-center gap-1 transition cursor-pointer"
                >
                  <Share2 size={13} />
                  {copiedId === `word-${wordDetails.id}` ? "کاپی ہو گیا! 📋" : "سبق شیئر کریں"}
                </button>
                <button
                  id="close-word-panel"
                  onClick={() => setActiveWordId(null)}
                  className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-850 text-xs font-bold text-white shadow-md transition cursor-pointer"
                >
                  بند کریں
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* 2. Modal for Today's Tajweed Sample details */}
        {activeTajweedId && tajweedDetails && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveTajweedId(null)}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-neutral-900 border border-amber-100 dark:border-amber-950/40 p-6 md:p-8 text-right shadow-2xl space-y-6 z-10 text-neutral-800 dark:text-neutral-200"
            >
              <div className="absolute top-0 right-0 h-2 bg-gradient-to-l from-amber-600 to-yellow-500 left-0" />

              <button
                id="close-tajweed-modal"
                onClick={() => setActiveTajweedId(null)}
                className="absolute top-4 left-4 p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition cursor-pointer text-neutral-500 dark:text-neutral-450"
              >
                <X size={16} />
              </button>

              <div className="text-center space-y-2 pt-2">
                <span className="text-[10px] tracking-wide text-amber-700 dark:text-amber-400 uppercase font-bold">تلاوت کا لفظِ تجوید</span>
                <h3 className="text-5xl font-extrabold font-arabic text-amber-800 dark:text-amber-300 drop-shadow-sm p-1">
                  {tajweedDetails.text}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-450">
                  تجوید کا قانون: <span className="font-bold text-amber-700 dark:text-amber-400 font-serif text-sm">{tajweedDetails.tajweedRule}</span>
                </p>
              </div>

              {/* Makhraj & Attributes detail info */}
              <div className="space-y-3.5">
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[9.5px] text-amber-700 dark:text-amber-400 font-bold block">مخرج (Point of Articulation):</span>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-serif">
                    {tajweedDetails.pronunciationPoint}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-neutral-100 dark:border-neutral-800 space-y-1">
                  <span className="text-[9.5px] text-amber-700 dark:text-amber-400 font-bold block">صفاتِ لازمی و عارضی (Letter Traits):</span>
                  <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed">
                    {tajweedDetails.attributes}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-emerald-50/40 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 space-y-1.5 text-right">
                  <span className="text-[9.5px] text-emerald-800 dark:text-emerald-400 font-bold block">قاعدہ اور تفصیلی تشریح (Rule Explanation):</span>
                  <div 
                    className="text-xs text-neutral-750 dark:text-neutral-300 leading-loose prose prose-sm dark:prose-invert max-w-none prose-p:my-0 text-right"
                    dangerouslySetInnerHTML={{ __html: tajweedDetails.explanation[language] }}
                  />
                </div>
              </div>

              <div className="flex gap-2 justify-center pt-2">
                <button
                  id="print-tajweed-btn"
                  onClick={() => handlePrintTajweed(tajweedDetails)}
                  className="px-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center gap-1 transition cursor-pointer"
                >
                  <Printer size={13} />
                  محفوظ / پرنٹ PDF
                </button>
                <button
                  id="share-tajweed-btn"
                  onClick={(e) => handleShare(e, `tajweed-${tajweedDetails.id}`, "تجوید کا قانون", `"${tajweedDetails.text}" - قانون: ${tajweedDetails.tajweedRule}`, getTajweedShareText(tajweedDetails))}
                  className="px-4 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 hover:bg-amber-100 dark:hover:bg-amber-900 text-xs font-bold text-amber-800 dark:text-amber-300 flex items-center gap-1 transition cursor-pointer"
                >
                  <Share2 size={13} />
                  {copiedId === `tajweed-${tajweedDetails.id}` ? "کاپی ہو گیا! 📋" : "سبق شیئر کریں"}
                </button>
                <button
                  id="close-tajweed-panel"
                  onClick={() => setActiveTajweedId(null)}
                  className="px-4 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-xs font-bold text-white shadow-md transition cursor-pointer"
                >
                  بند کریں
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* 3. Modal for Today's Quranic Sentence (تركيب نحو) details */}
        {activeSentenceId && sentenceDetails && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveSentenceId(null)}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white dark:bg-neutral-900 border border-indigo-100 dark:border-indigo-950/40 p-6 md:p-8 text-right shadow-2xl space-y-6 z-10 text-neutral-800 dark:text-neutral-200"
            >
              <div className="absolute top-0 right-0 h-2 bg-gradient-to-l from-indigo-600 to-purple-500 left-0" />

              <button
                id="close-sentence-modal"
                onClick={() => setActiveSentenceId(null)}
                className="absolute top-4 left-4 p-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition cursor-pointer text-neutral-500 dark:text-neutral-450"
              >
                <X size={16} />
              </button>

              <div className="text-center space-y-2 pt-2">
                <span className="text-[10px] tracking-wide text-indigo-700 dark:text-indigo-400 uppercase font-bold">قرآن مجید کا جملہ اور ترکیبِ نحوی</span>
                <h3 className="text-2xl md:text-3xl font-bold font-arabic text-indigo-950 dark:text-indigo-300 tracking-wide leading-relaxed p-1">
                  {sentenceDetails.sentence}
                </h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-450">
                  آیت کا ترجمہ: <span className="font-bold text-neutral-900 dark:text-neutral-100">{sentenceDetails.translation[language]}</span>
                </p>
              </div>

              {/* Word by word breakdown table (ترکیب) */}
              <div className="space-y-3">
                <span className="text-[10px] text-indigo-700 dark:text-indigo-400 font-bold block border-b border-indigo-100 dark:border-indigo-950/40 pb-1">نحوی تجزیا اور تراکیب (Word Syntax Breakdown):</span>
                <div className="rounded-2xl border border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-800/50 overflow-hidden divide-y divide-neutral-150 dark:divide-neutral-800">
                  {/* Table Header */}
                  <div className="grid grid-cols-2 p-3 bg-neutral-100 dark:bg-neutral-850 text-[10px] text-neutral-500 dark:text-neutral-450 font-bold">
                    <div>نحوی وزن / کردار (Grammar Role)</div>
                    <div>کلمہ مبارکہ (Word)</div>
                  </div>
                  {/* Table Rows */}
                  {(sentenceDetails.wordByWord || []).map((item, idx) => (
                    <div key={idx} className="grid grid-cols-2 p-3 text-xs items-center hover:bg-neutral-100/50 dark:hover:bg-neutral-800/50">
                      <div className="text-indigo-700 dark:text-indigo-400 font-bold">{item.role}</div>
                      <div className="font-arabic text-base text-neutral-800 dark:text-neutral-200 font-medium">{item.word}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total Composition text */}
              <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-800/50 border border-indigo-100 dark:border-indigo-950/40 space-y-1.5">
                <span className="text-[10px] text-indigo-700 dark:text-indigo-400 font-bold block">مجموعی ترکیبِ نحوی خلاصہ (Sentence Synthesis):</span>
                <div 
                  className="text-xs text-neutral-800 dark:text-neutral-300 leading-loose font-serif text-amber-900 dark:text-amber-400 font-medium prose prose-sm dark:prose-invert max-w-none text-right prose-p:my-0"
                  dangerouslySetInnerHTML={{ __html: sentenceDetails.finalCompositionUr }}
                />
              </div>

              {/* Comprehensive Commentary */}
              <div className="p-4 rounded-2xl bg-indigo-50/40 dark:bg-indigo-950/20 border border-indigo-100 dark:border-indigo-950/40 space-y-1.5 text-right">
                <span className="text-[10px] text-indigo-700 dark:text-indigo-400 font-bold block">علمی و نحوی تفصیلی نکتہ (Academic Commentary):</span>
                <div 
                  className="text-xs text-neutral-750 dark:text-neutral-300 leading-loose prose prose-sm dark:prose-invert max-w-none prose-p:my-0 text-right"
                  dangerouslySetInnerHTML={{ __html: sentenceDetails.explanation[language] }}
                />
              </div>

              <div className="flex gap-2 justify-center pt-2">
                <button
                  id="print-sentence-btn"
                  onClick={() => handlePrintSentence(sentenceDetails)}
                  className="px-4 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-xs font-bold text-neutral-700 dark:text-neutral-300 flex items-center gap-1 transition cursor-pointer"
                >
                  <Printer size={13} />
                  محفوظ / پرنٹ PDF
                </button>
                <button
                  id="share-sentence-btn"
                  onClick={(e) => handleShare(e, `sentence-${sentenceDetails.id}`, "ترکیبِ نحوی", `"${sentenceDetails.sentence}" - ترجمہ: ${sentenceDetails.translation[language]}`, getSentenceShareText(sentenceDetails))}
                  className="px-4 py-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900 text-xs font-bold text-indigo-800 dark:text-indigo-300 flex items-center gap-1 transition cursor-pointer"
                >
                  <Share2 size={13} />
                  {copiedId === `sentence-${sentenceDetails.id}` ? "کاپی ہو گیا! 📋" : "ترکیب شیئر کریں"}
                </button>
                <button
                  id="close-sentence-panel"
                  onClick={() => setActiveSentenceId(null)}
                  className="px-4 py-2 rounded-xl bg-indigo-700 hover:bg-indigo-850 text-xs font-bold text-white shadow-md transition cursor-pointer"
                >
                  بند کریں
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {/* Active Dua Modal Overlay */}
        {activeDuaId && activeDuaDetails && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveDuaId(null)}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-sky-100 p-6 md:p-8 text-right shadow-2xl space-y-6 z-10 text-neutral-800 font-urdu"
            >
              <div className="absolute top-0 right-0 h-2 bg-gradient-to-l from-sky-600 to-indigo-500 left-0" />
              
              <button
                onClick={() => setActiveDuaId(null)}
                className="absolute top-4 left-4 p-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 transition cursor-pointer text-neutral-500 font-sans"
              >
                <X size={16} />
              </button>

              <div className="text-center space-y-2 pt-2">
                <span className="text-[10px] tracking-wide text-sky-700 uppercase font-bold">مسنون دعا آرکائیو</span>
                <div 
                  className="text-2xl font-black font-arabic text-sky-900 tracking-wide select-text filter drop-shadow-sm p-2 text-center leading-loose border-b border-sky-50"
                  dangerouslySetInnerHTML={{ __html: activeDuaDetails.arabic }}
                />
              </div>

              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-sky-50/50 border border-sky-100/30">
                  <h4 className="text-xs font-bold text-sky-900 mb-1">اردو ترجمہ / مفہوم:</h4>
                  <p className="text-sm text-neutral-700 leading-relaxed" dangerouslySetInnerHTML={{ __html: activeDuaDetails.urdu }} />
                </div>
                {activeDuaDetails.reference && (
                  <div className="p-4 rounded-2xl bg-amber-50/40 border border-amber-100/50">
                    <h4 className="text-xs font-bold text-amber-900 mb-1">فضیلت و حوالہ (Reference):</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: activeDuaDetails.reference }} />
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveDuaId(null)}
                className="w-full py-2.5 rounded-2xl bg-sky-600 hover:bg-sky-700 text-xs font-bold text-white shadow-md transition cursor-pointer text-center"
              >
                بند کریں
              </button>
            </motion.div>
          </div>
        )}

        {/* Active Wazifa Modal Overlay */}
        {activeWazifaId && activeWazifaDetails && (
          <div className="fixed inset-0 z-55 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveWazifaId(null)}
              className="absolute inset-0 bg-neutral-900/60 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              className="relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl bg-white border border-pink-100 p-6 md:p-8 text-right shadow-2xl space-y-6 z-10 text-neutral-800 font-urdu"
            >
              <div className="absolute top-0 right-0 h-2 bg-gradient-to-l from-pink-600 to-rose-500 left-0" />
              
              <button
                onClick={() => setActiveWazifaId(null)}
                className="absolute top-4 left-4 p-2 rounded-xl bg-neutral-100 hover:bg-neutral-200 transition cursor-pointer text-neutral-500 font-sans"
              >
                <X size={16} />
              </button>

              <div className="text-center space-y-2 pt-2">
                <span className="text-[10px] tracking-wide text-pink-700 uppercase font-bold">مسنون وظائف آرکائیو</span>
                <h3 className="text-xl font-bold font-urdu text-pink-900 leading-relaxed">
                  {activeWazifaDetails.titleUr}
                </h3>
              </div>

              <div className="space-y-4">
                {activeWazifaDetails.arabic && (
                  <div className="text-xl font-black font-arabic text-neutral-900 p-3 bg-neutral-50 rounded-2xl text-center leading-loose">
                    {activeWazifaDetails.arabic}
                  </div>
                )}
                <div className="p-4 rounded-2xl bg-pink-50/40 border border-pink-100/30">
                  <h4 className="text-xs font-bold text-pink-900 mb-1">وظیفہ پڑھنے کا طریقہ / تفصیل:</h4>
                  <p className="text-sm text-neutral-700 leading-relaxed">
                    {activeWazifaDetails.urdu}
                  </p>
                </div>
                {activeWazifaDetails.benefitUr && (
                  <div className="p-4 rounded-2xl bg-amber-50/40 border border-amber-100/50">
                    <h4 className="text-xs font-bold text-amber-900 mb-1">برکات و فوائد (Virtues):</h4>
                    <p className="text-xs text-neutral-600 leading-relaxed">
                      {activeWazifaDetails.benefitUr}
                    </p>
                  </div>
                )}
              </div>

              <button
                onClick={() => setActiveWazifaId(null)}
                className="w-full py-2.5 rounded-2xl bg-pink-600 hover:bg-pink-700 text-xs font-bold text-white shadow-md transition cursor-pointer text-center"
              >
                بند کریں
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Archive Browser Section - past entries */}
      <div className="mt-8 border-t border-dashed border-neutral-200 pt-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-emerald-50/50 p-4 rounded-3xl border border-emerald-100">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-600 text-white rounded-2xl shadow-sm">
              <History size={18} />
            </div>
            <div className="text-right">
              <h4 className="font-extrabold text-sm text-emerald-950 font-urdu">علمی آرکائیو اور پچھلے اسباق کا مطالعہ کریں</h4>
              <p className="text-[10.5px] text-neutral-500 font-urdu border-none bg-transparent">آج کے سبق کے علاوہ تمام محفوظ کردہ اسباق اور نحوی تراکیب یہاں دستیاب ہیں</p>
            </div>
          </div>
          <button
            id="toggle-archive-btn"
            onClick={() => { clickAudio(); setShowArchive(!showArchive); }}
            className="px-5 py-2 text-xs font-bold rounded-2xl bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm transition active:scale-95 cursor-pointer font-urdu"
          >
            {showArchive ? 'آرکائیو بند کریں' : 'پچھلے اسباق مطالعہ کریں'}
          </button>
        </div>

        <AnimatePresence>
          {showArchive && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-4 bg-white border border-neutral-100 rounded-3xl p-5 shadow-sm space-y-4 overflow-hidden"
            >
              {/* Segmented controls for Archive content type selection */}
              <div className="flex flex-wrap gap-1.5 p-1.5 bg-neutral-100 dark:bg-neutral-950 rounded-2xl justify-center text-xs">
                <button
                  id="tab-archive-words"
                  onClick={() => { clickAudio(); setArchiveType('word'); }}
                  className={`px-3 py-2.5 rounded-xl font-bold transition font-urdu cursor-pointer flex-1 min-w-[100px] text-center ${archiveType === 'word' ? 'bg-emerald-600 text-white shadow-sm font-black' : 'text-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-900'}`}
                >
                  📖 قرآنی کلمات ({quranicWords.length})
                </button>
                <button
                  id="tab-archive-tajweed"
                  onClick={() => { clickAudio(); setArchiveType('tajweed'); }}
                  className={`px-3 py-2.5 rounded-xl font-bold transition font-urdu cursor-pointer flex-1 min-w-[100px] text-center ${archiveType === 'tajweed' ? 'bg-amber-600 text-white shadow-sm font-black' : 'text-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-900'}`}
                >
                  🕌 تجوید اسباق ({tajweedSamples.length})
                </button>
                <button
                  id="tab-archive-sentences"
                  onClick={() => { clickAudio(); setArchiveType('sentence'); }}
                  className={`px-3 py-2.5 rounded-xl font-bold transition font-urdu cursor-pointer flex-1 min-w-[100px] text-center ${archiveType === 'sentence' ? 'bg-indigo-600 text-white shadow-sm font-black' : 'text-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-900'}`}
                >
                  ✍️ ترکیبِ نحوی ({quranicSentences.length})
                </button>
                <button
                  id="tab-archive-dua"
                  onClick={() => { clickAudio(); setArchiveType('dua'); }}
                  className={`px-3 py-2.5 rounded-xl font-bold transition font-urdu cursor-pointer flex-1 min-w-[100px] text-center ${archiveType === 'dua' ? 'bg-sky-600 text-white shadow-sm' : 'text-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-900'}`}
                >
                  🤲 دعائیں ({dailyDuas.length})
                </button>
                <button
                  id="tab-archive-wazifa"
                  onClick={() => { clickAudio(); setArchiveType('wazifa'); }}
                  className={`px-3 py-2.5 rounded-xl font-bold transition font-urdu cursor-pointer flex-1 min-w-[100px] text-center ${archiveType === 'wazifa' ? 'bg-pink-600 text-white shadow-sm' : 'text-neutral-600 hover:bg-neutral-50 dark:hover:bg-neutral-900'}`}
                >
                  📿 وظائف ({wazaif.length})
                </button>
              </div>

              {/* Archive Item Lists */}
              <div className="max-h-[350px] overflow-y-auto divide-y divide-neutral-100 dark:divide-neutral-800 pr-1 pl-1 custom-scrollbar">
                {archiveType === 'word' && (
                  <div className="space-y-2 pt-2">
                    {quranicWords.map((item) => (
                      <div
                        key={item.id}
                        id={`archive-word-row-${item.id}`}
                        onClick={() => openModal('word', item.id)}
                        className="flex items-center justify-between p-3 rounded-2xl hover:bg-emerald-50/50 dark:hover:bg-emerald-950/20 border border-transparent hover:border-emerald-100/50 cursor-pointer transition text-right"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-50 dark:bg-emerald-950/50 text-emerald-850 dark:text-emerald-400 font-bold capitalize">
                            {item.wordType === 'ism' ? 'اسم' : item.wordType === 'fi\'l' ? 'فعل' : 'حرف'}
                          </span>
                          <span className="text-xs text-neutral-400">ملا خطہ کریں ↩</span>
                        </div>
                        <div>
                          <h3 className="font-arabic font-bold text-emerald-900 dark:text-emerald-300 text-lg">{item.word}</h3>
                          <p className="text-[11px] text-neutral-500">معنی: {item.translation[language]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {archiveType === 'tajweed' && (
                  <div className="space-y-2 pt-2">
                    {tajweedSamples.map((item) => (
                      <div
                        key={item.id}
                        id={`archive-tajweed-row-${item.id}`}
                        onClick={() => openModal('tajweed', item.id)}
                        className="flex items-center justify-between p-3 rounded-2xl hover:bg-amber-50/50 dark:hover:bg-amber-950/20 border border-transparent hover:border-amber-100/50 cursor-pointer transition text-right"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-amber-50 dark:bg-amber-950/50 text-amber-850 dark:text-amber-400 font-bold uppercase">
                            {item.ruleType}
                          </span>
                          <span className="text-xs text-neutral-450 font-urdu">ملا خطہ کریں ↩</span>
                        </div>
                        <div>
                          <h3 className="font-arabic font-bold text-amber-800 dark:text-amber-300 text-lg">{item.text}</h3>
                          <p className="text-[11px] text-neutral-500 font-urdu">قانون: {item.tajweedRule}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {archiveType === 'sentence' && (
                  <div className="space-y-2 pt-2">
                    {quranicSentences.map((item) => (
                      <div
                        key={item.id}
                        id={`archive-sentence-row-${item.id}`}
                        onClick={() => openModal('sentence', item.id)}
                        className="flex items-center justify-between p-3 rounded-2xl hover:bg-indigo-50/50 dark:hover:bg-indigo-950/20 border border-transparent hover:border-indigo-100/50 cursor-pointer transition text-right"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-indigo-50 dark:bg-indigo-950/50 text-indigo-850 dark:text-indigo-400 font-bold">
                            ترکیب
                          </span>
                          <span className="text-xs text-neutral-450 font-urdu">تفصیل کھولیں ↩</span>
                        </div>
                        <div>
                          <h3 className="font-arabic font-extrabold text-indigo-950 dark:text-indigo-300 text-base leading-relaxed">{item.sentence}</h3>
                          <p className="text-[11px] text-neutral-500 font-urdu">ترجمہ: {item.translation[language]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {archiveType === 'dua' && (
                  <div className="space-y-2 pt-2">
                    {dailyDuas.map((item) => (
                      <div
                        key={item.id}
                        id={`archive-dua-row-${item.id}`}
                        onClick={() => openModal('dua', item.id)}
                        className="flex items-center justify-between p-3 rounded-2xl hover:bg-sky-50/50 dark:hover:bg-sky-950/20 border border-transparent hover:border-sky-100/50 cursor-pointer transition text-right"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-sky-50 dark:bg-sky-950/50 text-sky-850 dark:text-sky-450 font-bold">
                            مسنون دعا
                          </span>
                          <span className="text-xs text-neutral-450 font-urdu">پڑھیں ↩</span>
                        </div>
                        <div>
                          <h3 className="font-arabic font-bold text-sky-900 dark:text-sky-300 text-base leading-relaxed line-clamp-1" dangerouslySetInnerHTML={{ __html: item.arabic }} />
                          <p className="text-[11px] text-neutral-500 font-urdu line-clamp-1">ترجمہ: <span dangerouslySetInnerHTML={{ __html: item.urdu }} /></p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {archiveType === 'wazifa' && (
                  <div className="space-y-2 pt-2">
                    {wazaif.map((item) => (
                      <div
                        key={item.id}
                        id={`archive-wazifa-row-${item.id}`}
                        onClick={() => openModal('wazifa', item.id)}
                        className="flex items-center justify-between p-3 rounded-2xl hover:bg-pink-50/50 dark:hover:bg-pink-950/20 border border-transparent hover:border-pink-100/50 cursor-pointer transition text-right"
                      >
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] px-2 py-0.5 rounded-md bg-pink-50 dark:bg-pink-950/50 text-pink-850 dark:text-pink-450 font-bold">
                            وظیفہ
                          </span>
                          <span className="text-xs text-neutral-450 font-urdu">پڑھیں ↩</span>
                        </div>
                        <div>
                          <h3 className="font-urdu font-bold text-pink-900 dark:text-pink-450 text-base">{item.titleUr}</h3>
                          <p className="text-[11px] text-neutral-500 font-arabic line-clamp-1">{item.arabic || item.urdu}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
