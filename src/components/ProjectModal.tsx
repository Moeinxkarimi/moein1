import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { ProjectItem } from './ProjectsSection';

interface ProjectModalProps {
  project: ProjectItem | null;
  initialImageIndex?: number;
  onClose: () => void;
}

export function ProjectModal({
  project,
  initialImageIndex = 0,
  onClose,
}: ProjectModalProps) {
  const [activeIndex, setActiveIndex] = useState(initialImageIndex);

  useEffect(() => {
    setActiveIndex(initialImageIndex);
  }, [project, initialImageIndex]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % project.images.length);
      }
      if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A0A2A]/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col gap-5 overflow-y-auto rounded-[36px] border-2 border-[#1A0A2A] bg-[#EEE9FB] p-5 text-right sm:rounded-[44px] sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-4 sm:gap-6">
                <span className="font-display text-5xl leading-none text-[#1A0A2A] tabular-nums sm:text-6xl">
                  {project.number}
                </span>
                <div>
                  <span className="text-xs font-medium text-[#1A0A2A]/70">
                    {project.category}
                  </span>
                  <h2
                    id="project-modal-title"
                    className="font-display text-3xl leading-tight text-[#1A0A2A] sm:text-4xl"
                  >
                    {project.name}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="بستن پیش‌نمایش پروژه"
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#1A0A2A] text-[#1A0A2A] transition-colors hover:bg-[#1A0A2A]/10"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div dir="ltr" className="relative overflow-hidden rounded-[28px] bg-[#DCD2F6] sm:rounded-[36px]">
              <img
                src={project.images[activeIndex]}
                alt={`پیش‌نمایش ${activeIndex + 1} پروژه ${project.name}`}
                className="aspect-[16/10] w-full object-cover"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((prev) => (prev - 1 + project.images.length) % project.images.length)
                }
                aria-label="تصویر قبلی"
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#EEE9FB]/90 text-[#1A0A2A] transition-colors hover:bg-[#EEE9FB]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIndex((prev) => (prev + 1) % project.images.length)}
                aria-label="تصویر بعدی"
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-[#EEE9FB]/90 text-[#1A0A2A] transition-colors hover:bg-[#EEE9FB]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <p className="max-w-xl text-sm font-light leading-[1.8] text-[#1A0A2A]/85 sm:text-base">
                {project.summary}
              </p>

              <div className="flex shrink-0 gap-2">
                {project.images.map((img, i) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setActiveIndex(i)}
                    aria-label={`مشاهده تصویر ${i + 1}`}
                    className={`h-14 w-20 cursor-pointer overflow-hidden rounded-xl border-2 transition-all ${
                      activeIndex === i
                        ? 'border-[#1A0A2A] opacity-100'
                        : 'border-transparent opacity-60 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`بندانگشتی ${i + 1} پروژه ${project.name}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
