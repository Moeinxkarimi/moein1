import { AnimatedText } from './AnimatedText';
import { ContactButton } from './ContactButton';
import { FadeIn } from './FadeIn';

const SPRITE_SHEET_URL = `${import.meta.env.BASE_URL}assets/about-sprites.webp`;

const SHEET_SIZE = 2048;

interface SpriteCropProps {
  boxW: number;
  boxH: number;
  boxX: number;
  boxY: number;
  alt: string;
  className?: string;
}

function SpriteCrop({ boxW, boxH, boxX, boxY, alt, className = '' }: SpriteCropProps) {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ aspectRatio: `${boxW} / ${boxH}` }}
    >
      <img
        src={SPRITE_SHEET_URL}
        alt={alt}
        draggable={false}
        className="pointer-events-none absolute max-w-none select-none"
        style={{
          width: `${(SHEET_SIZE / boxW) * 100}%`,
          height: 'auto',
          left: `${(-boxX / boxW) * 100}%`,
          top: `${(-boxY / boxH) * 100}%`,
        }}
      />
    </div>
  );
}

interface AboutSectionProps {
  onOpenContact: () => void;
}

export function AboutSection({ onOpenContact }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#EEE9FB] px-5 py-20 sm:px-8 md:px-10"
    >
      {/* Top-left: Violet bat */}
      <div className="pointer-events-none absolute left-[1%] top-[4%] z-0 w-[120px] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]">
        <FadeIn delay={0.1} x={-80} y={0} duration={0.9}>
          <SpriteCrop boxW={988} boxH={604} boxX={20} boxY={192} alt="خفاش بنفش سه‌بعدی براق" />
        </FadeIn>
      </div>

      {/* Bottom-left: Lilac candle */}
      <div className="pointer-events-none absolute bottom-[8%] left-[3%] z-0 w-[100px] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]">
        <FadeIn delay={0.25} x={-80} y={0} duration={0.9}>
          <SpriteCrop boxW={580} boxH={884} boxX={228} boxY={1096} alt="شمع یاسی سه‌بعدی براق" />
        </FadeIn>
      </div>

      {/* Top-right: Purple potion bottle */}
      <div className="pointer-events-none absolute right-[1%] top-[4%] z-0 w-[120px] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]">
        <FadeIn delay={0.15} x={80} y={0} duration={0.9}>
          <SpriteCrop
            boxW={652}
            boxH={856}
            boxX={1208}
            boxY={84}
            alt="بطری معجون بنفش سه‌بعدی براق"
          />
        </FadeIn>
      </div>

      {/* Bottom-right: Violet pointer arrow */}
      <div className="pointer-events-none absolute bottom-[8%] right-[3%] z-0 w-[130px] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]">
        <FadeIn delay={0.3} x={80} y={0} duration={0.9}>
          <SpriteCrop
            boxW={632}
            boxH={784}
            boxX={1224}
            boxY={1160}
            alt="نشانگر بنفش سه‌بعدی براق"
          />
        </FadeIn>
      </div>

      {/* Center Content */}
      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn delay={0} y={40}>
            <h2 className="hero-heading font-display py-2 text-center text-[clamp(3.5rem,12.5vw,160px)] leading-[1.08]">
              درباره من
            </h2>
          </FadeIn>

          <AnimatedText
            text="با بیش از پنج سال تجربه در طراحی، تمرکز من روی برندینگ، طراحی وب و تجربه کاربری است. از همکاری با کسب‌وکارهایی که می‌خواهند متمایز دیده شوند و بهترین تصویر خود را ارائه دهند واقعاً لذت می‌برم. بیایید با هم یک اثر فوق‌العاده بسازیم!"
            className="max-w-[580px] text-center text-[clamp(1.05rem,2vw,1.4rem)] font-medium leading-[1.9] text-[#1A0A2A]"
          />
        </div>

        <FadeIn delay={0.2} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
}
