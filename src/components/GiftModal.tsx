import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Coffee, Gift, Copy, CheckCircle2, ChevronRight, Heart, Shield, X, Check, Landmark, MessageSquare } from 'lucide-react';

interface GiftModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const GiftModal: React.FC<GiftModalProps> = ({ isOpen, onClose }) => {
  const [selectedGift, setSelectedGift] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [copiedBank, setCopiedBank] = useState(false);
  const [commentName, setCommentName] = useState("");
  const [commentText, setCommentText] = useState("");
  const [commentSent, setCommentSent] = useState(false);

  const gifts = [
    { id: 'tea', label: 'چائے ہو جائے', icon: <Coffee className="text-amber-600" size={28} />, color: 'from-amber-100 to-amber-50 dark:from-amber-950/30 dark:to-amber-900/10 border-amber-200 dark:border-amber-800/40 text-amber-800 dark:text-amber-300', amount: 100 },
    { id: 'coffee', label: 'کافی ہو جائے', icon: <Coffee className="text-stone-700" size={28} />, color: 'from-stone-200 to-stone-100 dark:from-stone-800/30 dark:to-stone-900/10 border-stone-300 dark:border-stone-800/40 text-stone-800 dark:text-stone-300', amount: 300 },
    { id: 'lunch', label: 'لنچ ہو جائے', icon: <Gift className="text-orange-600" size={28} />, color: 'from-orange-100 to-orange-50 dark:from-orange-950/30 dark:to-orange-900/10 border-orange-200 dark:border-orange-800/40 text-orange-800 dark:text-orange-300', amount: 500 },
    { id: 'special', label: 'خصوصی تحفہ', icon: <Gift className="text-rose-600" size={28} />, color: 'from-rose-100 to-rose-50 dark:from-rose-950/30 dark:to-rose-900/10 border-rose-200 dark:border-rose-800/40 text-rose-800 dark:text-rose-300', amount: 'اپنی مرضی' }
  ];

  const easypaisaNumber = "03451152051";
  const easypaisaName = "قاری محمد سلیم نسفی";

  const handleCopy = () => {
    navigator.clipboard.writeText(easypaisaNumber);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentName.trim()) return;
    setCommentSent(true);
    setTimeout(() => {
      setCommentSent(false);
      setCommentName("");
      setCommentText("");
    }, 3000);
  };

  const handleWhatsAppContact = () => {
    const giftLabel = selectedGift ? gifts.find(g => g.id === selectedGift)?.label : "ہدیہ / تعاون";
    const text = encodeURIComponent(`السلام علیکم قاری صاحب! میں نے نسفی ڈیجیٹل اکیڈمی ایپ کے ذریعے "${giftLabel}" کی مد میں تعاون کی نیت کی ہے۔ برائے مہربانی رہنمائی فرمائیں۔`);
    window.open(`https://wa.me/923451152051?text=${text}`, "_blank");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white dark:bg-neutral-900 w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden border border-neutral-200 dark:border-neutral-850 flex flex-col max-h-[90vh]"
            dir="rtl"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 p-5 text-center text-white relative shrink-0">
              <button 
                onClick={onClose}
                className="absolute top-4 left-4 p-1.5 rounded-full bg-white/10 hover:bg-white/20 transition cursor-pointer text-white"
              >
                <X size={18} />
              </button>
              <Heart className="mx-auto mb-1 text-rose-200 animate-pulse" fill="currentColor" size={32} />
              <h2 className="text-2xl font-black font-urdu leading-tight">💝 اس نیکی کے سفر میں ہمارے ساتھی بنیں</h2>
              <p className="text-xs font-urdu text-emerald-100 mt-1">آپ کا تعاون، اسلامی تعلیمات کا فروغ اور نسلِ نو کی تربیت</p>
            </div>
            
            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6 text-right font-urdu custom-scrollbar">
              
              {/* Sadaqah Jariyah & Explanation Section */}
              <div className="space-y-4 border-b border-neutral-100 dark:border-neutral-850 pb-5">
                <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-base">
                  <span>🌿</span>
                  <h3>صدقۂ جاریہ: دین کی خدمت میں ہمارے ساتھ شریک ہوں</h3>
                </div>
                
                <div className="bg-emerald-500/5 border border-emerald-500/10 rounded-2xl p-4 space-y-3 text-neutral-700 dark:text-neutral-300 text-xs sm:text-sm leading-relaxed">
                  <p className="font-bold text-emerald-800 dark:text-emerald-400">🤲 ایک چھوٹا سا تعاون... ایک بڑی نیکی کا ذریعہ</p>
                  <p>
                    الحمد للہ! <strong>"نسفی ڈیجیٹل اکیڈمی"</strong> ویب سائٹ کا مقصد صرف ایک ایپ بنانا نہیں، بلکہ مسلمانوں میں اسلامی علوم کو فروغ دینا، بچوں کو دین کی طرف راغب کرنا، اسلامی تعلیمات کو جدید ٹیکنالوجی کے ذریعے عام کرنا ہے۔
                  </p>
                  <p>
                    آج کا دور بے شمار فتنوں، بے حیائی، وقت کے ضیاع اور دینی غفلت کا دور ہے۔ ایسے حالات میں اگر ہم اپنی اولاد اور امتِ مسلمہ کے بچوں کو دینی تعلیم سے جوڑنے کی ایک معمولی سی کوشش بھی کریں تو یہ معاشرے کی اصلاح میں ایک قیمتی حصہ بن سکتی ہے۔
                  </p>
                  <p>
                    اگر آپ اس نیکی کے سفر میں ہمارے ساتھ شریک ہونا چاہیں تو اپنی استطاعت کے مطابق رضاکارانہ ہدیہ پیش کر سکتے ہیں۔ آپ کا یہ تعاون اس ویب سائٹ کی بہتری، نئی اسلامی سہولیات، مفت اپڈیٹس اور مزید دینی منصوبوں کو جاری رکھنے میں مدد دے گا۔ جس سے آپ کو بھی ان شاءاللہ تعالیٰ اس کا اجر اللہ تعالیٰ ضرور عطا فرمائیں گے۔
                  </p>
                </div>

                {/* Marhoomeen Section */}
                <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 space-y-2 text-xs sm:text-sm text-neutral-750 dark:text-neutral-350">
                  <h4 className="font-black text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                    <span>🌸</span>अपने مرحومین کے لیے دعا کی نیت سے:
                  </h4>
                  <p className="leading-relaxed">
                    اگر آپ چاہیں تو اپنے مرحوم والدین، اساتذہ، عزیز و اقارب یا تمام امتِ مسلمہ کے مرحومین کے ایصالِ ثواب کی دعا کی نیت سے بھی اس دینی خدمت میں حصہ لے سکتے ہیں۔
                  </p>
                  <p className="font-medium text-amber-700 dark:text-amber-500">
                    ہم اللہ تعالیٰ سے دعا کرتے ہیں کہ وہ ہر نیک نیت کو قبول فرمائے اور اسے خیر و برکت کا ذریعہ بنائے۔
                  </p>
                </div>
              </div>

              {/* Where Donation will be used & Transparency */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-neutral-100 dark:border-neutral-850 pb-5">
                <div className="space-y-2">
                  <h4 className="font-bold text-xs sm:text-sm text-purple-700 dark:text-purple-400 flex items-center gap-1">
                    <span>💜</span> آپ کا تعاون کہاں استعمال ہوگا؟
                  </h4>
                  <ul className="text-xs space-y-1.5 text-neutral-600 dark:text-neutral-400">
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-purple-600 mt-0.5 shrink-0" />
                      <span>ویب سائٹ کی دیکھ بھال، ہوسٹنگ اور بہتری</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-purple-600 mt-0.5 shrink-0" />
                      <span>نئے اسلامی ڈیجیٹل فیچرز اور کتب کی تیاری</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-purple-600 mt-0.5 shrink-0" />
                      <span>بچوں کو دینی تعلیم کی ترغیب دینے والے کوئزز اور پروگرام</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-purple-600 mt-0.5 shrink-0" />
                      <span>مفت اسلامی تعلیمی منصوبے اور علمی مضامین</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <Check size={12} className="text-purple-600 mt-0.5 shrink-0" />
                      <span>مستقبل کی ایپس، بگ فکسز اور ریگولر اپڈیٹس</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2 bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl border border-neutral-150 dark:border-neutral-800">
                  <h4 className="font-bold text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
                    <Shield size={14} className="text-emerald-600" />
                    <span>🔒 مکمل شفافیت</span>
                  </h4>
                  <ul className="text-xs space-y-1.5 text-neutral-600 dark:text-neutral-400 leading-relaxed list-disc list-inside">
                    <li>آپ کا تعاون مکمل طور پر رضاکارانہ (Voluntary) ہے۔</li>
                    <li>تعاون نہ کرنے کی صورت میں بھی ایپ کے تمام بنیادی تعلیمی فیچرز اور کتابیں مکمل دستیاب رہیں گی۔</li>
                    <li>اس رقم کا استعمال خالصتاً اکیڈمی کی بقا، ترقی اور دینی پروجیکٹس کے لیے کیا جائے گا۔</li>
                  </ul>
                </div>
              </div>

              {/* Du'a Section */}
              <div className="bg-emerald-600/10 border border-emerald-600/20 rounded-3xl p-5 text-center space-y-2">
                <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400 block">🤲 دعا (Supplication)</span>
                <p className="font-serif text-lg sm:text-xl font-bold text-emerald-900 dark:text-emerald-300">
                  اَللّٰهُمَّ تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ الْعَلِيمُ
                </p>
                <p className="text-xs sm:text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-urdu">
                  اے اللہ! ہماری اس معمولی کوشش کو اپنی بارگاہ میں قبول فرما، اسے دین کی خدمت کا ذریعہ بنا، ہماری، ہمارے والدین، اساتذہ، مرحومین اور تمام تعاون کرنے والوں پر اپنی رحمت نازل فرما، اور ہماری آنے والی نسلوں کو نماز کا پابند بنا۔ آمین۔
                </p>
              </div>

              {/* Step 1: Select Gift / Gift Cards */}
              <div className="space-y-3">
                <h4 className="font-bold text-sm text-neutral-800 dark:text-neutral-200">
                  {selectedGift ? "ہدیہ کا طریقہ کار (Payment Details):" : "کوئی ایک علامتی ہدیہ یا اپنی پسند کا ہدیہ منتخب کریں:"}
                </h4>

                {!selectedGift ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {gifts.map(gift => (
                      <button
                        key={gift.id}
                        type="button"
                        onClick={() => setSelectedGift(gift.id)}
                        className={`p-4 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 hover:shadow-md hover:-translate-y-0.5 transition bg-gradient-to-br ${gift.color}`}
                      >
                        {gift.icon}
                        <span className="font-bold text-xs sm:text-sm">{gift.label}</span>
                        <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-white/60 dark:bg-black/20 font-mono">
                          {typeof gift.amount === 'number' ? `Rs. ${gift.amount}` : gift.amount}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <div className="flex justify-between items-center bg-neutral-50 dark:bg-neutral-950 p-3 rounded-xl border border-neutral-100 dark:border-neutral-850">
                      <button 
                        onClick={() => setSelectedGift(null)} 
                        className="flex items-center gap-1 text-xs text-neutral-500 hover:text-emerald-600 transition"
                      >
                        <ChevronRight size={14} /> پیچھے جائیں
                      </button>
                      <span className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                        منتخب شدہ: <strong className="text-emerald-600">{gifts.find(g => g.id === selectedGift)?.label}</strong>
                      </span>
                    </div>

                    <div className="p-5 border-2 border-emerald-100 dark:border-emerald-950 bg-emerald-500/5 rounded-3xl space-y-4">
                      <div className="flex items-center gap-3 justify-center mb-2">
                        <img 
                          src="https://upload.wikimedia.org/wikipedia/commons/8/87/Easypaisa_logo.png" 
                          alt="Easypaisa" 
                          className="h-7 object-contain"
                          referrerPolicy="no-referrer"
                        />
                        <span className="font-black text-sm text-neutral-700 dark:text-neutral-300">ایزی پیسہ اکاؤنٹ کی تفصیلات</span>
                      </div>

                      <div className="space-y-3 max-w-sm mx-auto">
                        <div className="bg-white dark:bg-neutral-900 border border-neutral-150 dark:border-neutral-850 p-4 rounded-2xl text-center shadow-sm relative">
                          <span className="text-[10px] text-neutral-400 block mb-1 uppercase font-mono tracking-wider">Account Number / Mobile</span>
                          <strong className="text-2xl sm:text-3xl font-mono text-emerald-600 dark:text-emerald-400 font-black tracking-widest">{easypaisaNumber}</strong>
                          
                          <div className="flex justify-center mt-3">
                            <button
                              onClick={handleCopy}
                              className={`px-4 py-1.5 rounded-xl font-bold text-xs flex items-center gap-1.5 transition ${
                                copied 
                                  ? 'bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200' 
                                  : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/10 cursor-pointer'
                              }`}
                            >
                              {copied ? (
                                <><CheckCircle2 size={13} /> کاپی ہو گیا!</>
                              ) : (
                                <><Copy size={13} /> نمبر کاپی کریں</>
                              )}
                            </button>
                          </div>
                        </div>

                        <div className="bg-neutral-100/50 dark:bg-neutral-950/50 p-3 rounded-xl border border-neutral-150 dark:border-neutral-850 text-center">
                          <span className="text-[10px] text-neutral-400 block">Account Title / نام ہولڈر</span>
                          <strong className="text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 font-black font-urdu">{easypaisaName}</strong>
                        </div>
                      </div>

                      <div className="flex gap-2 justify-center pt-2">
                        <button
                          type="button"
                          onClick={handleWhatsAppContact}
                          className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer shadow-md"
                        >
                          <MessageSquare size={14} />
                          <span>واٹس ایپ پر مطلع کریں (WhatsApp)</span>
                        </button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Guest Comment box */}
              <form onSubmit={handleSendComment} className="bg-neutral-50 dark:bg-neutral-950 p-5 rounded-2xl border border-neutral-150 dark:border-neutral-800 space-y-3">
                <h5 className="font-bold text-xs sm:text-sm text-neutral-800 dark:text-neutral-200">
                  ✍️ اکیڈمی کے لیے نیک تمناؤں کا پیغام (دعائیہ کلمات):
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="sm:col-span-1">
                    <input
                      type="text"
                      required
                      placeholder="آپ کا نام..."
                      value={commentName}
                      onChange={(e) => setCommentName(e.target.value)}
                      className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-900 focus:outline-none focus:border-emerald-500 text-right font-urdu"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      placeholder="اپنا تاثر، دعا یا پیغام یہاں لکھیں (اختیاری)..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-900 focus:outline-none focus:border-emerald-500 text-right font-urdu"
                    />
                  </div>
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={commentSent}
                    className="px-5 py-1.5 bg-gradient-to-l from-emerald-600 to-teal-600 text-white font-bold rounded-xl text-xs whitespace-nowrap shadow-sm hover:opacity-90 transition cursor-pointer disabled:opacity-50"
                  >
                    {commentSent ? "پیغام موصول ہوا! جزاک اللہ خیرا" : "پیغام ارسال کریں"}
                  </button>
                </div>
              </form>

            </div>

            {/* Footer */}
            <div className="p-4 bg-neutral-50 dark:bg-neutral-950 border-t border-neutral-150 dark:border-neutral-850 text-center shrink-0 flex gap-3 justify-center">
              <button 
                onClick={onClose}
                className="text-neutral-600 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-200 font-bold font-urdu bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 px-6 py-2 rounded-xl text-xs cursor-pointer transition shadow-sm"
              >
                بند کریں
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
