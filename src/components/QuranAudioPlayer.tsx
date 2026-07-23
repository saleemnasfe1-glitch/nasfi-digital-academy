import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX, Music, Maximize2, Minimize2, X, List, Headphones, Check } from 'lucide-react';
import { ALL_SURAHS, SurahTrack } from '../data/surahs';

export const QuranAudioPlayer: React.FC = () => {
  const { soundEnabled, clickAudio, chimeAudio, incrementAudioListeningTime } = useApp();
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(0.8);
  const [currentTrackIdx, setCurrentTrackIdx] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isPlayerExpanded, setIsPlayerExpanded] = useState<boolean>(false);
  const [reciter, setReciter] = useState<'al_afasy' | 'as_sudais'>('al_afasy');
  const [audioError, setAudioError] = useState<string | null>(null);
  const [audioTier, setAudioTier] = useState<number>(0);
  const [surahSearchQuery, setSurahSearchQuery] = useState<string>("");

  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Interval to track listening time when playing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      if (incrementAudioListeningTime) {
        incrementAudioListeningTime(1);
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, incrementAudioListeningTime]);

  const tracks: SurahTrack[] = ALL_SURAHS;

  // 3 levels of CDNs for extreme robustness (MP3Quran.net, Islamic Network, QuranicAudio)
  const getAudioUrl = (surahNum: number, tier: number) => {
    const padded = String(surahNum).padStart(3, '0');
    if (tier === 0) {
      // Tier 0: MP3Quran.net (High quality, extremely reliable HTTPS, CORS-enabled, very fast)
      const base = reciter === 'al_afasy'
        ? "https://server8.mp3quran.net/afs/"
        : "https://server11.mp3quran.net/sds/";
      return `${base}${padded}.mp3`;
    } else if (tier === 1) {
      // Tier 1: Islamic Network CDN (CORS-enabled, unpadded)
      const key = reciter === 'al_afasy' ? 'ar.alafasy' : 'ar.abdurrahmaansudais';
      return `https://cdn.islamic.network/quran/audio-surah/128/${key}/${surahNum}.mp3`;
    } else {
      // Tier 2: QuranicAudio.com (Direct fallback, padded)
      const oldUrlBase = reciter === 'al_afasy'
        ? "https://download.quranicaudio.com/quran/mishari_al_afasy/"
        : "https://download.quranicaudio.com/quran/abdurrahmaan_as-sudais/";
      return `${oldUrlBase}${padded}.mp3`;
    }
  };

  const playClick = () => {
    if (soundEnabled && clickAudio) clickAudio();
  };

  // Reset fallback and error states when changing tracks or reciters
  useEffect(() => {
    setAudioTier(0);
    setAudioError(null);
  }, [currentTrackIdx, reciter]);

  // Initialize and handle source change
  useEffect(() => {
    const audioUrl = getAudioUrl(tracks[currentTrackIdx].number, audioTier);
    const audio = new Audio(audioUrl);
    audioRef.current = audio;

    // Load handlers
    const onTimeUpdate = () => setCurrentTime(audio.currentTime);
    const onDurationChange = () => setDuration(audio.duration || 0);
    const onEnded = () => handleNextTrack();
    const onError = () => {
      if (audioTier < 2) {
        console.warn(`Audio source tier ${audioTier} failed. Attempting next tier...`);
        setAudioTier(prev => prev + 1);
      } else {
        console.error("Audio playback error: All primary and fallback sources failed.");
        setAudioError("آڈیو چلانے میں دشواری پیش آئی۔ براہ کرم اپنا انٹرنیٹ کنکشن چیک کریں یا دوسرا قاری منتخب کریں۔");
        setIsPlaying(false);
      }
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('durationchange', onDurationChange);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('error', onError);

    // Apply defaults
    audio.volume = isMuted ? 0 : volume;
    audio.playbackRate = playbackRate;

    if (isPlaying) {
      audio.play().catch((err) => {
        console.warn("Initial play catch:", err);
        // If play failed, try next fallback tier
        if (audioTier < 2) {
          setAudioTier(prev => prev + 1);
        } else {
          setIsPlaying(false);
        }
      });
    }

    return () => {
      audio.pause();
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('durationchange', onDurationChange);
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('error', onError);
      audioRef.current = null;
    };
  }, [currentTrackIdx, reciter, audioTier]);

  // Handle play/pause toggle
  const togglePlay = () => {
    playClick();
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      setAudioError(null);
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.error("Audio playback play attempt failed:", err);
        if (audioTier < 2) {
          setAudioTier(prev => prev + 1);
        } else {
          setAudioError("آڈیو پلے بیک شروع کرنے میں ناکامی۔");
          setIsPlaying(false);
        }
      });
    }
  };

  // Skip tracks
  const handleNextTrack = () => {
    playClick();
    setCurrentTrackIdx(prev => (prev + 1) % tracks.length);
  };

  const handlePrevTrack = () => {
    playClick();
    setCurrentTrackIdx(prev => (prev - 1 + tracks.length) % tracks.length);
  };

  // Change volume
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : val;
    }
  };

  // Handle speed change
  const cycleSpeed = () => {
    playClick();
    let nextRate = 1;
    if (playbackRate === 1) nextRate = 1.25;
    else if (playbackRate === 1.25) nextRate = 1.5;
    else if (playbackRate === 1.5) nextRate = 0.85;
    else nextRate = 1;

    setPlaybackRate(nextRate);
    if (audioRef.current) {
      audioRef.current.playbackRate = nextRate;
    }
  };

  // Mute toggle
  const toggleMute = () => {
    playClick();
    const nextMute = !isMuted;
    setIsMuted(nextMute);
    if (audioRef.current) {
      audioRef.current.volume = nextMute ? 0 : volume;
    }
  };

  // Seek timeline
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    if (audioRef.current) {
      audioRef.current.currentTime = val;
      setCurrentTime(val);
    }
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  };

  const currentTrack = tracks[currentTrackIdx];

  return (
    <div className="fixed bottom-20 left-4 z-50 font-urdu" dir="rtl">
      <AnimatePresence>
        {!isPlayerExpanded ? (
          /* COLLAPSED FLOATING DISK BUTTON */
          <motion.button
            layoutId="quran-player-container"
            onClick={() => { playClick(); setIsPlayerExpanded(true); }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2.5 px-4 py-3 bg-gradient-to-r from-emerald-800 to-emerald-950 text-white rounded-full shadow-lg border border-emerald-500/10 cursor-pointer"
          >
            <div className={`h-6 w-6 rounded-full bg-emerald-500/20 flex items-center justify-center text-amber-400 ${isPlaying ? 'animate-spin' : ''}`}>
              <Headphones size={13} />
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold block text-emerald-300 leading-none">تلاوتِ قرآن مجید</span>
              <span className="text-[11px] font-black font-urdu text-white leading-tight">{isPlaying ? `جاری: ${currentTrack.nameUr}` : "سننے کے لیے کلک کریں"}</span>
            </div>
          </motion.button>
        ) : (
          /* FULL MINI RECITATION CONTROLLER CARD */
          <motion.div
            layoutId="quran-player-container"
            className="w-[320px] rounded-3xl bg-neutral-900 border border-neutral-800 text-neutral-100 p-4 shadow-2xl relative flex flex-col gap-3 overflow-hidden text-right"
          >
            {/* Ambient Background Glow */}
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-emerald-600/10 rounded-full blur-2xl pointer-events-none" />
            <div className="absolute -bottom-10 -right-10 w-24 h-24 bg-amber-500/10 rounded-full blur-2xl pointer-events-none" />

            {/* Header controls */}
            <div className="flex items-center justify-between border-b border-neutral-800 pb-2 z-10">
              <div className="flex items-center gap-1.5">
                <div className="h-6 w-6 bg-emerald-500/10 rounded-lg flex items-center justify-center text-emerald-400">
                  <Headphones size={12} />
                </div>
                <span className="text-[11px] font-black text-emerald-400">تلاوتِ قرآنِ پاک (Recitation)</span>
              </div>
              <button
                onClick={() => { playClick(); setIsPlayerExpanded(false); }}
                className="p-1 rounded-lg bg-neutral-800 hover:bg-neutral-750 text-neutral-400 transition cursor-pointer"
              >
                <Minimize2 size={12} />
              </button>
            </div>

            {/* Reciter Toggle */}
            <div className="flex bg-neutral-950/80 p-1 rounded-xl gap-1 z-10 text-[9.5px]">
              <button
                onClick={() => { playClick(); setReciter('al_afasy'); }}
                className={`flex-1 py-1 rounded-lg font-bold text-center transition cursor-pointer ${reciter === 'al_afasy' ? 'bg-emerald-600 text-white font-black' : 'text-neutral-400 hover:text-white'}`}
              >
                مشارى العفاسي
              </button>
              <button
                onClick={() => { playClick(); setReciter('as_sudais'); }}
                className={`flex-1 py-1 rounded-lg font-bold text-center transition cursor-pointer ${reciter === 'as_sudais' ? 'bg-emerald-600 text-white font-black' : 'text-neutral-400 hover:text-white'}`}
              >
                عبد الرحمن السديس
              </button>
            </div>

            {/* Track Info Display */}
            <div className="space-y-1 text-center py-2 bg-neutral-950/20 rounded-2xl border border-neutral-800/30">
              <h4 className="text-sm font-black text-amber-400 font-urdu">{currentTrack.nameUr}</h4>
              <p className="text-[10px] text-neutral-400 font-serif">{currentTrack.englishName} ({currentTrack.type === 'Meccan' ? 'مکی' : 'مدنی'})</p>
            </div>

            {audioError && (
              <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-[10px] text-center font-bold font-urdu leading-normal">
                {audioError}
              </div>
            )}

            {/* Progress Timeline Slider */}
            <div className="space-y-1">
              <input
                type="range"
                min={0}
                max={duration || 100}
                value={currentTime}
                onChange={handleSeek}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[9px] font-mono text-neutral-400">
                <span>{formatTime(currentTime)}</span>
                <span>{formatTime(duration)}</span>
              </div>
            </div>

            {/* Audio Control Keys */}
            <div className="flex items-center justify-between gap-2 px-1">
              {/* Playback speed trigger */}
              <button
                onClick={cycleSpeed}
                className="px-2 py-1 rounded bg-neutral-800 hover:bg-neutral-750 text-neutral-300 hover:text-white text-[9.5px] font-bold font-mono transition cursor-pointer"
                title="رفتار تبدیل کریں"
              >
                {playbackRate}x
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrevTrack}
                  className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-750 text-neutral-300 transition cursor-pointer"
                >
                  <SkipBack size={13} />
                </button>

                <button
                  onClick={togglePlay}
                  className="h-9 w-9 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center shadow-md transition cursor-pointer"
                >
                  {isPlaying ? <Pause size={15} fill="currentColor" /> : <Play size={15} fill="currentColor" />}
                </button>

                <button
                  onClick={handleNextTrack}
                  className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-750 text-neutral-300 transition cursor-pointer"
                >
                  <SkipForward size={13} />
                </button>
              </div>

              {/* Mute button */}
              <button
                onClick={toggleMute}
                className={`p-1.5 rounded bg-neutral-800 hover:bg-neutral-750 transition cursor-pointer ${isMuted ? 'text-rose-500' : 'text-neutral-300'}`}
              >
                {isMuted ? <VolumeX size={13} /> : <Volume2 size={13} />}
              </button>
            </div>

            {/* Vol Slider Panel */}
            <div className="flex items-center gap-2 px-1">
              <span className="text-[9px] text-neutral-500 shrink-0">آواز:</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={handleVolumeChange}
                className="w-full h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
            </div>

            {/* Search Surah input */}
            <div className="relative z-10">
              <input
                type="text"
                placeholder="سورت تلاش کریں... (مثلا: فاتحه، 36)"
                value={surahSearchQuery}
                onChange={(e) => setSurahSearchQuery(e.target.value)}
                className="w-full text-[10px] px-2.5 py-1.5 rounded-xl border border-neutral-800 bg-neutral-950 text-neutral-200 font-urdu text-right focus:outline-none focus:ring-1 focus:ring-emerald-500 shadow-inner"
              />
              {surahSearchQuery && (
                <button
                  onClick={() => setSurahSearchQuery("")}
                  className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[9px] text-neutral-400 hover:text-neutral-200 transition"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Direct track list */}
            <div className="max-h-[110px] overflow-y-auto bg-neutral-950/50 p-2 rounded-2xl border border-neutral-800/40 text-right space-y-1.5 scrollbar-hide text-[10.5px]">
              {tracks
                .map((track, idx) => ({ track, idx }))
                .filter(({ track }) => {
                  if (!surahSearchQuery) return true;
                  const query = surahSearchQuery.toLowerCase();
                  return (
                    track.nameUr.toLowerCase().includes(query) ||
                    track.name.toLowerCase().includes(query) ||
                    track.englishName.toLowerCase().includes(query) ||
                    track.number.toString().includes(query)
                  );
                })
                .map(({ track, idx }) => {
                  const isActive = idx === currentTrackIdx;
                  return (
                    <button
                      key={track.number}
                      onClick={() => { playClick(); setCurrentTrackIdx(idx); }}
                      className={`w-full flex justify-between items-center px-2 py-1.5 rounded-xl transition cursor-pointer ${isActive ? 'bg-emerald-600/10 border border-emerald-500/20 text-emerald-400 font-bold' : 'hover:bg-neutral-850 text-neutral-400 hover:text-white'}`}
                    >
                      <span className="font-urdu">{track.nameUr}</span>
                      <span className="text-[9px] font-mono text-neutral-500">{track.number}. {track.name}</span>
                    </button>
                  );
                })}
            </div>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
