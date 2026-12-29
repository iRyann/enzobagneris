-- Content update (2026-12-29): home "Activités pro" + "Ils m'ont fait confiance".
--
-- Strapi 5 keeps two rows per document: a draft (published_at IS NULL) and a
-- published copy. Every change below is applied to both so Strapi's admin and
-- the public site (v_* views) stay in sync.
--
-- New partner logos live in Storage (bucket media, assets/images/partners/).
-- Parc National des Pyrénées and Pierre & Terre keep the placeholder: the site
-- then shows their name instead of a logo.

begin;

-- ---------------------------------------------------------------------------
-- 1. Services: "Randonnée & Montagnisme" becomes "Études naturalistes".
-- ---------------------------------------------------------------------------
update public.service_items
set title       = 'Études naturalistes & expérimentation',
    description = 'Inventaires faune-flore et diagnostics écologiques sur des sites d''entreprise, comme l''étude naturaliste du site d''Aumovio à Basso Cambo. Mise en œuvre de protocoles expérimentaux pour des laboratoires de recherche tels que l''INRAE.',
    cta_text    = 'Études & expertises',
    updated_at  = now()
where document_id = 'upxjtqh7m0v89urtzzep7bfx';

update public.components_shared_image_assets img
set url = 'https://clqmmnauggoxlpabwqpj.supabase.co/storage/v1/object/public/media/assets/images/blog/observationRapaces.jpg',
    alt = 'Observation naturaliste à la longue-vue'
from public.service_items_cmps c
join public.service_items s on s.id = c.entity_id
where c.cmp_id = img.id and c.field = 'image'
  and s.document_id = 'upxjtqh7m0v89urtzzep7bfx';

-- ---------------------------------------------------------------------------
-- 2. Services: "Team Building et RSE" becomes "CSE & RSE".
-- ---------------------------------------------------------------------------
update public.service_items
set title       = 'CSE & RSE',
    description = 'Des animations nature tout au long de l''année pour les comités sociaux et économiques, à l''image du programme mené avec le CSE de Thales Alenia Space à Toulouse. Ateliers, sorties et chantiers participatifs qui fédèrent les équipes autour d''un engagement RSE concret.',
    updated_at  = now()
where document_id = 'hgsdtjl751py9is8tsnz0335';

update public.components_shared_image_assets img
set alt = 'Animation nature pour un CSE'
from public.service_items_cmps c
join public.service_items s on s.id = c.entity_id
where c.cmp_id = img.id and c.field = 'image'
  and s.document_id = 'hgsdtjl751py9is8tsnz0335';

-- ---------------------------------------------------------------------------
-- 3. Partners: remove "Point Vert".
-- ---------------------------------------------------------------------------
with gone as (
  delete from public.partners_cmps c
  using public.partners p
  where c.entity_id = p.id and p.document_id = 'cchfcaounyrrzrj7gvghnmx4'
  returning c.cmp_id
)
delete from public.components_shared_image_assets where id in (select cmp_id from gone);

delete from public.partners where document_id = 'cchfcaounyrrzrj7gvghnmx4';

-- ---------------------------------------------------------------------------
-- 4. Partners: add the new ones (draft + published row each, with a logo).
-- ---------------------------------------------------------------------------
do $$
declare
  base constant text :=
    'https://clqmmnauggoxlpabwqpj.supabase.co/storage/v1/object/public/media/assets/images/partners/';
  p record;
  pub timestamp;
  partner_id int;
  img_id int;
begin
  for p in
    select * from (values
      ('2e9rmkhwg55ccfwtfv00b6a6', 'AJT Tournefeuille',   0, 'ajt-tournefeuille.png',   'Logo des Jardiniers de Tournefeuille'),
      ('zisewp023xk34zh59tazrkmx', 'Thales Alenia Space', 1, 'thales-alenia-space.svg', 'Logo Thales Alenia Space'),
      ('qwasjqo4xn3eofe4uzqbb579', 'Aumovio',             2, 'aumovio.png',             'Logo Aumovio'),
      ('v3gjf163k9h3sbuwtkirtuqp', 'INRAE',               3, 'inrae.svg',               'Logo INRAE')
    ) as t(document_id, name, sort_order, logo_file, logo_alt)
  loop
    foreach pub in array array[null, now()]::timestamp[] loop
      insert into public.partners (document_id, name, sort_order, created_at, updated_at, published_at)
      values (p.document_id, p.name, p.sort_order, now(), now(), pub)
      returning id into partner_id;

      insert into public.components_shared_image_assets (url, alt)
      values (base || p.logo_file, p.logo_alt)
      returning id into img_id;

      insert into public.partners_cmps (entity_id, cmp_id, component_type, field, "order")
      values (partner_id, img_id, 'shared.image-asset', 'logo', 1);
    end loop;
  end loop;
end $$;

-- Existing partners go after the new ones.
update public.partners set sort_order = 4 where document_id = 'a2fh9bj00x2wjxtbx122c5rt'; -- Parc National des Pyrénées
update public.partners set sort_order = 5 where document_id = 'chkfmeul99pp8sc1sccb9zy4'; -- Pierre & Terre

commit;
