import React, { useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, X, Info, CheckCircle, AlertTriangle } from 'lucide-react';

export const NotificationsPopup: React.FC = () => {
  const { language, notifications } = useApp();
  const [activeNotification, setActiveNotification] = useState<any>(null);

  useEffect(() => {
    // Check for unseen notifications
    if (notifications.length > 0) {
      const seenIds = JSON.parse(localStorage.getItem('nasfi_seen_notifications') || '[]');
      const unseen = notifications.filter(n => !seenIds.includes(n.id));
      
      if (unseen.length > 0) {
        // Show the most recent unseen notification
        const latestInfo = unseen.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0];
        setActiveNotification(latestInfo);
      }
    }
  }, [notifications]);

  const handleClose = () => {
    if (activeNotification) {
      const seenIds = JSON.parse(localStorage.getItem('nasfi_seen_notifications') || '[]');
      seenIds.push(activeNotification.id);
      localStorage.setItem('nasfi_seen_notifications', JSON.stringify(seenIds));
      setActiveNotification(null);
    }
  };

  const IconMap = {
    info: Info,
    success: CheckCircle,
    warning: AlertTriangle
  };

  return (
    <AnimatePresence>
      {activeNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-neutral-900/60 backdrop-blur-sm"
            onClick={handleClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white dark:bg-neutral-900 w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden font-urdu"
          >
            <div className={`p-4 flex justify-between items-center text-white ${
                activeNotification.type === 'success' ? 'bg-emerald-600' :
                activeNotification.type === 'warning' ? 'bg-amber-500' : 'bg-blue-600'
            }`}>
              <h3 className="font-bold flex items-center gap-2">
                <Bell size={18} className="animate-pulse" />
                تازہ ترین پیغام
              </h3>
              <button onClick={handleClose} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                <X size={18} />
              </button>
            </div>

            <div className="p-6 text-right space-y-4">
              <h4 className="font-bold text-lg text-neutral-800 dark:text-neutral-100">
                {activeNotification.title[language] || activeNotification.title['ur']}
              </h4>
              <div 
                className="text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed whitespace-pre-wrap prose prose-sm max-w-none text-right prose-p:my-0"
                dangerouslySetInnerHTML={{ __html: activeNotification.message[language] || activeNotification.message['ur'] }}
              />
              
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 text-center">
                <button 
                  onClick={handleClose}
                  className="w-full py-2.5 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 font-bold hover:bg-neutral-200 dark:hover:bg-neutral-700 transition"
                >
                  بند کریں (Close)
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
