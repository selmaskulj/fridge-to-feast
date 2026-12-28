-- ============================================================================
-- SEED PODACI ZA BAZU PODATAKA: fridge_to_feast
-- Sadrži testne korisnike, 10 realnih recepata i pripadajuće sastojke
-- ============================================================================

-- 1. Unos testnih korisnika (lozinka za sve račune je: Lozinka123)
INSERT INTO korisnik (ime, email, lozinka) VALUES
('Selma Škulj', 'selma@test.com', '$2a$10$8K1p/a0dL1LXMIgoEDFrwOfMQ1a.2.Q9L9P9z5W8/1nN8gJ6y0eK6'),
('Aida Terzić', 'aida@test.com', '$2a$10$8K1p/a0dL1LXMIgoEDFrwOfMQ1a.2.Q9L9P9z5W8/1nN8gJ6y0eK6'),
('Ines Murtezanović', 'ines@test.com', '$2a$10$8K1p/a0dL1LXMIgoEDFrwOfMQ1a.2.Q9L9P9z5W8/1nN8gJ6y0eK6')
ON CONFLICT (email) DO NOTHING;

-- 2. Unos 10 realnih recepata
INSERT INTO recept (naziv, uputstvo, vrijeme_pripreme, kategorija, korisnik_id) VALUES
(
  'Kremasti omlet sa sirom i špinatom',
  '1. Umutite jaja sa malo mlijeka, soli i bibera. 2. Na zagrijanom maslacu kratko prodinstajte svježi špinat. 3. Prelijte umućenim jajima, dodajte rendani sir i pecite na laganoj vatri 5 minuta dok se sir ne otopi.',
  15,
  'doručak',
  1
),
(
  'Domaće palačinke sa čokoladom',
  '1. Umutite jaja, mlijeko, prstohvat soli i šećer, pa postepeno dodajte brašno i ulje dok ne dobijete glatku smjesu. 2. Pecite tanke palačinke na zagrijanoj tavi po 1 minut sa svake strane. 3. Premažite otopljenom čokoladom i poslužite.',
  25,
  'desert',
  1
),
(
  'Piletina u kremastom sosu sa gljivama i rižom',
  '1. Piletinu isijecite na kockice, začinite solju i biberom te propržite na ulju. 2. Dodajte sitno sjeckani luk, bijeli luk i narezane gljive pa dinstajte 10 minuta. 3. Umiješajte pavlaku za kuhanje i kratko prokuhajte. Poslužite uz kuhanu rižu.',
  35,
  'ručak',
  2
),
(
  'Brza tjestenina sa paradajz sosom i bijelim lukom',
  '1. Skuhajte tjesteninu u slanoj vodi prema uputstvu. 2. Na maslinovom ili suncokretovom ulju kratko propržite sitno sjeckani bijeli luk, dodajte sjeckani paradajz, so i biber pa kuhajte 12 minuta. 3. Pomiješajte sa tjesteninom i pospite sirom.',
  20,
  'ručak',
  2
),
(
  'Klasični bolonjez sos sa tjesteninom',
  '1. Na ulju prodinstajte sitno sjeckani luk i rendanu mrkvu. 2. Dodajte mljeveno meso i pržite dok ne promijeni boju. 3. Ubacite paradajz, bijeli luk, so i biber te kuhajte na laganoj vatri 25 minuta. Poslužite uz kuhanu tjesteninu.',
  40,
  'ručak',
  2
),
(
  'Prženice sa sirom i jogurtom',
  '1. Kriške starijeg hljeba umačite u smjesu od umućenih jaja, mlijeka i prstohvata soli. 2. Pržite na zagrijanom ulju sa obje strane dok ne porumene. 3. Poslužite tople uz svježi sir i čašu jogurta.',
  15,
  'doručak',
  3
),
(
  'Mediteranska salata sa tunom i povrćem',
  '1. Paradajz, krastavac i papriku operite i narežite na kockice, a luk na tanke polumjesece. 2. Dodajte ocijeđenu tunu, prelijte svježim limunovim sokom i uljem, posolite i pobiberite. 3. Lagano promiješajte i odmah poslužite.',
  10,
  'večera',
  3
),
(
  'Zapečeni krompir sa sirom i pavlakom',
  '1. Krompir ogulite i narežite na tanke kolutove, posolite i pobiberite. 2. Redajte u namašćenu tepsiju, prelijte mješavinom pavlake, mlijeka i jednog jajeta. 3. Pospite rendanim sirom i pecite na 200°C oko 35 minuta dok ne porumeni.',
  45,
  'večera',
  1
),
(
  'Povrtna čorba sa krompirom i mrkvom',
  '1. Na malo ulja propržite sjeckani luk i bijeli luk. 2. Dodajte na kockice narezan krompir, mrkvu i tikvicu, nalijte vodom, posolite i pobiberite. 3. Kuhajte 25 minuta dok povrće ne omekša, a pred kraj dodajte kašiku pavlake.',
  30,
  'ručak',
  3
),
(
  'Brzi čokoladni kolač na čaše',
  '1. Umutite jaja sa šećerom i vanilin šećerom, dodajte mlijeko i ulje. 2. Umiješajte brašno, kakao i prašak za pecivo. 3. Izlijte u pleh i pecite na 180°C oko 25 minuta. Po želji prelijte otopljenom čokoladom.',
  35,
  'desert',
  2
);

-- 3. Unos pripadajućih sastojaka za svih 10 recepata
INSERT INTO sastojak (naziv_sastojka, kolicina, recept_id) VALUES
-- Recept 1: Kremasti omlet sa sirom i špinatom
('Jaja', '3 kom', 1),
('Špinat', '100 g', 1),
('Sir', '50 g', 1),
('Mlijeko', '2 kašike', 1),
('Maslac', '20 g', 1),
('So', 'po ukusu', 1),

-- Recept 2: Domaće palačinke sa čokoladom
('Jaja', '2 kom', 2),
('Mlijeko', '400 ml', 2),
('Brašno', '200 g', 2),
('Ulje', '2 kašike', 2),
('Šećer', '1 kašika', 2),
('Čokolada', '100 g', 2),

-- Recept 3: Piletina u kremastom sosu sa gljivama i rižom
('Piletina', '400 g', 3),
('Gljive', '200 g', 3),
('Riža', '200 g', 3),
('Pavlaka', '200 ml', 3),
('Luk', '1 glavica', 3),
('Bijeli luk', '2 čehna', 3),
('Ulje', '2 kašike', 3),
('So', 'po ukusu', 3),

-- Recept 4: Brza tjestenina sa paradajz sosom
('Tjestenina', '250 g', 4),
('Paradajz', '3 kom', 4),
('Bijeli luk', '2 čehna', 4),
('Ulje', '2 kašike', 4),
('Sir', '40 g', 4),
('So', 'po ukusu', 4),

-- Recept 5: Klasični bolonjez sos sa tjesteninom
('Mljeveno meso', '350 g', 5),
('Tjestenina', '300 g', 5),
('Paradajz', '3 kom', 5),
('Luk', '1 glavica', 5),
('Mrkva', '1 kom', 5),
('Bijeli luk', '2 čehna', 5),
('Ulje', '2 kašike', 5),

-- Recept 6: Prženice sa sirom i jogurtom
('Hljeb', '6 kriški', 6),
('Jaja', '2 kom', 6),
('Mlijeko', '100 ml', 6),
('Ulje', '3 kašike', 6),
('Sir', '100 g', 6),
('Jogurt', '200 ml', 6),

-- Recept 7: Mediteranska salata sa tunom i povrćem
('Tuna', '1 konzerva', 7),
('Paradajz', '2 kom', 7),
('Krastavac', '1 kom', 7),
('Paprika', '1 kom', 7),
('Luk', '1 manji', 7),
('Limun', '1/2 kom', 7),
('Ulje', '1 kašika', 7),

-- Recept 8: Zapečeni krompir sa sirom i pavlakom
('Krompir', '600 g', 8),
('Sir', '150 g', 8),
('Pavlaka', '200 ml', 8),
('Mlijeko', '100 ml', 8),
('Jaja', '1 kom', 8),
('So', 'po ukusu', 8),

-- Recept 9: Povrtna čorba sa krompirom i mrkvom
('Krompir', '2 kom', 9),
('Mrkva', '2 kom', 9),
('Tikvica', '1 kom', 9),
('Luk', '1 glavica', 9),
('Bijeli luk', '1 čehno', 9),
('Pavlaka', '1 kašika', 9),
('Ulje', '1 kašika', 9),

-- Recept 10: Brzi čokoladni kolač na čaše
('Jaja', '3 kom', 10),
('Šećer', '1 čaša', 10),
('Vanilin šećer', '1 kesica', 10),
('Mlijeko', '1 čaša', 10),
('Ulje', '1/2 čaše', 10),
('Brašno', '1.5 čaša', 10),
('Kakao', '3 kašike', 10),
('Prašak za pecivo', '1 kesica', 10),
('Čokolada', '100 g', 10);