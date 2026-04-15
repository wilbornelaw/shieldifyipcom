import type { User } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';

type AdminRow = {
  email: string;
  id: string;
};

async function getAdminMembership(user: User) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('admin_users')
    .select('id, email')
    .eq('id', user.id)
    .maybeSingle<AdminRow>();

  if (error || !data) {
    return null;
  }

  return data;
}

export async function validateAdminCredentials(email: string, password: string) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error || !data.user) {
    return { error: error?.message || 'Invalid email or password.', session: null };
  }

  const admin = await getAdminMembership(data.user);

  if (!admin) {
    await supabase.auth.signOut();
    return {
      error:
        'This account is authenticated but is not listed in public.admin_users.',
      session: null,
    };
  }

  return {
    error: null,
    session: {
      email: admin.email || data.user.email || '',
      userId: data.user.id,
    },
  };
}

export async function createAdminSession() {
  return null;
}

export async function clearAdminSession() {
  const supabase = await createClient();
  await supabase.auth.signOut();
}

export async function getAdminSession() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    return null;
  }

  const admin = await getAdminMembership(user);

  if (!admin) {
    return null;
  }

  return {
    email: admin.email || user.email || '',
    userId: user.id,
    username: admin.email || user.email || '',
  };
}
