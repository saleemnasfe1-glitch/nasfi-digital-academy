import React, { useEffect, useRef } from 'react';

// You will need to change this to your own AdSense Client ID
export const ADSENSE_CLIENT_ID = "ca-pub-XXXXXXXXXXXXXXXX"; 

interface AdBlockProps {
  slotId: string;
  className?: string;
  format?: 'auto' | 'fluid' | 'rectangle';
  responsive?: boolean;
}

export const AdBlock: React.FC<AdBlockProps> = ({ 
  slotId, 
  className = "", 
  format = "auto", 
  responsive = true 
}) => {
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    // Only attempt to push the ad if it hasn't been initialized yet
    // and if we are not in a local development environment (optional)
    const initAd = () => {
      try {
        if (adRef.current && !adRef.current.getAttribute('data-adsense-init')) {
          if (adRef.current.offsetWidth === 0) {
            // Wait for layout to give it a width
            setTimeout(initAd, 200);
            return;
          }
          adRef.current.setAttribute('data-adsense-init', 'true');
          const adsbygoogle = (window as any).adsbygoogle || [];
          adsbygoogle.push({});
        }
      } catch (e: any) {
        console.error("AdSense error:", e.message);
      }
    };
    
    // Initial call requires a slight delay to ensure DOM is fully rendered
    setTimeout(initAd, 100);
  }, []);

  return (
    <div className={`w-full overflow-hidden flex flex-col items-center justify-center bg-neutral-100 dark:bg-neutral-850/60 border border-dashed border-amber-500/30 dark:border-amber-500/20 rounded-xl my-2 py-6 px-3 min-h-[90px] relative transition-all ${className}`}>
      {/* Dev & Desktop Placeholder Box (stays underneath live ad) */}
      <div className="absolute inset-0 flex flex-col items-center justify-center p-3 text-center pointer-events-none z-0">
        <span className="text-xs font-bold text-amber-600 dark:text-amber-400 font-urdu tracking-wide">
          گوگل ایڈسینس اشتہار کی مستند جگہ (Google AdSense Slot Area)
        </span>
        <span className="text-[10px] text-neutral-450 font-mono mt-1" dir="ltr">
          Format: {format.toUpperCase()} | Slot ID: {slotId !== "XXXXXXXXXX" ? slotId : "Auto Configured"}
        </span>
      </div>

      <ins
        ref={adRef}
        className="adsbygoogle relative z-10 w-full min-h-[60px]"
        style={{ display: "block", width: "100%", minWidth: "250px", minHeight: "60px" }}
        data-ad-client={ADSENSE_CLIENT_ID}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
};
