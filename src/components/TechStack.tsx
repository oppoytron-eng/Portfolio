import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Figma, 
  Github, 
  Cpu, 
  Layers, 
  Dna, 
  Flame, 
  Infinity, 
  Zap, 
  Cloud,
  Database,
  Terminal,
  Code,
  Server,
  Wind,
  Rocket,
  Waves,
  Box,
  Plane,
  Radar
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const techs = [
  { name: "React", icon: Zap, color: "text-blue-400", glow: "shadow-blue-500/50" },
  { name: "Three.js", icon: Infinity, color: "text-white", glow: "shadow-white/50" },
  { name: "Next.js", icon: Layers, color: "text-zinc-300", glow: "shadow-zinc-300/50" },
  { name: "GSAP", icon: Flame, color: "text-green-500", glow: "shadow-green-500/50" },
  { name: "Framer", icon: Figma, color: "text-purple-500", glow: "shadow-purple-500/50" },
  { name: "Node.js", icon: Cloud, color: "text-emerald-400", glow: "shadow-emerald-400/50" },
  { name: "Postgres", icon: Database, color: "text-blue-600", glow: "shadow-blue-600/50" },
  { name: "Go", icon: Cpu, color: "text-cyan-400", glow: "shadow-cyan-400/50" },
  { name: "TypeScript", icon: Dna, color: "text-blue-500", glow: "shadow-blue-500/50" },
  { name: "Github", icon: Github, color: "text-white", glow: "shadow-white/50" },
  { name: "Laravel", icon: Server, color: "text-red-500", glow: "shadow-red-500/50" },
  { name: "Shell", icon: Terminal, color: "text-zinc-300", glow: "shadow-zinc-500/50" },
  { name: "Tailwind", icon: Wind, color: "text-sky-400", glow: "shadow-sky-400/50" },
  { name: "Vite", icon: Rocket, color: "text-violet-400", glow: "shadow-violet-400/50" },
  { name: "Lenis", icon: Waves, color: "text-pink-400", glow: "shadow-pink-400/50" },
  { name: "Gazebo", icon: Box, color: "text-orange-400", glow: "shadow-orange-400/50" },
  { name: "PX4", icon: Plane, color: "text-indigo-400", glow: "shadow-indigo-400/50" },
  { name: "QGroundControl", icon: Radar, color: "text-teal-400", glow: "shadow-teal-400/50" },
];

export default function TechStack() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>('.tech-card');
      const icons = gsap.utils.toArray<HTMLElement>('.tech-icon-wrapper');

      // 1. Entry Animation (ScrollTrigger)
      gsap.fromTo(cards, 
        { 
          opacity: 0, 
          y: 40, 
          scale: 0.9 
        },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          stagger: 0.05,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            once: true,
          },
          onComplete: () => {
            // 2. Infinite Heartbeat Animation (starts after entry)
            // Organic, random pulses across the grid
            icons.forEach((icon) => {
              gsap.to(icon, {
                opacity: 0.5,
                scale: 0.9,
                y: -8,
                rotate: () => (Math.random() - 0.5) * 6, // Adding slight random rotation
                duration: 1 + Math.random() * 1.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                delay: Math.random() * 2
              });
            });
          }
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative py-14 bg-zinc-950 z-20 overflow-hidden border-t border-zinc-900">
      {/* Background Decorative Parallax Icons */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] overflow-hidden">
        <div className="absolute top-10 right-10 rotate-12 scale-150">
          <Code size={400} strokeWidth={0.1} />
        </div>
        <div className="absolute bottom-10 left-10 -rotate-12 scale-150">
          <Terminal size={400} strokeWidth={0.1} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 relative z-10">
        <div className="mb-10">
          <div className="text-[10px] font-mono tracking-[0.3em] text-zinc-400 uppercase mb-4">
            [ 02 — Arsenal ]
          </div>
          <h2 className="text-6xl font-bold tracking-tighter text-white">TECH STACK</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 border-l border-t border-zinc-900">
          {techs.map((tech, i) => (
            <div
              key={tech.name}
              className="group tech-card px-3 py-12 border-r border-b border-zinc-900 flex flex-col items-center justify-center transition-all duration-700 hover:z-20 relative overflow-hidden bg-zinc-950 hover:bg-zinc-900/40 backdrop-blur-sm"
            >
              {/* Specialized Neon Glow Filter */}
              <div 
                className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-1000 pointer-events-none bg-gradient-to-br ${tech.color.replace('text-', 'from-')}/30 to-transparent`}
              />
              
              <div className="tech-icon-wrapper flex flex-col items-center justify-center relative z-10">
                <div
                  className={`${tech.color} mb-6 transition-all duration-700 group-hover:scale-110`}
                  style={{
                    filter: `drop-shadow(0 0 10px currentColor)`
                  }}
                >
                  <tech.icon 
                    size={48} 
                    strokeWidth={1} 
                    className="group-hover:drop-shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-700" 
                  />
                </div>

                <span className="text-center text-[11px] font-mono tracking-[0.35em] text-zinc-300 group-hover:text-white transition-colors uppercase font-medium">
                  {tech.name}
                </span>
              </div>
              
              {/* Micro-detail Deco */}
              <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out border-t border-white/5 bg-zinc-950/90">
                <div className="flex justify-between items-center text-[7px] font-mono uppercase tracking-[0.4em] text-zinc-300">
                  <span className="flex items-center gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-emerald-500/80 shadow-[0_0_5px_rgba(16,185,129,0.5)]" />
                    LIVE_CORE
                  </span>
                  <span>ID_{String(i+1).padStart(2, '0')}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
