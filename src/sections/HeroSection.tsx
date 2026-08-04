import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import { asset } from '../lib/asset';
import { HERO_TAGLINE, NAV_LINKS } from '../data/site';

export default function HeroSection() {
  return (
    <section
      className="relative flex h-screen flex-col bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      <FadeIn as="nav" delay={0} y={-20} className="px-5 pt-6 sm:px-6 md:px-10 md:pt-8">
        <ul className="flex items-center justify-between">
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="text-xs font-medium uppercase tracking-wider text-[#D7E2EA] transition-opacity duration-200 hover:opacity-70 sm:text-sm md:text-lg lg:text-[1.4rem]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </FadeIn>

      <div className="overflow-hidden px-5 sm:px-6 md:px-10">
        <FadeIn
          as="h1"
          delay={0.15}
          y={40}
          className="hero-heading mt-6 w-full whitespace-nowrap text-[12.5vw] font-black uppercase leading-none tracking-tight sm:mt-4 sm:text-[12vw] md:-mt-3 md:text-[12.5vw] lg:text-[13vw]"
        >
          Hi, i&apos;m Kevin
        </FadeIn>
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 px-5 pb-7 sm:px-6 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn
          delay={0.35}
          y={20}
          className="relative z-20 max-w-[150px] sm:max-w-[220px] md:max-w-[260px]"
        >
          <p
            className="font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            {HERO_TAGLINE}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20} className="relative z-20">
          <ContactButton />
        </FadeIn>
      </div>

      {/* Framer Motion writes its own transform, so the centering translate has
          to live on a plain wrapper rather than on the animated element. */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[340px] -translate-x-1/2 -translate-y-1/2 sm:-bottom-20 sm:top-auto sm:w-[460px] sm:translate-y-0 md:-bottom-24 md:w-[580px] lg:-bottom-28 lg:w-[680px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
          >
            <img
              src={asset('/art/hero-head.webp')}
              alt="Three-dimensional chrome bust that follows the cursor"
              className="w-full select-none"
              draggable={false}
            />
          </Magnet>
        </FadeIn>
      </div>
    </section>
  );
}
