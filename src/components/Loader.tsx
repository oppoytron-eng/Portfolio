import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface LoaderProps {
  onComplete: () => void;
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0);
  const [showWelcome, setShowWelcome] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => setShowWelcome(true), 100);
          return 100;
        }
        // Random incremental progress for more 'organic' feel
        const inc = Math.floor(Math.random() * 5) + 8;
        return Math.min(prev + inc, 100);
      });
    }, 40);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {!showWelcome ? (
        <motion.div
          key="loader-bar"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(20px)" }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950"
        >
          <div className="relative w-48 h-[1px] bg-zinc-900">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              className="absolute top-0 left-0 h-full bg-white shadow-[0_0_20px_white]"
            />
          </div>
          <span className="mt-6 text-[9px] font-mono tracking-[0.3em] text-zinc-600 uppercase">
            Systems Initializing {progress}%
          </span>
        </motion.div>
      ) : (
        <motion.div
          key="welcome-text"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-zinc-950 overflow-hidden"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ 
              scale: [0.8, 1, 150], 
              opacity: [0, 1, 1, 0],
            }}
            transition={{ 
              duration: 1, 
              times: [0, 0.1, 0.8, 1],
              ease: [0.7, 0, 0.3, 1] 
            }}
            onAnimationComplete={() => {
              onComplete();
            }}
            className="flex items-center justify-center"
          >
            <h1 className="text-white font-black text-6xl md:text-8xl tracking-tighter pointer-events-none neon-glow uppercase">
              WELCOME
            </h1>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 1.1, times: [0, 0.8, 1] }}
            className="absolute inset-0 bg-white pointer-events-none"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
