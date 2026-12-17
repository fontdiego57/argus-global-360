-- Argus Global 360 · Nuevas secciones: metales preciosos y trading
insert into public.categories (slug, name, "group", description, "order") values
 ('metales-preciosos','Oro y metales preciosos','tema','Oro, plata y metales: precios, bancos centrales, minería y refugio de valor.',20),
 ('trading','Trading y mercados','tema','Bolsas, divisas, materias primas y cripto: claves para seguir los mercados. Información, no asesoría de inversión.',21)
on conflict (slug) do nothing;
