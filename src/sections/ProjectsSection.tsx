import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionStyle } from 'framer-motion';
import FadeIn from '../components/FadeIn';
import LiveProjectButton from '../components/LiveProjectButton';
import { asset } from '../lib/asset';
import { PROJECTS, type Project } from '../data/projects';

type CardProps = {
  project: Project;
  index: number;
  total: number;
  progress: ReturnType<typeof useScroll>['scrollYProgress'];
};

function ProjectCard({ project, index, total, progress }: CardProps) {
  const targetScale = 1 - (total - 1 - index) * 0.03;
  const scale = useTransform(progress, [index / total, 1], [1, targetScale]);

  return (
    // The wrapper is what sticks, and its sticky range is bounded by the shared
    // parent rather than by itself — so every card that has been reached stays
    // pinned while later cards slide up over it, building the stack.
    <div className="sticky top-0 flex h-screen items-center justify-center">
      <motion.article
        className="relative w-full rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
        style={
          {
            scale,
            top: `${index * 18}px`,
          } as MotionStyle
        }
      >
        <div className="flex flex-wrap items-start justify-between gap-3 px-2 pb-4 sm:gap-4 sm:px-4 sm:pb-6 md:pb-8">
          <div className="flex items-start gap-3 sm:gap-6">
            <span
              className="hero-heading shrink-0 font-black leading-none"
              style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
            >
              {project.number}
            </span>
            <div className="flex flex-col gap-1 pt-1 sm:gap-2 sm:pt-2">
              <span className="text-[0.65rem] font-light uppercase tracking-[0.2em] text-[#D7E2EA] opacity-60 sm:text-xs">
                {project.category}
              </span>
              <h3
                className="font-medium uppercase leading-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.15rem, 2.6vw, 2.4rem)' }}
              >
                {project.name}
              </h3>
              <p
                className="line-clamp-3 max-w-xl font-light leading-relaxed text-[#D7E2EA] opacity-60 sm:line-clamp-none"
                style={{ fontSize: 'clamp(0.75rem, 1.2vw, 1rem)' }}
              >
                {project.summary}
              </p>
              <ul className="mt-1 hidden flex-wrap gap-2 md:flex">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-[#D7E2EA]/30 px-3 py-1 text-[0.65rem] font-light uppercase tracking-wider text-[#D7E2EA] opacity-70"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="shrink-0">
            <LiveProjectButton href={project.live} project={project.name} />
          </div>
        </div>

        {/* One wide frame on phones — the three-image collage below needs more
            width before its thumbnails are legible. */}
        <img
          src={asset(project.images.colOneTop)}
          alt={`${project.name} interface`}
          loading="lazy"
          className="h-[19vh] w-full rounded-[28px] object-cover object-top sm:hidden"
        />

        {/* Image heights are in vh so a card always stays shorter than the
            viewport; a card taller than its wrapper leaves sticky no travel and
            the stack stops working. */}
        <div className="hidden gap-3 sm:flex sm:gap-4">
          <div className="flex w-[40%] flex-col gap-3 sm:gap-4">
            <img
              src={asset(project.images.colOneTop)}
              alt={`${project.name} interface`}
              loading="lazy"
              className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(105px, 13vh, 200px)' }}
            />
            <img
              src={asset(project.images.colOneBottom)}
              alt={`${project.name} interface`}
              loading="lazy"
              className="w-full rounded-[40px] object-cover sm:rounded-[50px] md:rounded-[60px]"
              style={{ height: 'clamp(135px, 21vh, 300px)' }}
            />
          </div>
          {/* Absolute fill, so a portrait screenshot crops to the row height set
              by the left column instead of dictating it from its aspect ratio. */}
          <div className="relative w-[60%] overflow-hidden rounded-[40px] sm:rounded-[50px] md:rounded-[60px]">
            <img
              src={asset(project.images.colTwo)}
              alt={`${project.name} interface`}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pb-16 pt-20 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pb-20 md:-mt-14 md:rounded-t-[60px] md:px-10"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading mb-10 text-center font-black uppercase leading-none tracking-tight sm:mb-14 md:mb-20"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Project
      </FadeIn>

      <div ref={containerRef} className="mx-auto max-w-6xl">
        {PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.number}
            project={project}
            index={index}
            total={PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
