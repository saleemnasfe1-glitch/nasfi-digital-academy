import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { translations } from '../translations';
import { Youtube, Search, Play, Clock, Eye, Calendar, X, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PremiumModal } from './PremiumModal';
import { Video } from '../types';

export const VideoLectures: React.FC = () => {
  const { language, videos, user, purchaseRequests, previewAsStudent, addBookmark, removeBookmark } = useApp();

  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeYoutubeWatchId, setActiveYoutubeWatchId] = useState<string | null>(null);
  const [premiumModalVideo, setPremiumModalVideo] = useState<Video | null>(null);

  const toggleVideoFavorite = (vidId: string) => {
    if (user.bookmarks.includes(vidId)) {
      removeBookmark(vidId);
    } else {
      addBookmark(vidId);
    }
  };

  const categories = ['all', 'quran', 'arabic', 'urdu', 'math', 'physics'];

  // Check if a video is unlocked for the current user
  const hasVideoAccess = (vid: Video) => {
    if (!vid.isPremium) return true;
    if (user?.role === 'admin' && !previewAsStudent) return true;
    return (purchaseRequests || []).some(
      (req) =>
        req.userId === (user?.email || 'guest') &&
        req.itemId === vid.id &&
        req.itemType === 'video' &&
        req.status === 'approved'
    );
  };

  const filteredVideos = videos.filter((vid) => {
    const matchesSearch = vid.title[language].toLowerCase().includes(searchText.toLowerCase());
    const matchesCategory = selectedCategory === 'all' ? true : vid.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handlePlayVideo = (vid: Video) => {
    if (vid.isPremium && !hasVideoAccess(vid)) {
      setPremiumModalVideo(vid);
    } else {
      setActiveYoutubeWatchId(vid.youtubeId);
    }
  };

  const getEmbedUrl = (youtubeId: string) => {
    // Falls back to mock or authentic video safely
    if (youtubeId.startsWith('mock-')) {
      return 'https://www.youtube.com/embed/W6n_tZfO5uI'; // Replaces with working lecture asset
    }
    return `https://www.youtube.com/embed/${youtubeId}`;
  };

  return (
    <div className="space-y-6 md:space-y-8">
      
      {/* Title */}
      <div className="border-b border-neutral-100 dark:border-neutral-800 pb-2">
        <h2 className="text-2xl font-bold text-red-650 dark:text-red-400 font-urdu leading-tight flex items-center gap-2">
          <Youtube className="text-red-600 animate-pulse" size={24} />
          {translations[language].youtube_integration}
        </h2>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 font-urdu mt-0.5">
          یوٹیوب چینل "آؤ کچھ سیکھیں" کے تعلیمی لیکچرز اور پلے لسٹس کو ہماری ویب سائٹ پر براہ راست دیکھیں۔
        </p>
      </div>

      {/* Control layout */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400" size={16} />
          <input
            id="video-search"
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="لیکچر کا نام تلاش کریں..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-neutral-150 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-xs outline-none focus:border-red-500 select-all font-urdu"
          />
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              id={`video-tab-${cat}`}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-bold font-urdu transition-all cursor-pointer uppercase ${
                selectedCategory === cat
                  ? 'bg-red-600 text-white shadow-md shadow-red-500/10 font-black'
                  : 'bg-neutral-105 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
              }`}
            >
              {cat === 'all' ? 'تمام لیکچرز' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Videos Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVideos.map((vid) => {
          const isFaved = user.bookmarks.includes(vid.id);
          return (
            <div
              key={vid.id}
              className="rounded-3xl border border-neutral-155 dark:border-neutral-800 bg-white dark:bg-neutral-900 overflow-hidden shadow-sm hover:shadow-xl hover:border-red-500/10 group transition-all"
            >
              {/* Thumbnail graphic frame with Play indicator */}
              <div className="relative aspect-video bg-neutral-950 flex items-center justify-center overflow-hidden">
                {/* Bookmark Heart Button placed on top left of the video thumbnail */}
                <button
                  id={`video-bookmark-btn-${vid.id}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleVideoFavorite(vid.id);
                  }}
                  className="absolute top-2.5 left-2.5 p-1.5 rounded-full bg-white/95 dark:bg-neutral-900/95 backdrop-blur-sm text-rose-500 shadow-md hover:scale-110 transition-all cursor-pointer z-20"
                  title="میری پسندیدہ"
                >
                  <Heart fill={isFaved ? 'currentColor' : 'none'} size={12} className={isFaved ? 'text-rose-500' : 'text-rose-400'} />
                </button>

                <img
                  src={`https://img.youtube.com/vi/${vid.youtubeId.startsWith('mock-') ? 'W6n_tZfO5uI' : vid.youtubeId}/hqdefault.jpg`}
                  alt={vid.title[language]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover group-hover:scale-105 transition-all opacity-80"
                />
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/35 transition-all" />
              <button
                id={`play-vid-thumb-${vid.id}`}
                onClick={() => setActiveYoutubeWatchId(vid.youtubeId)}
                className="absolute h-12 w-12 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center shadow-lg transform group-hover:scale-110 transition-all cursor-pointer"
              >
                <Play size={20} fill="currentColor" />
              </button>
              
              <span className="absolute bottom-2.5 right-2.5 px-1.5 py-0.5 roundedbg-black/75 text-[9.5px] text-white font-mono flex items-center gap-1 bg-black/75">
                <Clock size={10} />
                {vid.duration}
              </span>
            </div>

            {/* Video content descriptions */}
            <div className="p-4 space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="text-[9px] uppercase font-bold text-red-600 bg-red-50 dark:bg-red-955/20 px-2 py-0.5 rounded-md">
                  {vid.category}
                </span>
                <span className="text-[10px] text-neutral-400 font-urdu">{vid.publishedDate}</span>
              </div>
              <h3 className="font-extrabold text-xs font-urdu text-neutral-800 dark:text-neutral-150 leading-snug line-clamp-2">
                {vid.title[language]}
              </h3>
              
              {/* Fake views counter */}
              <div className="flex items-center gap-3.5 text-[10.5px] text-neutral-450 pt-1.5 border-t border-neutral-100 dark:border-neutral-850">
                <span className="flex items-center gap-1">
                  <Eye size={12} />
                  {vid.views} مناظر (Views)
                </span>
              </div>

              {vid.isPremium && (
                <div className="flex gap-2 text-[10px] items-center mb-1 bg-amber-500/10 text-amber-600 font-bold px-2 py-1 rounded w-fit">
                    پریمیم فيديو - قیمت: {vid.priceLifetime} روپئے
                </div>
              )}

              <button
                onClick={() => handlePlayVideo(vid)}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-urdu text-[11px] font-bold flex items-center justify-center gap-1.5 transition-all shadow-md mt-2 cursor-pointer"
              >
                <Play size={12} fill="currentColor" />
                {vid.isPremium && !hasVideoAccess(vid) ? 'پریمیم ایکسس کھولیں (خریدیں)' : 'یہ ویڈیو پلے کریں'}
              </button>

              {vid.relatedLinkUrl && (
                <a
                  href={vid.relatedLinkUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full py-1.5 mt-2 rounded-xl border border-sky-200 dark:border-sky-900 bg-sky-50 dark:bg-sky-900/10 hover:bg-sky-100 text-sky-600 dark:text-sky-400 transition-all text-[10px] font-extrabold font-urdu flex items-center justify-center gap-1 cursor-pointer"
                >
                  <span>▶</span> {vid.relatedLinkLabel || 'متعلقہ پی ڈی ایف نوٹس دیکھیں'}
                </a>
              )}
            </div>
          </div>
        )})}
      </div>

      {/* EMBEDDED POPUP EMBED VIDEO PLAYER MODAL */}
      <PremiumModal
        isOpen={!!premiumModalVideo}
        onClose={() => setPremiumModalVideo(null)}
        title={premiumModalVideo?.title?.[language] || 'Premium Video'}
        type="video"
        itemId={premiumModalVideo?.id}
        isSubscription={false}
        priceLifetime={premiumModalVideo?.priceLifetime}
      />

      <AnimatePresence>
        {activeYoutubeWatchId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="relative w-full max-w-3xl rounded-3xl bg-neutral-900 border border-neutral-800 overflow-hidden flex flex-col shadow-2xl"
            >
              <div className="p-3 bg-neutral-900/90 flex items-center justify-between border-b border-neutral-800">
                <div className="flex items-center gap-2 text-white">
                  <Youtube className="text-red-500" size={18} />
                  <span className="text-[11.5px] font-urdu font-semibold">آن لائن اسباق کا فعال لائیو سیشن</span>
                </div>
                <button
                  id="close-yt-player"
                  onClick={() => setActiveYoutubeWatchId(null)}
                  className="p-1 rounded-full text-neutral-400 hover:bg-neutral-800"
                >
                  <X size={18} />
                </button>
              </div>

              {/* YouTube Responsive iFrame Container */}
              <div className="aspect-video w-full bg-black">
                <iframe
                  title="Academy YouTube Embed Lesson"
                  src={getEmbedUrl(activeYoutubeWatchId)}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="h-full w-full"
                />
              </div>

              <div className="p-4 bg-neutral-900 text-right text-xs text-neutral-400 font-urdu border-t border-neutral-800">
                <p>قاری محمد سلیم نسفی صاحب کے مزید باقاعدہ تعلیمی دروس کے لیے یوٹیوب پر جائیں۔</p>
                <button
                  id="yt-visit-inside-player"
                  className="mt-2.5 px-4 py-1.5 rounded-lg text-[10.5px] font-bold text-white bg-red-600 hover:bg-red-700 transition"
                  onClick={() => window.open('https://www.youtube.com/@AaoKuchSekhain', '_blank')}
                >
                  دورہ کریں (Visit Aao Kuch Sekhain)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
