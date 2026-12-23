begin;
-- The free default palette is shown as Original, not Mono (owner, 2026-12-05): Meadow is already a paid palette, so the
-- free one takes a name of its own. Only the display name and blurb change; the id stays mono so every saved theme,
-- equipped row, licence and app setting keeps working. Nothing is revoked and no price moves.
update public.catalog_items
   set name = 'Original', description = 'White on black, the one that comes free'
 where id = 'mono' and type = 'theme';
commit;
