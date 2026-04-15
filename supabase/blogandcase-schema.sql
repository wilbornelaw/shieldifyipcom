create extension if not exists pgcrypto;

create table if not exists public.admin_users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null unique,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('blog', 'case-study')),
  status text not null check (status in ('draft', 'published')),
  title text not null,
  slug text not null unique,
  label text not null,
  excerpt text not null,
  content text not null,
  featured boolean not null default false,
  homepage_featured boolean not null default false,
  featured_image_url text,
  reading_time text,
  published_at date not null default current_date,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text not null,
  logo_path text not null,
  display_order integer not null default 1,
  is_active boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

alter table public.posts add column if not exists featured_image_url text;
alter table public.posts add column if not exists homepage_featured boolean not null default false;

insert into storage.buckets (id, name, public)
values ('blog-post-media', 'blog-post-media', true)
on conflict (id) do update set public = excluded.public;

insert into storage.buckets (id, name, public)
values ('partner-logos', 'partner-logos', true)
on conflict (id) do update set public = excluded.public;

create index if not exists posts_type_status_idx on public.posts (type, status, published_at desc);
create index if not exists posts_updated_at_idx on public.posts (updated_at desc);
create index if not exists posts_homepage_featured_idx on public.posts (homepage_featured, status, published_at desc);
create index if not exists partners_display_order_idx on public.partners (display_order asc, updated_at desc);
create index if not exists partners_active_idx on public.partners (is_active, display_order asc);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

drop trigger if exists set_posts_updated_at on public.posts;
create trigger set_posts_updated_at
before update on public.posts
for each row
execute function public.set_updated_at();

drop trigger if exists set_partners_updated_at on public.partners;
create trigger set_partners_updated_at
before update on public.partners
for each row
execute function public.set_updated_at();

create or replace function public.is_content_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where id = auth.uid()
  );
$$;

alter table public.admin_users enable row level security;
alter table public.posts enable row level security;
alter table public.partners enable row level security;

drop policy if exists "admins can read own membership" on public.admin_users;
create policy "admins can read own membership"
on public.admin_users
for select
to authenticated
using (id = auth.uid());

drop policy if exists "public can read published posts" on public.posts;
create policy "public can read published posts"
on public.posts
for select
to anon, authenticated
using (status = 'published');

drop policy if exists "admins can read all posts" on public.posts;
create policy "admins can read all posts"
on public.posts
for select
to authenticated
using (public.is_content_admin());

drop policy if exists "admins can insert posts" on public.posts;
create policy "admins can insert posts"
on public.posts
for insert
to authenticated
with check (public.is_content_admin());

drop policy if exists "admins can update posts" on public.posts;
create policy "admins can update posts"
on public.posts
for update
to authenticated
using (public.is_content_admin())
with check (public.is_content_admin());

drop policy if exists "admins can delete posts" on public.posts;
create policy "admins can delete posts"
on public.posts
for delete
to authenticated
using (public.is_content_admin());

drop policy if exists "public can read active partners" on public.partners;
create policy "public can read active partners"
on public.partners
for select
to anon, authenticated
using (is_active = true);

drop policy if exists "admins can read all partners" on public.partners;
create policy "admins can read all partners"
on public.partners
for select
to authenticated
using (public.is_content_admin());

drop policy if exists "admins can insert partners" on public.partners;
create policy "admins can insert partners"
on public.partners
for insert
to authenticated
with check (public.is_content_admin());

drop policy if exists "admins can update partners" on public.partners;
create policy "admins can update partners"
on public.partners
for update
to authenticated
using (public.is_content_admin())
with check (public.is_content_admin());

drop policy if exists "admins can delete partners" on public.partners;
create policy "admins can delete partners"
on public.partners
for delete
to authenticated
using (public.is_content_admin());

drop policy if exists "public can read content media" on storage.objects;
create policy "public can read content media"
on storage.objects
for select
to public
using (bucket_id = 'blog-post-media');

drop policy if exists "admins can upload content media" on storage.objects;
create policy "admins can upload content media"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'blog-post-media'
  and public.is_content_admin()
);

drop policy if exists "admins can update content media" on storage.objects;
create policy "admins can update content media"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'blog-post-media'
  and public.is_content_admin()
)
with check (
  bucket_id = 'blog-post-media'
  and public.is_content_admin()
);

drop policy if exists "admins can delete content media" on storage.objects;
create policy "admins can delete content media"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'blog-post-media'
  and public.is_content_admin()
);

drop policy if exists "public can read partner logos" on storage.objects;
create policy "public can read partner logos"
on storage.objects
for select
to public
using (bucket_id = 'partner-logos');

drop policy if exists "admins can upload partner logos" on storage.objects;
create policy "admins can upload partner logos"
on storage.objects
for insert
to authenticated
with check (
  bucket_id = 'partner-logos'
  and public.is_content_admin()
);

drop policy if exists "admins can update partner logos" on storage.objects;
create policy "admins can update partner logos"
on storage.objects
for update
to authenticated
using (
  bucket_id = 'partner-logos'
  and public.is_content_admin()
)
with check (
  bucket_id = 'partner-logos'
  and public.is_content_admin()
);

drop policy if exists "admins can delete partner logos" on storage.objects;
create policy "admins can delete partner logos"
on storage.objects
for delete
to authenticated
using (
  bucket_id = 'partner-logos'
  and public.is_content_admin()
);

insert into public.posts (
  type,
  status,
  title,
  slug,
  label,
  excerpt,
  content,
  featured,
  homepage_featured,
  featured_image_url,
  reading_time,
  published_at
) values
(
  'blog',
  'published',
  'How strong enforcement programs reduce friction before a complaint is filed',
  'how-strong-enforcement-programs-reduce-friction-before-a-complaint-is-filed',
  'Operations',
  'The best takedown programs start before escalation. Clear ownership records, evidence standards, and platform routing logic reduce delays and improve complaint quality from the first submission.',
  $$Strong online enforcement starts long before a complaint is sent. The teams that move fastest usually have repeatable intake standards, current ownership evidence, and clear views on which platform route matches which type of abuse.

When those basics are missing, every complaint becomes slower. Review teams spend time clarifying rights, rewriting submissions, or re-collecting evidence that should already have been organized at the beginning of the workflow.

## What high-discipline programs do differently

- Maintain clean reference assets and ownership records
- Separate urgent customer-facing abuse from lower-priority noise
- Use evidence templates that map to the receiving platform
- Keep complaint history available for repeat-offender escalation

  The result is less internal friction, better complaint consistency, and stronger decision quality when the situation needs escalation.$$,
  true,
  true,
  null,
  '6 min read',
  '2026-03-28'
),
(
  'blog',
  'published',
  'Evidence packages that improve platform review quality',
  'evidence-packages-that-improve-platform-review-quality',
  'Trademark',
  'A practical look at reference materials, ownership proof, and issue framing for trademark misuse submissions.',
  $$Review quality often improves when enforcement teams make the platform reviewer''s job easier. The complaint should show what the protected asset is, how it is being misused, and why the reported content violates the platform''s own policy logic.

A good evidence package is not a document dump. It is a structured submission that gives the reviewer enough context to reach the right conclusion quickly.

## A cleaner evidence package usually includes

- The relevant registration or ownership record
- Reference branding or content samples
- Exact URLs or account identifiers
- A short explanation of the infringement pattern

  That structure reduces ambiguity and makes repeat reporting easier when the same abuse returns under new listings, pages, or accounts.$$,
  false,
  true,
  null,
  '5 min read',
  '2026-03-20'
),
(
  'blog',
  'published',
  'When repeat abuse requires a monitoring-first response',
  'when-repeat-abuse-requires-a-monitoring-first-response',
  'Operations',
  'Why recurring infringements need structured re-check logic, escalation thresholds, and documented follow-through.',
  $$Some abuse patterns are not solved by one successful takedown. Repeat sellers, rotating domains, and recurring impersonation accounts require a different operating model.

In these cases, a monitoring-first approach helps teams spot recurrence early, preserve continuity between incidents, and decide when a pattern justifies a stronger escalation path.

## Monitoring-first workflows should define

- What counts as recurrence versus isolated noise
- Which signals trigger a higher-priority review
- How repeat evidence is grouped across incidents
- When an issue moves from normal handling to escalation

  That discipline keeps teams from overreacting to noise while still responding quickly when a repeat pattern becomes commercially material.$$,
  false,
  false,
  null,
  '4 min read',
  '2026-03-14'
),
(
  'blog',
  'published',
  'What makes fake account cases harder than they appear',
  'what-makes-fake-account-cases-harder-than-they-appear',
  'Impersonation',
  'The signals, documentation, and routing choices that matter when impersonation affects trust, sales, or customer safety.',
  $$Impersonation matters often look simple from the outside, but they become difficult when the account mixes real brand elements, partial customer interactions, and ambiguous intent.

The enforcement team has to decide quickly whether the account is merely confusing, clearly fraudulent, or part of a broader pattern affecting customer trust and commercial risk.

## What improves impersonation response

- Brand reference materials that make identity misuse easy to confirm
- Risk triage for customer-facing harm and fraud indicators
- Clear distinction between parody, confusion, and malicious impersonation
- Escalation records for repeat account recreation

  Good impersonation handling protects customers as well as the brand. It also creates a better record when repeated bad actors need follow-up action across multiple channels.$$,
  false,
  false,
  null,
  '7 min read',
  '2026-03-10'
),
(
  'case-study',
  'published',
  'Coordinating repeat marketplace counterfeit complaints across multiple storefronts',
  'coordinating-repeat-marketplace-counterfeit-complaints-across-multiple-storefronts',
  'Consumer brand',
  'A rights holder needed a more disciplined approach to recurring counterfeit listings appearing under different seller identities.',
  $$A consumer brand was facing repeat counterfeit listings across several storefronts that appeared to be unrelated at first glance. The main problem was not a single listing. It was the lack of a clean operating view across seller behavior, product overlap, and repeated relisting after enforcement.

Shieldify IP helped organize the intake around recurring patterns instead of individual complaints. Evidence was grouped by seller behavior, product duplication, and marketplace-specific reporting logic so the brand team could track recurrence with more confidence.

## Approach

- Centralized intake for recurring listing patterns
- Evidence grouping by seller behavior and product overlap
- Platform-specific escalation after repeated relisting

  The result was better complaint consistency, clearer repeat-offender visibility, and faster internal routing for follow-up enforcement decisions.$$,
  true,
  true,
  null,
  null,
  '2026-03-18'
),
(
  'case-study',
  'published',
  'Stabilizing impersonation response across social and messaging environments',
  'stabilizing-impersonation-response-across-social-and-messaging-environments',
  'Regional financial service',
  'A financial-services brand required a more reliable process for fake profiles, misleading pages, and customer-facing impersonation attempts.',
  $$A financial-services brand needed a clearer workflow for impersonation issues spanning social pages, messaging environments, and customer-facing misuse of brand identity. The challenge was not only removal. It was triaging which incidents posed immediate trust and customer risk.

Shieldify IP helped structure the response around risk severity, channel type, and reference asset validation. That gave the client team a clearer way to prioritize actions and package evidence for platform review.

## Approach

- Structured case triage by risk severity and channel
- Reference asset validation for brand identity misuse
- Coordinated evidence packaging for social-platform review

  The result was reduced response friction, clearer escalation thresholds, and better documentation for trust and compliance teams.$$,
  false,
  false,
  null,
  null,
  '2026-03-08'
),
(
  'case-study',
  'published',
  'Improving visibility into domain abuse and off-platform brand misuse',
  'improving-visibility-into-domain-abuse-and-off-platform-brand-misuse',
  'Multi-market rights holder',
  'A distributed brand team needed better documentation and reporting discipline for websites and domains using confusingly similar assets.',
  $$A multi-market rights holder needed better visibility into websites and domains using confusingly similar brand assets. The issue was less about volume alone and more about deciding which incidents justified immediate escalation versus monitored follow-up.

Shieldify IP helped standardize web evidence capture, separate urgent misuse from lower-priority noise, and prepare cleaner complaint-ready packages for relevant pathways.

## Approach

- Standardized capture of web evidence and ownership records
- Separation of urgent misuse from lower-priority noise
- Complaint readiness packages for hosting and registrar pathways

  The result was better case clarity, stronger audit trails, and more reliable decision-making around when and how to escalate domain-related abuse.$$,
  false,
  false,
  null,
  null,
  '2026-02-28'
)
on conflict (slug) do update set
  type = excluded.type,
  status = excluded.status,
  title = excluded.title,
  label = excluded.label,
  excerpt = excluded.excerpt,
  content = excluded.content,
  featured = excluded.featured,
  homepage_featured = excluded.homepage_featured,
  featured_image_url = excluded.featured_image_url,
  reading_time = excluded.reading_time,
  published_at = excluded.published_at,
  updated_at = timezone('utc', now());

-- After creating your first Supabase Auth user, grant admin access:
-- insert into public.admin_users (id, email)
-- values ('YOUR_AUTH_USER_UUID', 'your-admin-email@example.com')
-- on conflict (id) do update set email = excluded.email;
