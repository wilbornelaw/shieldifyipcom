import { randomUUID } from 'node:crypto';
import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { createClient } from '@/lib/supabase/server';
import type { HomepagePartnerLogo, Partner } from '@/lib/partner-types';

type PartnerRow = {
  created_at: string;
  display_order: number;
  id: string;
  is_active: boolean;
  logo_path: string;
  logo_url: string;
  name: string;
  updated_at: string;
};

type SavePartnerInput = {
  displayOrder?: number;
  isActive?: boolean;
  logoFile?: File | null;
  name: string;
};

type UpdatePartnerInput = SavePartnerInput & {
  partnerId: string;
};

function getPartnerBucketName() {
  return process.env.SUPABASE_PARTNER_BUCKET?.trim() || 'partner-logos';
}

function createPublicSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();

  if (!url || !anonKey) {
    throw new Error(
      'Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.'
    );
  }

  return createSupabaseClient(url, anonKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}

function slugifyFileName(value: string) {
  const cleaned = value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9.]+/g, '-')
    .replace(/^-+|-+$/g, '');

  return cleaned || 'partner-logo';
}

function isImageFile(file: File | null | undefined): file is File {
  return Boolean(file && file.size > 0);
}

function normalizeDisplayOrder(value?: number) {
  if (!value || Number.isNaN(value)) {
    return 1;
  }

  return Math.max(1, Math.floor(value));
}

function mapPartnerRow(row: PartnerRow): Partner {
  return {
    createdAt: row.created_at,
    displayOrder: row.display_order,
    id: row.id,
    isActive: row.is_active,
    logoPath: row.logo_path,
    logoUrl: row.logo_url,
    name: row.name,
    updatedAt: row.updated_at,
  };
}

async function getNextDisplayOrder() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('partners')
    .select('display_order')
    .order('display_order', { ascending: false })
    .limit(1)
    .maybeSingle();

  if (error) {
    throw new Error(error.message);
  }

  return ((data?.display_order as number | undefined) || 0) + 1;
}

async function uploadPartnerLogo(file: File, partnerName: string) {
  if (!file.type.startsWith('image/')) {
    throw new Error('Partner logos must be image files.');
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error('Partner logos must be smaller than 5 MB.');
  }

  const supabase = await createClient();
  const path = `partners/${randomUUID()}-${slugifyFileName(
    `${partnerName}-${file.name}`
  )}`;

  const { error } = await supabase.storage
    .from(getPartnerBucketName())
    .upload(path, file, {
      cacheControl: '3600',
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(getPartnerBucketName()).getPublicUrl(path);

  return {
    path,
    publicUrl: data.publicUrl,
  };
}

async function removePartnerLogo(path: string | null | undefined) {
  if (!path) {
    return;
  }

  const supabase = await createClient();
  const { error } = await supabase.storage.from(getPartnerBucketName()).remove([path]);

  if (error) {
    console.error('Unable to remove partner logo:', error.message);
  }
}

export async function getAllPartners() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('partners')
    .select('*')
    .order('display_order', { ascending: true })
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return ((data as PartnerRow[] | null) || []).map(mapPartnerRow);
}

export async function getPublicPartners() {
  const supabase = createPublicSupabaseClient();
  const { data, error } = await supabase
    .from('partners')
    .select('name, logo_url, display_order')
    .eq('is_active', true)
    .order('display_order', { ascending: true })
    .order('name', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  return (((data as Array<{ display_order: number; logo_url: string; name: string }> | null) ||
    [])).map((row) => ({
    logoUrl: row.logo_url,
    name: row.name,
  })) as HomepagePartnerLogo[];
}

export async function createPartner(input: SavePartnerInput) {
  const name = input.name.trim();

  if (!name) {
    throw new Error('Partner name is required.');
  }

  if (!isImageFile(input.logoFile)) {
    throw new Error('Upload a partner logo before saving.');
  }

  const displayOrder =
    typeof input.displayOrder === 'number' && Number.isFinite(input.displayOrder)
      ? normalizeDisplayOrder(input.displayOrder)
      : await getNextDisplayOrder();

  const uploadedLogo = await uploadPartnerLogo(input.logoFile, name);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('partners')
    .insert({
      display_order: displayOrder,
      is_active: input.isActive ?? true,
      logo_path: uploadedLogo.path,
      logo_url: uploadedLogo.publicUrl,
      name,
    })
    .select('*')
    .single();

  if (error || !data) {
    await removePartnerLogo(uploadedLogo.path);
    throw new Error(error?.message || 'Unable to save partner.');
  }

  return mapPartnerRow(data as PartnerRow);
}

export async function updatePartner(input: UpdatePartnerInput) {
  const name = input.name.trim();

  if (!name) {
    throw new Error('Partner name is required.');
  }

  const supabase = await createClient();
  const { data: existingPartner, error: existingPartnerError } = await supabase
    .from('partners')
    .select('*')
    .eq('id', input.partnerId)
    .single();

  if (existingPartnerError || !existingPartner) {
    throw new Error(existingPartnerError?.message || 'Partner not found.');
  }

  let logoPath = existingPartner.logo_path as string;
  let logoUrl = existingPartner.logo_url as string;
  let replacedLogoPath: string | null = null;

  if (isImageFile(input.logoFile)) {
    const uploadedLogo = await uploadPartnerLogo(input.logoFile, name);
    replacedLogoPath = logoPath;
    logoPath = uploadedLogo.path;
    logoUrl = uploadedLogo.publicUrl;
  }

  const { data, error } = await supabase
    .from('partners')
    .update({
      display_order: normalizeDisplayOrder(input.displayOrder),
      is_active: input.isActive ?? false,
      logo_path: logoPath,
      logo_url: logoUrl,
      name,
    })
    .eq('id', input.partnerId)
    .select('*')
    .single();

  if (error || !data) {
    if (logoPath !== existingPartner.logo_path) {
      await removePartnerLogo(logoPath);
    }

    throw new Error(error?.message || 'Unable to update partner.');
  }

  if (replacedLogoPath) {
    await removePartnerLogo(replacedLogoPath);
  }

  return mapPartnerRow(data as PartnerRow);
}

export async function deletePartner(partnerId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from('partners')
    .delete()
    .eq('id', partnerId)
    .select('*')
    .single();

  if (error || !data) {
    throw new Error(error?.message || 'Partner not found.');
  }

  const partner = mapPartnerRow(data as PartnerRow);
  await removePartnerLogo(partner.logoPath);

  return partner;
}
