import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface FloatingEmoji {
  id: string;
  emoji: string;
  x: number; // percentage width
  size: number; // font px size
  duration: number; // flight time
  delay: number; // stagger time
  rotation: number; // initial rotate
}

const BURST_EMOJIS = ['🎈', '🎉', '🎂', '🥳', '🍌', '🐒', '✨', '🔥'];

export function EmojiRain() {
  const [emojis, setEmojis] = useState<FloatingEmoji[]>([]);
  const activeCountRef = useRef(0);

  // Function to spawn one random floating emoji
  const spawnEmoji = () => {
    // Keep it extremely lightweight (maximum of 6 emojis active at any context)
    if (activeCountRef.current >= 6) return;

    const randomEmoji = BURST_EMOJIS[Math.floor(Math.random() * BURST_EMOJIS.length)];
    const uniqueId = `${Date.now()}-${Math.random()}`;
    const newEmoji: FloatingEmoji = {
      id: uniqueId,
      emoji: randomEmoji,
      x: Math.random() * 90 + 5, // 5% to 95%
      size: Math.random() * 20 + 16, // 16px to 36px
      duration: Math.random() * 5 + 5, // 5s to 10s
      delay: Math.random() * 0.3,
      rotation: Math.random() * 360 - 180,
    };
    
    setEmojis((prev) => [...prev, newEmoji]);
    activeCountRef.current += 1;
  };

  useEffect(() => {
    const timeouts: NodeJS.Timeout[] = [];
    
    // Spawn only 3 initial emojis staggered slowly
    for (let i = 0; i < 3; i++) {
      const t = setTimeout(spawnEmoji, i * 1500);
      timeouts.push(t);
    }

    // Periodically spawn new emojis very slowly (every 3200ms)
    const interval = setInterval(() => {
      spawnEmoji();
    }, 3200);

    return () => {
      clearInterval(interval);
      timeouts.forEach((t) => clearTimeout(t));
    };
  }, []); // Run exactly once on mount, no feedback loop!

  // Handle removing completed emojis from state
  const handleAnimationComplete = (id: string) => {
    setEmojis((prev) => prev.filter((e) => e.id !== id));
    activeCountRef.current = Math.max(0, activeCountRef.current - 1);
  };

  return (
    <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-10">
      <AnimatePresence>
        {emojis.map((e) => {
          return (
            <motion.div
              key={e.id}
              initial={{ y: '110vh', x: `${e.x}vw`, opacity: 0, scale: 0.3, rotate: e.rotation }}
              animate={{
                y: '-20vh',
                opacity: [0, 1, 1, 0],
                rotate: e.rotation + 180,
                scale: 1,
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: e.duration,
                delay: e.delay,
                ease: 'easeInOut',
              }}
              onAnimationComplete={() => handleAnimationComplete(e.id)}
              style={{
                position: 'absolute',
                fontSize: e.size,
                willChange: 'transform, opacity',
              }}
            >
              {e.emoji}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
