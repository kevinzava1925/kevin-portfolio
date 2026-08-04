import { Fragment, useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

type AnimatedTextProps = {
  text: string;
  className?: string;
  style?: React.CSSProperties;
};

function Character({
  char,
  progress,
  range,
}: {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <span className="relative inline-block">
      <span className="opacity-0">{char}</span>
      <motion.span className="absolute left-0 top-0" style={{ opacity }}>
        {char}
      </motion.span>
    </span>
  );
}

export default function AnimatedText({ text, className, style }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.2'],
  });

  // Characters are laid out as inline blocks, so they are grouped into
  // non-breaking words to stop the paragraph wrapping mid-word.
  const words = text.split(' ');
  const totalCharacters = text.replace(/ /g, '').length;
  let charIndex = 0;

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, wordIndex) => {
        const characters = [...word].map((char) => {
          const start = charIndex / totalCharacters;
          const end = (charIndex + 1) / totalCharacters;
          charIndex += 1;
          return { char, range: [start, end] as [number, number] };
        });

        // The separating space has to sit outside the inline-block word,
        // otherwise it collapses and the sentence runs together.
        return (
          <Fragment key={wordIndex}>
            <span className="inline-block whitespace-nowrap">
              {characters.map((item, index) => (
                <Character
                  key={index}
                  char={item.char}
                  progress={scrollYProgress}
                  range={item.range}
                />
              ))}
            </span>
            {wordIndex < words.length - 1 ? ' ' : null}
          </Fragment>
        );
      })}
    </p>
  );
}
