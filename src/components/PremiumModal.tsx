import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { X, Lock, Phone, CreditCard, Sparkles, AlertCircle, CheckCircle2, Clock, RefreshCw } from 'lucide-react';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  type: 'book' | 'app' | 'bayan' | 'tool' | 'video';
  itemId?: string;
  priceMonthly?: string;
  priceYearly?: string;
  priceLifetime?: string;
  isSubscription?: boolean;
}

export const PremiumModal: React.FC<PremiumModalProps> = ({
  isOpen,
  onClose,
  title,
  type,
  itemId,
  priceMonthly,
  priceYearly,
  priceLifetime,
  isSubscription
}) => {
  const { clickAudio, chimeAudio, addPurchaseRequest, purchaseRequests, user } = useApp();
  const [copied, setCopied] = useState('');

  // Form states
  const [gateway, setGateway] = useState<'easypaisa' | 'jazzcash'>('easypaisa');
  const [transactionId, setTransactionId] = useState('');
  const [senderName, setSenderName] = useState('');
  const [plan, setPlan] = useState<'monthly' | 'yearly' | 'lifetime'>('lifetime');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [ignoreExisting, setIgnoreExisting] = useState(false);

  // Set sender name default when user object loads
  useEffect(() => {
    if (user?.name) {
      setSenderName(user.name);
    }
  }, [user]);

  // Reset local success state when opening the modal for a new item
  useEffect(() => {
    if (isOpen) {
      setSubmitSuccess(false);
      setTransactionId('');
      setIgnoreExisting(false);
    }
  }, [isOpen, itemId]);

  if (!isOpen) return null;

  // Map type to valid PurchaseRequest itemType
  let purchaseType: "book" | "app" | "video" | "feature" = "book";
  if (type === "video") purchaseType = "video";
  else if (type === "app") purchaseType = "app";
  else if (type === "tool" || type === "bayan") purchaseType = "feature";

  // Find if user already has an active or pending request for this specific item
  const existingRequest = itemId && !ignoreExisting
    ? (purchaseRequests || []).find(
        (req) =>
          req.userId === (user?.email || 'guest') &&
          req.itemId === itemId &&
          req.itemType === purchaseType
      )
    : null;

  const copyNumber = (num: string) => {
    clickAudio();
    navigator.clipboard.writeText(num);
    setCopied(num);
    setTimeout(() => setCopied(''), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!transactionId.trim() || !senderName.trim()) return;

    clickAudio();
    setIsSubmitting(true);

    // Parse price safely
    const basePrice = priceLifetime || priceMonthly || "150";
    const amount = parseInt(basePrice.replace(/[^0-9]/g, ''), 10) || 150;

    // Dispatch real purchase request to Firestore/Local State via Context
    addPurchaseRequest({
      userId: user?.email || 'guest',
      userEmail: user?.email || 'guest@example.com',
      userName: senderName,
      itemId: itemId || 'unknown',
      itemType: purchaseType,
      itemTitle: title,
      plan: isSubscription ? plan : 'lifetime',
      amount,
      paymentMethod: gateway,
      transactionId: transactionId.trim(),
    });

    setTimeout(() => {
      chimeAudio?.();
      setIsSubmitting(false);
      setSubmitSuccess(true);
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center px-4 pt-16 pb-4 bg-neutral-900/60 backdrop-blur-sm rtl" dir="rtl">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-white dark:bg-neutral-900 w-full max-w-md rounded-3xl overflow-hidden shadow-2xl border border-amber-100 dark:border-amber-900/30 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 p-5 text-white flex items-center justify-between relative overflow-hidden shrink-0">
            <div className="absolute -right-4 -top-4 bg-white/10 h-24 w-24 rounded-full blur-xl" />
            <h3 className="text-lg font-black font-urdu flex items-center gap-2 relative z-10">
              <Lock size={20} />
              پریمیم رسائی (Premium Access)
            </h3>
            <button 
              onClick={() => { clickAudio(); onClose(); }}
              className="p-1 hover:bg-white/20 rounded-full transition relative z-10 cursor-pointer text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Content scrollable area */}
          <div className="p-6 overflow-y-auto font-urdu text-right text-neutral-800 dark:text-neutral-200 hide-scrollbar flex-1 space-y-5">
            <div className="text-center space-y-2">
              <div className="mx-auto w-14 h-14 bg-amber-100 dark:bg-amber-900/50 rounded-full flex items-center justify-center text-amber-600 dark:text-amber-400 mb-3">
                <Sparkles size={28} />
              </div>
              <h4 className="text-lg font-black font-urdu text-amber-700 dark:text-amber-500">{title}</h4>
              <p className="text-xs text-neutral-600 dark:text-neutral-400">
                یہ ایک پریمیم فیچر ہے۔ رسائی حاصل کرنے کے لیے ادائیگی کر کے نیچے دی گئی درخواست پینل میں تصدیقی معلومات درج کریں۔
              </p>
            </div>

            {/* Display status if there is an existing purchase request */}
            {existingRequest && !submitSuccess ? (
              <div className="space-y-4">
                {existingRequest.status === 'pending' && (
                  <div className="p-5 rounded-2xl border border-amber-300 bg-amber-50/70 dark:bg-amber-950/20 dark:border-amber-800/60 text-center space-y-3">
                    <div className="mx-auto w-10 h-10 bg-amber-150 dark:bg-amber-900/50 rounded-full flex items-center justify-center text-amber-600 dark:text-amber-400 animate-pulse">
                      <Clock size={20} />
                    </div>
                    <h5 className="font-bold text-sm text-amber-800 dark:text-amber-400">درخواست منظوری کے لیے پینڈنگ ہے</h5>
                    <p className="text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed">
                      آپ کی ادائیگی کی تصدیقی درخواست موصول ہو چکی ہے۔ قاری محمد سلیم نسفی صاحب جلد ہی اس کی تصدیق کر کے رسائی بحال کر دیں گے۔
                    </p>
                    <div className="border-t border-amber-200 dark:border-amber-800/40 pt-2.5 mt-2 text-[11px] text-neutral-500 dark:text-neutral-450 space-y-1 font-sans text-left" dir="ltr">
                      <div><b>Trx ID:</b> {existingRequest.transactionId}</div>
                      <div><b>Gateway:</b> {existingRequest.paymentMethod.toUpperCase()}</div>
                      <div><b>Amount:</b> Rs. {existingRequest.amount}</div>
                    </div>
                  </div>
                )}

                {existingRequest.status === 'approved' && (
                  <div className="p-5 rounded-2xl border border-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/20 dark:border-emerald-800/60 text-center space-y-3">
                    <div className="mx-auto w-10 h-10 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 size={20} />
                    </div>
                    <h5 className="font-bold text-sm text-emerald-800 dark:text-emerald-400">درخواست منظور کر لی گئی ہے!</h5>
                    <p className="text-xs text-neutral-600 dark:text-neutral-350">
                      آپ کو اس کتاب تک رسائی دی جا چکی ہے۔ اب آپ اسے پڑھ یا ڈاؤن لوڈ کر سکتے ہیں۔
                    </p>
                  </div>
                )}

                {existingRequest.status === 'rejected' && (
                  <div className="p-5 rounded-2xl border border-rose-300 bg-rose-50/70 dark:bg-rose-950/20 dark:border-rose-800/60 text-center space-y-3">
                    <div className="mx-auto w-10 h-10 bg-rose-100 dark:bg-rose-900/50 rounded-full flex items-center justify-center text-rose-600 dark:text-rose-400">
                      <X size={20} />
                    </div>
                    <h5 className="font-bold text-sm text-rose-800 dark:text-rose-400">درخواست نامنظور کر دی گئی ہے</h5>
                    <p className="text-xs text-neutral-600 dark:text-neutral-350">
                      آپ کی دی گئی معلومات غلط تھیں۔ برائے مہربانی درست ٹرانزیکشن آئی ڈی کے ساتھ دوبارہ درخواست بھیجیں۔
                    </p>
                    <button
                      onClick={() => {
                        clickAudio();
                        setIgnoreExisting(true);
                        setTransactionId('');
                      }}
                      className="mt-2.5 px-4 py-1.5 bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-700 rounded-xl text-xs font-bold transition flex items-center gap-1.5 mx-auto cursor-pointer"
                    >
                      <RefreshCw size={12} />
                      دوبارہ معلومات بھیجیں
                    </button>
                  </div>
                )}
              </div>
            ) : submitSuccess ? (
              /* Success screen upon submitting */
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 rounded-2xl border border-emerald-300 bg-emerald-50/70 dark:bg-emerald-950/20 dark:border-emerald-800/60 text-center space-y-3"
              >
                <div className="mx-auto w-10 h-10 bg-emerald-100 dark:bg-emerald-900/50 rounded-full flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 size={20} />
                </div>
                <h5 className="font-bold text-sm text-emerald-800 dark:text-emerald-400">درخواست کامیابی سے موصول ہو گئی!</h5>
                <p className="text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed">
                  آپ کی رسائی کی درخواست ایڈمن کو ارسال کر دی گئی ہے۔ جیسے ہی قاری صاحب تصدیق کریں گے، آپ کے لیے یہ کتاب فوری کھول دی جائے گی۔
                </p>
                <button
                  onClick={() => { clickAudio(); onClose(); }}
                  className="mt-3 px-6 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md transition cursor-pointer"
                >
                  ٹھیک ہے (Close)
                </button>
              </motion.div>
            ) : (
              /* Standard Form presentation */
              <div className="space-y-5">
                {/* Price Display */}
                <div className="bg-amber-50 dark:bg-amber-900/20 rounded-2xl p-4 border border-amber-200/50 dark:border-amber-800/50">
                  <h5 className="font-bold text-xs mb-2 text-amber-800 dark:text-amber-400">قیمت کی تفصیل</h5>
                  {isSubscription ? (
                    <div className="space-y-2 text-xs">
                      {priceMonthly && (
                        <div className="flex justify-between items-center bg-white dark:bg-neutral-800 p-2 rounded-xl">
                          <span className="text-neutral-500">ماہانہ قیمت:</span>
                          <span className="font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded font-sans">{priceMonthly} Rs</span>
                        </div>
                      )}
                      {priceYearly && (
                        <div className="flex justify-between items-center bg-white dark:bg-neutral-800 p-2 rounded-xl">
                          <span className="text-neutral-500">سالانہ قیمت:</span>
                          <span className="font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded font-sans">{priceYearly} Rs</span>
                        </div>
                      )}
                      {priceLifetime && (
                        <div className="flex justify-between items-center bg-white dark:bg-neutral-800 p-2 rounded-xl">
                          <span className="text-neutral-500">لائف ٹائم:</span>
                          <span className="font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded font-sans">{priceLifetime} Rs</span>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex justify-between items-center bg-white dark:bg-neutral-800 p-3 rounded-xl text-xs">
                      <span className="text-neutral-500">لائف ٹائم (One-time):</span>
                      <span className="font-bold text-emerald-600 text-sm bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-lg font-sans">{priceLifetime || priceMonthly || '150'} Rs</span>
                    </div>
                  )}
                </div>

                {/* Account Details to Copy */}
                <div className="space-y-3">
                  <h5 className="font-bold text-xs text-neutral-800 dark:text-neutral-200">ادائیگی کے طریقے (Payment Accounts)</h5>
                  
                  <button 
                    onClick={() => copyNumber('03451152051')}
                    className="w-full flex items-center justify-between p-3 bg-[#4CAF50]/10 border border-[#4CAF50]/20 hover:border-[#4CAF50]/50 rounded-2xl transition group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-[#4CAF50] text-white p-2 rounded-xl">
                        <Phone size={14} />
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[11px] text-[#4CAF50]">ایزی پیسہ (Easypaisa)</div>
                        <div className="font-sans font-bold text-xs text-neutral-700 dark:text-neutral-300 tracking-wider">03451152051</div>
                      </div>
                    </div>
                    <div className="text-[10px] font-bold text-[#4CAF50] bg-[#4CAF50]/10 px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition">
                      {copied === '03451152051' ? 'کاپی ہو گیا!' : 'کاپی کریں'}
                    </div>
                  </button>

                  <button 
                    onClick={() => copyNumber('03047866610')}
                    className="w-full flex items-center justify-between p-3 bg-[#E10000]/10 border border-[#E10000]/20 hover:border-[#E10000]/50 rounded-2xl transition group cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <div className="bg-[#E10000] text-white p-2 rounded-xl">
                        <CreditCard size={14} />
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-[11px] text-[#E10000]">جاز کیش (JazzCash)</div>
                        <div className="font-sans font-bold text-xs text-neutral-700 dark:text-neutral-300 tracking-wider">03047866610</div>
                      </div>
                    </div>
                    <div className="text-[10px] font-bold text-[#E10000] bg-[#E10000]/10 px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition">
                      {copied === '03047866610' ? 'کاپی ہو گیا!' : 'کاپی کریں'}
                    </div>
                  </button>
                </div>

                {/* Protected Unlock Request Form */}
                <form onSubmit={handleSubmit} className="border-t border-neutral-100 dark:border-neutral-800/80 pt-4 space-y-4">
                  <div className="flex items-center gap-1.5 text-neutral-800 dark:text-neutral-100 mb-1">
                    <Lock size={14} className="text-amber-500" />
                    <h5 className="font-bold text-xs">درخواست برائے رسائی (Submit Verification Form)</h5>
                  </div>
                  
                  <div className="space-y-3 text-right">
                    {isSubscription && (
                      <div>
                        <label className="block text-[10px] text-neutral-500 mb-1 font-bold">پیکج منتخب کریں (Select Plan)</label>
                        <select 
                          value={plan} 
                          onChange={(e) => setPlan(e.target.value as any)}
                          className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-900"
                        >
                          {priceMonthly && <option value="monthly">ماہانہ - {priceMonthly} Rs</option>}
                          {priceYearly && <option value="yearly">سالانہ - {priceYearly} Rs</option>}
                          {priceLifetime && <option value="lifetime">لائف ٹائم - {priceLifetime} Rs</option>}
                        </select>
                      </div>
                    )}

                    {/* Gateway Selection */}
                    <div>
                      <label className="block text-[10px] text-neutral-500 mb-1.5 font-bold">ادائیگی کا ذریعہ (Select Gateway)</label>
                      <div className="grid grid-cols-2 gap-2.5">
                        <button
                          type="button"
                          onClick={() => { clickAudio(); setGateway('easypaisa'); }}
                          className={`py-2 px-3 rounded-xl border text-center transition flex items-center justify-center gap-1 cursor-pointer text-xs ${
                            gateway === 'easypaisa'
                              ? 'border-emerald-500 bg-emerald-50/50 text-emerald-700 font-bold dark:bg-emerald-950/20 dark:text-emerald-400'
                              : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300'
                          }`}
                        >
                          ایزی پیسہ (Easypaisa)
                        </button>
                        <button
                          type="button"
                          onClick={() => { clickAudio(); setGateway('jazzcash'); }}
                          className={`py-2 px-3 rounded-xl border text-center transition flex items-center justify-center gap-1 cursor-pointer text-xs ${
                            gateway === 'jazzcash'
                              ? 'border-red-500 bg-red-50/50 text-red-700 font-bold dark:bg-red-950/20 dark:text-red-400'
                              : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300'
                          }`}
                        >
                          جاز کیش (JazzCash)
                        </button>
                      </div>
                    </div>

                    {/* Sender Account Name */}
                    <div>
                      <label className="block text-[10px] text-neutral-500 mb-1 font-bold">بھیجنے والے کا نام / نمبر (Sender Account Name/No.)</label>
                      <input
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="اپنا نام یا موبائل نمبر لکھیں"
                        className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-900 focus:outline-none focus:border-amber-500"
                      />
                    </div>

                    {/* Transaction ID */}
                    <div>
                      <label className="block text-[10px] text-neutral-500 mb-1 font-bold">ٹرانزیکشن آئی ڈی (Transaction ID / Trx ID)</label>
                      <input
                        type="text"
                        required
                        value={transactionId}
                        onChange={(e) => setTransactionId(e.target.value)}
                        placeholder="مثال: 4851029482"
                        className="w-full text-xs rounded-xl border border-neutral-200 dark:border-neutral-800 p-2.5 bg-white dark:bg-neutral-900 focus:outline-none focus:border-amber-500 text-left font-sans tracking-wide"
                        dir="ltr"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-bold transition text-xs shadow-md hover:shadow-lg flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? 'درخواست بھیجی جا رہی ہے...' : 'درخواست بھیجیں (Submit Verification)'}
                  </button>
                </form>

                {/* WhatsApp Info */}
                <div className="bg-sky-50 dark:bg-sky-900/20 border border-sky-100 dark:border-sky-800/30 p-3 rounded-2xl flex gap-3 text-xs leading-relaxed text-sky-800 dark:text-sky-300">
                  <AlertCircle size={20} className="shrink-0" />
                  <p>
                    فارم جمع کرنے کے بعد، قاری محمد سلیم نسفی صاحب کو واٹس ایپ پر ادائیگی کا سکرین شاٹ بھیج سکتے ہیں۔ فارم سبمٹ ہونے کے بعد ایڈمن پینل سے فوری منظوری دی جا سکے گی۔
                  </p>
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
