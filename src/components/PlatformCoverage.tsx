import Image, { type StaticImageData } from 'next/image';
import {
  Facebook,
  Globe,
  Hash,
  Instagram,
  Monitor,
  Music2,
  Play,
  ShoppingBag,
} from 'lucide-react';
import { MotionItem, MotionSection, MotionStagger } from '@/components/motion';
import threadsLogo from '../../Threads_logo.png';

type PlatformTone =
  | 'facebook'
  | 'instagram'
  | 'tiktok'
  | 'youtube'
  | 'threads'
  | 'neutral';

type PlatformItem = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  logoAsset?: StaticImageData;
  tone: PlatformTone;
};

function PlatformIconBadge({
  icon: Icon,
  logoAsset,
  tone,
}: {
  icon: PlatformItem['icon'];
  logoAsset?: StaticImageData;
  tone: PlatformTone;
}) {
  if (tone === 'facebook') {
    return (
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#1877F2] text-white shadow-[0_12px_24px_rgba(24,119,242,0.24)]">
        <Icon className="h-[18px] w-[18px]" />
      </div>
    );
  }

  if (tone === 'instagram') {
    return (
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,#515BD4_0%,#8134AF_28%,#DD2A7B_54%,#F58529_78%,#FEDA77_100%)] text-white shadow-[0_12px_24px_rgba(221,42,123,0.2)]">
        <Icon className="h-[18px] w-[18px]" />
      </div>
    );
  }

  if (tone === 'tiktok') {
    return (
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-white shadow-[0_10px_20px_rgba(15,23,42,0.08)]">
        <div className="relative h-[18px] w-[18px]">
          <Icon className="absolute left-[-1.5px] top-[0.75px] h-[18px] w-[18px] text-[#25F4EE]" />
          <Icon className="absolute left-[1px] top-[-0.75px] h-[18px] w-[18px] text-[#FE2C55]" />
          <Icon className="absolute inset-0 h-[18px] w-[18px] text-[#111111]" />
        </div>
      </div>
    );
  }

  if (tone === 'youtube') {
    return (
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-[0.95rem] bg-[#FF0033] shadow-[0_12px_24px_rgba(255,0,51,0.24)]">
        <div className="ml-[1px] h-0 w-0 border-y-[5px] border-y-transparent border-l-[8px] border-l-white" />
      </div>
    );
  }

  if (tone === 'threads') {
    return (
      <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-white shadow-[0_10px_20px_rgba(15,23,42,0.08)]">
        {logoAsset ? (
          <Image
            src={logoAsset}
            alt="Threads"
            className="h-5 w-5 object-contain"
            sizes="20px"
          />
        ) : (
          <Icon className="h-[18px] w-[18px] text-[#101010]" />
        )}
      </div>
    );
  }

  return (
    <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200/80 bg-white text-slate-700 shadow-[0_10px_20px_rgba(15,23,42,0.06)]">
      <Icon className="h-[18px] w-[18px]" />
    </div>
  );
}

export function PlatformCoverage() {
  const platforms: PlatformItem[] = [
    { name: 'Facebook', icon: Facebook, tone: 'facebook' },
    { name: 'Instagram', icon: Instagram, tone: 'instagram' },
    { name: 'TikTok', icon: Music2, tone: 'tiktok' },
    { name: 'YouTube', icon: Play, tone: 'youtube' },
    { name: 'Threads', icon: Hash, logoAsset: threadsLogo, tone: 'threads' },
    { name: 'Websites', icon: Monitor, tone: 'neutral' },
    { name: 'Domains', icon: Globe, tone: 'neutral' },
    { name: 'Marketplaces', icon: ShoppingBag, tone: 'neutral' },
  ];

  return (
    <MotionSection id="platforms" className="reveal-section reveal-delay-1 relative bg-gradient-to-b from-slate-900/8 to-slate-800/6 py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,_rgba(15,23,42,0.04),_transparent_85%)]" />
      <div className="relative mx-auto max-w-6xl px-6">
        <MotionItem className="mb-14 text-center">
          <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-indigo-600">Platform coverage</p>
          <h2 className="mb-3 text-3xl font-bold text-slate-900 md:text-5xl">
            Coverage Across Major Online Platforms
          </h2>
          <p className="mx-auto max-w-2xl text-sm text-slate-600">
            Enforcement and takedown services that align with platform policies and legal frameworks across network, marketplace and web channels.
          </p>
        </MotionItem>

        <MotionStagger className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4" delayChildren={0.08} staggerChildren={0.06}>
          {platforms.map((platform) => {
            return (
              <MotionItem key={platform.name} className="surface-panel surface-panel-hover relative rounded-[1.5rem] p-5 text-center">
                <div className="pointer-events-none absolute inset-0 rounded-[1.5rem] bg-gradient-to-br from-cyan-50/50 to-transparent opacity-70" />
                <div className="relative">
                  <PlatformIconBadge icon={platform.icon} logoAsset={platform.logoAsset} tone={platform.tone} />
                  <p className="text-sm font-medium text-slate-700">{platform.name}</p>
                </div>
              </MotionItem>
            );
          })}
        </MotionStagger>
      </div>
    </MotionSection>
  );
}
