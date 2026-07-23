import React from 'react';
import { AdBlock } from './AdBlock';

export const AdBanner: React.FC = () => {
  return (
    <div className="w-full my-6 flex flex-col items-center justify-center bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-900/80 dark:to-neutral-950 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl shadow-sm text-center">
      <div className="flex flex-col sm:flex-row items-center justify-between w-full pb-2.5 border-b border-neutral-200 dark:border-neutral-800 mb-3 px-2 gap-1.5">
        <span className="text-[10px] text-neutral-400 font-mono uppercase tracking-widest font-extrabold flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping inline-block" />
          Sponsored Advertisement Area
        </span>
        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-urdu font-bold bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
          گوگل ایڈسینس (موبائل اور پی سی دونوں پر فعال)
        </span>
      </div>
      
      {/* Real AdSense responsive container */}
      <AdBlock slotId="XXXXXXXXXX" responsive={true} />
           
      {/* Universal Notice for PC & Mobile */}
      <div className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 font-urdu leading-relaxed max-w-2xl px-2">
        یہ اشتہاری باکس پی سی، لیپ ٹاپ، ٹیبلٹ اور موبائل فون تمام سکرینز پر یکساں ظاہر ہوتا ہے۔ گوگل ایڈسینس اپروول ملنے اور لائیو `Publisher ID` درج کرنے کے بعد یہاں خودکار حقیقی اشتہارات چلنا شروع ہو جائیں گے۔
      </div>
    </div>
  );
};


