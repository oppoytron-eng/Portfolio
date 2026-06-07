import { motion, useScroll, useTransform } from 'motion/react';
import { useMemo } from 'react';

export default function BackgroundWaves() {
  const { scrollYProgress } = useScroll();

  const lines = useMemo(() => {
    return Array.from({ length: 60 }).map((_, i) => {
      // On génère des lignes sur une très grande hauteur pour couvrir tout le scroll
      const yBase = (i * 8) - 100; 
      let d = `M -10 ${yBase}`;
      for (let x = 0; x <= 110; x += 20) {
        const curve = Math.sin(x * 0.05 + i) * 10;
        d += ` Q ${x - 10} ${yBase + curve}, ${x} ${yBase}`;
      }
      return { id: i, d };
    });
  }, []);

  const getScrollY = (index: number) => useTransform(
    scrollYProgress, 
    [0, 1], 
    [0, -(index + 1) * 10] // Parallaxe très subtile pour garder la densité
  );

  // Synchronisation du tracé (pathLength) avec le scroll
  // Les lignes sont présentes dès le début (0.6) et finissent de se dessiner à 60% du scroll
  const pathLength = useTransform(scrollYProgress, [0, 0.4], [0.2, 1]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-zinc-950">
      <svg 
        width="100%" 
        height="100%" 
        viewBox="0 0 100 100" 
        preserveAspectRatio="none" 
        className="opacity-50"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="transparent" />
            <stop offset="50%" stopColor="white" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>

          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.4" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {lines.map((line, i) => (
          <LineItem 
            key={line.id} 
            line={line} 
            yOffset={getScrollY(i)} 
            pathLength={pathLength} 
          />
        ))}
      </svg>
      {/* Overlay sombre pour faire ressortir les lignes blanches */}
      <div className="absolute inset-0 bg-zinc-950/40" />
    </div>
  );
}

function LineItem({ line, yOffset, pathLength }: any) {
  return (
    <motion.path
      d={line.d}
      stroke="url(#lineGradient)"
      strokeWidth="0.4" // Plus équilibré pour le viewBox 100
      fill="none"
      filter="url(#glow)"
      style={{ 
        y: yOffset,
        pathLength
      }}
    />
  );
}
