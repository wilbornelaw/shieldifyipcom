import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { loginAction } from '@/app/blogandcase/actions';
import { Footer } from '@/components/Footer';
import { HeroSignature } from '@/components/motion';
import { Navbar } from '@/components/Navbar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getAdminSession } from '@/lib/blogandcase-auth';

export const metadata: Metadata = {
  title: 'Content Admin Login | Shieldify IP',
  description: 'Secure login for the Shieldify IP blog and case studies admin workspace.',
};

export const dynamic = 'force-dynamic';

export default async function BlogAndCaseLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string }>;
}) {
  const session = await getAdminSession();

  if (session) {
    redirect('/blogandcase/dashboard');
  }

  const { error, message } = await searchParams;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main>
        <section className="hero-deep-gradient relative overflow-hidden px-6 py-24 text-white md:py-32">
          <HeroSignature />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/72 via-slate-900/38 to-transparent" />

          <div className="relative mx-auto max-w-6xl">
            <div className="max-w-3xl">
              <p className="eyebrow-label text-cyan-100/74">Content admin</p>
              <h1 className="mt-7 text-white">Sign in to manage Blog and Case Studies</h1>
              <p className="text-hero-sub mt-6 text-lg text-cyan-100/82 md:text-[1.08rem]">
                Use the protected admin to create posts once and publish them to the
                public Blog and Case Studies pages.
              </p>
            </div>
          </div>
        </section>

        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
              <div className="surface-panel rounded-[1.9rem] p-8 md:p-9">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  Admin login
                </p>
                <h2 className="mt-4 text-slate-950">Access the publishing workspace</h2>
                <p className="section-copy mt-4 text-[1rem] text-slate-600">
                  This login protects the internal workflow used to add, publish, and
                  remove content from the public resources section.
                </p>

                {message ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                    {message}
                  </div>
                ) : null}

                {error ? (
                  <div className="mt-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {error}
                  </div>
                ) : null}

                <form action={loginAction} className="mt-8 space-y-5">
                  <div className="space-y-2">
                    <Label htmlFor="email">Email address</Label>
                    <Input autoComplete="email" id="email" name="email" required type="email" />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input
                      autoComplete="current-password"
                      id="password"
                      name="password"
                      required
                      type="password"
                    />
                  </div>

                  <Button className="w-full" size="lg" type="submit" variant="premium">
                    Sign in
                  </Button>
                </form>
              </div>

              <div className="surface-panel-muted rounded-[1.9rem] p-8 md:p-9">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-slate-500">
                  What this controls
                </p>
                <h2 className="mt-4 text-slate-950">One admin for both content types</h2>
                <ul className="mt-6 space-y-4 text-sm leading-7 text-slate-600">
                  <li>Publish Blog articles that appear on the public Blog page.</li>
                  <li>Publish Case Studies that appear on the public Case Studies page.</li>
                  <li>Set draft or published status for each entry.</li>
                  <li>Mark one item per type as featured for stronger public page hierarchy.</li>
                  <li>Delete outdated posts from the same dashboard.</li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
