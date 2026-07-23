import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { isFirebaseActive, db, auth, handleFirestoreError, OperationType } from '../lib/firebase';
import { doc, getDoc, collection, addDoc } from 'firebase/firestore';
import { ShieldCheck, UserCheck, KeyRound, Send, CheckCircle2, Clock, Sparkles, X, User, Mail, ShieldAlert } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const UserProfile: React.FC = () => {
  const { user, language } = useApp();
  const [firestoreAdminStatus, setFirestoreAdminStatus] = useState<boolean>(false);
  const [checkingFirestore, setCheckingFirestore] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [requestReason, setRequestReason] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [requestSuccess, setRequestSuccess] = useState<boolean>(() => {
    if (!user.email) return false;
    return localStorage.getItem(`nasfi_admin_req_${user.email}`) === 'sent';
  });

  // Fetch Admin Status from Firestore on mount & whenever user changes
  useEffect(() => {
    let isMounted = true;
    const checkAdminStatusInFirestore = async () => {
      setCheckingFirestore(true);
      try {
        if (isFirebaseActive && db && user.isLoggedIn) {
          // Check by UID if auth user exists
          let isAdmin = false;
          const uid = auth?.currentUser?.uid;
          
          if (uid) {
            const userDocRef = doc(db, 'users', uid);
            const docSnap = await getDoc(userDocRef);
            if (docSnap.exists()) {
              const data = docSnap.data();
              if (data.admin === true || data.role === 'admin') {
                isAdmin = true;
              }
            }
          }

          // Check by email as fallback
          if (!isAdmin && user.email) {
            const emailDocRef = doc(db, 'users', user.email.toLowerCase().trim());
            const emailSnap = await getDoc(emailDocRef);
            if (emailSnap.exists()) {
              const data = emailSnap.data();
              if (data.admin === true || data.role === 'admin') {
                isAdmin = true;
              }
            }
          }

          // Known super admins check
          if (['saleemnasfe1@gmail.com', 'saleemnasfe100@gmail.com'].includes((user.email || '').toLowerCase().trim())) {
            isAdmin = true;
          }

          if (isMounted) {
            setFirestoreAdminStatus(isAdmin);
          }
        } else {
          if (isMounted) {
            setFirestoreAdminStatus(user.role === 'admin');
          }
        }
      } catch (err) {
        console.warn('Error checking Firestore admin status:', err);
        if (isMounted) {
          setFirestoreAdminStatus(user.role === 'admin');
        }
      } finally {
        if (isMounted) {
          setCheckingFirestore(false);
        }
      }
    };

    checkAdminStatusInFirestore();
    return () => {
      isMounted = false;
    };
  }, [user.email, user.isLoggedIn, user.role]);

  const isVerifiedAdmin = firestoreAdminStatus || user.role === 'admin';

  const handleSendAdminRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user.isLoggedIn) return;

    setIsSubmitting(true);
    try {
      if (isFirebaseActive && db) {
        const path = 'messages';
        try {
          await addDoc(collection(db, path), {
            name: user.name || 'طالب علم',
            email: user.email || 'N/A',
            message: `🔑 [ایڈمن رسائی کی درخواست / Request Admin Access]\nطالب علم ${user.name} (${user.email}) نے ایڈمن کے اعلیٰ حقوق کی درخواست کی ہے۔\nنوٹ: ${requestReason.trim() || 'کوئی اضافی نوٹ فراہم نہیں کیا گیا۔'}`,
            type: 'admin_request',
            status: 'pending',
            timestamp: new Date().toISOString(),
          });
        } catch (error) {
          handleFirestoreError(error, OperationType.WRITE, path);
        }
      }

      setRequestSuccess(true);
      if (user.email) {
        localStorage.setItem(`nasfi_admin_req_${user.email}`, 'sent');
      }
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to submit admin request:', err);
      // Fallback local success
      setRequestSuccess(true);
      setIsModalOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="rounded-3xl border border-emerald-500/15 bg-white dark:bg-neutral-900 p-5 md:p-6 shadow-sm space-y-5 text-right">
      {/* Top Profile Banner Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-neutral-100 dark:border-neutral-800 pb-4">
        
        {/* User Info & Verified Badge */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white font-black text-lg flex items-center justify-center shadow-md font-urdu">
              {user.name ? user.name.slice(0, 1) : <User size={20} />}
            </div>
            {isVerifiedAdmin && (
              <div className="absolute -bottom-1 -right-1 h-5 w-5 rounded-full bg-amber-400 border-2 border-white dark:border-neutral-900 flex items-center justify-center text-neutral-950 shadow-xs" title="Verified Admin Badge">
                <ShieldCheck size={12} className="fill-amber-400 text-neutral-950" />
              </div>
            )}
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-extrabold text-base md:text-lg text-neutral-800 dark:text-neutral-100 font-urdu leading-none">
                {user.name}
              </h3>

              {/* Verified Admin Badge */}
              {isVerifiedAdmin ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 shadow-2xs font-urdu">
                  <ShieldCheck size={13} className="text-emerald-600 dark:text-emerald-400" />
                  <span>تصدیق شدہ ایڈمن (Verified Admin)</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10.5px] font-bold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-700 font-urdu">
                  <UserCheck size={12} className="text-neutral-500" />
                  <span>طالب علم (Student Account)</span>
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
              <Mail size={12} className="text-neutral-400" />
              <span className="font-mono text-[11px]">{user.email || 'guest@nasfi-academy.edu'}</span>
            </div>
          </div>
        </div>

        {/* Admin Access Request Button or Verified Status Indicator */}
        <div className="self-end sm:self-center shrink-0">
          {isVerifiedAdmin ? (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-amber-500/10 to-teal-500/10 border border-emerald-500/20 text-emerald-800 dark:text-emerald-300 text-xs font-bold font-urdu">
              <Sparkles size={14} className="text-amber-500" />
              <span>اعلیٰ انتظامی اختیارات فعال ہیں (Full Admin Rights Active)</span>
            </div>
          ) : requestSuccess ? (
            <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-50 dark:bg-amber-955/20 border border-amber-300 dark:border-amber-800/40 text-amber-800 dark:text-amber-300 text-xs font-bold font-urdu shadow-2xs">
              <Clock size={14} className="text-amber-600 animate-pulse" />
              <span>درخواست بھیج دی گئی ہے (Admin Request Pending)</span>
            </div>
          ) : (
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 hover:from-amber-600 hover:to-amber-800 text-white font-bold text-xs shadow-md hover:shadow-lg transition-all font-urdu cursor-pointer active:scale-95"
            >
              <KeyRound size={15} />
              <span>ایڈمن کے حقوق کی درخواست کریں (Request Admin Access)</span>
            </button>
          )}
        </div>
      </div>

      {/* Admin Request Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-3xl p-6 max-w-md w-full shadow-2xl relative text-right space-y-4"
            >
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 left-4 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 p-1 rounded-full transition cursor-pointer"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 text-amber-600 border-b border-neutral-100 dark:border-neutral-800 pb-3">
                <KeyRound size={20} />
                <h4 className="font-black text-base text-neutral-800 dark:text-neutral-100 font-urdu">
                  ایڈمن کے حقوق کی درخواست (Request Elevated Admin Access)
                </h4>
              </div>

              <p className="text-xs text-neutral-600 dark:text-neutral-300 font-urdu leading-relaxed">
                اگر آپ اکیڈمی کے اساتذہ یا ناظمین میں شامل ہیں اور نصوص، کتب یا مواد اپلوڈ کرنے کے لیے انتظامی اختیارات چاہتے ہیں تو نیچے درخواست بھیجیں۔ یہ درخواست مرکزی ایڈمن کے پینل میں موصول ہو جائے گی۔
              </p>

              <form onSubmit={handleSendAdminRequest} className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-neutral-700 dark:text-neutral-300 font-urdu block">
                    درخواست کی وجہ یا اضافی پیغام (Optional Reason / Message):
                  </label>
                  <textarea
                    rows={3}
                    value={requestReason}
                    onChange={(e) => setRequestReason(e.target.value)}
                    placeholder="مثال: میں اکیڈمی کا استاد ہوں اور نئے اسباق اپلوڈ کرنا چاہتا ہوں..."
                    className="w-full rounded-xl border border-neutral-200 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 p-3 text-xs text-neutral-800 dark:text-neutral-100 font-urdu focus:outline-none focus:ring-2 focus:ring-amber-500/40 resize-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition font-urdu cursor-pointer"
                  >
                    منسوخ کریں
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:opacity-95 text-white text-xs font-bold font-urdu shadow-md transition cursor-pointer disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>ارسال ہو رہا ہے...</span>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>درخواست بھیجیں (Submit Request)</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
