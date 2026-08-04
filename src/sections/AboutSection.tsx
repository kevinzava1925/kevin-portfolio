import AnimatedText from '../components/AnimatedText';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import { asset } from '../lib/asset';
import { ABOUT_TEXT } from '../data/site';

// Phones get small corner objects: at full size the top pair collides with the
// heading and the bottom pair crowds the button. The insets stay well inside the
// edge because these slide in 80px horizontally, and the section clips overflow —
// an object parked entirely outside the clip box never registers as in view, so
// it would never fade in at all.
const DECORATIONS = [
  {
    src: '/art/deco-moon.webp',
    alt: '',
    className:
      'absolute top-[2%] left-[4%] w-[78px] sm:top-[4%] sm:left-[2%] sm:w-[160px] md:left-[4%] md:w-[210px]',
    delay: 0.1,
    x: -80,
  },
  {
    src: '/art/deco-cubes.webp',
    alt: '',
    className:
      'absolute bottom-[3%] left-[4%] w-[70px] sm:bottom-[8%] sm:left-[6%] sm:w-[140px] md:left-[10%] md:w-[180px]',
    delay: 0.25,
    x: -80,
  },
  {
    src: '/art/deco-torus.webp',
    alt: '',
    className:
      'absolute top-[2%] right-[4%] w-[78px] sm:top-[4%] sm:right-[2%] sm:w-[160px] md:right-[4%] md:w-[210px]',
    delay: 0.15,
    x: 80,
  },
  {
    src: '/art/deco-cluster.webp',
    alt: '',
    className:
      'absolute bottom-[3%] right-[4%] w-[84px] sm:bottom-[8%] sm:right-[6%] sm:w-[170px] md:right-[10%] md:w-[220px]',
    delay: 0.3,
    x: 80,
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center justify-center bg-[#0C0C0C] px-5 py-20 sm:px-8 md:px-10"
      style={{ overflowX: 'clip' }}
    >
      {DECORATIONS.map((item) => (
        <FadeIn
          key={item.src}
          delay={item.delay}
          duration={0.9}
          x={item.x}
          y={0}
          className={`pointer-events-none ${item.className}`}
        >
          <img src={asset(item.src)} alt={item.alt} className="w-full select-none" draggable={false} />
        </FadeIn>
      ))}

      <div className="relative z-10 flex flex-col items-center gap-16 sm:gap-20 md:gap-24">
        <div className="flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
          <FadeIn
            as="h2"
            delay={0}
            y={40}
            className="hero-heading text-center font-black uppercase leading-none tracking-tight"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
          >
            About me
          </FadeIn>

          <AnimatedText
            text={ABOUT_TEXT}
            className="max-w-[560px] text-center font-medium leading-relaxed text-[#D7E2EA]"
            style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}
          />
        </div>

        <ContactButton />
      </div>
    </section>
  );
}
