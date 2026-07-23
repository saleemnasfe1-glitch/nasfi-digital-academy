import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Download, X, Share, PlusSquare, ArrowUpRight, HelpCircle, Smartphone, ExternalLink, RefreshCw } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const A2HSPrompt: React.FC = () => {
  const { deferredPrompt, setDeferredPrompt, isInstallHelpOpen, setIsInstallHelpOpen } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [isIframe, setIsIframe] = useState(false);

  useEffect(() => {
    // Detect iframe
    setIsIframe(window.self !== window.top);

    // Check if running in standalone mode (already installed)
    const checkStandalone = 
      window.matchMedia('(display-mode: standalone)').matches || 
      (window.navigator as any).standalone === true;
    
    setIsStandalone(checkStandalone);

    // Detect iOS
    const ua = window.navigator.userAgent;
    const iosMatch = /iPad|iPhone|iPod/.test(ua) && !(window as any).MSStream;
    setIsIOS(iosMatch);

    // Determine if we should show the automatic prompt
    const dismissed = sessionStorage.getItem('nasfi_install_dismissed') === 'true';
    const isMobileDevice = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    const insideIframe = window.self !== window.top;

    if (isMobileDevice && !checkStandalone && !dismissed && !insideIframe) {
      // Delay prompt appearance for a better user experience (5 seconds)
      const timer = setTimeout(() => {
        setIsOpen(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleDismiss = () => {
    setIsOpen(false);
    setIsInstallHelpOpen(false);
    sessionStorage.setItem('nasfi_install_dismissed', 'true');
  };

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    
    try {
      // Show the native browser install prompt
      deferredPrompt.prompt();
      
      // Wait for the user to respond to the prompt
      const { outcome } = await deferredPrompt.userChoice;
      console.log(`User response to the install prompt: ${outcome}`);
      
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
        setIsOpen(false);
        setIsInstallHelpOpen(false);
      }
    } catch (err) {
      console.error('Error triggering PWA prompt:', err);
    }
  };

  const showModal = isOpen || isInstallHelpOpen;

  if (!showModal) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-xs pointer-events-auto">
        <motion.div
          initial={{ y: 100, opacity: 0, scale: 0.95 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 100, opacity: 0, scale: 0.95 }}
          transition={{ type: 'spring', damping: 25, stiffness: 180 }}
          className="bg-white dark:bg-neutral-900 border border-emerald-100 dark:border-neutral-800 w-full max-w-lg rounded-3xl shadow-2xl p-6 text-right font-urdu flex flex-col gap-4 relative overflow-hidden"
          dir="rtl"
        >
          {/* Top aesthetic colored bar */}
          <div className="absolute top-0 right-0 left-0 h-1.5 bg-gradient-to-r from-emerald-500 via-teal-500 to-amber-500" />
          
          {/* Close button */}
          <button 
            onClick={handleDismiss}
            className="absolute top-4 left-4 p-1.5 rounded-full bg-neutral-50 dark:bg-neutral-800 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 transition cursor-pointer"
          >
            <X size={18} />
          </button>

          {/* Prompt Header */}
          <div className="flex items-start gap-4 mt-2">
            <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 rounded-2xl shrink-0 text-emerald-600 dark:text-emerald-400">
              <Download size={26} className="animate-bounce" />
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-base sm:text-lg text-neutral-800 dark:text-neutral-100 leading-tight">
                📲 نسفی ڈیجیٹل اکیڈمی ایپ انسٹال کریں!
              </h4>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-medium">
                بغیر انٹرنیٹ کے دینی اسباق پڑھنے، کتب کے مطالعے اور انتہائی تیز رفتار اور شاندار تجربے کے لیے ایپ کو اپنے فون پر محفوظ کریں۔
              </p>
            </div>
          </div>

          <div className="border-t border-neutral-100 dark:border-neutral-800 my-1" />

          {/* Body Content depending on Context */}
          {isIframe ? (
            /* IFRAME ENVIRONMENT WARNING & REDIRECT */
            <div className="space-y-4">
              <div className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-4 text-xs text-neutral-700 dark:text-neutral-300 space-y-2.5 leading-relaxed">
                <p className="font-extrabold text-[13px] text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                  <span className="text-sm">⚠️</span> عارضی فریم وارننگ (Sandbox Mode):
                </p>
                <p className="text-[11.5px] font-medium font-urdu leading-normal">
                  آپ فی الحال اس ایپ کو گوگل اے آئی اسٹوڈیو کے عارضی فریم (Preview Mode) میں دیکھ رہے ہیں۔ براؤزر سیکیورٹی کے تحت فریم کے اندر سے براہِ راست ایپ انسٹال کرنا ناممکن ہوتا ہے۔
                </p>
                <p className="text-[11.5px] font-bold font-urdu leading-normal text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 p-2 rounded-lg border border-emerald-500/10">
                  حل: نیچے دیے گئے <strong>"نئی الگ ونڈو میں کھولیں"</strong> بٹن پر کلک کریں، ایپ مکمل براؤزر میں کھل جائے گی اور وہاں سے فوراً انسٹال ہو جائے گی!
                </p>
              </div>
              
              <button
                type="button"
                onClick={() => {
                  window.open(window.location.origin, '_blank');
                  handleDismiss();
                }}
                className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-xs sm:text-sm py-3 rounded-xl cursor-pointer shadow-lg shadow-emerald-600/15 transition-all flex items-center justify-center gap-2"
              >
                <ExternalLink size={16} />
                نئی الگ ونڈو میں کھولیں (Open in New Tab)
              </button>
            </div>
          ) : isStandalone ? (
            /* ALREADY INSTALLED IN STANDALONE MODE */
            <div className="bg-emerald-500/5 border border-emerald-500/15 rounded-2xl p-4 text-xs text-neutral-700 dark:text-neutral-300 text-center py-6 space-y-2.5">
              <div className="text-3xl">🎉</div>
              <p className="font-black text-sm text-emerald-800 dark:text-emerald-400">
                ایپ پہلے سے ہی انسٹال شدہ ہے!
              </p>
              <p className="text-[11px] text-neutral-500">
                آپ پہلے ہی اسے ہوم اسکرین شارٹ کٹ / ایپ آئیکن کے ذریعے استعمال کر رہے ہیں۔
              </p>
            </div>
          ) : isIOS ? (
            /* IOS SAFARI PWA INSTRUCTIONS */
            <div className="space-y-3">
              <div className="bg-amber-500/5 border border-amber-500/10 rounded-2xl p-4 text-xs text-neutral-700 dark:text-neutral-300 space-y-2.5 leading-relaxed">
                <p className="font-bold text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
                  <span>🍏</span> آئی فون / آئی پیڈ پر انسٹالیشن کا طریقہ:
                </p>
                <p className="text-[11px] font-medium text-neutral-500">
                  ایپل (iOS) سسٹمز پر براہِ راست بٹن کام نہیں کرتا، اسے دستی طور پر سفاری کے ذریعے انسٹال کرنا پڑتا ہے:
                </p>
                <ol className="list-decimal list-inside space-y-2 pr-1 font-serif text-[11.5px] sm:text-xs">
                  <li>
                    نیچے سفاری براؤزر کے شیئر بٹن <strong className="inline-flex items-center text-emerald-600 dark:text-emerald-400 bg-emerald-500/5 px-1 rounded"><Share size={12} className="mx-0.5 inline" /> (Share)</strong> پر کلک کریں۔
                  </li>
                  <li>
                    مینو کو نیچے اسکرول کریں اور <strong className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/5 px-1 rounded"><PlusSquare size={12} className="mx-0.5 inline" /> Add to Home Screen</strong> کو منتخب کریں۔
                  </li>
                  <li>
                    اوپر دائیں جانب موجود <strong className="text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-500/5 px-1.5 rounded">Add (شامل کریں)</strong> پر کلک کریں۔
                  </li>
                </ol>
              </div>
              <button
                type="button"
                onClick={handleDismiss}
                className="w-full py-2.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 font-black text-xs sm:text-sm rounded-xl hover:bg-neutral-200 cursor-pointer text-center"
              >
                سمجھ گیا / بند کریں
              </button>
            </div>
          ) : deferredPrompt ? (
            /* DIRECT PWA INSTALL POPUP SUPPORTED (ANDROID CHROME etc.) */
            <div className="space-y-3">
              <p className="text-xs text-neutral-600 dark:text-neutral-400 font-medium">
                آپ کے اینڈرائیڈ فون کے لیے خودکار انسٹالیشن دستیاب ہے۔ نیچے دیے گئے بٹن پر کلک کریں:
              </p>
              <div className="flex gap-2.5 mt-1">
                <button
                  type="button"
                  onClick={handleInstall}
                  className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black text-xs sm:text-sm py-3 rounded-xl cursor-pointer shadow-md shadow-emerald-600/10 hover:opacity-95 transition text-center"
                >
                  ہوم اسکرین پر شامل کریں (Install)
                </button>
                <button
                  type="button"
                  onClick={handleDismiss}
                  className="px-5 py-3 bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-bold text-xs rounded-xl cursor-pointer hover:bg-neutral-200 dark:hover:bg-neutral-750 transition"
                >
                  پھر کبھی
                </button>
              </div>
            </div>
          ) : (
            /* MANUAL ANDROID CHROME INSTRUCTIONS (IF NO DEFERRED PROMPT) */
            <div className="space-y-3">
              <div className="bg-blue-500/5 border border-blue-500/10 rounded-2xl p-4 text-xs text-neutral-700 dark:text-neutral-300 space-y-2 leading-relaxed">
                <p className="font-bold text-blue-800 dark:text-blue-400 flex items-center gap-1.5">
                  <span>🤖</span> اینڈرائیڈ فونز پر انسٹالیشن کا متبادل طریقہ:
                </p>
                <p className="text-[11.5px] font-serif leading-normal">
                  براؤزر کے اوپر دائیں کونے میں موجود <strong>تین نقطوں (Menu)</strong> پر کلک کر کے <strong>"Install App"</strong> یا <strong>"Add to Home screen"</strong> پر کلک کریں۔
                </p>
                <p className="text-[11px] text-neutral-500 bg-neutral-100 dark:bg-neutral-800/40 p-2 rounded-lg mt-2">
                  نوٹ: اگر آپ یہ لنک فیس بک یا واٹس ایپ کے اندرونی براؤزر میں کھولے ہوئے ہیں، تو اوپر دائیں جانب کلک کر کے اسے <strong>"Open in Chrome"</strong> کریں، پھر یہ آپشن ظاہر ہوگا۔
                </p>
              </div>
              <button
                type="button"
                onClick={handleDismiss}
                className="w-full py-2.5 bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 font-black text-xs sm:text-sm rounded-xl hover:bg-neutral-200 cursor-pointer text-center"
              >
                ٹھیک ہے (OK)
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
