-- Content update (2026-12-29): on the home page, show "CSE & RSE" (most direct
-- target) before "Études naturalistes", keeping the alternating layout.
begin;
update public.service_items set sort_order = 1, reverse_layout = true,  updated_at = now()
where document_id = 'hgsdtjl751py9is8tsnz0335'; -- CSE & RSE
update public.service_items set sort_order = 2, reverse_layout = false, updated_at = now()
where document_id = 'upxjtqh7m0v89urtzzep7bfx'; -- Études naturalistes & expérimentation
commit;
