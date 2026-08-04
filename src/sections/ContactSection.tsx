import { ArrowUpRight, Mail, MessageCircle, Phone } from 'lucide-react';
import ContactButton from '../components/ContactButton';
import FadeIn from '../components/FadeIn';
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  WHATSAPP_HREF,
} from '../data/site';

const CHANNELS = [
  { icon: Mail, label: 'Email', value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Phone, label: 'Phone', value: CONTACT_PHONE_DISPLAY, href: CONTACT_PHONE_HREF },
  {
    icon: MessageCircle,
    label: 'WhatsApp',
    value: CONTACT_PHONE_DISPLAY,
    href: WHATSAPP_HREF,
    external: true,
  },
];

export default function ContactSection() {
  // The section is raised above the sticky project stack, which is still pinned
  // when this comes into view and would otherwise paint over the heading.
  return (
    <section
      id="contact"
      className="relative z-20 bg-[#0C0C0C] px-5 pb-12 pt-16 sm:px-8 sm:pt-20 md:px-10 md:pb-16"
    >
      <FadeIn
        as="h2"
        y={40}
        className="hero-heading mb-12 text-center font-black uppercase leading-none tracking-tight sm:mb-16 md:mb-20"
        style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
      >
        Contact
      </FadeIn>

      <div className="mx-auto max-w-3xl">
        {CHANNELS.map((channel, index) => (
          <FadeIn key={channel.label} delay={index * 0.1}>
            <a
              href={channel.href}
              {...(channel.external ? { target: '_blank', rel: 'noreferrer' } : {})}
              className="group flex items-center gap-3 border-t border-[#D7E2EA]/15 py-5 transition-opacity duration-200 hover:opacity-70 sm:gap-6 sm:py-7"
            >
              <channel.icon
                className="h-5 w-5 shrink-0 text-[#D7E2EA] sm:h-6 sm:w-6"
                strokeWidth={1.5}
              />
              {/* Label sits above the value on phones; a side-by-side row leaves
                  too little width for an email address and truncates it. */}
              <span className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-6">
                <span className="text-[0.6rem] font-light uppercase tracking-[0.2em] text-[#D7E2EA] opacity-60 sm:w-32 sm:shrink-0 sm:text-xs">
                  {channel.label}
                </span>
                <span
                  className="min-w-0 break-all font-medium text-[#D7E2EA] sm:break-normal"
                  style={{ fontSize: 'clamp(0.9rem, 2vw, 1.5rem)' }}
                >
                  {channel.value}
                </span>
              </span>
              <ArrowUpRight
                className="h-4 w-4 shrink-0 text-[#D7E2EA] opacity-40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-5 sm:w-5"
                strokeWidth={2}
              />
            </a>
          </FadeIn>
        ))}
      </div>

      <FadeIn delay={0.35} className="mt-12 flex justify-center sm:mt-16">
        <ContactButton label="Start a Project" />
      </FadeIn>
    </section>
  );
}
