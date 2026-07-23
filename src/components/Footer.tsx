import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { Mail, Phone, MapPin, Youtube, MessageSquare, Send, CheckCircle2, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const Footer: React.FC = () => {
  const { language, setActiveTab, sendContactMessage, user, logoutUser, clickAudio } = useApp();

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [showSentToast, setShowSentToast] = useState(false);

  const handleSubmitContact = (e: React.FormEvent) => {
    e.preventDefault();
    sendContactMessage({
      name: contactName,
      email: contactEmail,
      message: contactMessage,
    });

    setContactName('');
    setContactEmail('');
    setContactMessage('');
    
    setShowSentToast(true);
    setTimeout(() => {
      setShowSentToast(false);
    }, 4000);
  };

  const handleFloatingClick = () => {
    window.open('https://wa.me/923451152051?text=السلام%20علیکم%20قاری%20صاحب!%2520میں%2520آپ%2520کی%252520اکیڈمی%252520کے%252520حوالے%252520سے%252520معلومات%252520لینا%252520چاہتا%252520ہوں۔', '_blank');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer-contact" className="relative mt-20 border-t border-emerald-800/10 bg-gradient-to-b from-neutral-900 to-neutral-950 text-neutral-300 transition-colors duration-250">
      
      {/* Golden Pattern Accent Overlay */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-amber-500 via-emerald-600 to-amber-500" />

      {/* Main Grid Contact and Links */}
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          
          {/* Main Info Box */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-amber-500 shadow-md">
                <span className="text-white font-extrabold text-lg">ن</span>
              </div>
              <h3 className="text-lg font-bold text-emerald-400 font-urdu">{translations[language].app_name}</h3>
            </div>
            
            <p className="text-xs text-neutral-400 leading-relaxed font-urdu">
              ہمارا مقصد امتِ مسلمہ کو تجوید تلاوتِ قرآن، مستند دینی و عربی علوم کے ساتھ ساتھ جدید عصری ضرورتوں (ریاضی، فزکس اور موبائل ایپ ڈویلپمنٹ) سے ہمکنار کرنا ہے۔
            </p>

            <div className="space-y-3.5 text-xs text-neutral-400 font-urdu">
              <div className="flex items-start gap-2.5">
                <MapPin size={16} className="text-amber-500 shrink-0 mt-0.5" />
                <span>سرکاری ڈگری کالج، نسفی ہاؤس، پاکستان</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone size={16} className="text-amber-500 shrink-0" />
                <span dir="ltr">+92 345 1152051</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail size={16} className="text-amber-500 shrink-0" />
                <span>saleemnasfe100@gmail.com</span>
              </div>
            </div>

            {/* Social channels links */}
            <div className="flex gap-3 pt-3">
              <button
                id="footer-youtube-link"
                onClick={() => window.open('https://www.youtube.com/@AaoKuchSekhain', '_blank')}
                className="h-9 w-9 rounded-xl bg-red-650/10 hover:bg-red-650/20 text-red-500 flex items-center justify-center transition-all cursor-pointer"
                title="Aao Kuch Sekhain YouTube"
              >
                <Youtube size={16} />
              </button>
              <button
                id="footer-wa-link"
                onClick={handleFloatingClick}
                className="h-9 w-9 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 flex items-center justify-center transition-all cursor-pointer"
                title="Direct WhatsApp Helpline"
              >
                <MessageSquare size={16} />
              </button>
            </div>
          </div>

          {/* Quick Directory pathways */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-extrabold text-sm text-amber-500 font-urdu border-b border-neutral-800 pb-1.5 uppercase tracking-wider">
              فہرستِ اکیڈمی (Platform Directory)
            </h4>
            <div className="flex flex-col gap-2.5 text-xs font-urdu text-neutral-400">
              <button id="foot-nav-quran" onClick={() => setActiveTab('quran')} className="text-right hover:text-white hover:underline transition">
                {translations[language].nav_quran}
              </button>
              <button id="foot-nav-arabic" onClick={() => setActiveTab('arabic')} className="text-right hover:text-white hover:underline transition">
                {translations[language].nav_arabic}
              </button>
              <button id="foot-nav-urdu" onClick={() => setActiveTab('urdu')} className="text-right hover:text-white hover:underline transition">
                {translations[language].nav_urdu}
              </button>
              <button id="foot-nav-math" onClick={() => setActiveTab('math')} className="text-right hover:text-white hover:underline transition">
                {translations[language].nav_math}
              </button>
              <button id="foot-nav-physics" onClick={() => setActiveTab('physics')} className="text-right hover:text-white hover:underline transition">
                {translations[language].nav_physics}
              </button>
              <button id="foot-nav-pdfs" onClick={() => setActiveTab('pdfs')} className="text-right hover:text-white hover:underline transition">
                {translations[language].nav_pdfs}
              </button>
            </div>
          </div>

          {/* Functional Contact Form with validators */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="font-extrabold text-sm text-emerald-400 font-urdu border-b border-neutral-800 pb-1.5">
              {translations[language].contact_us} (Message Box)
            </h4>
            
            <form onSubmit={handleSubmitContact} className="space-y-3">
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder={translations[language].your_name}
                  className="w-full text-xs rounded-xl border border-neutral-800 px-3 py-2.5 bg-neutral-900/40 text-white outline-none focus:border-emerald-500 select-all font-urdu"
                />
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="name@email.com"
                  className="w-full text-xs rounded-xl border border-neutral-800 px-3 py-2.5 bg-neutral-900/40 text-white outline-none focus:border-emerald-500 select-all font-urdu"
                />
              </div>

              <div>
                <textarea
                  id="contact-message"
                  required
                  rows={2}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder={translations[language].your_message}
                  className="w-full text-xs rounded-xl border border-neutral-800 px-3 py-2.5 bg-neutral-900/40 text-white outline-none focus:border-emerald-500 font-urdu"
                />
              </div>

              <button
                id="contact-submit"
                type="submit"
                className="w-full py-2.5 rounded-xl text-xs font-bold text-neutral-900 bg-gradient-to-r from-amber-500 to-amber-600 hover:bg-amber-600 shadow-md transition font-urdu flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Send size={12} />
                {translations[language].send_message}
              </button>
            </form>
          </div>
        </div>

        {/* Co-right footer details */}
        <div className="mt-12 border-t border-neutral-850 pt-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-[11px] text-neutral-500 font-medium font-urdu">
          <p>© 2026 {translations[language].app_name} . Developed as Production-Ready System.</p>
          <div className="flex flex-wrap gap-4 items-center">
            <button onClick={() => { setActiveTab('privacy_policy'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="hover:text-emerald-400 transition cursor-pointer">
              پرائیویسی پالیسی (Privacy)
            </button>
            <span>•</span>
            <button onClick={() => { setActiveTab('terms_conditions'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="hover:text-emerald-400 transition cursor-pointer">
              شرائط و ضوابط (Terms)
            </button>
            <span>•</span>
            <button onClick={() => { setActiveTab('disclaimer'); window.scrollTo({top: 0, behavior: 'smooth'}); }} className="hover:text-amber-400 transition cursor-pointer">
              دستبرداری (Disclaimer)
            </button>
            <span>•</span>
            {user.isLoggedIn && user.role === 'admin' ? (
              <button 
                onClick={() => { 
                  clickAudio?.(); 
                  setActiveTab('admin'); 
                  window.scrollTo({top: 0, behavior: 'smooth'}); 
                }} 
                className="text-amber-400 hover:text-amber-300 font-bold transition cursor-pointer"
              >
                ایڈمن پینل (Admin Panel)
              </button>
            ) : user.isLoggedIn ? (
              <button 
                onClick={() => {
                  clickAudio?.();
                  logoutUser();
                  setTimeout(() => {
                    const trigger = document.getElementById('login-trigger');
                    if (trigger) trigger.click();
                  }, 300);
                }}
                className="text-amber-400 hover:text-amber-300 font-bold transition cursor-pointer"
              >
                ایڈمن لاگ ان (Admin Login)
              </button>
            ) : (
              <button 
                onClick={() => {
                  clickAudio?.();
                  const trigger = document.getElementById('login-trigger');
                  if (trigger) trigger.click();
                }}
                className="text-amber-400 hover:text-amber-300 font-bold transition cursor-pointer"
              >
                ایڈمن لاگ ان (Admin Login)
              </button>
            )}
            <span>•</span>
            <button id="foot-to-top" onClick={scrollToTop} className="hover:text-emerald-400 flex items-center gap-0.5 ml-2 cursor-pointer">
              <ChevronUp size={14} />
              اوپر جائیں
            </button>
          </div>
        </div>
      </div>

      {/* Floating Sticky Mobile WhatsApp Button & BackToTop */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2">
        <button
          id="whatsapp-floating-ball"
          onClick={handleFloatingClick}
          className="h-12 w-12 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all cursor-pointer border border-white/5 relative group"
          title="Direct WhatsApp Helpline"
        >
          {/* Animated ripple circle */}
          <span className="absolute inset-x-0 h-12 w-12 rounded-full border border-[#25D366] animate-ping opacity-75" />
          <MessageSquare size={20} fill="currentColor" />
        </button>
      </div>

      {/* Validation Message Box success popup */}
      <AnimatePresence>
        {showSentToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-6 z-50 rounded-2xl bg-emerald-600 text-white p-4 max-w-sm shadow-2xl border border-emerald-500/10 font-urdu text-[11.5px] leading-relaxed"
          >
            <div className="flex gap-2 items-start">
              <CheckCircle2 size={16} className="shrink-0 mt-0.5" />
              <span>{translations[language].message_sent_success}</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
