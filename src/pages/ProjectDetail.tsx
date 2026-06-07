import { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import Lenis from 'lenis';

export default function ProjectDetail() {
  const { id } = useParams();
  
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const getProjectData = () => {
    if (id === 'carteschool') {
      return {
        title: "CarteSchool",
        description: "School management platform with dynamic card generation.",
        images: Array.from({ length: 15 }, (_, i) => `/${i + 1}.png`)
      };
    } else if (id === 'mbio-back-office') {
      return {
        title: "MBIO-BACK-OFFICE",
        description: "Comprehensive back-office dashboard for bio-medical transport app data analyses.",
        images: Array.from({ length: 5 }, (_, i) => `/${20 + i}.png`)
      };
    }
    return null;
  };

  const project = getProjectData();

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white font-mono uppercase tracking-widest">
        Project not found. <Link to="/" className="ml-4 underline text-zinc-500 hover:text-white">Back Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15),transparent_70%)]" />
      </div>

      <motion.nav 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 w-full z-50 p-8 flex justify-between items-center mix-blend-difference"
      >
        <Link to="/" className="group flex items-center gap-3 text-xs font-mono tracking-widest uppercase">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> 
          Back to Overview
        </Link>
        <div className="text-[10px] font-mono tracking-[0.5em] text-white/40 uppercase hidden sm:block">
          Portfolio — Project Analysis
        </div>
      </motion.nav>

      <main className="relative z-10 pt-40 pb-24 px-8">
        <div className="max-w-7xl mx-auto mb-24">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase mb-4">
              [ Case Study ]
            </div>
            <h1 className="text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-none">
              {project.title}
            </h1>
            <p className="max-w-2xl text-xl md:text-2xl font-light text-zinc-400 leading-relaxed">
              {project.description}
            </p>
          </motion.div>
        </div>

        {/* Image Grid */}
        <div className="max-w-7xl mx-auto space-y-24">
          {project.images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="group relative"
            >
              <div className="aspect-video w-full overflow-hidden rounded-xl border border-zinc-900 bg-zinc-900/50 backdrop-blur-sm shadow-2xl">
                <img 
                  src={img} 
                  alt={`${project.title} ${i + 1}`}
                  className="w-full h-full object-cover transition-all duration-1000"
                />
              </div>
              <div className="absolute top-4 right-4 text-[10px] font-mono tracking-widest text-white/20 uppercase">
                IMG_{String(i + 1).padStart(2, '0')}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-32 pt-24 border-t border-zinc-900 text-center"
        >
          <Link 
            to="/" 
            className="inline-flex items-center gap-6 text-4xl md:text-6xl font-bold tracking-tighter hover:text-zinc-500 transition-colors"
          >
            NEXT PROJECT <ArrowLeft className="rotate-180" size={48} />
          </Link>
        </motion.div>
      </main>
    </div>
  );
}
