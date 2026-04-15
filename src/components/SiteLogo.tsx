import Image from 'next/image';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import shieldifyLogo from '../../ShieldifyIPLogo.png';

type SiteLogoProps = {
  href?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export function SiteLogo({
  href = '/',
  className,
  imageClassName,
  priority = false,
}: SiteLogoProps) {
  return (
    <Link href={href} className={cn('inline-flex items-center', className)}>
      <Image
        src={shieldifyLogo}
        alt="Shieldify IP"
        className={cn('h-auto w-auto max-w-full object-contain', imageClassName)}
        priority={priority}
        sizes="(min-width: 768px) 15rem, 11rem"
      />
    </Link>
  );
}
