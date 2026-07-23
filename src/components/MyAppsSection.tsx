import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { Download, Award, ShieldCheck, Smartphone, Check, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { AdBlock } from './AdBlock';

export const MyAppsSection: React.FC = () => {
  const { language, apps } = useApp();

  const [activeAppId, setActiveAppId] = useState<string | null>(null);

  const selectedApp = apps.find((app) => app.id === activeAppId) || apps[0];

  const handleDownloadApk = (appTitle: string, apkUrl: string) => {
    // Generate simulated download triggers
    const triggerMsg = document.createElement('div');
    triggerMsg.className = "fixed bottom-5 left-5 z-50 bg-amber-600 text-white text-xs px-4 py-2.5 rounded-xl shadow-xl font-urdu";
    triggerMsg.innerText = `ڈاؤن لوڈ شروع ہو چکا ہے: ${appTitle} APK`;
    document.body.appendChild(triggerMsg);

    setTimeout(() => {
      triggerMsg.remove();
    }, 3000);
  };

  return (
    <div className="space-y-6 md:space-y-8 max-w-6xl mx-auto">
      
      {/* Title Header */}
      <div className="border-b border-neutral-100 dark:border-neutral-800 pb-2">
        <h2 className="text-2xl font-bold text-amber-600 dark:text-amber-500 font-urdu leading-tight">
          {translations[language].featured_apps}
        </h2>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu mt-0.5">
          قاری محمد سلیم نسفی (موبائل ایپ ڈویلپر) کی تیار کردہ اینڈرائیڈ تعلیمی ایپس حاصل کریں۔
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side App Cards Column */}
        <div className="lg:col-span-5 space-y-4">
          {apps.map((app) => {
            const isActive = app.id === activeAppId;
            return (
              <div
                key={app.id}
                id={`app-card-item-${app.id}`}
                onClick={() => setActiveAppId(app.id)}
                className={`p-4 rounded-3xl border transition-all cursor-pointer flex gap-4 ${
                  isActive
                    ? 'border-amber-500 bg-amber-500/5 shadow-md shadow-amber-500/5'
                    : 'border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 hover:border-amber-500/20'
                }`}
              >
                {/* Simulated Android App Logo */}
                <div className="h-14 w-14 rounded-2xl bg-gradient-to-tr from-[#3DDC84] to-emerald-700 text-white flex items-center justify-center font-bold text-lg shadow-sm flex-shrink-0 relative overflow-hidden">
                  <span className="font-sans text-xl font-black">ن</span>
                  <div className="absolute inset-0 bg-white/5" />
                </div>

                <div className="space-y-1 w-full">
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <h3 className="font-bold text-xs font-urdu text-neutral-800 dark:text-neutral-100">
                      {app.title[language]}
                    </h3>
                    {app.isPremium && (
                      <span className="text-[9px] font-bold text-amber-600 bg-amber-50 dark:bg-amber-955/30 px-1.5 py-0.5 rounded-md">
                        پریمیم {app.pricing?.lifetime ? `(Rs. ${app.pricing.lifetime})` : ''}
                      </span>
                    )}
                  </div>
                  <div 
                    className="text-[10.5px] text-neutral-500 dark:text-neutral-400 font-urdu line-clamp-1 prose prose-sm dark:prose-invert max-w-none prose-p:my-0 pb-1"
                    dangerouslySetInnerHTML={{ __html: app.description[language] }}
                  />
                  <div className="flex gap-4 text-[10px] text-neutral-405">
                    <span>ڈاؤن لوڈز: {app.downloads}</span>
                    <span>ورژن: {app.version}</span>
                  </div>
                </div>
              </div>
            );
          })}

          <div className="rounded-2xl border border-dashed border-amber-500/20 p-5 bg-amber-500/5 text-center space-y-2">
            <Smartphone className="text-amber-500 mx-auto" size={24} />
            <h4 className="font-bold text-xs font-urdu text-neutral-700 dark:text-neutral-300">مستقبل کی موبائل ایپس! (Future Apps)</h4>
            <p className="text-[10.5px] text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed px-4">
              قاری محمد سلیم نسفی فزکس اور ریاضی کے تفاعلی ٹیسٹ کی ایپس پر بھی تیزی سے کام کر رہے ہیں۔ نئی ریلیز کی اطلاع یہاں ملے گی۔
            </p>
          </div>
        </div>

        {/* Right Side Detail Box Column */}
        <div className="lg:col-span-7">
          {selectedApp ? (
            <div className="rounded-3xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 md:p-8 shadow-md space-y-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-neutral-100 dark:border-neutral-850 pb-5">
                <div className="space-y-1">
                  <h3 className="text-lg font-extrabold font-urdu text-neutral-800 dark:text-neutral-100">
                    {selectedApp.title[language]}
                  </h3>
                  <div className="flex items-center gap-2 text-xs text-neutral-400">
                    <ShieldCheck size={14} className="text-green-600" />
                    <span>سیکورٹیز اسکینر پاس - Verified APK</span>
                  </div>
                </div>

                {selectedApp.isPremium ? (
                  <div className="mt-4 p-4 rounded-2xl bg-rose-50 dark:bg-rose-900/10 border border-rose-200 dark:border-rose-800 space-y-3">
                    <h4 className="font-bold text-[13px] text-rose-700 dark:text-rose-500 font-urdu text-center border-b border-rose-100 dark:border-rose-800/50 pb-2">
                      پریمیم ایپ خریداری کریں (Premium Purchase)
                    </h4>
                    <p className="text-[11px] text-rose-600 dark:text-rose-400 font-urdu leading-relaxed">
                      یہ ایک پریمیم ایپلی کیشن ہے۔ برائے مہربانی درج ذیل قیمت کی ادائیگی کر کے ایپ کو انلاک کریں۔ ادائیگی کے بعد ایڈمن آپ کو ڈاؤن لوڈ رسائی فراہم کر دیں گے۔
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-white dark:bg-neutral-900 border border-rose-100 dark:border-rose-800 p-2 text-center rounded-xl font-bold">
                        <p className="text-[10px] text-neutral-400 mb-1">ماہانہ</p>
                        <p className="text-xs text-rose-700 dark:text-rose-400">Rs {selectedApp.pricing?.monthly}</p>
                      </div>
                      <div className="bg-white dark:bg-neutral-900 border border-rose-100 dark:border-rose-800 p-2 text-center rounded-xl font-bold shadow-[0_0_10px_rgba(244,63,94,0.1)] scale-105">
                        <p className="text-[10px] text-rose-500 mb-1">سالانہ</p>
                        <p className="text-sm text-rose-700 dark:text-rose-400">Rs {selectedApp.pricing?.yearly}</p>
                      </div>
                      <div className="bg-white dark:bg-neutral-900 border border-rose-100 dark:border-rose-800 p-2 text-center rounded-xl font-bold">
                        <p className="text-[10px] text-neutral-400 mb-1">لائف ٹائم</p>
                        <p className="text-xs text-rose-700 dark:text-rose-400">Rs {selectedApp.pricing?.lifetime}</p>
                      </div>
                    </div>
                    <div className="bg-white dark:bg-neutral-900 border border-neutral-100 p-3 rounded-xl font-urdu text-center space-y-2 mt-2">
                      <p className="text-xs font-bold text-neutral-800 dark:text-neutral-200">ادائیگی کے نمبرات:</p>
                      <div className="flex flex-col sm:flex-row justify-center gap-4 text-xs font-mono">
                        <span className="flex items-center gap-2 justify-center text-green-700"><Smartphone size={14}/> Easypaisa: 03451152051</span>
                        <span className="flex items-center gap-2 justify-center text-red-600"><Smartphone size={14}/> JazzCash: 03047866610</span>
                      </div>
                      <p className="text-[10px] text-neutral-500 mt-2">اس فیس کی ادائیگی پر مقررہ مدت کے لیے ایپ کا لائسنس مل جائے گا۔</p>
                    </div>
                  </div>
                ) : (
                  <button
                    id={`download-apk-btn-${selectedApp.id}`}
                    onClick={() => handleDownloadApk(selectedApp.title[language], selectedApp.apkUrl)}
                    className="flex items-center justify-center w-full sm:w-auto gap-2 px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-amber-500 to-amber-600 shadow-lg shadow-amber-500/10 hover:bg-amber-600 transition-all font-urdu cursor-pointer"
                  >
                    <Download size={14} />
                    ایپ ڈاؤن لوڈ کریں (Download APK)
                  </button>
                )}
              </div>

              {/* App detailed desc */}
              <div className="space-y-1.5 text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed font-urdu">
                <h4 className="font-bold text-neutral-800 dark:text-neutral-105">تفصیل (Application Overview)</h4>
                <div 
                  className="prose prose-sm dark:prose-invert max-w-none"
                  dangerouslySetInnerHTML={{ __html: selectedApp.description[language] }}
                />
              </div>

              {/* Google AdSense optimized ad block inside App Detail page */}
              <div className="w-full">
                <AdBlock slotId="1122334455" format="auto" responsive={true} className="shadow-sm border-amber-500/15" />
              </div>

              {/* Screenshots graphic gallery */}
              <div className="space-y-3">
                <h4 className="font-bold text-xs font-urdu text-neutral-805 dark:text-neutral-100">
                  {translations[language].screenshots}
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  {(selectedApp.screenshots || []).map((shot, idx) => (
                    <div key={idx} className="aspect-[9/16] max-h-56 bg-neutral-100 rounded-2xl overflow-hidden border border-neutral-105 shadow-sm">
                      <img
                        src={shot}
                        alt="Android screenshot gallery"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover hover:scale-110 transition-all"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Version release notes */}
              <div className="space-y-3 pt-4 border-t border-neutral-100 dark:border-neutral-850">
                <h4 className="font-semibold text-xs font-urdu text-neutral-800 dark:text-neutral-100">
                  {translations[language].release_notes} (v{selectedApp.version})
                </h4>
                <div className="flex flex-col gap-2">
                  {(selectedApp.releaseNotes || []).map((note, idx) => (
                    <div key={idx} className="flex gap-2 text-xs text-neutral-500 font-urdu">
                      <Check size={14} className="text-amber-500 shrink-0 mt-0.5" />
                      <span>{note[language]}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="text-center text-neutral-400 py-10">
              <p>کوئی ایپ منتخب نہیں کی گئی ہے۔</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
