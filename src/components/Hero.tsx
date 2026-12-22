import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import OpticalIllusion from './OpticalIllusion';
import { 
  Code, 
  Terminal, 
  Cpu, 
  Globe, 
  Braces, 
  FileCode, 
  Binary, 
  Zap, 
  Database, 
  Layers 
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax for illustrations
      gsap.to('.floating-icon', {
        y: (i, target) => {
          const speed = target.dataset.speed || 100;
          return -speed;
        },
        rotate: (i, target) => {
          const speed = target.dataset.speed || 100;
          return (Number(speed) / 5) + (i * 20);
        },
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      // Subtle move for the portrait
      gsap.to(portraitRef.current, {
        y: -30,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-transparent">
      {/* Background Illusion */}
      <div className="absolute inset-0 z-0 flex items-center justify-center">
        <OpticalIllusion />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-8 grid grid-cols-1 md:grid-cols-3 items-center gap-12">
        
        {/* Left Column: Typography Reveal */}
        <div className="order-2 md:order-1 self-center space-y-12">
          {/* Luminous Code Illustration above the name */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="hidden lg:block relative z-30"
          >
            <div className="inline-block bg-zinc-900/90 neon-glow-blue backdrop-blur-xl p-5 rounded-2xl border border-white/10 font-mono text-[11px] text-zinc-400 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
              <p className="text-purple-400">server.listen(3000, () =&gt; {"{"}</p>
              <p className="pl-4">console.log("Secure Instance Running");</p>
              <p className="text-purple-400">{"}"});</p>
            </div>
          </motion.div>

          <div className="relative">
            <motion.h2 
              initial={{ y: "130%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1, duration: 0.7, ease: [0.6, 0.01, 0, 0.95] }}
              className="text-5xl md:text-7xl font-bold tracking-tighter leading-[0.9]">
              MESSANGA<br />MIKE
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.35, duration: 0.6 }}
            className="mt-8 text-zinc-500 font-mono text-xs tracking-widest uppercase flex items-center gap-2 whitespace-nowrap"
          >
            <span className="w-8 h-[1px] bg-zinc-800"></span>
            Fullstack Developer / DevOps / Systems Builder
          </motion.p>
        </div>

        {/* Center Column: Portrait */}
        <div className="order-1 md:order-2 flex justify-center relative pt-4 md:pt-0">
          <motion.div 
            ref={portraitRef}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0, duration: 0.7, ease: "easeOut" }}
            className="relative w-64 h-[26rem] md:w-[22rem] md:h-[32rem] group"
          >
            {/* Background Decorative Rings */}
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border border-white/5 rounded-full scale-110 md:scale-125 pointer-events-none opacity-20"
            />
            <motion.div 
              animate={{ rotate: -360 }}
              transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0 border border-white/5 rounded-full scale-105 md:scale-115 pointer-events-none opacity-10"
            />

            {/* Main Glass Frame */}
            <div className="absolute inset-0 bg-zinc-900/40 backdrop-blur-3xl rounded-b-3xl rounded-t-[6rem] shadow-2xl border border-white/10 overflow-hidden">
               {/* Internal Glow */}
               <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent" />
            </div>

            {/* Portrait Image with extra stylish mask */}
            <div className="absolute inset-x-[-15%] bottom-0 h-[105%] flex items-end pointer-events-none z-20">
              <img 
                src="/image.png" 
                alt="Portrait"
                fetchPriority="high"
                className="object-contain object-top scale-110 origin-bottom transition-all duration-1000 group-hover:scale-[1.15] drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] grayscale group-hover:grayscale-0"
                style={{ 
                  maskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)',
                  WebkitMaskImage: 'linear-gradient(to bottom, black 85%, transparent 100%)' 
                }}
              />
            </div>

            {/* Floating UI Elements attached to the portrait */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 top-1/4 z-30 hidden lg:flex flex-col gap-2 p-3 bg-zinc-950/80 backdrop-blur-xl border border-white/10 rounded-xl"
            >
              <div className="w-8 h-1 bg-emerald-500 rounded-full" />
              <div className="w-4 h-1 bg-zinc-700 rounded-full" />
              <span className="text-[7px] font-mono text-zinc-500 tracking-tighter">BIO_AUTH: OK</span>
            </motion.div>
          </motion.div>
        </div>

        {/* Right Column: Decorative Typography */}
        <div className="order-3 hidden md:block text-right">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-end gap-3 text-[10px] font-mono tracking-widest text-zinc-600 uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              System.Status(Online)
            </div>
            <div className="text-sm font-light text-zinc-400 leading-relaxed max-w-[220px] ml-auto">
              Building complete systems, from code to infrastructure: web, mobile and connected platforms, with automated deployment and reliability in mind.
            </div>
            <div className="flex flex-col gap-2 pt-6 border-t border-zinc-900 items-end">
              <span className="text-[9px] font-mono text-zinc-700">COORD: 3.8480 N, 11.5021 E</span>
              <span className="text-[9px] font-mono text-zinc-700">TIMESTAMP: 2026_V3</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Elements Distributed across the section */}
      <div data-speed="250" className="floating-icon float-slow absolute top-[15%] left-[10%] p-5 border border-white/5 rounded-3xl bg-zinc-900/10 backdrop-blur-sm">
        <Code size={44} strokeWidth={1} className="neon-glow-blue text-white/70" />
      </div>
      
      <div data-speed="320" className="floating-icon float-medium absolute top-[10%] right-[15%] hidden lg:block">
        <div className="bg-zinc-900/80 neon-glow backdrop-blur-md p-4 rounded-lg border border-white/5 font-mono text-[10px] text-zinc-500 shadow-2xl">
          <div className="flex gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-red-500/30"></div>
            <div className="w-2 h-2 rounded-full bg-yellow-500/30"></div>
          </div>
          <p className="text-emerald-500">function deploy() {"{"}</p>
          <p className="pl-4">git push origin main;</p>
          <p className="pl-4 text-blue-400">service.reload();</p>
          <p className="text-emerald-500">{"}"}</p>
        </div>
      </div>

      <div data-speed="180" className="floating-icon float-slow absolute top-[40%] right-[5%] p-4 border border-white/5 rounded-full bg-zinc-900/10 backdrop-blur-sm">
        <Terminal size={32} strokeWidth={1} className="neon-glow text-white/60" />
      </div>

      <div data-speed="350" className="floating-icon absolute bottom-[15%] right-[70%] p-6 border border-white/5 rounded-3xl bg-zinc-900/10 backdrop-blur-sm">
        <Braces size={52} strokeWidth={0.5} className="neon-glow text-white/50" />
      </div>
      
      <div data-speed="240" className="floating-icon absolute top-[60%] right-[30%] p-4 border border-white/5 rounded-xl bg-zinc-900/10">
        <FileCode size={36} strokeWidth={1} className="neon-glow-blue text-white/60" />
      </div>
      
      <div data-speed="300" className="floating-icon absolute top-[25%] right-[40%] p-3 border border-white/5 rounded-full bg-zinc-900/10">
        <Binary size={24} strokeWidth={1} className="neon-glow-blue text-white/60" />
      </div>
      
      <div data-speed="260" className="floating-icon absolute bottom-[10%] left-[40%] p-3 border border-white/5 rounded-full bg-zinc-900/10">
        <Zap size={24} strokeWidth={1} className="neon-glow-blue text-white/70" />
      </div>
      
      <div data-speed="230" className="floating-icon absolute top-[50%] left-[2%] p-4 border border-white/5 rounded-2xl bg-zinc-900/10">
        <Layers size={32} strokeWidth={1} className="neon-glow text-white/50" />
      </div>
      
      <div data-speed="310" className="floating-icon absolute top-[5%] left-[35%] p-4 border border-white/5 rounded-full bg-zinc-900/10">
        <Database size={30} strokeWidth={1} className="neon-glow text-white/50" />
      </div>

      {/* Extreme Parallax Blur Backgrounds */}
      <div data-speed="50" className="floating-icon absolute top-[10%] left-[5%] w-64 h-64 bg-zinc-900/20 -z-10 blur-[120px] rounded-full" />
      <div data-speed="100" className="floating-icon absolute bottom-[15%] right-[10%] w-96 h-96 bg-zinc-800/10 -z-10 blur-[150px] rounded-full" />
    </section>
  );
}
