import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { translations } from './translations';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { PdfLibrary } from './components/PdfLibrary';
import { VideoLectures } from './components/VideoLectures';
import { QuizSystem } from './components/QuizSystem';
import { GamesSection } from './components/GamesSection';
import { MyAppsSection } from './components/MyAppsSection';
import { AcademySection } from './components/AcademySection';
import { AdminPanel } from './components/AdminPanel';
import { Dashboard } from './components/Dashboard';
import { DailyWidgets } from './components/DailyWidgets';
import { MasnoonAzkar } from './components/MasnoonAzkar';
import { AdBanner } from './components/AdBanner';
import { CustomAdsShowcase } from './components/CustomAdsShowcase';
import { PaperGenerator } from './components/PaperGenerator';
import { EducationalHub } from './components/EducationalHub';
import { JumaBayanat } from './components/JumaBayanat';
import { DictionaryAndPoetry } from './components/DictionaryAndPoetry';
import { BookWriter } from './components/BookWriter';
import { QuranicRoots } from './components/QuranicRoots';
import { UrduRoots } from './components/UrduRoots';
import { QuranicSeegahs } from './components/QuranicSeegahs';
import { QuranicTaraqeeb } from './components/QuranicTaraqeeb';
import { ArabicTextResolver } from './components/ArabicTextResolver';
import { IslamicNames } from './components/IslamicNames';
import { AcademicNotesSection } from './components/AcademicNotesSection';
import { ToolStore } from './components/ToolStore';
import { GiftDonation } from './components/GiftDonation';
import { Footer } from './components/Footer';
import { CommentsSection } from './components/CustomComments';
import { NotificationsPopup } from './components/NotificationsPopup';
import { CookieBanner } from './components/CookieBanner';
import { A2HSPrompt } from './components/A2HSPrompt';
import { PrivacyPolicy, TermsConditions, Disclaimer } from './components/LegalPages';
import { QuranicLexicon } from './components/QuranicLexicon';
import { QuranAudioPlayer } from './components/QuranAudioPlayer';
import { RewardAnimation } from './components/RewardAnimation';
import { GraduationCap, Award, BookOpen, Download, HelpCircle, ArrowUpRight, Compass, Users, Sparkles, FileText, Video, Play, Landmark, Shield, LogIn, MessageCircle, FileQuestion, Laptop, Phone } from 'lucide-react';
import { motion } from 'motion/react';

const WA_LINK = "https://chat.whatsapp.com/KQprOmAhGsB0fJrcRRvA7a?s=cl&p=a&mlu=2";

const AppContent: React.FC = () => {
  const { language, activeTab, setActiveTab, user, subjects } = useApp();

  const handleWhatsAppAction = () => {
    window.open('https://wa.me/923451152051?text=السلام%20علیکم%20قاری%20صاحب!%20کورسز%20میں%20رجسٹریشن%20کے%20حوالے%20سے%20معلومات%20درکار%20ہیں۔', '_blank');
  };

  // GLOBAL LINK CLICK INTERCEPTOR - BYPASSES SANDBOXED IFRAME LINK BLOCKS
  React.useEffect(() => {
    const handleGlobalLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor) {
        // Exclude clicking links inside the interactive text editor while editing
        if (anchor.closest('.ProseMirror')) {
          if (!e.ctrlKey && !e.metaKey) {
            return;
          }
        }
        
        const href = anchor.getAttribute('href');
        if (href && (href.startsWith('http://') || href.startsWith('https://') || href.startsWith('mailto:') || href.startsWith('tel:'))) {
          e.preventDefault();
          e.stopPropagation();
          // Programmatically force-opening guarantees standard pop-up behavior bypasses sandbox
          window.open(href, '_blank', 'noopener,noreferrer');
        }
      }
    };

    document.addEventListener('click', handleGlobalLinkClick, true);
    return () => {
      document.removeEventListener('click', handleGlobalLinkClick, true);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col justify-between transition-colors duration-250 bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100">
      <div>
        {/* Main Header */}
        <Header />

        {/* Dynamic Route Content Router */}
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {activeTab === 'home' && (
            <div className="space-y-16">
              {/* Quranic & Tajweed Interactive Modules */}
              <section id="daily-features" className="space-y-4 pt-4">
                <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-2">
                  <Sparkles size={16} className="text-amber-500 animate-pulse" />
                  <h3 className="text-base font-bold font-urdu text-neutral-800 dark:text-white">
                    روزمرہ تفہیمی اسباق (Daily Quranic & Grammar Concepts)
                  </h3>
                </div>
                <DailyWidgets />
              </section>

              {/* Supplications & Azkar / Tasbih Center */}
              <section id="masnoon-azkar">
                <MasnoonAzkar />
              </section>

              {/* Profile Card & Interactive Counters */}
              <HeroSection />

              <AdBanner />
              <CustomAdsShowcase />

              {/* Quick Academy Navigation Cards */}
              <section id="academy-hubs" className="space-y-6">
                <div className="text-center space-y-2 max-w-xl mx-auto">
                  <span className="text-[10px] uppercase font-black bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent">
                    Academic Faculties
                  </span>
                  <h3 className="text-2xl font-bold text-neutral-800 dark:text-neutral-100 font-urdu leading-tight">
                    ہمارے تدریسی شعبہ جات (Our Faculties)
                  </h3>
                  <p className="text-xs text-neutral-500 dark:text-neutral-450 font-urdu leading-relaxed font-serif">
                    قرآن اکیڈمی سے لے کر عربی اور اردو تک، ہر شعبہ میں اعلیٰ درجے کے تعلیمی کورسز بالکل مفت دستیاب ہیں۔
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4">
                  {[
                     { id: 'arabic_resolver', title: 'رہنمائے ترکیب و ترجمہ', desc: 'اے آئی با محاورہ ترجمہ و صرفی نحوی تجزیہ', icon: <Sparkles className="text-purple-600" />, color: 'bg-purple-500/5 hover:border-purple-500/20' },
                     { id: 'quranic_lexicon', title: 'قاموس ومترادفاتِ قرآن', desc: 'الفاظ کے معانی، فریکوئنسی اور فلیش کارڈز', icon: <BookOpen className="text-emerald-600" />, color: 'bg-emerald-500/5 hover:border-emerald-500/20' },
                     { id: 'islamic_names', title: 'پیارے اسلامی نام', desc: 'صحابہ و صحابیات کے مبارک نام اور معانی', icon: <Award className="text-amber-600" />, color: 'bg-amber-500/5 hover:border-amber-500/20' },
                     { id: 'bayanat', title: 'خطباتِ جمعہ', desc: 'بیانات، تصاویر و کتب', icon: <Compass className="text-emerald-600" />, color: 'bg-emerald-500/5 hover:border-emerald-500/20' },
                     { id: 'notes', title: 'تعلیمی نوٹس', desc: 'کلاس وائز سوالات', icon: <FileText className="text-amber-500" />, color: 'bg-amber-500/5 hover:border-amber-500/20' },
                     { id: 'pdfs', title: 'پی ڈی ایف کتب', desc: 'لائبریری اور فری بکس', icon: <BookOpen className="text-rose-500" />, color: 'bg-rose-500/5 hover:border-rose-500/20' },
                     { id: 'videos', title: 'ویڈیو لیکچرز', desc: 'یوٹیوب چینل اسباق', icon: <Video className="text-sky-500" />, color: 'bg-sky-500/5 hover:border-sky-500/20' },
                     { id: 'quizzes', title: 'آن لائن ٹیسٹ', desc: 'لیول کراسنگ کوئزز', icon: <FileQuestion className="text-indigo-500" />, color: 'bg-indigo-500/5 hover:border-indigo-500/20' },
                     { id: 'apps', title: 'موبائل ایپس', desc: 'اینڈرائیڈ فری و پریمیم', icon: <Phone className="text-teal-500" />, color: 'bg-teal-500/5 hover:border-teal-500/20' },
                     { id: 'tools', title: 'تعلیمی ٹولز', desc: 'اسٹور اور کسٹم ٹولز', icon: <Laptop className="text-orange-500" />, color: 'bg-orange-500/5 hover:border-orange-500/20' },
                  ].map((feat) => {
                    return (
                      <div
                        key={feat.id}
                        id={`hub-link-${feat.id}`}
                        onClick={() => setActiveTab(feat.id)}
                        className={`p-5 rounded-2xl border border-neutral-105 dark:border-neutral-850 cursor-pointer transition-all hover:scale-103 shadow-sm hover:shadow-md flex flex-col items-center text-center space-y-2.5 ${feat.color}`}
                      >
                        <div className="h-10 w-10 rounded-xl bg-white dark:bg-neutral-800 flex items-center justify-center shadow">
                          {feat.icon}
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-neutral-805 dark:text-white font-urdu capitalize">{feat.title}</h4>
                          <p className="text-[10px] text-neutral-450 mt-0.5 font-urdu">{feat.desc}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Dynamic Student Interactive Dashboard Panel inside Home */}
              <section id="student-dashboard" className="pt-6 border-t border-neutral-500/10">
                <Dashboard />
              </section>

              {/* Call-to-action banner */}
              <section id="cta-enrollment" className="rounded-3xl border border-emerald-500/10 bg-gradient-to-r from-emerald-600 to-emerald-800 text-white p-6 md:p-10 relative overflow-hidden shadow-xl text-center md:text-right">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-500/20 via-transparent to-transparent -z-10" />
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div className="space-y-2">
                    <h3 className="text-xl sm:text-2xl font-bold font-urdu leading-tight">کیا آپ باقاعدہ داخلہ لینا چاہتے ہیں؟ (Get Certified Course)</h3>
                    <p className="text-xs text-emerald-100 max-w-xl font-urdu">
                      قاری محمد سلیم نسفی صاحب کی زیرِ نگرانی تجوید القرآن یا عربی گرامر کی باقاعدہ کلاس لینے اور کامیابی کے بعد اکیڈمی کی تصدیق شدہ سند حاصل کرنے کے لیے رابطہ کیجیے۔
                    </p>
                  </div>
                  <button
                    id="cta-whatsapp-action"
                    onClick={handleWhatsAppAction}
                    className="self-center px-6 py-3 rounded-xl text-xs font-black text-emerald-900 bg-amber-500 hover:bg-amber-600 transition shadow-lg shrink-0 font-urdu cursor-pointer"
                  >
                    باقاعدہ داخلہ بحذیہ واٹس ایپ
                  </button>
                </div>
              </section>
            </div>
          )}

          {/* Core Academies subject routes with unified nested sub-modules */}
          {(subjects.includes(activeTab) || 
            ['quranic_lexicon', 'quranic_roots', 'quranic_seegahs', 'quranic_taraqeeb', 'arabic_resolver', 'quran_games', 'urdu_roots'].includes(activeTab)) && (
            <AcademySection 
              subject={
                ['quranic_lexicon', 'quranic_roots', 'quranic_seegahs', 'quranic_taraqeeb', 'arabic_resolver', 'quran_games'].includes(activeTab)
                  ? 'quran'
                  : activeTab === 'urdu_roots'
                    ? 'urdu'
                    : (activeTab as any)
              }
            />
          )}

          {/* Library and Media resources */}
          {activeTab === 'notes' && <AcademicNotesSection />}
          {activeTab === 'dictionary_poetry' && <DictionaryAndPoetry />}
          {activeTab === 'islamic_names' && <IslamicNames />}
          {activeTab === 'book_writer' && <BookWriter />}
          {activeTab === 'pdfs' && <PdfLibrary />}
          {activeTab === 'bayanat' && <JumaBayanat />}
          {activeTab === 'educational_hub' && <EducationalHub />}
          {activeTab === 'paper_generator' && <PaperGenerator />}
          {activeTab === 'videos' && <VideoLectures />}
          {activeTab === 'apps' && <MyAppsSection />}
          {activeTab === 'tools' && <ToolStore />}
          {activeTab === 'quizzes' && <QuizSystem />}
          {activeTab === 'games' && <GamesSection />}

          {/* About us view */}
          {activeTab === 'about' && (
            <div className="max-w-3xl mx-auto rounded-3xl border border-emerald-500/10 bg-white dark:bg-neutral-900 p-6 md:p-8 space-y-6 shadow-xl">
              <div className="border-b border-neutral-100 pb-3">
                <h2 className="text-2xl font-bold font-urdu text-emerald-800 dark:text-emerald-400">ہمارے بارے میں (About Academy)</h2>
                <p className="text-xs text-neutral-450 mt-1 uppercase tracking-wide">Nasfi Digital Academy Mission & Vision</p>
              </div>

              <div className="space-y-4 text-xs font-urdu leading-loose text-neutral-600 dark:text-neutral-300">
                <p>
                  <strong>نسفی ڈیجیٹل اکیڈمی</strong> ایک جدید آن لائن فلاحی اور تعلیمی ادارہ ہے جس کے بانی و سرپرستِ اعلیٰ <strong>قاری محمد سلیم نسفی</strong> صاحب ہیں۔ نسفی صاحب ایک ہمہ جہت شخصیت کے مالک ہیں۔ وہ بیک وقت ایک سرکاری ڈگری کالج کے استاد ہیں، ایک قدیم دینی مدرسہ کے معلم ہیں، امام و خطیب ہیں اور ایک پرجوش اینڈرائیڈ موبائل ایپ ڈویلپر بھی ہیں۔
                </p>
                
                <h4 className="font-extrabold text-sm text-amber-500 pt-2 border-t border-neutral-50/10">ہمارا بنیادی منشور (Core Vision)</h4>
                <p>
                  ہمارا منشور دورِ جدید کی ٹیکنالوجی کو اسلامی اور تعلیمی مقاصد کے لیے تعمیری اور انقلابی انداز میں استعمال کرنا ہے۔ ہم مسلمانوں کے بچوں کو تجوید، قرآن، عربی گرامر کی کتب، فزکس اور ریاضی کے گرانقدر اسباق کو ایک ہی جگہ لانے کے علمبردار ہیں۔
                </p>

                <h4 className="font-extrabold text-sm text-emerald-800 dark:text-emerald-400 pt-2 border-t border-neutral-50/10">ہمارے منفرد فیچرز (Premium Offerings)</h4>
                <ul className="list-disc pr-5 flex flex-col gap-1 text-[11.5px] text-neutral-550 italic">
                  <li>قرآنی قاعدہ، مخارج اور نون ساکن کے تفصیلی تحریری و تصویری اسباق۔</li>
                  <li>عبرانی و عربی نحوی اور صرفی تراکیب کی تفصیلی حل شدہ مشقیں۔</li>
                  <li>ہر سبق کے ساتھ مربوط ویڈیو لیکچرز اور مفت ای بکس نوٹس ڈاؤن لوڈ سسٹم۔</li>
                  <li>بچوں اور تلامذہ کے لیے خودکار کوئزز اور فوری ڈیجیٹل سرٹیفکیٹ سسٹم۔</li>
                </ul>
              </div>
            </div>
          )}

          {/* Contact view */}
          {activeTab === 'contact' && (
            <div className="max-w-2xl mx-auto rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 p-6 md:p-8 space-y-6 shadow-xl">
              <div className="border-b pb-3 text-center">
                <h2 className="text-2xl font-bold font-urdu text-emerald-800 dark:text-emerald-400">رابطہ فارم (Academy Contact Desk)</h2>
                <p className="text-xs text-neutral-450 mt-1 uppercase font-mono">NDA Help Desk Center</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-urdu text-neutral-500 py-4">
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 text-center space-y-1">
                  <span className="font-bold text-neutral-800 dark:text-neutral-100">تحریری پتہ (Headquarters)</span>
                  <p className="text-[10.5px]">سرکاری ڈگری کالج، نسفی ہاؤس، پاکستان</p>
                </div>
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-950 text-center space-y-1">
                  <span className="font-bold text-neutral-800 dark:text-neutral-100">واٹس ایپ ہیلپ لائن</span>
                  <p className="text-[10px]" dir="ltr">03451152051</p>
                </div>
              </div>

              <p className="text-xs text-neutral-450 text-center font-urdu">
                * تفصیلی پیغام بھیجنے کے لیے نیچے ویب سائٹ کے مرکزی فوٹر میں موجود پیغام رسانی فارم کا استعمال کریں۔ قاری صاحب خود آپ کی رہنمائی فرمائیں گے۔
              </p>
            </div>
          )}

          {activeTab === 'admin' && <AdminPanel />}
          {activeTab === 'privacy_policy' && <PrivacyPolicy />}
          {activeTab === 'terms_conditions' && <TermsConditions />}
          {activeTab === 'disclaimer' && <Disclaimer />}

          {/* Global Comments Section for Features */}
          {['notes', 'dictionary_poetry', 'quranic_roots', 'quranic_seegahs', 'quranic_taraqeeb', 'arabic_resolver', 'islamic_names', 'book_writer', 'pdfs', 'bayanat', 'paper_generator', 'videos', 'quizzes', 'apps', 'tools'].includes(activeTab) && (
            <section className="mt-16">
              <CommentsSection />
            </section>
          )}

          {/* Universal Gift / Donation section for all user screens */}
          {!['admin', 'privacy_policy', 'terms_conditions', 'disclaimer'].includes(activeTab) && (
            <div className="mt-12">
              <GiftDonation />
            </div>
          )}
        </main>
      </div>

      {/* Persistent Bottom AdSense Banner for all pages */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10">
        <AdBanner />
      </div>

      {/* Main Footer (incorporates beautiful contact form & WhatsApp link) */}
      <Footer />

      <CookieBanner />
      <A2HSPrompt />
      <NotificationsPopup />
      <QuranAudioPlayer />
      <RewardAnimation />

      {/* Floating WhatsApp Button */}
      <a 
        href={WA_LINK} 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-6 left-6 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_10px_30px_rgba(37,211,102,0.4)] hover:bg-[#128C7E] hover:scale-110 transition-all flex items-center justify-center animate-bounce duration-[2000ms]"
        title="Join WhatsApp Group"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
