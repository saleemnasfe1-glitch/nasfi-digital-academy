import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, UserCircle, MessageSquare, ThumbsUp, CornerDownLeft, Reply } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { db, isFirebaseActive } from '../lib/firebase';
import { collection, addDoc, onSnapshot, query, orderBy, setDoc, doc } from 'firebase/firestore';

interface CommentReply {
  id: string;
  author: string;
  text: string;
  time: string;
}

interface Comment {
  id: string;
  author: string;
  text: string;
  time: string;
  likes: number;
  replies?: CommentReply[];
  timestamp?: string;
}

export const CommentsSection: React.FC = () => {
  const { clickAudio, chimeAudio, user } = useApp();
  const [comments, setComments] = useState<Comment[]>([
    {
      id: '1',
      author: 'طالب علم',
      text: 'ماشاءاللہ بہت مفید معلومات ہیں، اللہ پاک آپ کو جزائے خیر عطا فرمائے۔',
      time: '2 گھنٹے پہلے',
      likes: 12,
      replies: [
        { id: 'r1', author: 'نسفی سپورٹ', text: 'آمین، پسندیدگی کا بہت شکریہ پیارے سٹوڈنٹ۔', time: '1 گھنٹہ پہلے' }
      ]
    },
    {
      id: '2',
      author: 'محمد ارسلان',
      text: 'یہ فیچر واقعی بہت کارآمد ہے۔ کیا مزید مواد بھی شامل کیا جائے گا؟',
      time: '5 گھنٹے پہلے',
      likes: 8,
      replies: []
    }
  ]);
  const [newComment, setNewComment] = useState('');
  const [likedComments, setLikedComments] = useState<Record<string, boolean>>({});
  const [replyToId, setReplyToId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    if (!isFirebaseActive || !db) return;
    
    const q = query(collection(db, "comments"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const loadedComments: Comment[] = [];
      snapshot.forEach((docSnap) => {
        const data = docSnap.data();
        loadedComments.push({
          id: docSnap.id,
          author: data.author || 'طالب علم',
          text: data.text || '',
          time: data.time || (data.timestamp ? new Date(data.timestamp).toLocaleTimeString('ur-PK') : 'ابھی'),
          likes: data.likes || 0,
          replies: data.replies || [],
          timestamp: data.timestamp
        });
      });
      if (loadedComments.length > 0) {
        setComments(loadedComments);
      }
    }, (error) => {
      console.warn("Error listening for comments in Firestore:", error);
    });
    
    return () => unsubscribe();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    clickAudio && clickAudio();
    const authorName = user?.isLoggedIn ? user.name : 'مہمان طالب علم';
    
    if (isFirebaseActive && db) {
      try {
        await addDoc(collection(db, "comments"), {
          author: authorName,
          authorEmail: user?.email || 'guest@nasfi.edu',
          text: newComment,
          timestamp: new Date().toISOString(),
          time: 'ابھی ابھی',
          likes: 0,
          replies: []
        });
        setNewComment('');
        chimeAudio && chimeAudio();
      } catch (err) {
        console.error("Error adding comment to Firestore:", err);
      }
    } else {
      setComments([{
        id: Date.now().toString(),
        author: authorName,
        text: newComment,
        time: 'ابھی ابھی',
        likes: 0,
        replies: []
      }, ...comments]);
      setNewComment('');
      chimeAudio && chimeAudio();
    }
  };

  const handleLike = async (id: string) => {
    clickAudio && clickAudio();
    const isLiked = likedComments[id];
    setLikedComments(prev => ({ ...prev, [id]: !isLiked }));
    
    const targetComment = comments.find(c => c.id === id);
    if (!targetComment) return;
    const newLikesCount = isLiked ? Math.max(0, targetComment.likes - 1) : targetComment.likes + 1;

    if (isFirebaseActive && db) {
      try {
        await setDoc(doc(db, "comments", id), {
          likes: newLikesCount
        }, { merge: true });
      } catch (err) {
        console.warn("Error liking comment in Firestore:", err);
      }
    } else {
      setComments(prevComments =>
        prevComments.map(c => {
          if (c.id === id) {
            return { ...c, likes: newLikesCount };
          }
          return c;
        })
      );
    }
  };

  const handleReplySubmit = async (commentId: string) => {
    if (!replyText.trim()) return;

    clickAudio && clickAudio();
    const targetComment = comments.find(c => c.id === commentId);
    if (!targetComment) return;
    
    const authorName = user?.isLoggedIn ? user.name : 'مہمان طالب علم';
    const newReply = {
      id: `reply-${Date.now()}`,
      author: authorName,
      text: replyText,
      time: 'ابھی ابھی'
    };
    
    const updatedReplies = [...(targetComment.replies || []), newReply];

    if (isFirebaseActive && db) {
      try {
        await setDoc(doc(db, "comments", commentId), {
          replies: updatedReplies
        }, { merge: true });
        setReplyText('');
        setReplyToId(null);
        chimeAudio && chimeAudio();
      } catch (err) {
        console.warn("Error adding reply to Firestore:", err);
      }
    } else {
      setComments(prevComments =>
        prevComments.map(c => {
          if (c.id === commentId) {
            return {
              ...c,
              replies: updatedReplies
            };
          }
          return c;
        })
      );
      setReplyText('');
      setReplyToId(null);
      chimeAudio && chimeAudio();
    }
  };

  return (
    <div className="mt-12 bg-white dark:bg-neutral-900 border border-neutral-100 dark:border-neutral-800 rounded-3xl p-6 md:p-8 shadow-sm">
      <div className="flex items-center gap-3 mb-6 border-b border-neutral-100 dark:border-neutral-800 pb-4">
        <MessageSquare className="text-emerald-600" size={24} />
        <h3 className="text-xl font-bold font-urdu text-neutral-800 dark:text-neutral-100">تبصرے اور آراء</h3>
        <span className="bg-neutral-100 dark:bg-neutral-800 text-neutral-500 text-xs px-2 py-1 rounded-full">
          {comments.reduce((acc, c) => acc + 1 + (c.replies?.length || 0), 0)}
        </span>
      </div>

      <form onSubmit={handleSubmit} className="mb-8">
        <div className="flex gap-3">
          <UserCircle size={40} className="text-neutral-300 shrink-0" />
          <div className="flex-1 relative">
            <textarea
              dir="rtl"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="اپنی قیمتی رائے کا اظہار کریں..."
              className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-4 pr-4 pb-12 resize-none focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 font-urdu text-sm text-neutral-700 dark:text-neutral-300 h-28 transition-all"
            />
            <button
              type="submit"
              disabled={!newComment.trim()}
              className="absolute bottom-3 left-3 bg-emerald-600 text-white p-2.5 rounded-xl hover:bg-emerald-700 disabled:opacity-50 disabled:hover:bg-emerald-600 transition-colors shadow-sm cursor-pointer"
            >
              <Send size={16} className="rotate-180" />
            </button>
          </div>
        </div>
      </form>

      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment.id} className="space-y-3 text-right">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-4"
            >
              <UserCircle size={42} className="text-emerald-100/80 fill-emerald-600/10 shrink-0" />
              <div className="flex-1">
                <div className="bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 rounded-2xl p-4 rounded-tr-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold font-urdu text-emerald-800 dark:text-emerald-500 text-sm">{comment.author}</h4>
                    <span className="text-[10px] text-neutral-400 font-urdu" dir="ltr">{comment.time}</span>
                  </div>
                  <p className="font-urdu text-neutral-600 dark:text-neutral-300 text-sm leading-relaxed whitespace-pre-wrap">{comment.text}</p>
                </div>
                <div className="flex items-center gap-4 mt-2 px-2 flex-row-reverse justify-end">
                  <button 
                    onClick={() => handleLike(comment.id)}
                    className={`flex items-center gap-1.5 text-xs transition-colors font-urdu cursor-pointer ${
                      likedComments[comment.id] ? 'text-emerald-600 dark:text-emerald-400 font-bold' : 'text-neutral-500 hover:text-emerald-600'
                    }`}
                  >
                    <ThumbsUp size={13} className={likedComments[comment.id] ? "fill-emerald-600/20" : ""} /> 
                    <span className="font-sans">{comment.likes}</span> پسند کریں
                  </button>
                  <button 
                    onClick={() => {
                      clickAudio && clickAudio();
                      setReplyToId(replyToId === comment.id ? null : comment.id);
                    }}
                    className={`flex items-center gap-1 text-xs transition-colors font-urdu cursor-pointer ${
                      replyToId === comment.id ? 'text-emerald-600 font-bold' : 'text-neutral-500 hover:text-emerald-600'
                    }`}
                  >
                    <CornerDownLeft size={13} />
                    جواب دیں
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Nested Replies List */}
            {comment.replies && comment.replies.length > 0 && (
              <div className="mr-8 md:mr-12 space-y-3 border-r-2 border-emerald-100 dark:border-neutral-800 pr-4 mt-2">
                {comment.replies.map((reply) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    key={reply.id}
                    className="flex gap-3"
                  >
                    <div className="bg-neutral-50/50 dark:bg-neutral-950/50 border border-neutral-100 dark:border-neutral-800/80 rounded-2xl p-3.5 flex-1">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="font-bold text-xs font-urdu text-emerald-700 dark:text-emerald-500">{reply.author}</span>
                        <span className="text-[9px] text-neutral-400 font-urdu" dir="ltr">{reply.time}</span>
                      </div>
                      <p className="font-urdu text-xs text-neutral-600 dark:text-neutral-350 leading-relaxed whitespace-pre-wrap">{reply.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {/* Inline Nesting Reply Box */}
            <AnimatePresence>
              {replyToId === comment.id && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mr-12 overflow-hidden mt-2"
                >
                  <div className="flex gap-2 items-end">
                    <div className="flex-1 relative">
                      <input
                        type="text"
                        dir="rtl"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder={`مضمون کے تبصرے پر اپنا جواب لکھیں...`}
                        className="w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl p-3 pr-4 pl-12 focus:outline-none focus:border-emerald-500 text-xs font-urdu text-neutral-700 dark:text-neutral-300 transition-all shadow-inner"
                      />
                      <button 
                        onClick={() => handleReplySubmit(comment.id)}
                        disabled={!replyText.trim()}
                        className="absolute left-2 top-1.5 bottom-1.5 bg-emerald-600 text-white px-3 rounded-lg hover:bg-emerald-700 disabled:opacity-40 disabled:hover:bg-emerald-600 font-urdu text-[11px] font-bold transition-all shadow-sm flex items-center gap-1 cursor-pointer"
                      >
                        <Reply size={11} />
                        بھیجیں
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
};
