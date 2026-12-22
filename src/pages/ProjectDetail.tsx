import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowLeft, ExternalLink, Images } from 'lucide-react';
import { getProjectById, PROJECTS, sortImagesNumerically } from '../data/projects';
import ProjectGalleryModal from '../components/ProjectGalleryModal';

export default function ProjectDetail() {
  const { id } = useParams();
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const [detectedPortrait, setDetectedPortrait] = useState<Record<string, boolean>>({});

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
    setGalleryIndex(null);
  }, [id]);

  const project = getProjectById(id);

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 text-white font-mono uppercase tracking-widest px-6 text-center">
        <div>
          Projet introuvable.{' '}
          <Link to="/" className="ml-2 underline text-zinc-500 hover:text-white">
            Retour à l'accueil
          </Link>
        </div>
      </div>
    );
  }

  const images = sortImagesNumerically(project.images);
  const currentIdx = PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(59,130,246,0.15),transparent_70%)]" />
      </div>

      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-0 left-0 w-full z-40 p-6 sm:p-8 flex justify-between items-center mix-blend-difference"
      >
        <Link to="/#projects" className="group flex items-center gap-3 text-xs font-mono tracking-widest uppercase">
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Retour aux projets
        </Link>
        <div className="text-[10px] font-mono tracking-[0.5em] text-white/40 uppercase hidden sm:block">
          Portfolio — Project Analysis
        </div>
      </motion.nav>

      <main className="relative z-10 pt-36 sm:pt-40 pb-24 px-6 sm:px-8">
        <div className="max-w-7xl mx-auto mb-20">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.15 }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="text-[10px] font-mono tracking-widest text-zinc-600 uppercase">
                [ Case Study ]
              </span>
              {project.types.map((type) => (
                <span
                  key={type}
                  className="px-3 py-1 rounded-full border border-zinc-800 text-[10px] font-mono uppercase tracking-widest text-zinc-300"
                >
                  {type}
                </span>
              ))}
            </div>

            <h1 className="text-4xl sm:text-6xl md:text-8xl font-bold tracking-tighter mb-8 leading-none">
              {project.title}
            </h1>

            <p className="max-w-3xl text-lg sm:text-xl md:text-2xl font-light text-zinc-400 leading-relaxed mb-8">
              {project.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-8">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-[11px] font-mono uppercase tracking-wider text-zinc-400 border border-zinc-800 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>

            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-black text-xs font-mono uppercase tracking-widest hover:bg-zinc-200 transition-colors"
              >
                Voir le projet <ExternalLink size={14} />
              </a>
            )}
          </motion.div>
        </div>

        {/* Image Grid */}
        {images.length > 0 ? (
          <div className="max-w-7xl mx-auto space-y-16 sm:space-y-24">
            {images.map((img, i) => {
              const isPortrait =
                img.orientation === 'portrait' || Boolean(detectedPortrait[img.src]);

              return (
                <motion.button
                  key={img.src}
                  type="button"
                  onClick={() => setGalleryIndex(i)}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                  className="group relative block w-full text-left cursor-pointer"
                  aria-label={`Agrandir ${img.alt}`}
                >
                  <div
                    className={`w-full overflow-hidden rounded-xl border border-zinc-900 bg-zinc-900/50 backdrop-blur-sm shadow-2xl flex items-center justify-center ${
                      isPortrait ? 'py-8 px-4 max-h-[85vh]' : 'aspect-video'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      onLoad={(e) => {
                        const el = e.currentTarget;
                        if (el.naturalHeight > el.naturalWidth && !detectedPortrait[img.src]) {
                          setDetectedPortrait((prev) => ({ ...prev, [img.src]: true }));
                        }
                      }}
                      className={
                        isPortrait
                          ? 'max-h-[75vh] w-auto h-auto object-contain rounded-lg transition-transform duration-700 group-hover:scale-[1.01]'
                          : 'w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.01]'
                      }
                    />
                  </div>
                  <div className="absolute top-4 right-4 px-2.5 py-1 rounded bg-zinc-950/70 border border-white/10 text-[10px] font-mono tracking-widest text-white/60 uppercase">
                    IMG_{String(i + 1).padStart(2, '0')}
                    {img.label ? ` · ${img.label}` : ''}
                  </div>
                </motion.button>
              );
            })}
          </div>
        ) : (
          <div className="max-w-7xl mx-auto">
            <div className="border border-zinc-900 rounded-xl p-12 bg-zinc-900/30 text-center">
              <Images size={32} strokeWidth={1} className="text-zinc-600 mx-auto mb-4" />
              <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-400 mb-3">
                Captures en attente
              </p>
              <p className="text-sm text-zinc-500 max-w-xl mx-auto leading-relaxed">
                {project.pendingAssetsNote ?? "Aucune capture n'est encore ajoutée pour ce projet."}
              </p>
            </div>
          </div>
        )}

        {nextProject && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-32 pt-24 border-t border-zinc-900 text-center"
          >
            <div className="text-[10px] font-mono tracking-[0.4em] text-zinc-600 uppercase mb-4">
              Projet suivant
            </div>
            <Link
              to={`/project/${nextProject.id}`}
              className="inline-flex items-center gap-4 sm:gap-6 text-3xl sm:text-5xl md:text-6xl font-bold tracking-tighter hover:text-zinc-500 transition-colors"
            >
              {nextProject.title} <ArrowLeft className="rotate-180" size={40} />
            </Link>
          </motion.div>
        )}
      </main>

      <ProjectGalleryModal
        project={galleryIndex !== null ? project : null}
        initialIndex={galleryIndex ?? 0}
        onClose={() => setGalleryIndex(null)}
      />
    </div>
  );
}
