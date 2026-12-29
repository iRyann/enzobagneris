-- Content update (2026-12-29): real logos for Parc National des Pyrénées and
-- Pierre & Terre (draft and published rows, files in Storage bucket media).

begin;

update public.components_shared_image_assets img
set url = 'https://clqmmnauggoxlpabwqpj.supabase.co/storage/v1/object/public/media/assets/images/partners/parc-national-pyrenees.png',
    alt = 'Logo du Parc national des Pyrénées'
from public.partners_cmps c
join public.partners p on p.id = c.entity_id
where c.cmp_id = img.id and c.field = 'logo'
  and p.document_id = 'a2fh9bj00x2wjxtbx122c5rt';

update public.components_shared_image_assets img
set url = 'https://clqmmnauggoxlpabwqpj.supabase.co/storage/v1/object/public/media/assets/images/partners/pierre-et-terre.png',
    alt = 'Logo de l''Écocentre Pierre & Terre'
from public.partners_cmps c
join public.partners p on p.id = c.entity_id
where c.cmp_id = img.id and c.field = 'logo'
  and p.document_id = 'chkfmeul99pp8sc1sccb9zy4';

update public.partners set updated_at = now()
where document_id in ('a2fh9bj00x2wjxtbx122c5rt', 'chkfmeul99pp8sc1sccb9zy4');

commit;
