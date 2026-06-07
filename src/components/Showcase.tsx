import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Code2, Database, Cpu, Layers, Braces, Terminal } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function Showcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const zoomElementRef = useRef<HTMLDivElement>(null);
  const desktopFrameRef = useRef<HTMLDivElement>(null);
  const desktopContentRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. PIN AND ZOOM EFFECT
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: '+=400%',
          pin: true,
          scrub: 1,
        }
      });

      // Zoom illustration
      tl.to(zoomElementRef.current, {
        scale: 15,
        opacity: 0.1,
        duration: 2,
      });

      // Illustrations Parallax inside Showcase
      gsap.to('.showcase-float', {
        y: (i, target) => {
          const speed = target.dataset.speed || 100;
          return -speed;
        },
        rotate: (i, target) => (target.dataset.speed ? Number(target.dataset.speed) / 5 : 20),
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        }
      });

      // Show Desktop illusion
      tl.fromTo(desktopFrameRef.current, 
        { scale: 0.8, opacity: 0, y: 100 },
        { scale: 1, opacity: 1, y: 0, duration: 2 },
        "-=1"
      );

      // Scroll inside desktop
      tl.to(desktopContentRef.current, {
        y: -1000, // Distance to scroll through images
        duration: 3,
        ease: 'none'
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  const projects = [
    { id: "carteschool", title: "CarteSchool", type: "Web App", color: "bg-blue-900", image: "/1.png" },
    { id: "mbio-back-office", title: "MBIO-BACK-OFFICE", type: "Dashboard", color: "bg-purple-900", image: "/24.png" },
    { id: "arcturus", title: "Arcturus", type: "E-commerce", color: "bg-emerald-900", image: "/3.png" },
    { id: "zenith-os", title: "Zenith OS", type: "Identity", color: "bg-orange-900", image: "/4.png" },
  ];

  return (
    <section id="works" ref={containerRef} className="relative h-screen w-full bg-transparent overflow-hidden border-t border-zinc-900">
      
      {/* Decorative Illustrations with Parallax */}
      <div data-speed="200" className="showcase-float float-slow neon-glow absolute top-[20%] left-[10%] text-white/5 p-4 border border-white/5 rounded-full bg-zinc-900/40 backdrop-blur-sm z-0">
        <Database size={40} />
      </div>
      <div data-speed="120" className="showcase-float float-medium neon-glow-blue absolute top-[60%] right-[15%] text-white/5 p-4 border border-white/5 rounded-2xl bg-zinc-900/40 backdrop-blur-md z-0">
        <Cpu size={32} />
      </div>
      <div data-speed="250" className="showcase-float float-slow neon-glow absolute bottom-[10%] left-[20%] text-white/5 p-4 border border-white/5 rounded-xl bg-zinc-900/40 backdrop-blur-sm z-0">
        <Layers size={48} />
      </div>
      <div data-speed="180" className="showcase-float float-medium neon-glow-blue absolute top-[10%] right-[30%] text-white/5 p-4 border border-white/5 rounded-full bg-zinc-900/40 backdrop-blur-md z-0">
        <Braces size={36} />
      </div>
      <div data-speed="300" className="showcase-float float-slow neon-glow absolute bottom-[30%] right-[5%] text-white/5 p-4 border border-white/5 rounded-3xl bg-zinc-900/40 backdrop-blur-sm z-0">
        <Terminal size={40} />
      </div>
      
      {/* Zoom Illustration Area */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div ref={zoomElementRef} className="text-white/30">
          <Code2 size={200} strokeWidth={0.5} />
        </div>
      </div>

      {/* Desktop Frame Section */}
      <div className="absolute inset-0 flex items-center justify-center px-8">
        <div 
          ref={desktopFrameRef} 
          className="relative w-full max-w-5xl aspect-video bg-zinc-900 rounded-xl border border-zinc-800 shadow-2xl overflow-hidden opacity-0 scale-90"
        >
          {/* Desktop Toolbar */}
          <div className="absolute top-0 left-0 w-full h-8 bg-zinc-800/80 border-b border-zinc-700 flex items-center px-4 gap-2 z-20">
            <div className="w-3 h-3 rounded-full bg-red-500/50" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
            <div className="w-3 h-3 rounded-full bg-green-500/50" />
            <div className="ml-4 flex-1 h-5 bg-zinc-900/50 rounded flex items-center justify-center">
              <span className="text-[10px] text-zinc-500 font-mono">portfolio.v3.prod</span>
            </div>
          </div>

          {/* Scrolling Content */}
          <div 
            ref={desktopContentRef}
            className="absolute top-8 left-0 w-full pt-12 pb-24 px-12 grid grid-cols-1 gap-24"
          >
            {projects.map((project, i) => (
              <div key={i} className="group cursor-pointer" onClick={() => navigate(`/project/${project.id}`)}>
                <div className={`aspect-video w-full ${project.color} rounded-lg mb-6 overflow-hidden relative shadow-md group-hover:grayscale-0 transition-all duration-700`}>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-zinc-950/40 backdrop-blur-[2px]">
                    <span className="px-6 py-2 border border-white/20 rounded-full text-[10px] font-mono uppercase tracking-[0.3em] bg-zinc-950">
                      View Project
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <h4 className="text-2xl font-bold tracking-tight">{project.title}</h4>
                    <p className="text-[10px] font-mono tracking-widest text-zinc-500 uppercase mt-1">{project.type}</p>
                  </div>
                  <button className="px-6 py-2 border border-zinc-700 rounded-full text-[10px] font-mono uppercase tracking-widest hover:bg-white hover:text-black transition-all">
                    View Case
                  </button>
                </div>
              </div>
            ))}
            <div className="h-20" /> {/* Extra space at bottom */}
          </div>
        </div>
      </div>

      {/* Headline that appears after zoom */}
      <div className="absolute top-20 left-12 mix-blend-difference pointer-events-none">
         <h2 className="text-4xl font-bold tracking-tighter text-white">SELECTED<br />WORKS</h2>
      </div>
    </section>
  );
}

