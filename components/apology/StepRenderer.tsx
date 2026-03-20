'use client';

import { AnimatePresence } from 'motion/react';
import AnimatedText from '../ui/AnimatedText';

export default function StepRenderer({ step }: { step: { id: number, text: string } }) {
  return (
    <div className="relative z-10 flex h-full w-full items-center justify-center px-6">
      <AnimatePresence mode="wait">
        <AnimatedText key={step.id} text={step.text} />
      </AnimatePresence>
    </div>
  );
}
