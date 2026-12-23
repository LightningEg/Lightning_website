begin;
-- Christmas, the seasonal theme (owner, 2026-12-05). Its Google Play product id is christmas, so the catalogue item, the
-- theme's id in the app and the Play product are one name: redeem-play turns a Play purchase of christmas into the
-- signed licence, and the app wears its night mode (christmas-night) on the same licence. Animated tier at that tier's
-- one price. It is seasonal (2026-12-01 to 2027-01-19, Cairo). Sold on Google Play and on the website (owner,
-- 2026-12-05); the window hides it from the market outside the season, and owners keep it. The app
-- version that carries it waits disabled until it ships; the owner turns it on (admin_set_app_release).

insert into public.catalog_items (id, type, name, description, price, is_default, tier, active, available_from, available_until) values
  ('christmas', 'theme', 'Christmas', 'Pine and candlelight: a garland that twinkles, a red bow on the lead card, snow by night.',
   (select coalesce(max(price), 1000) from public.catalog_items where type = 'theme' and tier = 'motion' and not is_default and award is null),
   false, 'motion', true, '2026-12-01 00:00:00+02', '2027-01-20 00:00:00+02')
on conflict (id) do nothing;

insert into public.bundled_item_versions (item_id, asset_version, enabled) values ('christmas', 1, false)
on conflict do nothing;

commit;
