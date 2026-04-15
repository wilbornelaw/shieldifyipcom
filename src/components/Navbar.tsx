'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { SiteLogo } from '@/components/SiteLogo';
import { cn } from '@/lib/utils';
import { ChevronDown, Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();

  const solutionLinks = [
    { href: '/solutions', label: 'Solutions Overview' },
    { href: '/services/trademark', label: 'Trademark Enforcement' },
    { href: '/services/copyright', label: 'Copyright Enforcement' },
    { href: '/services/counterfeit', label: 'Counterfeit Listing Removal' },
    { href: '/services/impersonation', label: 'Impersonation Removal' },
    { href: '/services/brand-abuse', label: 'Brand Abuse & Unauthorized Use' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setSolutionsOpen(false);
  }, [pathname]);

  const navLinks = [
    { href: '/resources', label: 'Resources' },
    { href: '/platforms', label: 'Platforms' },
    { href: '/about', label: 'About' },
  ];

  const isActivePath = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(`${href}/`));

  const solutionsActive =
    pathname === '/solutions' || pathname.startsWith('/services/');

  const desktopLinkClass = (active?: boolean) =>
    cn(
      'inline-flex items-center rounded-full px-3 py-2 text-sm font-medium transition-colors',
      active
        ? 'bg-slate-950 text-white shadow-[0_10px_20px_rgba(15,23,42,0.12)]'
        : 'text-slate-600 hover:text-slate-950'
    );

  return (
    <motion.nav
      animate={{
        opacity: 1,
        y: 0,
        backgroundColor: isScrolled ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.92)',
        boxShadow: isScrolled ? '0 18px 42px rgba(15, 23, 42, 0.08)' : '0 0 0 rgba(15, 23, 42, 0)',
      }}
      className="sticky top-0 z-50 border-b border-slate-200/70 backdrop-blur-xl"
      initial={reducedMotion ? false : { opacity: 0, y: -12 }}
      transition={
        reducedMotion
          ? undefined
          : {
              backgroundColor: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
              boxShadow: { duration: 0.28, ease: [0.22, 1, 0.36, 1] },
              default: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            }
      }
    >
      <div className="max-w-7xl mx-auto px-6 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <motion.div
            className="flex items-center gap-3"
            transition={reducedMotion ? undefined : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            whileHover={reducedMotion ? undefined : { y: -1 }}
          >
            <SiteLogo
              className="max-w-[11.5rem] md:max-w-[14.75rem]"
              imageClassName="max-h-11 md:max-h-12"
              priority
            />
          </motion.div>

          {/* Desktop Navigation */}
          <motion.div
            animate="visible"
            className="hidden md:flex items-center gap-2 rounded-full border border-slate-200/80 bg-white/88 px-3 py-2 shadow-[0_12px_30px_rgba(15,23,42,0.06)]"
            initial={reducedMotion ? false : 'hidden'}
            variants={
              reducedMotion
                ? undefined
                : {
                    hidden: {},
                    visible: {
                      transition: { delayChildren: 0.08, staggerChildren: 0.06 },
                    },
                  }
            }
          >
            <div className="relative">
              <motion.button
                onClick={() => setSolutionsOpen(!solutionsOpen)}
                className={desktopLinkClass(solutionsActive)}
                transition={reducedMotion ? undefined : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                type="button"
                variants={
                  reducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: -6 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
                    }
                }
                whileHover={reducedMotion ? undefined : { y: -1 }}
              >
                Solutions
                <motion.span
                  animate={{ rotate: solutionsOpen ? 180 : 0 }}
                  className={solutionsActive ? 'text-white/80' : 'text-slate-400'}
                  transition={reducedMotion ? undefined : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ChevronDown className="w-4 h-4" />
                </motion.span>
              </motion.button>
              <AnimatePresence>
                {solutionsOpen && (
                  <motion.div
                    animate="visible"
                    className="absolute left-0 top-full z-50 mt-3 w-72 rounded-[1.35rem] border border-slate-200 bg-white p-2.5 shadow-[0_24px_54px_rgba(15,23,42,0.16)]"
                    exit="hidden"
                    initial="hidden"
                    variants={
                      reducedMotion
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: 8 },
                            visible: {
                              opacity: 1,
                              y: 0,
                              transition: {
                                duration: 0.22,
                                ease: [0.22, 1, 0.36, 1],
                                delayChildren: 0.02,
                                staggerChildren: 0.04,
                              },
                            },
                          }
                    }
                  >
                    {solutionLinks.map((item, index) => (
                      <motion.div
                        key={item.href}
                        transition={reducedMotion ? undefined : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        variants={
                          reducedMotion
                            ? undefined
                            : {
                                hidden: { opacity: 0, y: 4 },
                                visible: { opacity: 1, y: 0 },
                              }
                        }
                        whileHover={reducedMotion ? undefined : { x: 2 }}
                      >
                        <Link
                          href={item.href}
                          className={cn(
                            'block rounded-2xl px-4 py-3 text-sm transition-colors',
                            index === 0
                              ? 'border border-slate-900/90 bg-slate-950 font-semibold text-white shadow-[0_12px_24px_rgba(15,23,42,0.12)]'
                              : 'border border-slate-200/90 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-slate-100 hover:text-slate-950'
                          )}
                        >
                          {item.label}
                        </Link>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
            {navLinks.map((item) => (
              <motion.div
                key={item.href}
                transition={reducedMotion ? undefined : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                variants={
                  reducedMotion
                    ? undefined
                    : {
                        hidden: { opacity: 0, y: -6 },
                        visible: { opacity: 1, y: 0, transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] } },
                      }
                }
                whileHover={reducedMotion ? undefined : { y: -1 }}
              >
                <Link href={item.href} className={desktopLinkClass(isActivePath(item.href))}>
                  {item.label}
                </Link>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Button */}
          <motion.div
            className="hidden md:block"
            initial={reducedMotion ? false : { opacity: 0, y: -6 }}
            transition={reducedMotion ? undefined : { delay: 0.18, duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            whileInView={reducedMotion ? undefined : { opacity: 1, y: 0 }}
          >
            <Button asChild className="px-6">
              <Link href="/contact">Submit a Case</Link>
            </Button>
          </motion.div>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2"
            aria-label="Toggle menu"
            transition={reducedMotion ? undefined : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            type="button"
            whileTap={reducedMotion ? undefined : { scale: 0.94 }}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence initial={false}>
          {isOpen && (
            <motion.div
              animate={{ height: 'auto', opacity: 1 }}
              className="md:hidden overflow-hidden"
              exit={{ height: 0, opacity: 0 }}
              initial={{ height: 0, opacity: 0 }}
              transition={reducedMotion ? undefined : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.div
                animate="visible"
                className="mt-4 rounded-[1.5rem] border border-slate-200/80 bg-white/96 p-4 shadow-[0_18px_36px_rgba(15,23,42,0.08)]"
                initial={reducedMotion ? false : 'hidden'}
                variants={
                  reducedMotion
                    ? undefined
                    : {
                        hidden: {},
                        visible: {
                          transition: { delayChildren: 0.04, staggerChildren: 0.04 },
                        },
                      }
                }
              >
                <div className="flex flex-col gap-3">
                  <motion.div
                    variants={
                      reducedMotion
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: -4 },
                            visible: { opacity: 1, y: 0 },
                          }
                    }
                  >
                    <button
                      onClick={() => setSolutionsOpen(!solutionsOpen)}
                      className="flex w-full items-center gap-1 text-left text-sm text-slate-600"
                      type="button"
                    >
                      Solutions
                      <motion.span
                        animate={{ rotate: solutionsOpen ? 180 : 0 }}
                        transition={reducedMotion ? undefined : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence>
                      {solutionsOpen && (
                        <motion.div
                          animate={{ height: 'auto', opacity: 1 }}
                          className="mt-3 overflow-hidden"
                          exit={{ height: 0, opacity: 0 }}
                          initial={{ height: 0, opacity: 0 }}
                          transition={reducedMotion ? undefined : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <div className="space-y-2">
                            {solutionLinks.map((item, index) => (
                              <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                  'block rounded-xl border px-3 py-2 text-sm',
                                  index === 0
                                    ? 'border-slate-900 bg-slate-950 text-white'
                                    : 'border-slate-200 bg-slate-50 text-slate-700'
                                )}
                              >
                                {item.label}
                              </Link>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                  {navLinks.map((item) => (
                    <motion.div
                      key={item.href}
                      variants={
                        reducedMotion
                          ? undefined
                          : {
                              hidden: { opacity: 0, y: -4 },
                              visible: { opacity: 1, y: 0 },
                            }
                      }
                    >
                      <Link
                        href={item.href}
                        className={cn(
                          'block rounded-xl px-3 py-2 text-sm font-medium',
                          isActivePath(item.href) ? 'bg-slate-950 text-white' : 'bg-slate-50 text-slate-600'
                        )}
                      >
                        {item.label}
                      </Link>
                    </motion.div>
                  ))}
                  <motion.div
                    variants={
                      reducedMotion
                        ? undefined
                        : {
                            hidden: { opacity: 0, y: -4 },
                            visible: { opacity: 1, y: 0 },
                          }
                    }
                  >
                    <Button asChild className="mt-2 w-full">
                      <Link href="/contact">Submit a Case</Link>
                    </Button>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.nav>
  );
}
