import Image from 'next/image';
import Link from 'next/link';
import footerLogo from '../../ShieldifyIPLogoFooter.png';

export function Footer() {
  return (
    <footer className="relative bg-slate-950 py-24 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,_rgba(34,211,238,0.14),_transparent_40%),radial-gradient(circle_at_80%_70%,_rgba(59,130,246,0.1),_transparent_45%)]" />
      <div className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-14 border-b border-white/8 pb-14 md:grid-cols-[1.4fr_repeat(3,minmax(0,1fr))]">
          <div className="max-w-sm">
            <Link href="/" className="mb-5 inline-flex max-w-[12.5rem] items-center md:max-w-[15rem]">
              <Image
                src={footerLogo}
                alt="Shieldify IP"
                className="h-auto w-auto max-w-full object-contain"
                sizes="(min-width: 768px) 15rem, 12.5rem"
              />
            </Link>
            <p className="text-sm leading-7 text-slate-400">
              Platform-aware brand protection and intellectual property enforcement for legal,
              compliance, and brand-risk teams operating across digital channels.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-slate-300">
              Explore
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/solutions" className="text-slate-400 transition-colors hover:text-white">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/platforms" className="text-slate-400 transition-colors hover:text-white">
                  Platforms
                </Link>
              </li>
              <li>
                <Link href="/resources" className="text-slate-400 transition-colors hover:text-white">
                  Resources
                </Link>
              </li>
              <li>
                <Link href="/#process" className="text-slate-400 transition-colors hover:text-white">
                  Process
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-slate-300">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/about" className="text-slate-400 transition-colors hover:text-white">
                  Why Shieldify IP
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-400 transition-colors hover:text-white">
                  Contact
                </Link>
              </li>
              <li>
                <a href="mailto:info@shieldifyip.com" className="text-slate-400 transition-colors hover:text-white">
                  Support
                </a>
              </li>
              <li>
                <Link href="/documentation" className="text-slate-400 transition-colors hover:text-white">
                  Documentation
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-slate-400 transition-colors hover:text-white">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/help-center" className="text-slate-400 transition-colors hover:text-white">
                  Help Center
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-[0.78rem] font-semibold uppercase tracking-[0.18em] text-slate-300">
              Get in touch
            </h3>
            <p className="mb-2 text-sm text-slate-400">
              <a href="mailto:info@shieldifyip.com" className="transition-colors hover:text-white">
                info@shieldifyip.com
              </a>
            </p>
            <p className="text-sm text-slate-400">
              Global support with structured intake and platform-specific escalation guidance.
            </p>
          </div>
        </div>

        <div className="pt-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <p className="text-sm text-slate-500">
              &copy; {new Date().getFullYear()} Shieldify IP. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy" className="text-slate-400 transition-colors hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/user-agreement" className="text-slate-400 transition-colors hover:text-white">
                User Agreement
              </Link>
              <Link href="/terms" className="text-slate-400 transition-colors hover:text-white">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
