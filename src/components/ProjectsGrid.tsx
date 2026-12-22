import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ExternalLink, Images, ArrowUpRight } from 'lucide-react';
import { Project, ProjectCategory, PROJECTS, sortImagesNumerically } from '../data/projects';
import ProjectGalleryModal from './ProjectGalleryModal';

const FILTERS: Array<'All' | ProjectCategory> = ['All', 'Web', 'Mobile', 'Drone'];

export default function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState<'All' | ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [detectedPortrait, setDetectedPortrait] = useState<Record<string, boolean>>({});

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'All') return PROJECTS;
    return PROJECTS.filter((project) => project.types.includes(activeFilter));
  }, [activeFilter]);

  const handleCardOpen = (project: Project) => {
    if (project.images.length > 0) {
      setSelectedProject(project);
    }
  };

  return (
    <section
      id="projects"
      className="relative py-28 px-6 sm:px-8 bg-zinc-950 border-t border-zinc-900 z-20"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="text-[10px] font-mono tracking-[0.4em] text-zinc-400 uppercase mb-4">
              [ Projects — Archive ]
            </div>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tighter text-white">
              PROJECTS & SYSTEMS
            </h2>
          </div>

          <div
            className="flex flex-wrap gap-2"
            role="tablist"
            aria-label="Filter projects by type"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-full text-[10px] font-mono uppercase tracking-widest border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-white text-black border-white'
                      : 'bg-transparent text-zinc-400 border-zinc-800 hover:border-zinc-600 hover:text-white'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => {
            const sortedImages = sortImagesNumerically(project.images);
            const cover = project.coverImage ?? sortedImages[0]?.src;
            const isPortraitCover =
              project.coverOrientation === 'portrait' ||
              sortedImages[0]?.orientation === 'portrait' ||
              (cover ? Boolean(detectedPortrait[cover]) : false);

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: Math.min(index * 0.04, 0.25) }}
                className="group flex flex-col border border-zinc-900 bg-zinc-950/80 hover:border-zinc-700 rounded-xl overflow-hidden transition-colors duration-300"
              >
                {/* Media / Cover */}
                <button
                  type="button"
                  onClick={() => handleCardOpen(project)}
                  disabled={project.images.length === 0}
                  aria-label={
                    project.images.length > 0
                      ? `Open the gallery of ${project.title}`
                      : `No image available for ${project.title}`
                  }
                  className={`relative aspect-video w-full overflow-hidden border-b border-zinc-900 text-left ${project.accentColor} ${
                    project.images.length > 0 ? 'cursor-pointer' : 'cursor-default'
                  }`}
                >
                  {cover ? (
                    <>
                      <img
                        src={cover}
                        alt={`Preview of ${project.title}`}
                        loading="lazy"
                        onLoad={(e) => {
                          const img = e.currentTarget;
                          if (img.naturalHeight > img.naturalWidth && !detectedPortrait[cover]) {
                            setDetectedPortrait((prev) => ({ ...prev, [cover]: true }));
                          }
                        }}
                        className={`w-full h-full transition-transform duration-700 ${
                          isPortraitCover
                            ? 'object-contain bg-zinc-950/80 p-2'
                            : 'object-cover group-hover:scale-105'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent pointer-events-none" />
                    </>
                  ) : (
                    <div className="w-full h-full bg-zinc-900/90 flex flex-col items-center justify-center p-6 text-center">
                      <Images size={28} strokeWidth={1} className="text-zinc-400 mb-3" />
                      <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-zinc-400">
                        Screenshots coming soon
                      </span>
                      {project.pendingAssetsNote && (
                        <p className="text-[11px] text-zinc-400 mt-2 max-w-[260px] leading-relaxed">
                          {project.pendingAssetsNote}
                        </p>
                      )}
                    </div>
                  )}

                  {project.images.length > 0 && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-zinc-950/80 backdrop-blur-sm border border-white/10 text-[10px] font-mono text-zinc-200 tracking-widest">
                      {project.images.length} img
                    </span>
                  )}

                  <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                    {project.types.map((type) => (
                      <span
                        key={type}
                        className="px-2.5 py-1 rounded-full bg-zinc-950/80 backdrop-blur-sm border border-white/10 text-[10px] font-mono uppercase tracking-widest text-white"
                      >
                        {type}
                      </span>
                    ))}
                  </div>
                </button>

                {/* Content */}
                <div className="flex-1 flex flex-col p-6">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h3 className="text-xl font-bold tracking-tight text-white">
                      {project.title}
                    </h3>
                  </div>

                  <p className="text-sm text-zinc-400 font-light leading-relaxed mb-5">
                    {project.shortDescription}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-1.5 mb-6 mt-auto">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 text-[10px] font-mono uppercase tracking-wider text-zinc-300 border border-zinc-800/80 rounded"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-900">
                    {project.images.length > 0 ? (
                      <button
                        type="button"
                        onClick={() => handleCardOpen(project)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-700 text-[10px] font-mono uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all cursor-pointer"
                      >
                        Gallery
                      </button>
                    ) : null}

                    <Link
                      to={`/project/${project.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-zinc-800 text-[10px] font-mono uppercase tracking-widest text-zinc-300 hover:border-zinc-500 hover:text-white transition-all"
                    >
                      Details <ArrowUpRight size={13} />
                    </Link>

                    {!project.url && (
                      <span aria-disabled="true" className="ml-auto px-4 py-2 rounded-full border border-zinc-900 text-[10px] font-mono uppercase tracking-widest text-zinc-400 cursor-not-allowed">
                        No public demo
                      </span>
                    )}

                    {project.url && (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ml-auto inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-[10px] font-mono uppercase tracking-widest hover:bg-zinc-200 transition-all"
                      >
                        View project <ExternalLink size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectGalleryModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
