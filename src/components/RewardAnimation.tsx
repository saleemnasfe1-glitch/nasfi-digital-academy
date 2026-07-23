import React, { useEffect, useState } from "react";
import { useApp } from "../context/AppContext";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Trophy, Award, Check } from "lucide-react";
import { PlayVictoryFanfare, PlaySparkleSound } from "../data/gameQuestions";

interface ConfettiPiece {
  id: number;
  left?: string;
  right?: string;
  top?: string;
  bottom?: string;
  color: string;
  shape: "square" | "circle" | "triangle" | "ribbon" | "star";
  size: string;
  delay: string;
  duration: string;
  swayDuration: string;
  rotation: string;
  type: "fall" | "cannon-left" | "cannon-right" | "burst";
}

export const RewardAnimation: React.FC = () => {
  const { activeReward, clearReward, soundEnabled } = useApp();
  const [particles, setParticles] = useState<Array<{ id: number; x: number; y: number; size: number; delay: number }>>([]);
  const [confetti, setConfetti] = useState<ConfettiPiece[]>([]);

  // Synthesize a beautiful coin-chime audio sound using Web Audio API
  const playCoinChime = () => {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;
      const ctx = new AudioContextClass();
      const now = ctx.currentTime;
      
      // Chime note 1: G5
      const osc1 = ctx.createOscillator();
      const gain1 = ctx.createGain();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(783.99, now);
      gain1.gain.setValueAtTime(0, now);
      gain1.gain.linearRampToValueAtTime(0.12, now + 0.02);
      gain1.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc1.connect(gain1);
      gain1.connect(ctx.destination);
      osc1.start(now);
      osc1.stop(now + 0.45);

      // Chime note 2: C6 (forms a beautiful perfect fourth/fifth interval shortly after)
      const osc2 = ctx.createOscillator();
      const gain2 = ctx.createGain();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(1046.50, now + 0.08);
      gain2.gain.setValueAtTime(0, now + 0.08);
      gain2.gain.linearRampToValueAtTime(0.15, now + 0.1);
      gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
      osc2.connect(gain2);
      gain2.connect(ctx.destination);
      osc2.start(now + 0.08);
      osc2.stop(now + 0.65);
    } catch (err) {
      // Fallback
      PlaySparkleSound();
    }
  };

  // Trigger sound effect and generate celebratory animations on reward mount
  useEffect(() => {
    if (activeReward) {
      if (activeReward.type === "level") {
        if (soundEnabled) {
          PlayVictoryFanfare();
        }

        // Determine specific visual color palette depending on game category mentioned in title or description
        const titleStr = activeReward.title || "";
        const descStr = activeReward.description || "";
        let themeColors: string[] = [];

        if (titleStr.includes("قرآن") || descStr.includes("قرآن")) {
          // Quran Academy: Majestic Emerald & Gold
          themeColors = ["#10b981", "#059669", "#34d399", "#a7f3d0", "#fbbf24", "#f59e0b", "#fef08a"];
        } else if (titleStr.includes("تجوید") || descStr.includes("تجوید")) {
          // Tajweed: Sapphire, Turquoise & Indigo
          themeColors = ["#3b82f6", "#2563eb", "#60a5fa", "#06b6d4", "#22d3ee", "#818cf8", "#c7d2fe"];
        } else if (titleStr.includes("گرامر") || descStr.includes("گرامر")) {
          // Arabic Grammar: Amber, Coral & Bronze
          themeColors = ["#f59e0b", "#d97706", "#f97316", "#ea580c", "#fca5a5", "#ffedd5", "#fef3c7"];
        } else if (titleStr.includes("نحو") || descStr.includes("نحو")) {
          // Nahw: Deep Violet & Royal Gold
          themeColors = ["#8b5cf6", "#7c3aed", "#a78bfa", "#c084fc", "#f59e0b", "#fbbf24", "#fef08a"];
        } else if (titleStr.includes("صرف") || descStr.includes("صرف")) {
          // Sarf: Velvet Rose & Sunset Crimson
          themeColors = ["#ec4899", "#db2777", "#f43f5e", "#e11d48", "#f472b6", "#fda4af", "#ffe4e6"];
        } else {
          // Multi-color rainbow celebrate
          themeColors = [
            "#f59e0b", "#fbbf24", "#fef08a", // Gold & Amber
            "#10b981", "#34d399", "#a7f3d0", // Emerald & Mint
            "#3b82f6", "#60a5fa", "#bfdbfe", // Sapphire & Blue
            "#f43f5e", "#fb7185", "#fecdd3", // Ruby & Rose
            "#8b5cf6", "#a78bfa", "#ddd6fe", // Violet & Lavender
            "#f97316", "#fb923c", "#ffedd5"  // Orange & Coral
          ];
        }

        const shapes: Array<"square" | "circle" | "triangle" | "ribbon" | "star"> = [
          "square", "circle", "triangle", "ribbon", "star"
        ];

        const pieces: ConfettiPiece[] = [];

        // 1. Regular falling rain (75 pieces)
        for (let i = 0; i < 75; i++) {
          pieces.push({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `-20px`,
            color: themeColors[Math.floor(Math.random() * themeColors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            size: `${Math.random() * 12 + 6}px`,
            delay: `${Math.random() * 3.5}s`,
            duration: `${Math.random() * 3 + 2.5}s`,
            swayDuration: `${Math.random() * 1.5 + 1}s`,
            rotation: `${Math.random() * 360}deg`,
            type: "fall"
          });
        }

        // 2. Left Cannon Blast (35 pieces exploding upwards and to the right)
        for (let i = 0; i < 35; i++) {
          pieces.push({
            id: 100 + i,
            left: `0px`,
            bottom: `0px`,
            color: themeColors[Math.floor(Math.random() * themeColors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            size: `${Math.random() * 14 + 8}px`,
            delay: `${Math.random() * 0.3}s`,
            duration: `${Math.random() * 1.6 + 1.2}s`,
            swayDuration: `${Math.random() * 0.8 + 0.4}s`,
            rotation: `${Math.random() * 360}deg`,
            type: "cannon-left"
          });
        }

        // 3. Right Cannon Blast (35 pieces exploding upwards and to the left)
        for (let i = 0; i < 35; i++) {
          pieces.push({
            id: 200 + i,
            right: `0px`,
            bottom: `0px`,
            color: themeColors[Math.floor(Math.random() * themeColors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            size: `${Math.random() * 14 + 8}px`,
            delay: `${Math.random() * 0.3}s`,
            duration: `${Math.random() * 1.6 + 1.2}s`,
            swayDuration: `${Math.random() * 0.8 + 0.4}s`,
            rotation: `${Math.random() * 360}deg`,
            type: "cannon-right"
          });
        }

        // 4. Epic Center Burst Explosion! (35 pieces shooting out radially from middle)
        for (let i = 0; i < 35; i++) {
          pieces.push({
            id: 300 + i,
            left: `50%`,
            top: `50%`,
            color: themeColors[Math.floor(Math.random() * themeColors.length)],
            shape: shapes[Math.floor(Math.random() * shapes.length)],
            size: `${Math.random() * 12 + 6}px`,
            delay: `${Math.random() * 0.2}s`,
            duration: `${Math.random() * 1.2 + 0.8}s`,
            swayDuration: `${Math.random() * 0.6 + 0.3}s`,
            rotation: `${Math.random() * 360}deg`,
            type: "burst"
          });
        }

        setConfetti(pieces);
        setParticles([]);
      } else {
        // Token gained: gentler golden core modal sparkles
        playCoinChime();
        setConfetti([]);

        const newParticles = Array.from({ length: 28 }).map((_, i) => ({
          id: i,
          x: Math.random() * 380 - 190, // spread horizontally
          y: Math.random() * -220 - 60, // shoot upwards
          size: Math.random() * 9 + 4,
          delay: Math.random() * 0.25,
        }));
        setParticles(newParticles);
      }
    } else {
      setParticles([]);
      setConfetti([]);
    }
  }, [activeReward, soundEnabled]);

  if (!activeReward) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 overflow-y-auto">
        {/* Visual celebration CSS keyframe injection */}
        <style dangerouslySetInnerHTML={{ __html: `
          @keyframes confettiFall {
            0% {
              transform: translateY(-5vh) rotate(0deg);
              opacity: 1;
            }
            85% {
              opacity: 1;
            }
            100% {
              transform: translateY(105vh) rotate(720deg);
              opacity: 0;
            }
          }

          @keyframes confettiSway {
            0%, 100% {
              transform: translateX(-15px);
            }
            50% {
              transform: translateX(15px);
            }
          }

          @keyframes cannonLeftExplode {
            0% {
              transform: translate(0, 0) scale(0) rotate(0deg);
              opacity: 0;
            }
            15% {
              opacity: 1;
              transform: translate(25vw, -45vh) scale(1.3) rotate(180deg);
            }
            100% {
              transform: translate(50vw, 15vh) scale(0.5) rotate(540deg);
              opacity: 0;
            }
          }

          @keyframes cannonRightExplode {
            0% {
              transform: translate(0, 0) scale(0) rotate(0deg);
              opacity: 0;
            }
            15% {
              opacity: 1;
              transform: translate(-25vw, -45vh) scale(1.3) rotate(-180deg);
            }
            100% {
              transform: translate(-50vw, 15vh) scale(0.5) rotate(-540deg);
              opacity: 0;
            }
          }

          @keyframes burstExplode {
            0% {
              transform: translate(-50%, -50%) scale(0) rotate(0deg);
              opacity: 0;
            }
            15% {
              opacity: 1;
              transform: translate(calc(-50% + var(--x, 0px)), calc(-50% + var(--y, 0px))) scale(1.4) rotate(180deg);
            }
            100% {
              transform: translate(calc(-50% + var(--x, 0px) * 1.5), calc(-50% + var(--y, 0px) * 1.5 + 100px)) scale(0.3) rotate(360deg);
              opacity: 0;
            }
          }

          @keyframes floatIcon {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-10px) rotate(3deg);
            }
          }

          @keyframes ringGlow {
            0%, 100% {
              transform: scale(1);
              opacity: 0.25;
            }
            50% {
              transform: scale(1.15);
              opacity: 0.55;
            }
          }
        `}} />

        {/* Backdrop overlay */}
        <motion.div
          id="reward-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={clearReward}
          className="fixed inset-0 bg-neutral-950/85 backdrop-blur-md cursor-pointer"
        />

        {/* Confetti Elements for Level Completion */}
        {activeReward.type === "level" && (
          <div className="fixed inset-0 pointer-events-none overflow-hidden z-[95]">
            {confetti.map((c) => {
              // Prepare animation style based on the confetti source type
              let animStyle: React.CSSProperties = {};
              if (c.type === "fall") {
                animStyle = {
                  animation: `confettiFall ${c.duration} linear ${c.delay} infinite both, confettiSway ${c.swayDuration} ease-in-out infinite alternate`,
                };
              } else if (c.type === "cannon-left") {
                animStyle = {
                  animation: `cannonLeftExplode ${c.duration} cubic-bezier(0.1, 0.8, 0.3, 1) ${c.delay} both`,
                };
              } else if (c.type === "cannon-right") {
                animStyle = {
                  animation: `cannonRightExplode ${c.duration} cubic-bezier(0.1, 0.8, 0.3, 1) ${c.delay} both`,
                };
              } else if (c.type === "burst") {
                const angle = Math.random() * Math.PI * 2;
                const distance = Math.random() * 200 + 100; // 100px to 300px
                const x = Math.cos(angle) * distance;
                const y = Math.sin(angle) * distance;
                animStyle = {
                  animation: `burstExplode ${c.duration} cubic-bezier(0.1, 0.8, 0.3, 1) ${c.delay} both`,
                  "--x": `${x}px`,
                  "--y": `${y}px`,
                } as React.CSSProperties;
              }

              return (
                <div
                  key={c.id}
                  className="absolute"
                  style={{
                    left: c.left,
                    right: c.right,
                    top: c.top,
                    bottom: c.bottom,
                    width: c.size,
                    height: c.size,
                    transform: `rotate(${c.rotation})`,
                    zIndex: 96,
                    ...animStyle,
                  }}
                >
                  {c.shape === "square" && (
                    <div className="w-full h-full rounded-sm" style={{ backgroundColor: c.color }} />
                  )}
                  {c.shape === "circle" && (
                    <div className="w-full h-full rounded-full" style={{ backgroundColor: c.color }} />
                  )}
                  {c.shape === "triangle" && (
                    <div
                      className="w-0 h-0 border-l-transparent border-r-transparent"
                      style={{
                        borderLeftWidth: `calc(${c.size} / 2)`,
                        borderRightWidth: `calc(${c.size} / 2)`,
                        borderBottomWidth: c.size,
                        borderBottomColor: c.color,
                      }}
                    />
                  )}
                  {c.shape === "ribbon" && (
                    <div
                      className="w-1/2 h-full"
                      style={{
                        backgroundColor: c.color,
                        borderRadius: "4px 12px 4px 12px",
                      }}
                    />
                  )}
                  {c.shape === "star" && (
                    <svg viewBox="0 0 24 24" className="w-full h-full" style={{ fill: c.color }}>
                      <path d="M12 .587l3.668 7.431 8.2 1.192-5.934 5.786 1.4 8.168L12 18.896l-7.334 3.857 1.4-8.168L.132 9.21l8.2-1.192z" />
                    </svg>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* Modal content container */}
        <motion.div
          id="reward-modal-card"
          initial={{ scale: 0.85, opacity: 0, y: 40 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-md overflow-hidden rounded-[2.5rem] bg-neutral-900 border border-amber-500/30 p-8 text-center shadow-[0_0_60px_rgba(245,158,11,0.25)] font-urdu z-[101]"
        >
          {/* Top Radial Golden Glow Backdrop */}
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-80 h-80 bg-radial from-amber-500/20 to-transparent pointer-events-none rounded-full blur-3xl" />

          {/* Sparkles / Particles for Token gained */}
          {activeReward.type !== "level" && (
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {particles.map((p) => (
                <motion.div
                  key={p.id}
                  initial={{ x: 0, y: 0, opacity: 1, scale: 0 }}
                  animate={{
                    x: p.x,
                    y: p.y,
                    opacity: [1, 1, 0],
                    scale: [0, 1.2, 0.5],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 1.8,
                    delay: p.delay,
                    ease: "easeOut",
                  }}
                  className="absolute left-1/2 top-1/2"
                  style={{
                    width: p.size,
                    height: p.size,
                    borderRadius: "50%",
                    background: p.id % 2 === 0 ? "#fbbf24" : "#f59e0b",
                    boxShadow: "0 0 8px #f59e0b",
                  }}
                />
              ))}
            </div>
          )}

          {/* Premium Custom SVG Token Icon with floating and spinning animations */}
          <div className="relative flex justify-center mb-6">
            <motion.div
              animate={{
                y: [0, -10, 0],
                rotateY: [0, 180, 360],
              }}
              transition={{
                y: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
                rotateY: {
                  duration: 6,
                  repeat: Infinity,
                  ease: "linear",
                },
              }}
              className="relative cursor-pointer"
              onClick={playCoinChime}
            >
              {activeReward.type === "level" ? (
                /* Level Completed Trophy SVG */
                <svg viewBox="0 0 100 100" className="w-28 h-28 filter drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]">
                  <defs>
                    <linearGradient id="trophyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="60%" stopColor="#d97706" />
                      <stop offset="100%" stopColor="#78350f" />
                    </linearGradient>
                    <radialGradient id="aurora" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#fef08a" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#fef08a" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="50" cy="50" r="45" fill="url(#aurora)" />
                  {/* Trophy Shape */}
                  <path d="M30 25 h40 v15 c0 12-8 22-20 22 s-20-10-20-22 Z" fill="url(#trophyGrad)" stroke="#78350f" strokeWidth="1.5" />
                  <path d="M30 30 C20 30 18 42 28 42" fill="none" stroke="url(#trophyGrad)" strokeWidth="4" strokeLinecap="round" />
                  <path d="M70 30 C80 30 82 42 72 42" fill="none" stroke="url(#trophyGrad)" strokeWidth="4" strokeLinecap="round" />
                  {/* Stand */}
                  <path d="M47 62 h6 v15 h-6 Z" fill="#d97706" stroke="#78350f" strokeWidth="1.5" />
                  <path d="M35 77 h30 v6 h-30 Z" fill="#78350f" rx="2" />
                  {/* Embossed Star */}
                  <path d="M50 32 L52 38 L58 38 L53 42 L55 48 L50 44 L45 48 L47 42 L42 38 L48 38 Z" fill="#ffffff" />
                </svg>
              ) : (
                /* Gold Islamic Coin Token SVG */
                <svg viewBox="0 0 100 100" className="w-28 h-28 filter drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]">
                  <defs>
                    <radialGradient id="coinGrad" cx="50%" cy="50%" r="50%" fx="30%" fy="30%">
                      <stop offset="0%" stopColor="#fef08a" />
                      <stop offset="45%" stopColor="#fbbf24" />
                      <stop offset="85%" stopColor="#d97706" />
                      <stop offset="100%" stopColor="#78350f" />
                    </radialGradient>
                  </defs>
                  {/* Outer glow aura */}
                  <circle cx="50" cy="50" r="48" fill="none" stroke="#fbbf24" strokeWidth="2" strokeOpacity="0.4" className="animate-pulse" />
                  {/* Main coin face */}
                  <circle cx="50" cy="50" r="42" fill="url(#coinGrad)" stroke="#78350f" strokeWidth="2.5" />
                  {/* Inner decorative dotted rim */}
                  <circle cx="50" cy="50" r="34" fill="none" stroke="#fef08a" strokeWidth="1.5" strokeDasharray="3,3" />
                  {/* Center Star & Islamic Motif */}
                  <path d="M50 18 L53 28 L63 25 L58 34 L68 36 L59 42 L66 50 L56 50 L59 60 L50 53 L41 60 L44 50 L34 50 L41 42 L32 36 L42 34 L37 25 L47 28 Z" fill="#78350f" fillOpacity="0.15" />
                  {/* Glowing core sparkle */}
                  <g transform="translate(50, 50) scale(0.85)">
                    {/* Arabic Caligraphy Style Sparkle or Star */}
                    <path d="M0 -22 L5 -6 L21 -6 L8 4 L13 19 L0 10 L-13 19 L-8 4 L-21 -6 L-5 -6 Z" fill="#ffffff" filter="drop-shadow(0 2px 5px rgba(120,53,15,0.4))" />
                    <circle cx="0" cy="0" r="3" fill="#fbbf24" />
                  </g>
                </svg>
              )}
            </motion.div>

            {/* Glowing sparkle badge on top of icon */}
            <div className="absolute -top-1 -right-1 bg-amber-500 text-neutral-950 p-2 rounded-full shadow-lg border border-yellow-300 animate-bounce">
              <Sparkles size={16} />
            </div>
          </div>

          {/* Reward Header */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-2 mb-4"
          >
            <span className="text-xs uppercase tracking-widest text-amber-500 font-bold flex items-center justify-center gap-1.5">
              <Trophy size={14} /> {activeReward.type === "level" ? "لیول کامیابی" : "انعام حاصل ہوا"}
            </span>
            <h2 className="text-2xl md:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-200 via-amber-400 to-yellow-100 font-urdu leading-normal">
              {activeReward.title}
            </h2>
          </motion.div>

          {/* Reward Description */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-neutral-300 text-sm md:text-base font-urdu leading-relaxed max-w-sm mx-auto mb-6"
          >
            {activeReward.description}
          </motion.p>

          {/* Value Display Badge */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", delay: 0.3 }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 font-bold text-lg mb-8"
          >
            <svg viewBox="0 0 100 100" className="w-6 h-6">
              <circle cx="50" cy="50" r="42" fill="#fbbf24" stroke="#78350f" strokeWidth="3" />
              <path d="M50 20 L53 32 L65 32 L55 40 L59 52 L50 44 L41 52 L45 40 L35 32 L47 32 Z" fill="#78350f" />
            </svg>
            <span className="font-mono">+{activeReward.amount}</span>
            <span className="text-sm font-urdu">سکے (Tokens)</span>
          </motion.div>

          {/* Action Button */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <button
              id="claim-reward-btn"
              onClick={clearReward}
              className="relative w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-neutral-950 font-extrabold text-base transition-all duration-200 shadow-lg shadow-amber-500/20 active:scale-95 cursor-pointer font-urdu flex items-center justify-center gap-2 border border-yellow-300/30"
            >
              <Check size={18} strokeWidth={3} />
              <span>بہت خوب! شکر گزار ہوں</span>
            </button>
          </motion.div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
