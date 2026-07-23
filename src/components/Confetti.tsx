import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface Particle {
  id: number;
  x: number; // horizontal starting percentage (0 - 100)
  y: number; // vertical starting position
  size: number;
  color: string;
  delay: number;
  duration: number;
  shape: 'circle' | 'square' | 'triangle';
  angle: number;
}

const COLORS = [
  '#f59e0b', // Amber
  '#10b981', // Emerald
  '#3b82f6', // Blue
  '#ef4444', // Red
  '#8b5cf6', // Violet
  '#ec4899', // Pink
  '#14b8a6', // Teal
];

const SHAPES: ('circle' | 'square' | 'triangle')[] = ['circle', 'square', 'triangle'];

export const Confetti: React.FC = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate 120 confetti particles with randomized attributes
    const generated: Particle[] = Array.from({ length: 120 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: -20 - Math.random() * 50, // start above the screen
      size: Math.random() * 8 + 6, // 6px to 14px
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      delay: Math.random() * 1.5, // staggered starts
      duration: Math.random() * 2.5 + 2, // 2s to 4.5s fall time
      shape: SHAPES[Math.floor(Math.random() * SHAPES.length)],
      angle: Math.random() * 360,
    }));
    setParticles(generated);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-40">
      {particles.map((p) => {
        const renderShape = () => {
          switch (p.shape) {
            case 'circle':
              return (
                <div
                  className="rounded-full h-full w-full"
                  style={{ backgroundColor: p.color }}
                />
              );
            case 'triangle':
              return (
                <div
                  className="h-0 w-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px]"
                  style={{ borderBottomColor: p.color }}
                />
              );
            default:
              return (
                <div
                  className="h-full w-full rotate-45"
                  style={{ backgroundColor: p.color }}
                />
              );
          }
        };

        return (
          <motion.div
            key={p.id}
            initial={{
              x: `${p.x}vw`,
              y: `${p.y}vh`,
              opacity: 1,
              rotate: p.angle,
            }}
            animate={{
              y: '110vh',
              rotate: p.angle + 360 * (Math.random() > 0.5 ? 2 : -2),
              x: `${p.x + (Math.random() * 15 - 7.5)}vw`, // slight drift
              opacity: [1, 1, 0.8, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              ease: 'linear',
              repeat: 0,
            }}
            className="absolute"
            style={{
              width: p.size,
              height: p.size,
            }}
          >
            {renderShape()}
          </motion.div>
        );
      })}
    </div>
  );
};
