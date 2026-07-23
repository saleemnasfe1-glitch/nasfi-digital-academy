import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Eye, Settings, Check, ChevronDown, ChevronUp } from 'lucide-react';

interface ConsentPreferences {
  essential: boolean;
  adsPersonalized: boolean;
  analytics: boolean;
}

export const CookieConsent: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  
  // Consent preferences state
  const [preferences, setPreferences] = useState<ConsentPreferences>({
    essential: true, // Always true
    adsPersonalized: true,
    analytics: true
  });

  useEffect(() => {
    // Check if consent has already been given
    const storedConsent = localStorage.getItem('nasfi_consent_preferences');
    
    if (!storedConsent) {
      // Delay showing the banner for better UX (2 seconds)
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(storedConsent) as ConsentPreferences;
        applyConsentPreferences(parsed);
      } catch (e) {
        console.error("Error parsing consent preferences", e);
      }
    }
  }, []);

  const applyConsentPreferences = (prefs: ConsentPreferences) => {
    // Save to local storage
    localStorage.setItem('nasfi_consent_preferences', JSON.stringify(prefs));
    
    // Configure Google AdSense based on user preferences
    try {
      if (typeof window !== 'undefined') {
        const adsbygoogle = (window as any).adsbygoogle || [];
        // 1 = non-personalized ads, 0 = personalized ads (or undefined)
        adsbygoogle.requestNonPersonalizedAds = prefs.adsPersonalized ? 0 : 1;
        console.log(`[Consent Applied] Personalized Ads: ${prefs.adsPersonalized ? 'ENABLED' : 'DISABLED'}`);
      }
    } catch (err) {
      console.warn("Failed to set AdSense personalization parameters:", err);
    }
  };

  const handleAcceptAll = () => {
    const allPrefs = { essential: true, adsPersonalized: true, analytics: true };
    setPreferences(allPrefs);
    applyConsentPreferences(allPrefs);
    setIsOpen(false);
  };

  const handleRejectAll = () => {
    const minPrefs = { essential: true, adsPersonalized: true, analytics: false };
    setPreferences(minPrefs);
    applyConsentPreferences(minPrefs);
    setIsOpen(false);
  };

  const handleSaveCustom = () => {
    const customPrefs = { ...preferences, adsPersonalized: true };
    setPreferences(customPrefs);
    applyConsentPreferences(customPrefs);
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-0 inset-x-0 z-50 p-4 pointer-events-none flex justify-center items-end">
        <motion.div
          initial={{ y: 200, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 200, opacity: 0 }}
          transition={{ type: 'spring', damping: 25, stiffness: 120 }}
          className="pointer-events-auto bg-white/95 dark:bg-neutral-900/95 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 w-full max-w-3xl rounded-3xl shadow-2xl p-5 md:p-6 text-right font-urdu flex flex-col gap-4 relative"
          dir="rtl"
        >
          {/* Main Banner Body */}
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            <div className="space-y-1 flex-1">
              <div className="flex items-center gap-2 text-emerald-700 dark:text-emerald-400 font-bold text-sm sm:text-base">
                <Shield size={18} className="text-emerald-600" />
                <h4 className="font-black">🔒 کوکیز اور اشتہارات کی ترجیحات (Privacy & Consent)</h4>
              </div>
              <p className="text-xs sm:text-sm text-neutral-650 dark:text-neutral-350 leading-relaxed font-medium">
                ہم آپ کی پرائیویسی کا احترام کرتے ہیں۔ نسفی ڈیجیٹل اکیڈمی پر ویب سائٹ کی بہترین کارکردگی، استعمال کی سہولت، اور متعلقہ اشتہارات (Google AdSense) فراہم کرنے کے لیے کوکیز کا استعمال کیا جاتا ہے۔ آپ اپنے انتخاب کو کسی بھی وقت تبدیل کر سکتے ہیں۔
              </p>
            </div>
            
            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2 shrink-0 w-full md:w-auto justify-end">
              <button
                type="button"
                onClick={() => setShowCustomize(!showCustomize)}
                className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-xl text-xs font-bold cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-750 transition flex items-center gap-1"
              >
                <Settings size={14} />
                <span>{showCustomize ? "ترجیحات بند کریں" : "ترتیبات (Customize)"}</span>
                {showCustomize ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
              
              <button
                type="button"
                onClick={handleRejectAll}
                className="px-4 py-2 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 rounded-xl text-xs font-bold cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-750 transition"
              >
                صرف ضروری (Essential Only)
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-5 py-2 bg-gradient-to-l from-emerald-600 to-teal-600 text-white font-black text-xs sm:text-sm rounded-xl cursor-pointer hover:opacity-95 transition shadow-sm shadow-emerald-600/10"
              >
                تمام قبول کریں (Accept All)
              </button>
            </div>
          </div>

          {/* Custom Settings Detail View */}
          {showCustomize && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-neutral-150 dark:border-neutral-800 pt-4 space-y-4 overflow-hidden"
            >
              <h5 className="font-bold text-xs sm:text-sm text-neutral-800 dark:text-neutral-200">
                تفصیلی ترجیحات کو اپنی مرضی سے ترتیب دیں:
              </h5>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. Essential Cookies */}
                <div className="bg-neutral-50 dark:bg-neutral-950/50 p-3 rounded-2xl border border-neutral-150 dark:border-neutral-850 flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0 text-emerald-600">
                    <Check size={16} />
                  </div>
                  <div className="space-y-0.5 text-right flex-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-xs text-neutral-800 dark:text-neutral-200">لازمی کوکیز (Essential)</span>
                      <span className="text-[10px] text-emerald-600 font-bold">ہمیشہ فعال</span>
                    </div>
                    <p className="text-[10px] text-neutral-500 leading-normal font-serif">
                      ایپ کے بنیادی فیچرز جیسے تھیم (ڈارک/لائٹ)، زبان کا انتخاب اور لاگ ان سیشن برقرار رکھنے کے لیے ضروری ہیں۔
                    </p>
                  </div>
                </div>

                {/* 2. AdSense Personalized Ads */}
                <div className="bg-neutral-50 dark:bg-neutral-950/50 p-3 rounded-2xl border border-neutral-150 dark:border-neutral-850 flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0 text-emerald-600 dark:text-emerald-400">
                    <Check size={16} />
                  </div>
                  <div className="space-y-0.5 text-right flex-1 select-none">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-xs text-neutral-800 dark:text-neutral-200">شخصی اشتہارات (Google AdSense)</span>
                      <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">ہمیشہ فعال</span>
                    </div>
                    <p className="text-[10px] text-neutral-500 leading-normal font-serif">
                      گوگل ایڈسینس اشتہارات ہماری ویب سائٹ کے اخراجات کو پورا کرنے اور تعلیمی خدمات کو ہمیشہ کے لیے مفت رکھنے کے لیے لازمی ہیں۔
                    </p>
                  </div>
                </div>

                {/* 3. Analytics Tracking */}
                <div 
                  onClick={() => setPreferences(prev => ({ ...prev, analytics: !prev.analytics }))}
                  className="bg-neutral-50 dark:bg-neutral-950/50 p-3 rounded-2xl border border-neutral-150 dark:border-neutral-850 flex items-start gap-2.5 cursor-pointer hover:border-emerald-300 dark:hover:border-emerald-900 transition"
                >
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={() => {}} // Handled by div click
                    className="mt-1 accent-emerald-600 h-4 w-4 rounded cursor-pointer"
                  />
                  <div className="space-y-0.5 text-right flex-1 select-none">
                    <span className="font-bold text-xs text-neutral-800 dark:text-neutral-200">کارکردگی اور تجزیات (Analytics)</span>
                    <p className="text-[10px] text-neutral-500 leading-normal font-serif">
                      ایپ کے استعمال اور ٹریفک کے رجحانات کو مانیٹر کرنے کے لیے ڈیٹا اکٹھا کرنے کی اجازت دیں تاکہ ہم ایپ کو مزید بہتر بنا سکیں۔
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-neutral-100 dark:border-neutral-850">
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl cursor-pointer transition shadow-sm shadow-emerald-600/10"
                >
                  ترجیحات محفوظ کریں (Save Choice)
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
