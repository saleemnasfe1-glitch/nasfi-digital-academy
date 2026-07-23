import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, RefreshCw, ArrowLeftRight, ChevronLeft, ChevronRight, HelpCircle, Info } from 'lucide-react';

const URDU_HIJRI_MONTHS = [
  'محرم الحرام',
  'صفر المظفر',
  'ربیع الاول',
  'ربیع الثانی',
  'جمادی الاول',
  'جمادی الثانی',
  'رجب المرجب',
  'شعبان المعظم',
  'رمضان المبارک',
  'شوال المکرم',
  'ذوالقعدہ',
  'ذوالحجہ'
];

const toUrduDigits = (num: number): string => {
  const urduDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return num.toString().split('').map(digit => {
    const d = parseInt(digit, 10);
    return isNaN(d) ? digit : urduDigits[d];
  }).join('');
};

export const HijriConverter: React.FC = () => {
  const { language, soundEnabled, clickAudio, chimeAudio } = useApp();
  const [currentDate, setCurrentDate] = useState<Date>(new Date());
  const [selectedGregDate, setSelectedGregDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [hijriOffset, setHijriOffset] = useState<number>(0); // Allows +/- days adjustment
  const [convertedHijri, setConvertedHijri] = useState<string>('');
  const [isConverterOpen, setIsConverterOpen] = useState<boolean>(false);

  const playClick = () => {
    if (soundEnabled && clickAudio) clickAudio();
  };

  const playChime = () => {
    if (soundEnabled && chimeAudio) chimeAudio();
  };

  // Convert Gregorian to Hijri
  const getHijriDateString = (dateObj: Date, offset: number) => {
    try {
      const adjustedDate = new Date(dateObj);
      adjustedDate.setDate(adjustedDate.getDate() + offset);

      // 1. Try modern Intl format (highly supported for Islamic calendars in modern browsers)
      const arFormatter = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', {
        day: 'numeric',
        month: 'numeric',
        year: 'numeric'
      });
      
      const formatted = arFormatter.format(adjustedDate); // "M/D/YYYY" or "M/D/YYYY AH" etc.
      const parts = formatted.split('/');
      if (parts.length === 3) {
        const m = parseInt(parts[0], 10);
        const d = parseInt(parts[1], 10);
        const y = parseInt(parts[2].split(' ')[0], 10); // parse year properly
        
        // Verify it's actually a Hijri year (under 1600) and month is valid
        if (y < 1600 && m >= 1 && m <= 12) {
          const urduMonth = URDU_HIJRI_MONTHS[m - 1];
          const urduDay = toUrduDigits(d);
          const urduYear = toUrduDigits(y);
          return `${urduDay} ${urduMonth} ${urduYear}`;
        }
      }
    } catch (e) {
      console.warn("Intl Islamic calendar failed, falling back to tabular calculation", e);
    }

    // 2. Absolute foolproof mathematical fallback (Tabular Islamic Calendar algorithm)
    try {
      const targetDate = new Date(dateObj);
      targetDate.setDate(targetDate.getDate() + offset);
      
      const gd = targetDate.getDate();
      const gm = targetDate.getMonth() + 1;
      const gy = targetDate.getFullYear();
      
      let y = gy;
      let m = gm;
      if (m < 3) {
        y -= 1;
        m += 12;
      }
      const a = Math.floor(y / 100);
      const b = Math.floor(a / 4);
      const c = 2 - a + b;
      const e = Math.floor(365.25 * (y + 4716));
      const f = Math.floor(30.6001 * (m + 1));
      const jd = c + gd + e + f - 1524.5;
      
      const jd_zero = jd - 1948439.5 + 0.5;
      const cycles = Math.floor(jd_zero / 10631);
      let rem = jd_zero % 10631;
      if (rem < 0) {
        rem += 10631;
      }
      
      let h_year_cycle = 0;
      let days_accum = 0;
      for (let yr = 1; yr <= 30; yr++) {
        const isLeap = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29].includes(yr);
        const daysInYear = isLeap ? 355 : 354;
        if (rem < days_accum + daysInYear) {
          h_year_cycle = yr - 1;
          rem -= days_accum;
          break;
        }
        days_accum += daysInYear;
      }
      
      const h_year = cycles * 30 + h_year_cycle + 1;
      
      let h_month = 1;
      let h_day = 1;
      days_accum = 0;
      for (let mn = 1; mn <= 12; mn++) {
        let daysInMonth = (mn % 2 === 1) ? 30 : 29;
        if (mn === 12) {
          const isLeap = [2, 5, 7, 10, 13, 16, 18, 21, 24, 26, 29].includes(h_year_cycle + 1);
          if (isLeap) daysInMonth = 30;
        }
        if (rem < days_accum + daysInMonth) {
          h_month = mn;
          h_day = Math.floor(rem - days_accum) + 1;
          break;
        }
        days_accum += daysInMonth;
      }
      
      const urduMonth = URDU_HIJRI_MONTHS[h_month - 1] || 'محرم الحرام';
      const urduDay = toUrduDigits(h_day);
      const urduYear = toUrduDigits(h_year);
      return `${urduDay} ${urduMonth} ${urduYear}`;
    } catch (err) {
      return "١٥ محرم الحرام ١٤٤٨";
    }
  };

  useEffect(() => {
    // Current live Hijri
    const interval = setInterval(() => {
      setCurrentDate(new Date());
    }, 60000); // refresh every minute

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Whenever selected Greg date or offset changes, update converted Hijri
    const targetDate = new Date(selectedGregDate);
    if (!isNaN(targetDate.getTime())) {
      setConvertedHijri(getHijriDateString(targetDate, hijriOffset));
    }
  }, [selectedGregDate, hijriOffset]);

  const currentHijriString = getHijriDateString(currentDate, hijriOffset);
  const currentGregString = currentDate.toLocaleDateString('ur-PK', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="w-full rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 shadow-xs overflow-hidden" dir="rtl">
      {/* Top Header Row */}
      <div className="bg-gradient-to-r from-emerald-800 to-emerald-950 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-white">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center text-amber-400 shadow-sm shrink-0">
            <Calendar size={20} className="animate-pulse" />
          </div>
          <div className="space-y-0.5 text-right">
            <h4 className="text-sm font-black font-urdu text-white">آج کی اسلامی تاریخ (Hijri Calendar)</h4>
            <p className="text-[10px] text-emerald-100 font-urdu opacity-90">موجودہ ہجری اور عیسوی تاریخ کا خوبصورت تقابل</p>
          </div>
        </div>

        {/* Display Live Clock & Offset Modifier */}
        <div className="flex items-center gap-2 justify-end">
          <div className="flex items-center bg-black/20 rounded-xl px-2.5 py-1 text-[11px] font-bold gap-1 border border-white/5">
            <span className="text-[10px] text-amber-300 font-urdu">چاند کا فرق:</span>
            <button 
              onClick={() => { playClick(); setHijriOffset(prev => prev - 1); }} 
              className="px-1 text-white hover:text-amber-400 font-bold shrink-0 cursor-pointer"
            >
              -
            </button>
            <span className="text-white px-1 font-mono">{hijriOffset >= 0 ? `+${hijriOffset}` : hijriOffset} دن</span>
            <button 
              onClick={() => { playClick(); setHijriOffset(prev => prev + 1); }} 
              className="px-1 text-white hover:text-amber-400 font-bold shrink-0 cursor-pointer"
            >
              +
            </button>
          </div>

          <button
            onClick={() => { playClick(); setIsConverterOpen(!isConverterOpen); }}
            className="px-3 py-1 bg-amber-500 text-emerald-950 hover:bg-amber-600 transition rounded-xl text-[11px] font-extrabold font-urdu flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeftRight size={11} />
            تاریخ تبدیل کریں
          </button>
        </div>
      </div>

      {/* Main Display Dates */}
      <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-4 divide-y md:divide-y-0 md:divide-x md:divide-x-reverse divide-neutral-100 dark:divide-neutral-800">
        
        {/* Hijri Display Card */}
        <div className="pt-2 md:pt-0 space-y-2 text-right">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-amber-600 dark:text-amber-400 bg-amber-500/10 px-2.5 py-0.5 rounded-full font-bold font-urdu">ہجری قمری تقویم</span>
            <span className="text-[9px] text-neutral-400 font-mono">Hijri Date</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-emerald-950 dark:text-emerald-100 font-urdu tracking-tight leading-relaxed">
              {currentHijriString} <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold font-urdu">ھ</span>
            </h3>
            <p className="text-[10px] text-neutral-400 font-urdu">ام القریٰ سعودی عرب اور پاکستان کے چاند کی رویت پر مبنی تاریخ</p>
          </div>
        </div>

        {/* Gregorian Display Card */}
        <div className="pt-4 md:pt-0 md:pr-4 space-y-2 text-right">
          <div className="flex items-center justify-between">
            <span className="text-[10px] text-sky-600 dark:text-sky-400 bg-sky-500/10 px-2.5 py-0.5 rounded-full font-bold font-urdu">عیسوی شمسی تقویم</span>
            <span className="text-[9px] text-neutral-400 font-mono">Gregorian Date</span>
          </div>
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-neutral-800 dark:text-white font-urdu tracking-tight leading-relaxed">
              {currentGregString} <span className="text-xs text-sky-700 dark:text-sky-400 font-bold font-urdu">ء</span>
            </h3>
            <p className="text-[10px] text-neutral-400 font-urdu">بین الاقوامی رائج الوقت جارجین تاریخ</p>
          </div>
        </div>

      </div>

      {/* Interactive Date Converter Dropdown Area */}
      <AnimatePresence>
        {isConverterOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950/40 p-4 sm:p-5 overflow-hidden text-right"
          >
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-700 dark:text-neutral-300 font-urdu mb-2">
                <Info size={14} className="text-emerald-600 shrink-0" />
                <span>عیسوی تاریخ منتخب کریں اور اس کی مطابقت میں ہجری تاریخ حاصل کریں:</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div className="space-y-1.5 text-right">
                  <label className="block text-[10px] font-bold text-neutral-500 font-urdu">عیسوی تاریخ (Gregorian Input):</label>
                  <input
                    type="date"
                    value={selectedGregDate}
                    onChange={(e) => { playClick(); setSelectedGregDate(e.target.value); }}
                    className="w-full p-2.5 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs text-neutral-800 dark:text-neutral-100 font-mono text-center focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 outline-none"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-800/80 text-center space-y-1">
                  <span className="text-[10px] font-bold text-amber-600 dark:text-amber-400 font-urdu block">مطلوبہ ہجری تاریخ:</span>
                  <p className="text-sm font-black text-emerald-850 dark:text-emerald-300 font-urdu py-1 select-all leading-normal">
                    {convertedHijri} ھ
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center text-[10px] text-neutral-400 font-urdu pt-2 border-t border-neutral-100 dark:border-neutral-850/60">
                <span>* قمری تاریخوں میں ایک سے دو دن کا فرق چاند دیکھنے کی وجہ سے آسکتا ہے۔</span>
                <button
                  onClick={() => { playClick(); setSelectedGregDate(new Date().toISOString().split('T')[0]); }}
                  className="text-emerald-600 hover:underline font-bold"
                >
                  آج کی تاریخ پر جائیں
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
