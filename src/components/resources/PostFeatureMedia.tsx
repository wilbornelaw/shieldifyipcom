import type { ContentPost } from '@/lib/content-types';

export function PostFeatureMedia({
  aspectClassName = 'aspect-[16/9]',
  className = '',
  post,
}: {
  aspectClassName?: string;
  className?: string;
  post: Pick<ContentPost, 'featuredImageUrl' | 'label' | 'title' | 'type'>;
}) {
  if (post.featuredImageUrl) {
    return (
      <div
        className={`relative overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-slate-100 shadow-[0_24px_56px_rgba(15,23,42,0.08)] ${className}`.trim()}
      >
        <div
          className={`${aspectClassName} relative isolate flex items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.08),transparent_34%),linear-gradient(180deg,rgba(248,250,252,0.98),rgba(241,245,249,0.92))] p-4 md:p-5`.trim()}
        >
          <img
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full scale-105 object-cover opacity-[0.18] blur-xl"
            loading="lazy"
            src={post.featuredImageUrl}
          />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0.16),rgba(255,255,255,0))]" />
          <img
            alt={post.title}
            className="relative z-10 h-full w-full object-contain"
            decoding="async"
            loading="lazy"
            src={post.featuredImageUrl}
          />
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-[linear-gradient(180deg,rgba(15,23,42,0.98),rgba(15,23,42,0.9))] shadow-[0_24px_56px_rgba(15,23,42,0.08)] ${className}`.trim()}
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,189,248,0.2),transparent_34%),radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.12),transparent_28%)]" />
      <div className={`relative flex ${aspectClassName} flex-col justify-end p-6 md:p-7`}>
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-cyan-50/88">
          {post.type === 'blog' ? 'Shieldify IP Blog' : 'Shieldify IP Case Study'}
        </p>
        <p className="mt-4 max-w-[18ch] text-2xl font-semibold leading-tight text-white md:text-[1.9rem]">
          {post.title}
        </p>
        <div className="mt-4">
          <span className="inline-flex items-center rounded-full border border-white/24 bg-white/[0.12] px-3 py-1.5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
            {post.label}
          </span>
        </div>
      </div>
    </div>
  );
}
