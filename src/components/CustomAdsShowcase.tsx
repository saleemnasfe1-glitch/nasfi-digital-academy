import React from "react";
import { useApp } from "../context/AppContext";
import { Megaphone, MessageSquare, ExternalLink, GraduationCap, Building2, Briefcase } from "lucide-react";

export const CustomAdsShowcase: React.FC = () => {
  const { ads } = useApp();

  if (!ads || ads.length === 0) return null;

  return (
    <div className="w-full my-8 text-right font-urdu" dir="rtl">
      <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-850 pb-2 mb-4">
        <Megaphone size={18} className="text-amber-500 animate-bounce" />
        <h3 className="text-base font-bold text-neutral-800 dark:text-white">
          ہماری اسپانسرڈ اکیڈمیز اور کاروباری اشتہارات
        </h3>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-800 dark:bg-amber-950 dark:text-amber-300 font-mono">
          PROMOTIONS
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {ads.map((ad) => {
          const getCategoryDetails = (cat: string) => {
            switch (cat) {
              case "academy":
                return {
                  label: "تعلیمی اشتہار / اکیڈمی",
                  color: "bg-purple-500/10 text-purple-700 dark:bg-purple-950/40 dark:text-purple-400",
                  icon: <GraduationCap size={14} className="text-purple-600" />
                };
              case "business":
                return {
                  label: "کاروبار / پروڈکٹ",
                  color: "bg-blue-500/10 text-blue-700 dark:bg-blue-950/40 dark:text-blue-400",
                  icon: <Building2 size={14} className="text-blue-600" />
                };
              case "service":
                return {
                  label: "خصوصی خدمت / سروس",
                  color: "bg-emerald-500/10 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400",
                  icon: <Briefcase size={14} className="text-emerald-600" />
                };
              default:
                return {
                  label: "اسپانسرڈ اشتہار",
                  color: "bg-amber-500/10 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
                  icon: <Megaphone size={14} className="text-amber-600" />
                };
            }
          };

          const catInfo = getCategoryDetails(ad.category);
          
          const handleContactClick = () => {
            const encodedText = encodeURIComponent(`السلام علیکم! میں نے آپ کا اشتہار "${ad.title}" نصفی ایپ پر دیکھا ہے۔ اس بارے میں معلومات درکار ہیں۔`);
            const waLink = ad.link && ad.link.includes("wa.me") ? ad.link : `https://wa.me/${ad.phone.replace(/[^0-9]/g, "")}?text=${encodedText}`;
            window.open(waLink, "_blank");
          };

          return (
            <div
              key={ad.id}
              className="group relative rounded-3xl border border-neutral-150 dark:border-neutral-850 bg-white dark:bg-neutral-900 p-5 shadow-sm hover:shadow-md transition-all flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                  <span className={`text-[10px] font-bold px-2.5 py-1 rounded-xl flex items-center gap-1 ${catInfo.color}`}>
                    {catInfo.icon}
                    <span>{catInfo.label}</span>
                  </span>
                  <span className="text-[9px] text-neutral-450 font-mono">
                    {new Date(ad.createdAt).toLocaleDateString()}
                  </span>
                </div>

                <div className="flex gap-4 items-start">
                  {ad.image ? (
                    <img
                      src={ad.image}
                      alt={ad.title}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-2xl object-cover bg-neutral-100 border border-neutral-200 dark:border-neutral-800 shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-emerald-500/10 to-amber-500/10 border border-emerald-500/10 flex items-center justify-center shrink-0">
                      <Megaphone size={18} className="text-emerald-600 dark:text-emerald-400" />
                    </div>
                  )}

                  <div className="space-y-1 flex-1">
                    <h4 className="font-black text-xs text-neutral-800 dark:text-neutral-100">
                      {ad.title}
                    </h4>
                    <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-serif">
                      {ad.description}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2 border-t border-neutral-100 dark:border-neutral-850 pt-3">
                <button
                  type="button"
                  onClick={handleContactClick}
                  className="flex-1 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-bold flex items-center justify-center gap-1 cursor-pointer transition"
                >
                  <MessageSquare size={12} />
                  <span>رابطہ کریں (WhatsApp)</span>
                </button>
                {ad.link && (
                  <a
                    href={ad.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-neutral-100 hover:bg-neutral-200 dark:bg-neutral-800 dark:hover:bg-neutral-750 text-neutral-700 dark:text-neutral-200 text-[10.5px] font-bold flex items-center justify-center gap-1 transition"
                  >
                    <ExternalLink size={12} />
                    <span>لنک وزٹ</span>
                  </a>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
