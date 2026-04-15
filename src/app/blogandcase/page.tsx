import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/blogandcase-auth';

export const dynamic = 'force-dynamic';

export default async function BlogAndCaseIndexPage() {
  const session = await getAdminSession();

  redirect(session ? '/blogandcase/dashboard' : '/blogandcase/login');
}
