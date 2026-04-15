'use client';

import Link from 'next/link';
import { ImagePlus, LogOut, Pencil, ShieldCheck, Trash2 } from 'lucide-react';
import {
  createPartnerAction,
  deletePartnerAction,
  logoutAction,
  updatePartnerAction,
} from '@/app/blogandcase/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import type { Partner } from '@/lib/partner-types';

function PartnerList({
  activeEditPartnerId,
  partners,
}: {
  activeEditPartnerId?: string;
  partners: Partner[];
}) {
  if (!partners.length) {
    return (
      <div className="rounded-[1.5rem] border border-dashed border-slate-300 bg-slate-50 px-5 py-6 text-sm leading-7 text-slate-500">
        No managed partners yet. Add your first one to replace the built-in homepage logos.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {partners.map((partner) => (
        <article
          key={partner.id}
          className={`surface-panel-muted rounded-[1.5rem] p-5 ${
            activeEditPartnerId === partner.id ? 'ring-2 ring-sky-200/80' : ''
          }`.trim()}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <div className="flex h-20 w-32 shrink-0 items-center justify-center overflow-hidden rounded-[1rem] border border-slate-200 bg-white p-3">
                <img
                  alt={partner.name}
                  className="h-full w-full object-contain"
                  src={partner.logoUrl}
                />
              </div>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-slate-500">
                    Order {partner.displayOrder}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.16em] ${
                      partner.isActive
                        ? 'border border-cyan-200 bg-cyan-50 text-cyan-700'
                        : 'border border-slate-200 bg-white text-slate-500'
                    }`.trim()}
                  >
                    {partner.isActive ? 'Active' : 'Hidden'}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-semibold text-slate-950">{partner.name}</h3>
                <p className="mt-3 break-all text-sm leading-7 text-slate-500">
                  {partner.logoUrl}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Button asChild size="sm" variant="outline">
                <Link href={`/blogandcase/partners?edit=${partner.id}`}>
                  <Pencil className="h-4 w-4" />
                  {activeEditPartnerId === partner.id ? 'Editing' : 'Edit'}
                </Link>
              </Button>

              <form action={deletePartnerAction}>
                <input name="partnerId" type="hidden" value={partner.id} />
                <Button
                  className="border-rose-200 text-rose-700 hover:border-rose-300 hover:bg-rose-50"
                  size="sm"
                  type="submit"
                  variant="outline"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </form>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}

function PartnerForm({
  editingPartner,
  partners,
}: {
  editingPartner?: Partner;
  partners: Partner[];
}) {
  const isEditing = Boolean(editingPartner);
  const nextDisplayOrder =
    partners.reduce((max, partner) => Math.max(max, partner.displayOrder), 0) + 1;

  return (
    <div className="space-y-8">
      <div className="surface-panel rounded-[1.85rem] p-7 md:p-8">
        <div className="mb-8 flex items-start gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-100/80 bg-[linear-gradient(145deg,rgba(15,23,42,1),rgba(15,23,42,0.92))] text-cyan-300 shadow-[0_18px_36px_rgba(15,23,42,0.12)]">
            <ImagePlus className="h-5 w-5" />
          </div>
          <div>
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
              {isEditing ? 'Edit partner' : 'Add partner'}
            </p>
            <h2 className="mt-3 text-2xl font-semibold text-slate-950">
              {isEditing ? 'Update managed partner' : 'Create a managed partner'}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
              Upload a logo, set display order, and control whether the partner appears
              in the homepage trust marquee. Once at least one active partner exists
              here, this managed list replaces the built-in homepage logos.
            </p>
          </div>
        </div>

        <form action={isEditing ? updatePartnerAction : createPartnerAction} className="space-y-6">
          {isEditing ? <input name="partnerId" type="hidden" value={editingPartner?.id} /> : null}

          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="partner-name">Partner name</Label>
              <Input
                defaultValue={editingPartner?.name}
                id="partner-name"
                name="name"
                placeholder="e.g. VPBank"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="partner-display-order">Display order</Label>
              <Input
                defaultValue={editingPartner?.displayOrder || nextDisplayOrder}
                id="partner-display-order"
                min={1}
                name="displayOrder"
                required
                type="number"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="partner-logo">Partner logo</Label>
            {editingPartner ? (
              <div className="mb-3 overflow-hidden rounded-[1rem] border border-slate-200 bg-slate-50 p-3">
                <img
                  alt={editingPartner.name}
                  className="h-28 w-full rounded-[0.8rem] object-contain bg-white"
                  src={editingPartner.logoUrl}
                />
              </div>
            ) : null}
            <Input accept="image/*" id="partner-logo" name="logo" type="file" />
            <p className="text-xs leading-6 text-slate-500">
              {editingPartner
                ? 'Optional. Upload a new JPG, PNG, WEBP, or SVG file up to 5 MB to replace the current logo.'
                : 'Required. Upload a JPG, PNG, WEBP, or SVG file up to 5 MB. The file will be stored in Supabase Storage automatically.'}
            </p>
          </div>

          <label className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
            <input
              className="h-4 w-4 rounded border-slate-300 text-sky-600 focus:ring-sky-500"
              defaultChecked={editingPartner?.isActive ?? true}
              name="isActive"
              type="checkbox"
            />
            Show this partner on the homepage
          </label>

          <div className="flex flex-wrap items-center gap-3">
            <Button size="lg" type="submit" variant="premium">
              {isEditing ? 'Save partner' : 'Add partner'}
            </Button>
            {isEditing ? (
              <Button asChild size="lg" type="button" variant="outline">
                <Link href="/blogandcase/partners">Cancel</Link>
              </Button>
            ) : null}
          </div>
        </form>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-5 w-5 text-slate-500" />
          <h3 className="text-lg font-semibold text-slate-950">Managed partners</h3>
        </div>
        <PartnerList activeEditPartnerId={editingPartner?.id} partners={partners} />
      </div>
    </div>
  );
}

export function PartnerManager({
  adminUsername,
  editingPartner,
  error,
  loadError,
  message,
  partners,
}: {
  adminUsername: string;
  editingPartner?: Partner;
  error?: string;
  loadError?: string;
  message?: string;
  partners: Partner[];
}) {
  return (
    <div className="space-y-8">
      <div className="surface-panel rounded-[1.9rem] p-7 md:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-slate-500">
              Partner admin
            </p>
            <h1 className="mt-4 text-slate-950">Homepage partner management</h1>
            <p className="section-copy mt-4 text-[1rem] text-slate-600">
              Manage the partner logos shown in the homepage trust marquee with the same
              admin account used for Blog and Case Studies.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild size="sm" variant="outline">
              <Link href="/blogandcase/dashboard">Content admin</Link>
            </Button>
            <div className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-600">
              Signed in as <span className="text-slate-950">{adminUsername}</span>
            </div>
            <form action={logoutAction}>
              <Button size="sm" type="submit" variant="outline">
                <LogOut className="h-4 w-4" />
                Sign out
              </Button>
            </form>
          </div>
        </div>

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

        {loadError ? (
          <div className="mt-6 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            {loadError}
            <div className="mt-2 text-amber-700">
              Run the updated SQL in `supabase/blogandcase-schema.sql` to create the
              `partners` table and storage bucket before using this page.
            </div>
          </div>
        ) : null}
      </div>

      <PartnerForm editingPartner={editingPartner} partners={partners} />
    </div>
  );
}
