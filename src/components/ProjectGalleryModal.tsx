import { useCallback, useEffect, useRef, useState } from 'react';
import type { TouchEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { Project, sortImagesNumerically } from '../data/projects';

interface ProjectGalleryModalProps {
  project: Project | null;
  initialIndex?: number;
  onClose: () => void;
}

export default function ProjectGalleryModal({
  project,
  initialIndex = 0,
  onClose,
}: ProjectGalleryModalProps) {
  const images = project ? sortImagesNumerically(project.images) : [];
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [detectedPortrait, setDetectedPortrait] = useState<Record<string, boolean>>({});
  const touchStartXRef = useRef<number | null>(null);
  const touchEndXRef = useRef<number | null>(null);

  useEffect(() => {
    setCurrentIndex(initialIndex);
  }, [project?.id, initialIndex]);

  const goPrev = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const goNext = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft') {
        goPrev();
      } else if (e.key === 'ArrowRight') {
        goNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, goPrev, goNext]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchEndXRef.current = null;
    touchStartXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e: TouchEvent<HTMLDivElement>) => {
    touchEndXRef.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartXRef.current === null || touchEndXRef.current === null) return;
    const distance = touchStartXRef.current - touchEndXRef.current;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      goNext();
    } else if (distance < -minSwipeDistance) {
      goPrev();
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  const currentImage = images[currentIndex];
  const isPortrait =
    currentImage?.orientation === 'portrait' ||
    (currentImage ? Boolean(detectedPortrait[currentImage.src]) : false);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="gallery-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={`Galerie du projet ${project.title}`}
          className="fixed inset-0 z-50 bg-zinc-950/95 backdrop-blur-md flex flex-col"
          onClick={onClose}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between gap-4 px-4 sm:px-8 py-4 border-b border-zinc-900 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="flex items-center gap-3 flex-wrap">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white truncate">
                  {project.title}
                </h3>
                {project.types.map((t) => (
                  <span
                    key={t}
                    className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest border border-zinc-800 text-zinc-400 rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>
              {images.length > 0 && (
                <p className="text-[11px] font-mono text-zinc-500 uppercase tracking-widest mt-1">
                  {String(currentIndex + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
                  {currentImage?.label ? ` — ${currentImage.label}` : ''}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {project.url && (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 border border-zinc-700 rounded-full text-[10px] font-mono uppercase tracking-widest text-white hover:bg-white hover:text-black transition-all"
                >
                  <span className="hidden sm:inline">Voir le projet</span>
                  <ExternalLink size={14} />
                </a>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Fermer la galerie"
                className="p-2 rounded-full border border-zinc-800 text-zinc-300 hover:text-white hover:border-zinc-600 transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          {/* Main stage */}
          <div
            className="relative flex-1 min-h-0 flex items-center justify-center px-4 sm:px-16 py-6 select-none"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {images.length > 0 && currentImage ? (
              <>
                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Image précédente"
                    className="hidden sm:flex absolute left-4 z-10 p-3 rounded-full border border-zinc-800 bg-zinc-900/80 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={22} />
                  </button>
                )}

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentImage.src}
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className="w-full h-full flex items-center justify-center"
                  >
                    <img
                      src={currentImage.src}
                      alt={currentImage.alt}
                      loading="eager"
                      onLoad={(e) => {
                        const img = e.currentTarget;
                        if (img.naturalHeight > img.naturalWidth && !detectedPortrait[currentImage.src]) {
                          setDetectedPortrait((prev) => ({
                            ...prev,
                            [currentImage.src]: true,
                          }));
                        }
                      }}
                      data-orientation={isPortrait ? 'portrait' : 'landscape'}
                      className="max-h-full max-w-full w-auto h-auto object-contain rounded-xl border border-zinc-800 bg-zinc-900 shadow-2xl"
                    />
                  </motion.div>
                </AnimatePresence>

                {images.length > 1 && (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Image suivante"
                    className="hidden sm:flex absolute right-4 z-10 p-3 rounded-full border border-zinc-800 bg-zinc-900/80 text-white hover:bg-white hover:text-black transition-colors cursor-pointer"
                  >
                    <ChevronRight size={22} />
                  </button>
                )}
              </>
            ) : (
              <div className="max-w-lg text-center border border-zinc-800 rounded-xl p-8 bg-zinc-900/40">
                <p className="text-sm font-mono uppercase tracking-widest text-zinc-400 mb-3">
                  Captures en attente
                </p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {project.pendingAssetsNote ?? "Aucune image n'est encore disponible pour ce projet."}
                </p>
              </div>
            )}
          </div>

          {/* Mobile prev/next controls + caption + thumbnails */}
          {images.length > 0 && (
            <div
              className="border-t border-zinc-900 px-4 sm:px-8 py-3 shrink-0 space-y-3"
              onClick={(e) => e.stopPropagation()}
            >
              {images.length > 1 && (
                <div className="flex sm:hidden items-center justify-between">
                  <button
                    type="button"
                    onClick={goPrev}
                    className="inline-flex items-center gap-1 px-4 py-2 border border-zinc-800 rounded-full text-[10px] font-mono uppercase tracking-widest text-zinc-200 cursor-pointer"
                  >
                    <ChevronLeft size={14} /> Précédent
                  </button>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">
                    Glisser pour naviguer
                  </span>
                  <button
                    type="button"
                    onClick={goNext}
                    className="inline-flex items-center gap-1 px-4 py-2 border border-zinc-800 rounded-full text-[10px] font-mono uppercase tracking-widest text-zinc-200 cursor-pointer"
                  >
                    Suivant <ChevronRight size={14} />
                  </button>
                </div>
              )}

              {images.length > 1 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1 justify-start sm:justify-center">
                  {images.map((img, i) => {
                    const active = i === currentIndex;
                    return (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setCurrentIndex(i)}
                        aria-label={`Afficher l'image ${i + 1}`}
                        className={`relative shrink-0 h-14 w-20 rounded-md overflow-hidden border bg-zinc-900 transition-all cursor-pointer ${
                          active
                            ? 'border-white opacity-100 scale-105'
                            : 'border-zinc-800 opacity-50 hover:opacity-80'
                        }`}
                      >
                        <img
                          src={img.src.replace(/\/([^/]+)$/, '/thumbs/$1')}
                          alt={img.alt}
                          loading="lazy"
                          className="w-full h-full object-contain"
                        />
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
