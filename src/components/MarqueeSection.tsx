import { useEffect, useRef, useState } from 'react';

interface MarqueeItem {
  video: string;
  poster: string;
  label: number;
}

const makeItem = (num: number): MarqueeItem => {
  const id = String(num).padStart(2, '0');
  return {
    video: `${import.meta.env.BASE_URL}assets/marquee/${id}.mp4`,
    poster: `${import.meta.env.BASE_URL}assets/marquee/${id}.webp`,
    label: num,
  };
};

const ROW_ONE_ITEMS: MarqueeItem[] = Array.from({ length: 11 }, (_, i) => makeItem(i + 1));
const ROW_TWO_ITEMS: MarqueeItem[] = Array.from({ length: 10 }, (_, i) => makeItem(i + 12));

const TRIPLED_ROW_ONE = [...ROW_ONE_ITEMS, ...ROW_ONE_ITEMS, ...ROW_ONE_ITEMS];
const TRIPLED_ROW_TWO = [...ROW_TWO_ITEMS, ...ROW_TWO_ITEMS, ...ROW_TWO_ITEMS];

// One tile (420px) + gap (12px) = 432px. Shifting left by one full cycle prevents edge gaps.
const ROW_ONE_BASE_SHIFT = -(ROW_ONE_ITEMS.length * 432);
const ROW_TWO_BASE_SHIFT = -(ROW_TWO_ITEMS.length * 432);

function MarqueeTile({ item }: { item: MarqueeItem }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="h-[270px] w-[420px] shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-[#DCD2F6] to-[#C8B7F0]">
      {!failed ? (
        <video
          src={item.video}
          poster={item.poster}
          aria-label={`نمونه موشن سه‌بعدی شماره ${item.label}`}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <img
          src={item.poster}
          alt={`نمونه موشن سه‌بعدی شماره ${item.label}`}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let rafId = 0;

    const updateOffset = () => {
      const node = sectionRef.current;
      if (!node) return;
      const sectionTop = node.getBoundingClientRect().top + window.scrollY;
      const nextOffset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(nextOffset);
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateOffset);
    };

    updateOffset();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const rowOneTranslate = offset - 200;
  const rowTwoTranslate = -(offset - 200);

  return (
    <section
      ref={sectionRef}
      dir="ltr"
      aria-label="گالری حرکتی نمونه‌کارها"
      className="flex w-full flex-col gap-3 overflow-hidden bg-[#EEE9FB] pt-24 pb-10 sm:pt-32 md:pt-40"
    >
      <div
        className="flex w-max gap-3"
        style={{
          marginLeft: `${ROW_ONE_BASE_SHIFT}px`,
          transform: `translateX(${rowOneTranslate}px)`,
          willChange: 'transform',
        }}
      >
        {TRIPLED_ROW_ONE.map((item, i) => (
          <MarqueeTile key={`r1-${i}`} item={item} />
        ))}
      </div>

      <div
        className="flex w-max gap-3"
        style={{
          marginLeft: `${ROW_TWO_BASE_SHIFT}px`,
          transform: `translateX(${rowTwoTranslate}px)`,
          willChange: 'transform',
        }}
      >
        {TRIPLED_ROW_TWO.map((item, i) => (
          <MarqueeTile key={`r2-${i}`} item={item} />
        ))}
      </div>
    </section>
  );
}
