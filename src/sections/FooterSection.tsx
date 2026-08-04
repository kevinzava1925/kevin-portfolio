import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/projects';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  HERO_TAGLINE,
  NAV_LINKS,
  WHATSAPP_HREF,
} from '../data/site';

const linkClass =
  'inline-flex items-center gap-1 text-sm font-light text-[#D7E2EA] opacity-60 transition-opacity duration-200 hover:opacity-100';

const headingClass =
  'mb-4 text-[0.6rem] font-medium uppercase tracking-[0.2em] text-[#D7E2EA] opacity-40 sm:text-xs';

export default function FooterSection() {
  return (
    <footer className="relative z-20 bg-[#0C0C0C] px-5 pb-8 pt-4 sm:px-8 md:px-10">
      <div className="mx-auto max-w-6xl">
        {/* Two columns on phones, otherwise the four blocks stack into a very
            long scroll at the end of the page. */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-[#D7E2EA]/15 pt-10 sm:gap-12 md:grid-cols-5 md:pt-14">
          <div className="col-span-2">
            <p
              className="hero-heading font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(2.75rem, 8vw, 5rem)' }}
            >
              Kevin
            </p>
            <p
              className="mt-4 max-w-xs font-light uppercase leading-snug tracking-wide text-[#D7E2EA] opacity-60"
              style={{ fontSize: 'clamp(0.7rem, 1.2vw, 0.9rem)' }}
            >
              {HERO_TAGLINE}
            </p>
            <p className="mt-5 text-[0.6rem] font-light uppercase tracking-[0.2em] text-[#D7E2EA] opacity-40 sm:text-xs">
              Harare, Zimbabwe
            </p>
          </div>

          <nav>
            <h3 className={headingClass}>Navigate</h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={linkClass}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className={headingClass}>Selected Work</h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              {PROJECTS.map((project) => (
                <li key={project.name}>
                  {/* Deployed builds link out; the rest point back at the cards. */}
                  {project.live ? (
                    <a href={project.live} target="_blank" rel="noreferrer" className={linkClass}>
                      {project.name}
                      <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                    </a>
                  ) : (
                    <a href="#projects" className={linkClass}>
                      {project.name}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
            <h3 className={headingClass}>Get In Touch</h3>
            <ul className="flex flex-col gap-2.5 sm:gap-3">
              <li>
                <a href={`mailto:${CONTACT_EMAIL}`} className={`${linkClass} break-all`}>
                  {CONTACT_EMAIL}
                </a>
              </li>
              <li>
                <a href={CONTACT_PHONE_HREF} className={linkClass}>
                  {CONTACT_PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={WHATSAPP_HREF} target="_blank" rel="noreferrer" className={linkClass}>
                  WhatsApp
                  <ArrowUpRight className="h-3 w-3" strokeWidth={2} />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col-reverse gap-4 border-t border-[#D7E2EA]/15 pt-6 sm:flex-row sm:items-center sm:justify-between md:mt-14">
          <p className="text-[0.6rem] font-light uppercase tracking-[0.2em] text-[#D7E2EA] opacity-40 sm:text-xs">
            © {new Date().getFullYear()} Kevin · Full-Stack Developer
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="group inline-flex items-center gap-2 self-start text-[0.6rem] font-medium uppercase tracking-[0.2em] text-[#D7E2EA] opacity-60 transition-opacity duration-200 hover:opacity-100 sm:self-auto sm:text-xs"
          >
            Back to top
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              strokeWidth={2}
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
