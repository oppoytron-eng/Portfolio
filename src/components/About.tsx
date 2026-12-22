import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Binary, Box, FileCode, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. DEPTH EFFECT : La section s'enfonce quand on arrive à la fin
      gsap.to(contentRef.current, {
        scale: 0.85,
        opacity: 0,
        filter: "blur(12px)",
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "bottom 70%", // Déclenche le zoom vers la fin de la section
          end: "bottom top",
          scrub: true,
        }
      });

      // 2. PARALLAX FUTURISTE : Les icônes s'envolent plus vite
      gsap.to('.about-float', {
        y: (i, target) => -(target.dataset.speed || 100) * 2.5,
        rotate: 15,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      // 3. ENTRÉE CINÉMATIQUE : Apparition fluide des textes
      gsap.from('.reveal-text', {
        y: 40,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 75%',
        }
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <section 
      id="about" 
      ref={containerRef} 
      className="relative py-40 px-8 bg-zinc-950 border-t border-zinc-900 overflow-hidden"
      style={{ perspective: "1000px" }} // Indispensable pour l'effet de profondeur
    >
      {/* Background Deep Elements (Lignes de fuite technologiques) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
         <div className="about-float absolute top-0 left-[20%] w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-500 to-transparent" data-speed="400"></div>
         <div className="about-float absolute top-0 right-[15%] w-[1px] h-full bg-gradient-to-b from-transparent via-zinc-500 to-transparent" data-speed="600"></div>
      </div>

      {/* Floating Icons (Z-index 0 pour passer derrière le texte) */}
      <div data-speed="140" className="about-float absolute top-[15%] right-[10%] text-zinc-500/10 z-0">
        <Binary size={120} strokeWidth={0.5} />
      </div>
      <div data-speed="80" className="about-float absolute bottom-[20%] left-[5%] text-zinc-500/10 z-0">
        <Box size={160} strokeWidth={0.5} />
      </div>
      <div data-speed="180" className="about-float absolute top-[45%] left-[2%] text-zinc-500/10 z-0">
        <FileCode size={80} strokeWidth={0.5} />
      </div>

      {/* MAIN CONTENT CONTAINER (The Depth Layer) */}
      <div ref={contentRef} className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          
          {/* Left Column : Mission */}
          <div className="lg:col-span-4 reveal-text">
            <div className="text-[10px] font-mono tracking-[0.5em] text-zinc-600 uppercase mb-10 flex items-center gap-4">
              <span className="w-12 h-[1px] bg-zinc-800"></span>
              [ 01 — Mission ]
            </div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tighter text-white leading-tight">
              Designing <span className="text-zinc-500">complete systems</span>, from software architecture to deployment.
            </h2>
          </div>
          
          {/* Right Column : Details */}
          <div className="lg:col-span-8">
            <div className="space-y-10">
              <p className="reveal-text text-2xl md:text-3xl font-light text-zinc-300 leading-relaxed">
                I am a <span className="text-white font-medium italic underline underline-offset-[12px] decoration-zinc-800">Fullstack Developer, DevOps and systems builder</span> creating connected digital ecosystems: mobile apps, web interfaces, admin back-offices and embedded systems.
              </p>
              <p className="reveal-text text-xl md:text-2xl font-light text-zinc-400 leading-relaxed">
                From business logic (Mobile Money payments, fleet management, fintech, telemetry) to <span className="text-white">server automation</span>, I design each project as one system built to be robust, scalable and maintainable.
              </p>
            </div>

            {/* Specialties Grid */}
            <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-16 pt-20 border-t border-zinc-900/50 reveal-text">
               <div className="space-y-5 group">
                 <h4 className="text-[10px] font-mono tracking-[0.4em] text-zinc-600 uppercase group-hover:text-zinc-400 transition-colors">
                   Systems & Fullstack Engineering
                 </h4>
                 <p className="text-zinc-500 font-light leading-relaxed text-base group-hover:text-zinc-400 transition-colors">
                  Coherent multi-platform architectures connecting user apps, admin dashboards, APIs and physical or simulated systems.
                 </p>
               </div>

               <div className="space-y-5 group">
                 <h4 className="text-[10px] font-mono tracking-[0.4em] text-zinc-600 uppercase group-hover:text-zinc-400 transition-colors">
                   DevOps & Deployment Culture
                 </h4>
                 <p className="text-zinc-500 font-light leading-relaxed text-base group-hover:text-zinc-400 transition-colors">
                  Continuous integration, automated deployments and infrastructure management to keep each system running smoothly and securely.
                 </p>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
