import React from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { Youtube, Phone, GraduationCap, Award, BookOpen, Download, Users, ArrowUpRight, ArrowLeft } from 'lucide-react';
import { motion } from 'motion/react';

export const HeroSection: React.FC = () => {
  const { language, setActiveTab, books, quizzes } = useApp();

  const totalDownloads = books.reduce((acc, book) => acc + book.downloadCount, 4120);

  const stats = [
    {
      id: 'subscribers',
      value: '15,000+',
      label: translations[language].subscribers,
      icon: <Youtube className="text-red-500" size={24} />,
      bg: 'bg-red-500/10',
    },
    {
      id: 'downloads',
      value: `${totalDownloads}+`,
      label: translations[language].pdf_downloads,
      icon: <Download className="text-amber-500" size={24} />,
      bg: 'bg-amber-500/10',
    },
    {
      id: 'students',
      value: '2,400+',
      label: translations[language].enrolled_students,
      icon: <Users className="text-emerald-500" size={24} />,
      bg: 'bg-emerald-500/10',
    },
    {
      id: 'quizzes',
      value: `${quizzes.length * 125}+`,
      label: translations[language].active_quizzes_count,
      icon: <Award className="text-blue-500" size={24} />,
      bg: 'bg-blue-500/10',
    },
  ];

  const handleWhatsAppClick = () => {
    window.open('https://wa.me/923451152051?text=اسلام%20علیکم%20قاری%20صاحب!%20مجھے%20آپ%20کی%20اکیڈمی%20کے%20حوالے%20سے%20معلومات%20درکار%20ہیں۔', '_blank');
  };

  const handleYoutubeClick = () => {
    window.open('https://www.youtube.com/@AaoKuchSekhain', '_blank');
  };

  return (
    <section id="hero" className="relative overflow-hidden py-10 md:py-16 bg-gradient-to-b from-emerald-50/40 via-white to-transparent dark:from-neutral-950 dark:via-neutral-900 transition-colors duration-200">
      
      {/* Background Decorative Rings */}
      <div className="absolute top-0 left-1/2 -z-10 h-[400px] w-[600px] -translate-x-1/2 rounded-full bg-emerald-500/5 blur-3xl" />
      <div className="absolute top-1/4 right-10 -z-10 h-[250px] w-[250px] rounded-full bg-amber-500/5 blur-3xl animate-pulse" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Hero Headline content */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700/5 dark:bg-emerald-600/10 border border-emerald-600/15 px-3 py-1 text-[11px] font-bold text-emerald-800 dark:text-emerald-400"
            >
              <Award size={14} className="text-amber-500" />
              <span>پریمیم تعلیمی پلیٹ فارم (Premium Academy)</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-800 dark:text-neutral-150 font-urdu leading-tight tracking-tight"
            >
              کہکشانِ علم و تجوید <br />
              <span className="bg-gradient-to-r from-emerald-600 to-amber-500 bg-clip-text text-transparent font-black">
                {translations[language].app_name}
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-md sm:text-lg text-neutral-600 dark:text-neutral-300 leading-relaxed max-w-xl font-normal font-urdu"
            >
              {translations[language].tagline}۔ ہمارے پلیٹ فارم پر آپ کو تجوید القرآن، عربی گرائمر کورسز، عصری مضامین اور تفاعلی آن لائن ٹیسٹ کا مکمل کورس بلامعاوضہ میسر ہے۔
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3.5 pt-2"
            >
              <button
                id="explore-lessons-hero"
                onClick={() => setActiveTab('quran')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 shadow-lg shadow-emerald-700/20 hover:shadow-xl hover:from-emerald-700 hover:to-emerald-800 transition-all cursor-pointer font-urdu"
              >
                {translations[language].explore_lessons}
                <ArrowUpRight size={16} />
              </button>
              <button
                id="start-quizzes-hero"
                onClick={() => setActiveTab('quizzes')}
                className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold border border-emerald-600/30 text-emerald-800 dark:text-emerald-300 bg-emerald-500/5 hover:bg-emerald-500/10 transition-all cursor-pointer font-urdu"
              >
                {translations[language].solve_quizzes}
              </button>
            </motion.div>
          </div>

          {/* Owner Profile Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="relative overflow-hidden rounded-3xl border border-emerald-500/15 bg-white dark:bg-neutral-900 p-6 md:p-8 shadow-2xl shadow-emerald-800/5 max-w-md mx-auto"
            >
              {/* Islamic Corner Pattern Overlay */}
              <div className="absolute top-0 right-0 h-14 w-14 border-t-2 border-r-2 border-amber-500/20 rounded-tr-3xl" />
              <div className="absolute bottom-0 left-0 h-14 w-14 border-b-2 border-l-2 border-amber-500/20 rounded-bl-3xl" />

              <div className="flex flex-col items-center text-center space-y-4">
                
                {/* Styled Professional Avatar */}
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-600 to-amber-400 opacity-20 blur-md scale-105" />
                  <div className="relative h-24 w-24 rounded-full border-4 border-amber-500 bg-emerald-50 flex items-center justify-center font-bold text-emerald-800 dark:bg-neutral-800 dark:text-emerald-400 overflow-hidden">
                    {/* Generates placeholder portrait nicely */}
                    <div className="flex flex-col items-center">
                      <GraduationCap size={44} className="text-emerald-700 dark:text-emerald-400" />
                    </div>
                  </div>
                  <span className="absolute bottom-1 right-1 h-5 w-5 rounded-full bg-emerald-600 border-2 border-white flex items-center justify-center text-white" title="Verified Teacher">
                    ✓
                  </span>
                </div>

                {/* Profile Meta Info */}
                <div>
                  <h3 className="text-xl font-bold text-neutral-800 dark:text-neutral-100 font-urdu">{translations[language].owner_name}</h3>
                  <div className="my-1.5 flex flex-wrap justify-center gap-1">
                    <span className="rounded-md bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-500/10 px-2 py-0.5 text-[9.5px] font-bold text-emerald-800 dark:text-emerald-400">
                      College Teacher (M.A)
                    </span>
                    <span className="rounded-md bg-amber-50 dark:bg-amber-950/30 border border-amber-500/10 px-2 py-0.5 text-[9.5px] font-bold text-amber-700 dark:text-amber-400">
                      Madrasa Teacher
                    </span>
                    <span className="rounded-md bg-blue-50 dark:bg-blue-950/30 border border-blue-500/10 px-2 py-0.5 text-[9.5px] font-bold text-blue-700 dark:text-blue-400">
                      Mobile App Developer
                    </span>
                  </div>
                </div>

                {/* Bio text */}
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed font-urdu">
                  {translations[language].owner_bio}
                </p>

                {/* Communication buttons */}
                <div className="w-full grid grid-cols-2 gap-2.5 pt-2">
                  <button
                    id="whatsapp-btn-hero"
                    onClick={handleWhatsAppClick}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 shadow-md hover:from-emerald-700 hover:to-emerald-800 transition-all"
                  >
                    <Phone size={14} />
                    {translations[language].whatsapp_chat}
                  </button>
                  <button
                    id="youtube-btn-hero"
                    onClick={handleYoutubeClick}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold border border-red-200 dark:border-red-900 bg-red-500/5 text-red-600 hover:bg-red-500/10 transition-all"
                  >
                    <Youtube size={14} />
                    {translations[language].youtube_channel}
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Counter cards */}
        <div id="stats-grid" className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-14 py-8 border-t border-b border-emerald-500/10">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-white/50 dark:bg-neutral-900/40 backdrop-blur-sm border border-neutral-100 dark:border-neutral-800/80 hover:border-emerald-600/15"
            >
              <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.bg}`}>
                {stat.icon}
              </div>
              <div className="space-y-0.5">
                <p className="text-lg font-extrabold text-neutral-800 dark:text-white leading-none tracking-tight">
                  {stat.value}
                </p>
                <p className="text-[11px] text-neutral-500 dark:text-neutral-400 font-bold font-urdu">
                  {stat.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
