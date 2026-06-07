import { motion } from 'motion/react';

export default function OpticalIllusion() {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden pointer-events-none opacity-20 scale-150 md:scale-100">
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Layer 1: Static Grid */}
        <div 
          className="absolute w-[800px] h-[800px] border-[0.5px] border-white/5 rounded-full"
          style={{ 
            backgroundImage: 'radial-gradient(circle, transparent 20%, rgba(255,255,255,0.05) 21%, transparent 22%)',
            backgroundSize: '15px 15px'
          }}
        />

        {/* Layer 2: Rotating Interference Patterns */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="absolute w-[600px] h-[600px]"
        >
          {Array.from({ length: 48 }).map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 border-[0.2px] border-white/10"
              style={{ transform: `rotate(${i * 3.75}deg)` }}
            />
          ))}
        </motion.div>

        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          className="absolute w-[580px] h-[580px]"
        >
          {Array.from({ length: 36 }).map((_, i) => (
            <div
              key={i}
              className="absolute inset-0 border-[0.3px] border-blue-500/10"
              style={{ transform: `rotate(${i * 10}deg) scale(1.1)` }}
            />
          ))}
        </motion.div>

        {/* Pulsing Core */}
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute w-32 h-32 bg-blue-500/20 rounded-full blur-[100px]"
        />
      </div>

      {/* Overlay vignette */}
      <div className="absolute inset-0 bg-radial-vignette pointer-events-none" />
    </div>
  );
}
