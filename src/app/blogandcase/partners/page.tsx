import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { Footer } from '@/components/Footer';
import { Navbar } from '@/components/Navbar';
import { PartnerManager } from '@/components/blogandcase/PartnerManager';
import { getAdminSession } from '@/lib/blogandcase-auth';
import type { Partner } from '@/lib/partner-types';
import { getAllPartners } from '@/lib/partner-store';

export const metadata: Metadata = {
  title: 'Partner Admin | Shieldify IP',
  description:
    'Manage the homepage partner logos shown in the Shieldify IP trust marquee.',
};

export const dynamic = 'force-dynamic';

export default async function PartnerAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ edit?: string; error?: string; message?: string }>;
}) {
  const session = await getAdminSession();

  if (!session) {
    redirect('/blogandcase/login');
  }

  const resolvedSearchParams = await searchParams;
  let partners: Partner[] = [];
  let loadError: string | undefined;

  try {
    partners = await getAllPartners();
  } catch (error) {
    loadError =
      error instanceof Error
        ? error.message
        : 'Unable to load partner records right now.';
  }

  const editingPartner = resolvedSearchParams.edit
    ? partners.find((partner) => partner.id === resolvedSearchParams.edit)
    : undefined;

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      <main className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">
          <PartnerManager
            adminUsername={session.username}
            editingPartner={editingPartner}
            error={resolvedSearchParams.error}
            loadError={loadError}
            message={resolvedSearchParams.message}
            partners={partners}
          />
        </div>
      </main>

      <Footer />
    </div>
  );
}
