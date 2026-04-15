'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { MotionReveal } from '@/components/motion';
import { cn } from '@/lib/utils';
import type { HomepagePartnerLogo } from '@/lib/partner-types';
import acbLogo from '../../image.png';
import weilaiyaLogo from '../../image1.png';
import feCreditLogo from '../../image2.png';
import vpbankLogo from '../../image3.png';
import tpbankLogo from '../../image4.png';
import manulifeLogo from '../../image5.png';
import sunnyVietnamLogo from '../../image6.png';

type LogoDef = {
  logoUrl: string;
  name: string;
  widthClass?: string;
};

const fallbackLogos: LogoDef[] = [
  { logoUrl: sunnyVietnamLogo.src, name: 'Sunny Vietnam', widthClass: 'w-[10.5rem] md:w-[12rem]' },
  { logoUrl: manulifeLogo.src, name: 'Manulife', widthClass: 'w-[11rem] md:w-[13rem]' },
  { logoUrl: weilaiyaLogo.src, name: 'Weilaiya', widthClass: 'w-[7.75rem] md:w-[9rem]' },
  { logoUrl: feCreditLogo.src, name: 'FE Credit', widthClass: 'w-[9rem] md:w-[10rem]' },
  { logoUrl: vpbankLogo.src, name: 'VPBank', widthClass: 'w-[11rem] md:w-[13.5rem]' },
  { logoUrl: tpbankLogo.src, name: 'TPBank', widthClass: 'w-[10.5rem] md:w-[12rem]' },
  { logoUrl: acbLogo.src, name: 'ACB', widthClass: 'w-[9.5rem] md:w-[11rem]' },
];

export function HeroTrustMarquee({
  partners,
}: {
  partners?: HomepagePartnerLogo[];
}) {
  const reducedMotion = useReducedMotion() ?? false;
  const logos: LogoDef[] =
    partners && partners.length > 0
      ? partners.map((partner) => ({
          logoUrl: partner.logoUrl,
          name: partner.name,
        }))
      : fallbackLogos;

  return (
    <MotionReveal className="mt-14 md:mt-16" distance={14} inView={false}>
      <div className="space-y-5">
        <p className="text-center text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-cyan-100/74">
          Trusted by companies:
        </p>

        <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <motion.div
            animate={reducedMotion ? undefined : { x: ['0%', '-50%'] }}
            className="flex w-max items-center gap-10 md:gap-14"
            transition={
              reducedMotion
                ? undefined
                : {
                    duration: 34,
                    ease: 'linear',
                    repeat: Number.POSITIVE_INFINITY,
                  }
            }
          >
            {[0, 1].map((loopIndex) =>
              logos.map(({ logoUrl, name, widthClass }) => (
                <div
                  key={`${name}-${loopIndex}`}
                  aria-label={name}
                  className={cn(
                    'flex h-16 items-center justify-center md:h-20',
                    widthClass || 'w-[9.5rem] px-3 md:w-[11.5rem] md:px-4'
                  )}
                  role="img"
                >
                  <img
                    src={logoUrl}
                    alt={name}
                    className="h-auto max-h-full w-auto max-w-full object-contain"
                    loading="lazy"
                  />
                </div>
              ))
            )}
          </motion.div>
        </div>
      </div>
    </MotionReveal>
  );
}
