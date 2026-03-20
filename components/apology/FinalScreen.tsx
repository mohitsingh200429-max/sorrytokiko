'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { fadeUp, fadeIn } from '@/lib/animationVariants';

const postMessages = [
  "I’ll make it right. I promise.",
  "Because you mean everything to me.",
  "You are the most beautiful person I know, inside and out.",
  "Your smile is my favorite thing in the entire world.",
  "I appreciate your patience, your kindness, and your beautiful heart.",
  "I love you.",
  "I dedicate this to you..."
];

export default function FinalScreen() {
  const [phase, setPhase] = useState(0);

  const handleNextPhase = () => {
    if (phase > 0 && phase <= postMessages.length) {
      setPhase(p => p + 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowRight') {
        handleNextPhase();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [phase]);

  return (
    <div 
      onClick={handleNextPhase}
      className={`relative z-10 flex h-full w-full flex-col items-center justify-center px-6 text-center ${phase > 0 && phase <= postMessages.length ? 'cursor-pointer' : ''}`}
    >
      <AnimatePresence mode="wait">
        {phase === 0 && (
          <motion.div
            key="question"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col items-center gap-10"
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif tracking-wide text-[#f5f5f5]">
              Will you forgive me?
            </h1>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setPhase(1);
              }}
              className="group relative overflow-hidden rounded-full bg-white/5 px-8 py-4 text-lg tracking-widest text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:shadow-[0_0_20px_rgba(255,107,129,0.2)] border border-white/10"
            >
              <span className="relative z-10 flex items-center gap-2">
                Yes Please? <span className="text-[#ff6b81] transition-transform group-hover:scale-110"></span>
              </span>
            </button>
          </motion.div>
        )}

        {phase > 0 && phase <= postMessages.length && (
          <motion.div
            key={`msg-${phase}`}
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="flex flex-col items-center gap-6"
          >
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-serif tracking-wide text-[#f5f5f5] text-balance leading-relaxed">
              {postMessages[phase - 1]}
            </h1>
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-sm tracking-widest uppercase animate-pulse pointer-events-none">
              Tap to continue
            </div>
          </motion.div>
        )}

        {phase > postMessages.length && (
          <motion.div
            key="song"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center gap-8 w-full max-w-md"
          >
            <h1 className="text-2xl md:text-4xl font-serif tracking-wide text-[#f5f5f5] text-balance">
              For You 🎶
            </h1>
            <div className="w-full rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(255,107,129,0.15)] border border-white/10 bg-black/20 backdrop-blur-md p-2">
              <iframe 
                style={{ borderRadius: '12px' }} 
                src="https://open.spotify.com/embed/track/3AJwUDP919kvQ9QcozQPxg?utm_source=generator&theme=0" 
                width="100%" 
                height="352" 
                frameBorder="0" 
                allowFullScreen={false} 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
              ></iframe>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
