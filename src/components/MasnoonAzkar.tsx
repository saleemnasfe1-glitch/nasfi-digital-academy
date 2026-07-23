import React, { useState } from "react";
import { useApp } from "../context/AppContext";
import {
  BookOpen,
  Sparkles,
  Share2,
  Check,
  Download,
  RotateCcw,
  Heart,
  Flame,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Supplication {
  id: string;
  titleUr: string;
  titleEn: string;
  arabic: string;
  urdu: string;
  transliteration: string;
  benefitUr: string;
  targetCount: number;
}

const initialDuas: Supplication[] = [
  {
    id: "dua-1",
    titleUr: "حفاظت اور کفایت کی دعا (Morning & Evening Protection)",
    titleEn: "Dua for Guidance and Protection",
    arabic:
      "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    urdu: "اللہ کے نام کے ساتھ جس کے نام کی برکت سے زمین اور آسمان میں کوئی چیز نقصان نہیں پہنچا سکتی اور وہ خوب سننے والا اور جاننے والا ہے۔",
    transliteration:
      "Bismillahil-lazi la yadurru ma'as-mihi shai'un fil-ardi wa la fis-sama'i wa Huwas-Sami'ul-'Alim",
    benefitUr:
      "صبح و شام ۳ مرتبہ پڑھنے سے ہر ناگہانی آفت اور بلا سے حفاظت رہتی ہے۔",
    targetCount: 3,
  },
  {
    id: "dua-2",
    titleUr: "علمِ نافع اور رزقِ حلال کی دعا (Seeking Knowledge & Provision)",
    titleEn: "Dua for Halal Provision & Knowledge",
    arabic:
      "اللَّهُمَّ إِنِّي أَسْأَلُكَ عِلْمًا نَافِعًا وَرِزْقًا طَيِّبًا وَعَمَلًا مُتَقَبَّلًا",
    urdu: "اے اللہ! میں تجھ سے نفع بخش علم، پاکیزہ روزی اور قبول ہونے والے عمل کا سوال کرتا ہوں۔",
    transliteration:
      "Allahumma inni as'aluka 'ilman nafi'an, wa rizqan tayyiban, wa 'amalan mutaqabbalan",
    benefitUr:
      "صبح کی نماز کے بعد پڑھنے سے علم اور رزقِ حلال میں برکت ہوتی ہے۔",
    targetCount: 7,
  },
  {
    id: "dua-3",
    titleUr: "استغفار اور توبہ کی دعا (Sayyidul Istighfar)",
    titleEn: "The Ultimate Forgiveness Dua",
    arabic:
      "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ خَلَقْتَنِي وَأَنَا عَبْدُكَ وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ",
    urdu: "اے اللہ! تو ہی میرا رب ہے، تیرے سوا کوئی معبود نہیں، تو نے مجھے پیدا کیا اور میں تیرا بندہ ہوں اور اپنی طاقت کے مطابق تیرے عہد اور وعدے پر قائم ہوں۔",
    transliteration:
      "Allahumma Anta Rabbi la ilaha illa Anta, khalaqtani wa ana 'abduka...",
    benefitUr:
      "سید الاستغفار: جو اسے یقین کے ساتھ دن میں پڑھے اور مر جائے تو اہل جنت میں سے ہو گا۔",
    targetCount: 1,
  },
  {
    id: "dua-4",
    titleUr: "درودِ ابراہیمی (Salutations on Prophet Muhammad)",
    titleEn: "Durood-e-Ibrahimi",
    arabic:
      "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ كَمَا صَلَّيْتَ عَلَى إِبْرَاهِيمَ وَعَلَى آلِ إِبْرَاهِيمَ إِنَّكَ حَمِيدٌ مَجِيدٌ",
    urdu: "اے اللہ! رحمتیں نازل فرما محمدﷺ پر اور آلِ محمدﷺ پر، جیسے تو نے رحمتیں نازل فرمائیں ابراہیمؑ اور آلِ ابراہیمؑ پر، یقیناً تو تعریف کے لائق بڑائی والا ہے۔",
    transliteration:
      "Allahumma salli 'ala Muhammadin wa 'ala ali Muhammadin...",
    benefitUr:
      "ایک بار درود شریف پڑھنے سے ۱۰ رحمتیں نازل ہوتی ہیں اور درجات بلند ہوتے ہیں۔",
    targetCount: 10,
  },
];

export const MasnoonAzkar: React.FC = () => {
  const { language, clickAudio, chimeAudio, wazaif } = useApp();
  // Safe fallback to first wazifa or a dummy one if no wazaif exist
  const [selectedDua, setSelectedDua] = useState<Supplication>(
    wazaif[0] || {
      id: "dummy",
      titleUr: "انتظار کریں...",
      titleEn: "Loading...",
      arabic: "",
      urdu: "",
      transliteration: "",
      benefitUr: "",
      targetCount: 1,
    },
  );
  const [currentCount, setCurrentCount] = useState<number>(0);
  const [copied, setCopied] = useState<boolean>(false);
  const [streak, setStreak] = useState<number>(() => {
    const saved = localStorage.getItem("nasfi_tasbih_streak");
    return saved ? parseInt(saved, 10) : 5;
  });

  // Keep selectedDua in sync if wazaif change
  React.useEffect(() => {
    if (
      wazaif.length > 0 &&
      (!selectedDua ||
        selectedDua.id === "dummy" ||
        !wazaif.find((w) => w.id === selectedDua.id))
    ) {
      setSelectedDua(wazaif[0]);
    }
  }, [wazaif, selectedDua]);

  const handleIncrement = () => {
    clickAudio();
    if (navigator.vibrate) {
      navigator.vibrate(15);
    }
    const nextCount = currentCount + 1;
    setCurrentCount(nextCount);

    if (nextCount === selectedDua.targetCount) {
      chimeAudio();
      setStreak((prev) => {
        const nextStreak = prev + 1;
        localStorage.setItem("nasfi_tasbih_streak", nextStreak.toString());
        return nextStreak;
      });
    }
  };

  const handleReset = () => {
    clickAudio();
    setCurrentCount(0);
  };

  const stripHtml = (htmlStr: string) => {
    if (!htmlStr) return '';
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = htmlStr;
    return tempDiv.textContent || tempDiv.innerText || "";
  };

  const handleShareDua = () => {
    clickAudio();
    const siteUrl = window.location.origin;
    const arabicText = stripHtml(selectedDua.arabic);
    const urduText = stripHtml(selectedDua.urdu);
    const benefitText = stripHtml(selectedDua.benefitUr || '');
    const text = `🕌 *نسفی ڈیجیٹل اکیڈمی - مسنون دعا اور ذکر مبارک* ✨\n\n📖 *عنوان:* ${selectedDua.titleUr}\n\n📢 *عربی:* \n"${arabicText}"\n\n📌 *ترجمہ:* \n${urduText}\n\n💡 *فضیلت:* ${benefitText}\n\n📲 مزید دعائیں، تجوید اور اسلامی کورسز کے لیے آج ہی جوائن کریں:\n🔗 ${siteUrl}`;

    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true);
        chimeAudio();
        setTimeout(() => setCopied(false), 2500);
      });
    }
  };

  const handleDownloadDuaCard = () => {
    clickAudio();
    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 650;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Beautiful Premium Background
    const gradient = ctx.createLinearGradient(0, 0, 0, 650);
    gradient.addColorStop(0, "#fdfbf7");
    gradient.addColorStop(1, "#f5efe6");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 900, 650);

    // Elegant Borders
    ctx.strokeStyle = "#0f5132"; // emerald-900
    ctx.lineWidth = 10;
    ctx.strokeRect(20, 20, 860, 610);

    ctx.strokeStyle = "#d97706"; // gold-amber
    ctx.lineWidth = 2.5;
    ctx.strokeRect(32, 32, 836, 586);

    // Decorative Islamic Arcs (Top left/right star elements)
    ctx.fillStyle = "#d97706";
    ctx.font = "22px serif";
    ctx.textAlign = "center";
    ctx.fillText("⭐ 🕌 ⭐", 450, 60);

    // Header title
    ctx.fillStyle = "#0f5132";
    ctx.font = 'bold 24px Amiri, "Noto Nastaliq Urdu", serif';
    ctx.fillText("نسفی ڈیجیٹل اکیڈمی - مسنون دعائیں واذکار", 450, 105);

    // Supplication title
    ctx.fillStyle = "#b45309";
    ctx.font = 'bold 18px "Noto Nastaliq Urdu", sans-serif';
    ctx.fillText(selectedDua.titleUr, 450, 160);

    // Arabic text (Centered calligraphic scale)
    ctx.fillStyle = "#111827";
    ctx.font = 'bold 28px Amiri, "Amiri Quran", serif';
    // Handle word wrap for Arabic
    const strippedArabic = stripHtml(selectedDua.arabic || '');
    const words = strippedArabic.split(" ");
    let lines: string[] = [];
    let currentLine = "";
    words.forEach((word) => {
      const testLine = currentLine ? currentLine + " " + word : word;
      const metrics = ctx.measureText(testLine);
      if (metrics.width > 760) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });
    lines.push(currentLine);

    let startY = 240;
    lines.forEach((line) => {
      ctx.fillText(line, 450, startY);
      startY += 48;
    });

    // Draw solid divider line
    ctx.strokeStyle = "#e5e7eb";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(100, startY - 10);
    ctx.lineTo(800, startY - 10);
    ctx.stroke();

    // Urdu translation (with word wrap)
    ctx.fillStyle = "#4b5563";
    ctx.font = 'bold 15px "Noto Nastaliq Urdu", sans-serif';

    const strippedUrdu = stripHtml(selectedDua.urdu || '');
    const urWords = strippedUrdu.split(" ");
    let urLines: string[] = [];
    let curUrLine = "";
    urWords.forEach((w) => {
      const test = curUrLine ? curUrLine + " " + w : w;
      if (ctx.measureText(test).width > 720) {
        urLines.push(curUrLine);
        curUrLine = w;
      } else {
        curUrLine = test;
      }
    });
    urLines.push(curUrLine);

    startY += 15;
    urLines.forEach((line) => {
      ctx.fillText(line, 450, startY);
      startY += 30;
    });

    // Transliteration
    ctx.fillStyle = "#9c3a1a";
    ctx.font = "italic 12px sans-serif";
    ctx.fillText(
      `Transliteration: ${stripHtml(selectedDua.transliteration || '').slice(0, 110)}...`,
      450,
      startY + 15,
    );

    // Benefit Text Box
    ctx.fillStyle = "#e6f4ea";
    ctx.fillRect(100, 520, 700, 40);
    ctx.strokeStyle = "#0f5132";
    ctx.strokeRect(100, 520, 700, 40);

    ctx.fillStyle = "#0f5132";
    ctx.font = 'bold 12px "Noto Nastaliq Urdu", sans-serif';
    ctx.fillText(`فضیلت مبارکہ: ${selectedDua.benefitUr}`, 450, 545);

    // Watermark URL
    ctx.fillStyle = "#9ca3af";
    ctx.font = "italic 11px sans-serif";
    ctx.fillText(
      `NDA Supplications Portal | Learn Quran and Grammar step-by-step`,
      450,
      595,
    );

    // Download flow
    try {
      const link = document.createElement("a");
      link.download = `NDA_Dua_${selectedDua.id}.png`;
      link.href = canvas.toDataURL("image/png");
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      chimeAudio();
    } catch (e) {
      console.log("Error downloading canvas as image:", e);
    }
  };

  return (
    <div
      className="rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 shadow-lg space-y-6 font-urdu"
      style={{ direction: "rtl" }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-100 dark:border-neutral-800 pb-4">
        <div className="space-y-1 text-right">
          <div className="flex items-center gap-1.5 justify-start">
            <h3 className="text-base font-extrabold text-neutral-800 dark:text-neutral-100 flex items-center gap-1">
              <span>مسنون دعائیں اور تسبیح کاؤنٹر (Azkar & Masnoon Duas)</span>
              <BookOpen size={16} className="text-emerald-600 animate-pulse" />
            </h3>
          </div>
          <p className="text-[11px] text-neutral-500">
            روزمرہ کی مستند دعائیں ترجمہ و تشریح اور تسبیح کاؤنٹر کے ساتھ۔
            (Inspired by Islam 360)
          </p>
        </div>

        {/* Dynamic Streak Badge */}
        <div className="flex items-center gap-2 self-end sm:self-auto bg-amber-500/10 text-amber-600 dark:text-amber-500 px-3 py-1.5 rounded-full text-xs font-bold">
          <Flame size={14} className="animate-bounce" />
          <span>روزانہ کا ذکر ریکارڈ: {streak} دن</span>
        </div>
      </div>

      {/* Grid Layout: Dropdown Selection + Counter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left column (Dua detail display and selector) */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-4">
          {/* Dua Tab Selector */}
          <div className="flex flex-wrap gap-2">
            {wazaif.map((dua) => (
              <button
                key={dua.id}
                onClick={() => {
                  clickAudio();
                  setSelectedDua(dua);
                  setCurrentCount(0);
                }}
                className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${selectedDua.id === dua.id ? "bg-emerald-600 text-white shadow-md" : "bg-neutral-50 dark:bg-neutral-950 text-neutral-600 hover:bg-neutral-100"}`}
              >
                {dua.titleUr.split("(")[0]}
              </button>
            ))}
          </div>

          {/* Active Dua Display Panel */}
          <div className="p-6 rounded-2xl border border-neutral-100 dark:border-neutral-850 bg-gradient-to-br from-neutral-50/50 to-neutral-50/10 dark:from-neutral-950/25 dark:to-neutral-950/5 space-y-4 text-center">
            {/* Arabic Script */}
            <div 
              className="text-2xl md:text-3xl font-bold font-arabic text-emerald-950 dark:text-emerald-400 leading-loose filter drop-shadow-sm select-all prose prose-lg max-w-none text-center prose-p:my-0"
              dangerouslySetInnerHTML={{ __html: selectedDua.arabic }}
            />

            {/* Urdu Trans */}
            <div className="text-sm md:text-base text-neutral-800 dark:text-neutral-100 font-bold font-urdu leading-relaxed max-w-2xl mx-auto border-t border-dashed border-neutral-300 dark:border-neutral-700 pt-4 px-2 mb-2 flex items-start justify-center text-center">
              <span className="text-amber-600 ml-1 shrink-0 pt-0.5">ترجمہ: </span>
              <div dangerouslySetInnerHTML={{ __html: selectedDua.urdu }} className="prose prose-sm dark:prose-invert max-w-none prose-p:inline" />
            </div>

            {/* Transliteration */}
            <div
              className="text-[10px] uppercase font-mono text-neutral-450 dark:text-neutral-500 tracking-wider text-center prose prose-sm max-w-none prose-p:my-0"
              dir="ltr"
              dangerouslySetInnerHTML={{ __html: selectedDua.transliteration || '' }}
            />

            {/* Benefit alert */}
            <div className="bg-emerald-500/5 border border-emerald-500/10 p-3 rounded-xl text-[11px] text-emerald-800 dark:text-emerald-300 text-right flex items-start gap-1.5 justify-center">
              <Sparkles
                size={13}
                className="text-amber-500 shrink-0 mt-0.5 animate-pulse"
              />
              <span>
                <strong>فضیلت و تشریح:</strong> {selectedDua.benefitUr}
              </span>
            </div>
          </div>

          {/* Action Row - Share, Save Image */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleShareDua}
              className="flex-1 py-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 text-xs font-bold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-950 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {copied ? (
                <Check size={14} className="text-emerald-600" />
              ) : (
                <Share2 size={13} />
              )}
              <span>{copied ? "سبق کاپی ہو گیا!" : "دعا شیئر کریں"}</span>
            </button>

            <button
              onClick={handleDownloadDuaCard}
              className="flex-1 py-2.5 rounded-xl bg-neutral-900/5 border border-neutral-200 dark:border-neutral-800 text-xs font-bold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-50 dark:hover:bg-neutral-950 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Download size={13} className="text-emerald-600" />
              <span>تصویر محفوظ کریں</span>
            </button>
          </div>
        </div>

        {/* Right column (Digital Interactive Tasbih Counter) */}
        <div className="lg:col-span-4 flex flex-col justify-center items-center p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-900 shadow-sm relative min-h-[300px]">
          <div className="absolute top-3 right-4">
            <span className="text-[10px] text-amber-600 font-extrabold uppercase bg-amber-500/10 px-2 py-0.5 rounded-full">
              ہدف تعداد: {selectedDua.targetCount} بار
            </span>
          </div>

          {/* Graphical Counter Ring */}
          <div className="relative h-44 w-44 flex items-center justify-center">
            {/* Round outer svg circle */}
            <svg
              className="absolute inset-0 transform -rotate-90"
              viewBox="0 0 100 100"
            >
              <circle
                cx="50"
                cy="50"
                r="44"
                className="stroke-neutral-200 dark:stroke-neutral-850"
                strokeWidth="4"
                fill="transparent"
              />
              <circle
                cx="50"
                cy="50"
                r="44"
                className="stroke-emerald-600 transition-all duration-350"
                strokeWidth="5"
                strokeDasharray="276"
                strokeDashoffset={
                  276 -
                  (276 * Math.min(currentCount, selectedDua.targetCount)) /
                    selectedDua.targetCount
                }
                strokeLinecap="round"
                fill="transparent"
              />
            </svg>

            {/* Counter click button center */}
            <button
              onClick={handleIncrement}
              className="h-32 w-32 rounded-full bg-white dark:bg-neutral-900 outline-none select-none border border-neutral-105 dark:border-neutral-800 shadow-lg active:scale-95 transition-all text-center flex flex-col items-center justify-center relative hover:border-emerald-500/30 cursor-pointer"
            >
              <span className="text-5xl font-black font-sans text-neutral-800 dark:text-white leading-none">
                {currentCount}
              </span>
              <span className="text-[10px] text-neutral-450 mt-1 uppercase tracking-wide font-bold">
                {currentCount >= selectedDua.targetCount
                  ? "تکمیل ماشاءاللہ"
                  : "کلک کریں (TAP)"}
              </span>
            </button>
          </div>

          {/* Reset Counter Options */}
          <div className="flex items-center gap-2.5 mt-5">
            <button
              onClick={handleReset}
              className="text-[10px] font-bold text-neutral-500 hover:text-rose-600 flex items-center gap-1.5 transition uppercase cursor-pointer"
              title="کاؤنٹر صفر کریں"
            >
              <RotateCcw size={11} />
              <span>دوبارہ شروع کریں</span>
            </button>
          </div>

          {/* Done alert */}
          <AnimatePresence>
            {currentCount >= selectedDua.targetCount && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-3 text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full animate-bounce"
              >
                🎉 تسبیح کا ہدف مکمل ہو گیا (سبحان اللہ)
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
