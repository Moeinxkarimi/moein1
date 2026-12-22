import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef, useState } from 'react';
import { FadeIn } from './FadeIn';
import { LiveProjectButton } from './LiveProjectButton';

export interface ProjectItem {
  number: string;
  name: string;
  category: string;
  summary: string;
  images: [string, string, string];
}

export const PROJECTS: ProjectItem[] = [
  {
    number: '۰۱',
    name: 'نکست‌لول استودیو',
    category: 'سفارشی',
    summary:
      'هویت بصری کامل سه‌بعدی و سیستم لانچ وب با دارایی‌های مجسمه‌گونه اختصاصی، نورپردازی استودیویی و نمایش تعاملی محصولات.',
    images: [
      '/assets/projects/p1-1.webp',
      '/assets/projects/p1-2.webp',
      '/assets/projects/p1-3.webp',
    ],
  },
  {
    number: '۰۲',
    name: 'هویت برند آورا',
    category: 'شخصی',
    summary:
      'یک پروژه کاوشگرانه در هویت برند که متریال شیشه‌ای سه‌بعدی، اتمسفر بنفش لطیف و تایپوگرافی دقیق را در نقاط تماس دیجیتال ترکیب می‌کند.',
    images: [
      '/assets/projects/p2-1.webp',
      '/assets/projects/p2-2.webp',
      '/assets/projects/p2-3.webp',
    ],
  },
  {
    number: '۰۳',
    name: 'سولاریس دیجیتال',
    category: 'سفارشی',
    summary:
      'طراحی وب اثرگذار، مطالعات حرکتی و رندرهای فوتورئالیستیک اختصاصی برای ارتقای حضور برند سولاریس دیجیتال در کمپین‌ها و محصولات.',
    images: [
      '/assets/projects/p3-1.webp',
      '/assets/projects/p3-2.webp',
      '/assets/projects/p3-3.webp',
    ],
  },
];

interface ProjectImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
}

function ProjectImage({ src, alt, className = '', style, onClick }: ProjectImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      style={style}
      className={`group relative block w-full cursor-pointer overflow-hidden rounded-[40px] bg-gradient-to-br from-[#DCD2F6] to-[#C8B7F0] text-right sm:rounded-[50px] md:rounded-[60px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A0A2A] ${className}`}
    >
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center p-6 text-sm font-medium text-[#360D58]/70">
          {alt}
        </div>
      )}
    </button>
  );
}

interface StickyProjectCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
  onOpenProject: (project: ProjectItem, imageIndex?: number) => void;
}

function StickyProjectCard({
  project,
  index,
  totalCards,
  progress,
  onOpenProject,
}: StickyProjectCardProps) {
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * 0.25;
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="sticky top-24 flex h-[85vh] items-start justify-center md:top-32">
      <motion.article
        style={{
          scale,
          top: `${index * 28}px`,
          transformOrigin: 'top center',
        }}
        className="relative flex w-full max-w-6xl flex-col rounded-[40px] border-2 border-[#1A0A2A] bg-[#EEE9FB] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top Row */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-4 sm:mb-6 md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span className="font-display text-[clamp(2.8rem,7.5vw,5.8rem)] leading-none text-[#1A0A2A] tabular-nums">
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-[#1A0A2A]/70 sm:text-sm">
                {project.category}
              </span>
              <h3 className="font-display text-[clamp(1.5rem,3.4vw,2.9rem)] leading-tight text-[#1A0A2A]">
                {project.name}
              </h3>
            </div>
          </div>

          <LiveProjectButton onClick={() => onOpenProject(project, 0)} />
        </div>

        {/* Bottom Row: 40% (2 stacked) / 60% (1 tall) */}
        <div className="grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-[2fr_3fr] md:gap-5">
          <div className="flex flex-col gap-3 sm:gap-4 md:gap-5">
            <ProjectImage
              src={project.images[0]}
              alt={`تصویر ۱ پروژه ${project.name}`}
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
              onClick={() => onOpenProject(project, 0)}
            />
            <ProjectImage
              src={project.images[1]}
              alt={`تصویر ۲ پروژه ${project.name}`}
              style={{ height: 'clamp(160px, 22vw, 340px)' }}
              onClick={() => onOpenProject(project, 1)}
            />
          </div>

          <ProjectImage
            src={project.images[2]}
            alt={`تصویر اصلی پروژه ${project.name}`}
            className="h-[220px] md:h-full"
            onClick={() => onOpenProject(project, 2)}
          />
        </div>
      </motion.article>
    </div>
  );
}

interface ProjectsSectionProps {
  onOpenProject: (project: ProjectItem, imageIndex?: number) => void;
}

export function ProjectsSection({ onOpenProject }: ProjectsSectionProps) {
  const stackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 w-full rounded-t-[40px] bg-[#EEE9FB] px-5 pt-20 pb-24 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-32 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      <FadeIn delay={0} y={40}>
        <h2 className="hero-heading font-display mb-12 py-2 text-center text-[clamp(3.5rem,12.5vw,160px)] leading-[1.08] sm:mb-16 md:mb-20">
          پروژه‌ها
        </h2>
      </FadeIn>

      <div ref={stackRef} className="relative mx-auto w-full max-w-6xl pb-12">
        {PROJECTS.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={PROJECTS.length}
            progress={scrollYProgress}
            onOpenProject={onOpenProject}
          />
        ))}
      </div>
    </section>
  );
}
