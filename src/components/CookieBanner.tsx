import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Shield, Settings, Check, ChevronDown, ChevronUp, Cookie } from 'lucide-react';
import { useApp } from '../context/AppContext';

interface ConsentPreferences {
  essential: boolean;
  adsPersonalized: boolean;
  analytics: boolean;
}

export const CookieBanner: React.FC = () => {
  const { clickAudio, chimeAudio, setActiveTab } = useApp();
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
    const storedConsent = localStorage.getItem('nasfi_consent_preferences_v2');
    
    if (!storedConsent) {
      // Delay showing the banner for better UX (2 seconds)
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 2000);
      return () => clearTimeout(timer);
    } else {
      try {
        const parsed = JSON.parse(storedConsent) as ConsentPreferences;
        applyConsentPreferences(parsed, false);
      } catch (e) {
        console.error("Error parsing consent preferences", e);
      }
    }
  }, []);

  const applyConsentPreferences = (prefs: ConsentPreferences, playSound = true) => {
    if (playSound) {
      if (prefs.adsPersonalized && prefs.analytics) {
        chimeAudio();
      } else {
        clickAudio();
      }
    }

    // Save to local storage
    localStorage.setItem('nasfi_consent_preferences_v2', JSON.stringify(prefs));
    // Also set legacy key for backwards compatibility
    localStorage.setItem('nasfi_cookie_consent_v1', 'accepted');
    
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
    applyConsentPreferences(allPrefs, true);
    setIsOpen(false);
  };

  const handleRejectAll = () => {
    const minPrefs = { essential: true, adsPersonalized: true, analytics: false };
    setPreferences(minPrefs);
    applyConsentPreferences(minPrefs, true);
    setIsOpen(false);
  };

  const handleSaveCustom = () => {
    const customPrefs = { ...preferences, adsPersonalized: true };
    setPreferences(customPrefs);
    applyConsentPreferences(customPrefs, true);
    setIsOpen(false);
  };

  const handleReadPrivacy = () => {
    clickAudio();
    setActiveTab('privacy_policy');
    window.scrollTo({ top: 0, behavior: 'smooth' });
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
          className="pointer-events-auto bg-neutral-900/95 dark:bg-neutral-950/95 backdrop-blur-md border border-neutral-800 text-white w-full max-w-4xl rounded-3xl shadow-2xl p-5 md:p-6 text-right font-urdu flex flex-col gap-4 relative"
          dir="rtl"
        >
          {/* Main Banner Body */}
          <div className="flex flex-col md:flex-row gap-5 items-start md:items-center justify-between">
            <div className="flex gap-4 items-start text-right flex-1">
              <div className="p-3 bg-gradient-to-tr from-amber-500 to-amber-600 text-neutral-950 rounded-2xl shadow-lg shrink-0 mt-0.5">
                <Cookie size={24} className="animate-bounce" />
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center flex-wrap gap-2">
                  <h4 className="font-bold text-sm sm:text-base text-amber-400">
                    🔒 کوکیز اور گوگل ایڈسینس منظوری (Cookies & AdSense Consent)
                  </h4>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-2.5 py-0.5 rounded-full font-sans tracking-wide">
                    GDPR & CCPA Compliant
                  </span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed font-medium">
                  ہماری ویب سائٹ آپ کو بہترین تعلیمی سہولیات فراہم کرنے اور اشتہارات (Google AdSense) کی کارکردگی بہتر بنانے کے لیے کوکیز کا استعمال کرتی ہے۔ یہ اشتہارات ویب سائٹ کے اخراجات کو پورا کرنے اور تمام تعلیمی خدمات کو ہمیشہ مفت رکھنے کے لیے لازمی ہیں۔
                </p>
              </div>
            </div>
            
            {/* Quick Actions */}
            <div className="flex flex-wrap gap-2 shrink-0 w-full md:w-auto justify-end">
              <button
                type="button"
                onClick={handleReadPrivacy}
                className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 hover:text-white rounded-xl text-xs font-bold cursor-pointer transition border border-neutral-700"
              >
                پرائیویسی پالیسی
              </button>

              <button
                type="button"
                onClick={() => {
                  clickAudio();
                  setShowCustomize(!showCustomize);
                }}
                className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 hover:text-white rounded-xl text-xs font-bold cursor-pointer transition flex items-center gap-1 border border-neutral-700"
              >
                <Settings size={14} />
                <span>{showCustomize ? "ترتیبات بند کریں" : "ترتیبات (Customize)"}</span>
                {showCustomize ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
              </button>
              
              <button
                type="button"
                onClick={handleRejectAll}
                className="px-4 py-2.5 bg-neutral-800 hover:bg-neutral-750 text-neutral-300 hover:text-white rounded-xl text-xs font-bold cursor-pointer transition border border-neutral-700"
              >
                صرف ضروری (Essential Only)
              </button>

              <button
                type="button"
                onClick={handleAcceptAll}
                className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 text-white font-black text-xs sm:text-sm rounded-xl cursor-pointer hover:opacity-95 transition shadow-lg shadow-emerald-500/20"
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
              className="border-t border-neutral-800 pt-4 space-y-4 overflow-hidden"
            >
              <h5 className="font-bold text-xs sm:text-sm text-neutral-200">
                تفصیلی ترجیحات کو اپنی مرضی سے ترتیب دیں:
              </h5>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* 1. Essential Cookies */}
                <div className="bg-neutral-950/40 p-3.5 rounded-2xl border border-neutral-800 flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0 text-emerald-400">
                    <Check size={16} />
                  </div>
                  <div className="space-y-0.5 text-right flex-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-xs text-neutral-200">لازمی کوکیز (Essential)</span>
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">ہمیشہ فعال</span>
                    </div>
                    <p className="text-[10px] text-neutral-400 leading-normal font-serif">
                      ایپ کے بنیادی فیچرز جیسے ڈارک تھیم، زبان کا انتخاب، اور لاگ ان سیشن برقرار رکھنے کے لیے ضروری ہیں۔
                    </p>
                  </div>
                </div>

                {/* 2. AdSense Personalized Ads */}
                <div className="bg-neutral-950/40 p-3.5 rounded-2xl border border-neutral-800 flex items-start gap-2.5">
                  <div className="mt-0.5 shrink-0 text-emerald-400">
                    <Check size={16} />
                  </div>
                  <div className="space-y-0.5 text-right flex-1">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-xs text-neutral-200">شخصی اشتہارات (Google AdSense)</span>
                      <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full">ہمیشہ فعال</span>
                    </div>
                    <p className="text-[10px] text-neutral-400 leading-normal font-serif">
                      گوگل ایڈسینس اشتہارات ہماری ویب سائٹ کے اخراجات کو پورا کرنے اور تعلیمی خدمات کو ہمیشہ کے لیے مفت رکھنے کے لیے لازمی ہیں۔
                    </p>
                  </div>
                </div>

                {/* 3. Analytics Tracking */}
                <div 
                  onClick={() => {
                    clickAudio();
                    setPreferences(prev => ({ ...prev, analytics: !prev.analytics }));
                  }}
                  className="bg-neutral-950/40 p-3.5 rounded-2xl border border-neutral-800 flex items-start gap-2.5 cursor-pointer hover:border-emerald-500/30 transition"
                >
                  <input
                    type="checkbox"
                    checked={preferences.analytics}
                    onChange={() => {}} // Handled by div click
                    className="mt-1 accent-emerald-500 h-4 w-4 rounded cursor-pointer"
                  />
                  <div className="space-y-0.5 text-right flex-1 select-none">
                    <span className="font-bold text-xs text-neutral-200">کارکردگی اور تجزیات (Analytics)</span>
                    <p className="text-[10px] text-neutral-400 leading-normal font-serif">
                      ہمیں ایپ کو مزید بہتر بنانے اور ٹریفک کے رجحانات سمجھنے کے لیے گمنام ڈیٹا جمع کرنے کی اجازت دیں۔
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2 border-t border-neutral-800">
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs rounded-xl cursor-pointer transition shadow-lg shadow-emerald-600/20"
                >
                  ترجیحات محفوظ کریں (Save Preference)
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
