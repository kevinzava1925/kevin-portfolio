import { ArrowUpRight, Mail } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/site';

type LiveProjectButtonProps = {
  href?: string | null;
  project?: string;
  label?: string;
};

export default function LiveProjectButton({
  href,
  project,
  label = 'Live Project',
}: LiveProjectButtonProps) {
  const shared =
    'inline-flex items-center gap-1.5 rounded-full border-2 border-[#D7E2EA] px-4 py-2 text-[0.65rem] font-medium uppercase tracking-widest text-[#D7E2EA] transition-colors duration-200 hover:bg-[#D7E2EA]/10 sm:gap-2 sm:px-10 sm:py-3.5 sm:text-base';

  const icon = 'h-3 w-3 sm:h-4 sm:w-4';

  // Client builds are not all publicly reachable, so those cards invite a
  // walkthrough instead of linking nowhere.
  if (!href) {
    const subject = encodeURIComponent(
      project ? `Demo request — ${project}` : 'Demo request',
    );
    return (
      <a href={`mailto:${CONTACT_EMAIL}?subject=${subject}`} className={shared}>
        Request Demo
        <Mail className={icon} strokeWidth={2} />
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noreferrer" className={shared}>
      {label}
      <ArrowUpRight className={icon} strokeWidth={2} />
    </a>
  );
}
