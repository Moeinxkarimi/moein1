import { motion, useScroll, useTransform } from 'framer-motion';
import type { MotionValue } from 'framer-motion';
import { useRef } from 'react';

interface AnimatedWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function AnimatedWord({ word, progress, range }: AnimatedWordProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="invisible" aria-hidden="true">
        {word}
      </span>
      <motion.span style={{ opacity }} className="absolute inset-0">
        {word}
      </motion.span>
    </span>
  );
}

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 0.85', 'end 0.35'],
  });

  // Animate word-by-word so Persian cursive letter shaping stays fully connected
  const words = text.split(/\s+/).filter(Boolean);
  const total = words.length;

  return (
    <p ref={containerRef} className={className} aria-label={text}>
      {words.map((word, i) => {
        const start = Math.max(0, Math.min(0.92, i / total - 0.08));
        const end = Math.max(start + 0.04, Math.min(1, (i + 1) / total + 0.04));
        return (
          <span key={`${word}-${i}`}>
            <AnimatedWord word={word} progress={scrollYProgress} range={[start, end]} />
            {i < total - 1 ? ' ' : ''}
          </span>
        );
      })}
    </p>
  );
}
