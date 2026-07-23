import React from 'react';
import { motion } from 'motion/react';
import { Gift, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const GiftDonation: React.FC = () => {
  const { setIsGiftModalOpen } = useApp();

  return (
    <div className="w-full my-8 text-right font-urdu" dir="rtl">
      <div className="relative rounded-3xl border border-rose-100 dark:border-rose-950 bg-gradient-to-br from-rose-500/5 via-white to-amber-500/5 dark:from-rose-950/20 dark:via-neutral-900 dark:to-amber-950/20 p-6 md:p-8 shadow-sm hover:shadow-md transition-all overflow-hidden">
        {/* Abstract decorative shapes */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/5 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl" />

        <div className="relative z-10 space-y-4">
          {/* Tag & Icon */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm sm:text-base">
              <span>🌿</span>
              <h3 className="font-black">صدقۂ جاریہ: دین کی خدمت میں ہمارے ساتھ شریک ہوں</h3>
            </div>
            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-500/10 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 font-mono">
              SADAQAH JARIYAH
            </span>
          </div>

          {/* Heading */}
          <h4 className="text-base sm:text-lg font-black text-rose-700 dark:text-rose-400">
            🤲 ایک چھوٹا سا تعاون... ایک بڑی نیکی کا ذریعہ
          </h4>

          {/* Core Text */}
          <p className="text-xs sm:text-sm text-neutral-650 dark:text-neutral-300 leading-relaxed font-urdu font-serif max-w-4xl">
            الحمد للہ! <strong>"نسفی ڈیجیٹل اکیڈمی"</strong> ویب سائٹ کا مقصد صرف ایک ایپ بنانا نہیں، بلکہ مسلمانوں میں اسلامی علوم کو فروغ دینا، بچوں کو دین کی طرف راغب کرنا، اسلامی تعلیمات کو جدید ٹیکنالوجی کے ذریعے عام کرنا ہے۔
            آج کا دور بے شمار فتنوں، بے حیائی، وقت کے ضیاع اور دینی غفلت کا دور ہے۔ ایسے حالات میں اگر ہم اپنی اولاد اور امتِ مسلمہ کے بچوں کو دینی تعلیم سے جوڑنے کی ایک معمولی سی کوشش بھی کریں تو یہ معاشرے کی اصلاح میں ایک قیمتی حصہ بن سکتی ہے۔
          </p>

          <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed font-medium">
            اگر آپ اس نیکی کے سفر میں ہمارے ساتھ شریک ہونا چاہیں تو اپنی استطاعت کے مطابق رضاکارانہ ہدیہ پیش کر سکتے ہیں۔ آپ کا یہ تعاون اس ویب سائٹ کی بہتری، نئی اسلامی سہولیات، مفت اپڈیٹس اور مزید دینی منصوبوں کو جاری رکھنے میں مدد دے گا۔
          </p>

          {/* Call To Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-4 pt-3">
            <motion.button
              type="button"
              onClick={() => setIsGiftModalOpen(true)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white font-black text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-lg shadow-rose-500/20 cursor-pointer group transition-all"
            >
              <Heart className="animate-pulse" size={18} fill="currentColor" />
              <span>💝 اس نیکی کے سفر میں ہمارے ساتھی بنیں</span>
              <Gift className="animate-bounce" size={18} />
            </motion.button>
            
            <p className="text-[11px] text-neutral-450 text-center sm:text-right leading-normal font-serif">
              * آپ کا تعاون مکمل طور پر رضاکارانہ ہے۔ تعاون نہ کرنے کی صورت میں بھی تمام فیچرز بدستور مفت میسر رہیں گے۔
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
