import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AdminDashboard } from '@/components/blogandcase/AdminDashboard';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { getAdminSession } from '@/lib/blogandcase-auth';
import { getAllContentPosts } from '@/lib/content-store';
import type { ContentPostType } from '@/lib/content-types';

export const metadata: Metadata = {
  title: 'Content Admin Dashboard | Shieldify IP',
  description: 'Manage Shieldify IP blog and case-study content from a single protected admin area.',
};

export const dynamic = 'force-dynamic';

export default async function BlogAndCaseDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; error?: string; message?: string; type?: string }>;
}) {
  const session = await getAdminSession();

  if (!session) {
    redirect('/blogandcase/login');
  }

  const posts = await getAllContentPosts();
  const resolvedSearchParams = await searchParams;
  const editingPost = resolvedSearchParams.edit
    ? posts.find((post) => post.id === resolvedSearchParams.edit)
    : undefined;
  const activeType: ContentPostType =
    editingPost?.type ||
    (resolvedSearchParams.type === 'case-study' ? 'case-study' : 'blog');

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <AdminDashboard
            activeType={activeType}
            adminUsername={session.username}
            editingPost={editingPost}
            error={resolvedSearchParams.error}
            message={resolvedSearchParams.message}
            posts={posts}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
