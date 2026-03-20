'use client';

import { useState, useEffect } from 'react';
import StepRenderer from './StepRenderer';
import FinalScreen from './FinalScreen';
import { steps } from '@/lib/apologyData';
import BackgroundFX from '../ui/BackgroundFX';

export default function ApologyFlow() {
  const [step, setStep] = useState(0);
  const isLast = step === steps.length;

  const next = () => {
    if (!isLast) {
      setStep((prev) => prev + 1);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'ArrowRight') {
        next();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLast]);

  return (
    <div 
      onClick={next} 
      className={`relative h-screen w-full overflow-hidden bg-[#0f0f0f] ${!isLast ? 'cursor-pointer' : 'cursor-default'}`}
    >
      <BackgroundFX />
      
      {/* Progress indicator */}
      {!isLast && (
        <div className="absolute top-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
          {steps.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 rounded-full transition-all duration-500 ${i === step ? 'w-4 bg-white/40' : 'w-1 bg-white/10'}`}
            />
          ))}
        </div>
      )}

      {!isLast ? (
        <StepRenderer step={steps[step]} />
      ) : (
        <FinalScreen />
      )}
      
      {/* Hint text */}
      {!isLast && step === 0 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 text-sm tracking-widest uppercase animate-pulse z-20 pointer-events-none">
          Tap anywhere to continue
        </div>
      )}
    </div>
  );
}
