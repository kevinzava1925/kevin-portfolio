import { useEffect, useRef, useState } from 'react';
import { asset } from '../lib/asset';
import { MARQUEE_ROW_ONE, MARQUEE_ROW_TWO } from '../data/site';

function Row({ images, direction, offset }: { images: string[]; direction: 1 | -1; offset: number }) {
  const tiles = [...images, ...images, ...images];

  return (
    <div
      className="flex gap-2 sm:gap-3"
      style={{ transform: `translateX(${direction * (offset - 200)}px)`, willChange: 'transform' }}
    >
      {tiles.map((src, index) => (
        <img
          key={`${src}-${index}`}
          src={asset(src)}
          alt=""
          loading="lazy"
          // Tiles stay narrower than the phone viewport so several are in frame
          // and the row still reads as a moving strip rather than one big image.
          className="h-[140px] w-[218px] shrink-0 rounded-xl object-cover ring-1 ring-white/10 sm:h-[190px] sm:w-[296px] sm:rounded-2xl md:h-[270px] md:w-[420px]"
        />
      ))}
    </div>
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const node = sectionRef.current;
      if (!node) return;
      const sectionTop = node.offsetTop;
      setOffset((window.scrollY - sectionTop + window.innerHeight) * 0.3);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C] pb-10 pt-20 sm:pt-32 md:pt-40"
      style={{ overflowX: 'clip' }}
    >
      <div className="flex flex-col gap-2 sm:gap-3">
        <Row images={MARQUEE_ROW_ONE} direction={1} offset={offset} />
        <Row images={MARQUEE_ROW_TWO} direction={-1} offset={offset} />
      </div>
    </section>
  );
}
