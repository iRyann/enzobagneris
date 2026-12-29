-- Content update (2026-12-29): point content images to the resized WebP copies
-- uploaded next to the originals in Storage (bucket media). Partner logos
-- (png/svg, already small) are left as they are.
begin;

update public.components_shared_image_assets
set url = regexp_replace(url, '\.(png|jpe?g)$', '.webp')
where url like 'https://clqmmnauggoxlpabwqpj.supabase.co/storage/v1/object/public/media/assets/images/%'
  and url !~ '/assets/images/partners/'
  and url ~ '\.(png|jpe?g)$';

commit;
