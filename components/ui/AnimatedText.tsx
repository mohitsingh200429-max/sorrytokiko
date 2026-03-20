'use client';

import { motion } from 'motion/react';
import { fadeUp } from '@/lib/animationVariants';

export default function AnimatedText({ text }: { text: string }) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="text-3xl md:text-5xl lg:text-6xl font-serif tracking-wide leading-relaxed max-w-3xl text-center text-[#f5f5f5]"
    >
      {text}
    </motion.div>
  );
}
