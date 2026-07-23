import React from 'react';
import { Shield, FileText, AlertTriangle, Mail, Lock, CheckCircle2, Globe, ArrowLeft } from 'lucide-react';

interface LegalPageProps {
  onBack?: () => void;
}

export const PrivacyPolicy: React.FC<LegalPageProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 sm:p-10 shadow-xl space-y-8 animate-fadeIn text-right" dir="rtl">
      {/* Header */}
      <div className="border-b border-neutral-100 dark:border-neutral-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
            <Shield size={28} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-urdu text-neutral-900 dark:text-neutral-100">
              پرائیویسی پالیسی (Privacy Policy)
            </h1>
            <p className="text-xs font-mono text-neutral-400 mt-1" dir="ltr">
              Effective Date: January 2026 | Google AdSense & GDPR Ready
            </p>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="space-y-6 text-sm font-urdu leading-loose text-neutral-700 dark:text-neutral-300">
        <p>
          <strong>نسفی ڈیجیٹل اکیڈمی (Nasfi Digital Academy)</strong> میں آپ کی پرائیویسی کا تحفظ ہمارے لیے انتہائی مقدم ہے۔ یہ پرائیویسی پالیسی دستاویز اس بات کی وضاحت کرتی ہے کہ ہماری ویب سائٹ (<span dir="ltr" className="font-mono text-emerald-500">nasfi-academy-digital.firebaseapp.com</span>) پر آنے والے صارفین کا کون سا ڈیٹا جمع کیا جاتا ہے، اسے کیسے استعمال کیا جاتا ہے، اور خاص طور پر <strong>Google AdSense</strong> اور تھرڈ پارٹی ایڈورٹائزرز کے حوالے سے آپ کے کیا حقوق ہیں۔
        </p>

        <div className="p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/40 space-y-3">
          <h3 className="font-bold text-base font-urdu text-emerald-800 dark:text-emerald-300 flex items-center gap-2">
            <Lock size={18} className="text-emerald-600" />
            1. معلومات کا حصول (Collection of Information)
          </h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-300">
            جب آپ ہماری ویب سائٹ اوپن کرتے ہیں، اسباق پڑھتے ہیں، کوئز حل کرتے ہیں یا رابطہ فارم پُر کرتے ہیں، تو ہم عمومی بنیادی معلومات مثلاً آپ کا نام، ای میل (صرف اکاؤنٹ یا رابطے کی صورت میں)، براؤزر کی قسم، اور آئی پی (IP) ایڈریس محفوظ کر سکتے ہیں۔ یہ معلومات صرف تعلیمی تجربے کو بہتر بنانے کے لیے استعمال ہوتی ہیں۔
          </p>
        </div>

        <div className="p-5 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/40 space-y-3">
          <h3 className="font-bold text-base font-urdu text-amber-800 dark:text-amber-300 flex items-center gap-2">
            <Globe size={18} className="text-amber-600" />
            2. گوگل ایڈسینس اور ڈارٹ کوکیز (Google AdSense & DART Cookies)
          </h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed">
            ہمari ویب سائٹ پر اخراجات کو پورا کرنے اور مفت تعلیم جاری رکھنے کے لیے <strong>Google AdSense</strong> کے اشتہارات دکھائے جاتے ہیں۔
          </p>
          <ul className="list-disc pr-6 space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
            <li>گوگل بطور تھرڈ پارٹی وینڈر، ہماری ویب سائٹ پر اشتہارات دکھانے کے لیے کوکیز (Cookies) کا استعمال کرتا ہے۔</li>
            <li>گوگل کی <strong>DART Cookie</strong> کا استعمال اسے اس قابل بناتا ہے کہ وہ ہمارے صارفین کو ان کی انٹرنیٹ پر سابقہ سرگرمیوں کی بنیاد پر موزوں اشتہارات دکھا سکے۔</li>
            <li>صارفین گوگل کے اشتہارات اور نیٹ ورک پرائیویسی پالیسی کے پیج پر جا کر DART کوکی کے استعمال کو غیر فعال (Opt-out) کر سکتے ہیں۔</li>
          </ul>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-base font-urdu text-neutral-900 dark:text-neutral-100">
            3. لاگ فائلز (Log Files)
          </h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            دیگر معیاری ویب سائٹس کی طرح نسفی اکیڈمی بھی لاگ فائلز کا استعمال کرتی ہے۔ ان فائلز میں انٹرنیٹ سروس پرووائڈر (ISP)، تاریخ و وقت، اور ریزولیوشن شامل ہوتی ہے تاکہ ٹریفک کا تجزیہ کیا جا سکے اور سکیورٹی برقرار رہے بمعہ یوزر گمنامی۔
          </p>
        </div>

        <div className="space-y-2">
          <h3 className="font-bold text-base font-urdu text-neutral-900 dark:text-neutral-100">
            4. بچوں کی پرائیویسی (Children's Privacy - COPPA Compliance)
          </h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            ہماری ویب سائٹ خاص طور پر طلباء اور بچوں کی رہنمائی کے لیے تیار کی گئی ہے۔ ہم دانستہ طور پر 13 سال سے کم عمر بچوں کی کوئی ذاتی حساس معلومات جمع نہیں کرتے۔ اگر والدین کو محسوس ہو کہ بچے نے کوئی حساس معلومات فارم میں پُر کی ہیں تو فوری رابطہ کریں، ہم اسے ڈیٹا بیس سے حذف کر دیں گے۔
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-neutral-100 dark:bg-neutral-800 flex items-center justify-between gap-4">
          <div className="text-xs font-urdu">
            مزید وضاحت یا سوالات کے لیے بانیٔ اکیڈمی <strong>قاری محمد سلیم نسفی</strong> سے براہِ راست رابطہ کریں:
          </div>
          <a href="mailto:saleemnasfe100@gmail.com" className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-2 transition shrink-0">
            <Mail size={14} />
            ای میل کریں
          </a>
        </div>
      </div>
    </div>
  );
};

export const TermsConditions: React.FC<LegalPageProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 sm:p-10 shadow-xl space-y-8 animate-fadeIn text-right" dir="rtl">
      {/* Header */}
      <div className="border-b border-neutral-100 dark:border-neutral-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 dark:text-blue-400">
            <FileText size={28} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-urdu text-neutral-900 dark:text-neutral-100">
              شرائط و ضوابط (Terms & Conditions)
            </h1>
            <p className="text-xs font-mono text-neutral-400 mt-1" dir="ltr">
              Terms of Service | Nasfi Digital Academy Platform Rules
            </p>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="space-y-6 text-sm font-urdu leading-loose text-neutral-700 dark:text-neutral-300">
        <p>
          نسفی ڈیجیٹل اکیڈمی ویب سائٹ کا استعمال کرنے سے پہلے ان شرائط و ضوابط کو غور سے پڑھیں۔ ویب سائٹ پر موجود مواد تک رسائی حاصل کر کے آپ اس بات کا اقرار کرتے ہیں کہ آپ ان تمام شرائط کے پابند ہوں گے۔
        </p>

        <div className="space-y-3">
          <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100">1. تعلیمی مواد کا استعمال (Use of Educational Content)</h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            اس ویب سائٹ پر موجود تمام نصاب، تجوید کے قواعد، مقالات، نوٹس اور ویڈیوز قاری محمد سلیم نسفی صاحب اور اکیڈمی کی ملکیت ہیں۔ آپ ان اسباق کو ذاتی اور غیر تجارتی (Non-commercial) تعلیمی مقاصد کے لیے مفت پڑھ سکتے ہیں، نوٹس ڈاؤن لوڈ کر سکتے ہیں اور طلباء میں شیئر کر سکتے ہیں۔ کسی بھی مواد کو فروخت کرنا یا اپنے نام سے شائع کرنا سخت منع ہے۔
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100">2. صارف کا رویہ اور پابندیاں (User Conduct & Restrictions)</h3>
          <ul className="list-disc pr-6 space-y-1.5 text-xs text-neutral-600 dark:text-neutral-400">
            <li>ویب سائٹ کے تبصرہ جات اور کوئز سسٹم میں کسی بھی قسم کی غیر اخلاقی، نفرت انگیز یا غیر قانونی گفتگو سے گریز کیا جائے۔</li>
            <li>ویب سائٹ کے سکیورٹی سسٹم یا فائر بیس سرور کو نقصان پہنچانے یا خودکار بوٹس (Bots) کے ذریعے ٹریفک بھیجنے کی کوشش کرنا قانونی جرم سمجھا جائے گا۔</li>
            <li>اشتہارات پر مصنوعی کلکس (Invalid Clicks) کرنے سے مکمل گریز کریں تاکہ گوگل ایڈسینس کی پالیسیاں متاثر نہ ہوں۔</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100">3. املا اور صحتِ کتب (Accuracy of Materials)</h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            ہم قرآنی اور دینی کتب، عربی صیغوں اور ریاضی کے سوالات کی تصدیق اور پروف ریڈنگ میں انتہائی احتیاط برتتے ہیں۔ تاہم انسانی چوک کی وجہ سے کسی ٹائپنگ غلطی کی صورت میں ادارہ ذمہ دار نہ ہو گا۔ اگر آپ کو کسی سبق میں اعراب یا ٹائپنگ کی غلطی نظر آئے تو فوراً قاری صاحب کی واٹس ایپ ہیلپ لائن پر مطلع فرمائیں۔
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100">4. بیرونی لنکس (Links to Third-Party Sites)</h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400">
            ہماری ویب سائٹ پر یوٹیوب ویڈیوز یا معاون تعلیمی پی ڈی ایف لنکس موجود ہو سکتے ہیں۔ ادارہ کسی تیسرے فریق کی ویب سائٹ کے مواد یا پرائیویسی طریقوں کا ذمہ دار نہیں ہے۔
          </p>
        </div>
      </div>
    </div>
  );
};

export const Disclaimer: React.FC<LegalPageProps> = ({ onBack }) => {
  return (
    <div className="max-w-4xl mx-auto rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 sm:p-10 shadow-xl space-y-8 animate-fadeIn text-right" dir="rtl">
      {/* Header */}
      <div className="border-b border-neutral-100 dark:border-neutral-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
            <AlertTriangle size={28} />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-urdu text-neutral-900 dark:text-neutral-100">
              دستبرداری و عام معلومات (General Disclaimer)
            </h1>
            <p className="text-xs font-mono text-neutral-400 mt-1" dir="ltr">
              AdSense Disclosure | Nasfi Academy Educational Warranty
            </p>
          </div>
        </div>
      </div>

      {/* Content Body */}
      <div className="space-y-6 text-sm font-urdu leading-loose text-neutral-700 dark:text-neutral-300">
        <div className="p-5 rounded-2xl bg-amber-500/5 sm:bg-amber-500/10 border border-amber-500/20 space-y-3">
          <h3 className="font-bold text-base font-urdu text-amber-700 dark:text-amber-400">
            تعلیمی مقصد کی وضاحت (Educational Purpose Only)
          </h3>
          <p className="text-xs leading-relaxed text-neutral-600 dark:text-neutral-300">
            نسفی ڈیجیٹل اکیڈمی کی ویب سائٹ پر فراہم کردہ تمام اسباق، تجوید آڈیو، اور ریاضی کے ٹیوٹوریلز صرف اور صرف عام افادیت اور دینی رہنمائی کے لیے ہیں۔ ہم نیک نیتی کے ساتھ درست ترین دینی و عصری علوم فراہم کرتے ہیں لیکن کسی بھی خاص امتحان میں کامیابی یا سو فیصد نتائج کی حتمی قانونی ضمانت نہیں دیتے۔
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100">گوگل ایڈسینس اشتہارات کی دستبرداری (Google AdSense Disclaimer)</h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            ہماری ویب سائٹ پر ظاہر ہونے والے ایڈسینس (Google AdSense) اشتہارات خودکار سسٹم کے تحت گوگل چلاتا ہے۔ ان اشتہارات میں دکھائے گئے مصنوعات یا سروسز کی تصدیق یا کوالٹی کی ذمہ داری متعلقہ مشتہر (Advertiser) پر عائد ہوتی ہے۔ ادارہ کسی بھی اشتہار میں کیے گئے دعوے کا ذمہ دار نہیں ہے۔
          </p>
        </div>

        <div className="space-y-3">
          <h3 className="font-bold text-base text-neutral-900 dark:text-neutral-100">کاپی رائٹ کی پابندی (Copyright Compliance - DMCA)</h3>
          <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed">
            ہم کاپی رائٹ قوانین کا مکمل احترام کرتے ہیں۔ ویب سائٹ پر موجود تمام مستند دینی کتب اصل مصنفین یا پبلشرز کی اجازت یا پبلک ڈومین فری ایجوکیشنل لائسنس کے تحت رکھی گئی ہیں۔ اگر کسی پبلشر یا مصنف کو اپنے کسی مواد کے حوالے سے کاپی رائٹ تحفظات ہوں تو وہ فوراً <span className="font-mono text-emerald-500">saleemnasfe100@gmail.com</span> پر ای میل کریں، ہم 24 گھنٹے کے اندر مواد کو ہٹا دیں گے۔
          </p>
        </div>

        <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-urdu text-emerald-600 dark:text-emerald-400">
            <CheckCircle2 size={16} />
            <span>یہ ویب سائٹ 100% گوگل ایڈسینس، جی ڈی پی آر اور آن لائن تعلیمی ضوابط کے مطابق ہے۔</span>
          </div>
          <span className="text-[11px] font-mono text-neutral-400">Publisher: Qari Muhammad Saleem Nasfi</span>
        </div>
      </div>
    </div>
  );
};
