import { useState } from 'react';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';
import { Magnet } from './Magnet';

const HERO_PORTRAIT_URL = `${import.meta.env.BASE_URL}assets/hero-portrait.webp`;

interface HeroSectionProps {
  onOpenContact: () => void;
}

export function HeroSection({ onOpenContact }: HeroSectionProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);

  return (
    <section
      className="relative flex h-screen min-h-[600px] w-full flex-col justify-between bg-[#EEE9FB]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navbar & Massive Gradient Heading */}
      <div className="relative z-0 flex flex-col">
        <FadeIn delay={0} y={-20}>
          <nav
            aria-label="منوی اصلی"
            className="flex w-full items-center justify-between px-6 pt-6 md:px-10 md:pt-8"
          >
            <a
              href="#about"
              className="text-sm font-medium text-[#1A0A2A] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              درباره من
            </a>
            <a
              href="#services"
              className="text-sm font-medium text-[#1A0A2A] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              تعرفه
            </a>
            <a
              href="#projects"
              className="text-sm font-medium text-[#1A0A2A] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              پروژه‌ها
            </a>
            <button
              type="button"
              onClick={onOpenContact}
              className="cursor-pointer bg-transparent text-sm font-medium text-[#1A0A2A] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
            >
              تماس
            </button>
          </nav>
        </FadeIn>

        <div className="mt-6 w-full overflow-hidden sm:mt-4 md:mt-0">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading font-display w-full whitespace-nowrap py-2 text-center text-[clamp(3.4rem,13.5vw,15rem)] leading-[1.08] select-none">
              سلام، من معینم
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic 3D Portrait */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[289px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 sm:bottom-0 sm:top-auto sm:w-[372px] sm:translate-y-0 md:w-[454px] lg:w-[562px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            {!portraitFailed ? (
              <img
                src={HERO_PORTRAIT_URL}
                alt="پرتره سه‌بعدی معین"
                draggable={false}
                onError={() => setPortraitFailed(true)}
                className="block h-auto w-full select-none object-contain"
              />
            ) : (
              <div className="mx-auto flex aspect-[8/9] w-full items-center justify-center rounded-t-[80px] bg-gradient-to-b from-[#973EE5]/30 via-[#360D58]/20 to-transparent">
                <span className="hero-heading font-display text-6xl">م</span>
              </div>
            )}
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Tagline & CTA */}
      <div className="relative z-20 flex w-full items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p className="max-w-[180px] text-[clamp(0.8rem,1.45vw,1.5rem)] font-light leading-relaxed text-[#1A0A2A] sm:max-w-[240px] md:max-w-[300px]">
            هنرمند سه‌بعدی که داستان‌های نیمه‌شب را زنده می‌کند
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
