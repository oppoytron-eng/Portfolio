import { Link } from 'react-router-dom';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { PROJECTS, sortImagesNumerically } from '../data/projects';

const BTN =
  'shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-black text-[10px] font-mono uppercase tracking-widest hover:bg-zinc-200';

export default function FeaturedProjects() {
  return (
    <section className="relative px-6 pt-4 pb-8">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        {PROJECTS.map((project, i) => {
          const cover = project.coverImage ?? sortImagesNumerically(project.images)[0]?.src;

          return (
            <article
              key={project.id}
              className="sticky w-full aspect-[4/5] md:aspect-video rounded-3xl overflow-hidden border border-zinc-700 bg-zinc-900 shadow-2xl"
              style={{ top: 80 + i * 10 }}
            >
              {cover && (
                <img src={cover} alt={project.title} loading="lazy" className="w-full h-full object-cover" />
              )}
              <div className="absolute inset-x-0 bottom-0 rounded-3xl bg-zinc-950/90 p-5">
                <h3 className="text-xl md:text-2xl font-bold text-white">{project.title}</h3>
                <div className="flex flex-wrap items-end justify-between gap-3 mt-2">
                  <p className="max-w-md text-sm text-zinc-300 line-clamp-2">{project.shortDescription}</p>
                  {project.url ? (
                    <a href={project.url} target="_blank" rel="noopener noreferrer" className={BTN}>
                      Voir le projet <ExternalLink size={12} />
                    </a>
                  ) : (
                    <Link to={`/project/${project.id}`} className={BTN}>
                      Détails <ArrowUpRight size={12} />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
