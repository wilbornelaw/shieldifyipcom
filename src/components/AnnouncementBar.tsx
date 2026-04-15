import Link from 'next/link';
import { KeyRound, Mail } from 'lucide-react';

export function AnnouncementBar() {
  return (
    <div className="border-b border-white/5 bg-slate-950 px-4 py-2.5 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/78">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-end gap-3 sm:gap-5">
        <Link
          href="/platform-logins"
          className="inline-flex items-center gap-2 rounded-full px-2 py-0.5 text-white transition-colors hover:text-cyan-100"
        >
          <KeyRound className="h-3.5 w-3.5 text-white" />
          <span>Platform Logins</span>
        </Link>
        <span aria-hidden="true" className="hidden h-3.5 w-px bg-white/10 sm:block" />
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 rounded-full px-2 py-0.5 text-white transition-colors hover:text-cyan-100"
        >
          <Mail className="h-3.5 w-3.5 text-white" />
          <span>Contact Us</span>
        </Link>
      </div>
    </div>
  );
}
