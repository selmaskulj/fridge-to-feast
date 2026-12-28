-- Čišćenje postojećih podataka i resetovanje sekvenci
TRUNCATE TABLE sastojak, recept, korisnik RESTART IDENTITY CASCADE;

-- 1. Testni korisnici (lozinka za sve: Test1234!)
INSERT INTO korisnik (ime, email, lozinka) VALUES
('Selma Škulj', 'selma@test.com', '$2b$10$wT.4m9X7n1gL5vK8qR2pCOeJ6hF3dS0aZ9yX4cV7bN2mK5jH8gF1W'),
('Aida Terzić', 'aida@test.com', '$2b$10$wT.4m9X7n1gL5vK8qR2pCOeJ6hF3dS0aZ9yX4cV7bN2mK5jH8gF1W'),
('Ines Murtezanović', 'ines@test.com', '$2b$10$wT.4m9X7n1gL5vK8qR2pCOeJ6hF3dS0aZ9yX4cV7bN2mK5jH8gF1W');

-- 2. Recepti (18 recepata kroz sve 4 kategorije)
INSERT INTO recept (naziv, uputstvo, vrijeme_pripreme, kategorija, korisnik_id) VALUES
(
  'Kremasti omlet sa sirom i špinatom',
  '1. Umutite jaja sa mlijekom, prstohvatom soli i bibera.' || E'\n' ||
  '2. Na zagrijanom maslacu kratko prodinstajte svježi špinat dok ne omekša.' || E'\n' ||
  '3. Prelijte umućenim jajima, pospite rendanim sirom i pecite na laganoj vatri 4-5 minuta dok se sir ne otopi.',
  10,
  'doručak',
  1
),
(
  'Klasične domaće palačinke',
  '1. Umutite jaja sa šećerom, vanilin šećerom i prstohvatom soli.' || E'\n' ||
  '2. Dodajte polovinu mlijeka i brašno, pa miješajte dok ne nestanu grudvice.' || E'\n' ||
  '3. Ulijte ostatak mlijeka i ulje, ostavite smjesu da odmori 10 minuta i pecite tanke palačinke na zagrijanoj tavi.',
  25,
  'desert',
  1
),
(
  'Piletina u kremastom sosu od gljiva',
  '1. Pileći file isijecite na trake, posolite i pobiberite.' || E'\n' ||
  '2. Propržite piletinu na malo ulja dok ne dobije zlatnu boju, pa je izvadite na tanjir.' || E'\n' ||
  '3. Na istoj tavi prodinstajte sitno sjeckani luk, bijeli luk i narezane gljive.' || E'\n' ||
  '4. Vratite piletinu, dodajte pavlaku za kuhanje i krčkajte još 7-8 minuta.',
  30,
  'ručak',
  1
),
(
  'Špagete bolonjeze',
  '1. Na maslinovom ili običnom ulju propržite sitno sjeckani luk, mrkvu i bijeli luk.' || E'\n' ||
  '2. Dodajte mljeveno meso i dinstajte dok ne promijeni boju.' || E'\n' ||
  '3. Umiješajte pasirani paradajz, so, biber i origano, pa kuhajte na tihoj vatri 20 minuta.' || E'\n' ||
  '4. Poslužite preko kuhane tjestenine i pospite parmezanom.',
  35,
  'ručak',
  2
),
(
  'Brza tuna salata sa povrćem',
  '1. Ocijedite tunu iz konzerve i stavite je u dublju zdjelu.' || E'\n' ||
  '2. Dodajte na kockice narezan paradajz, krastavac, papriku i kukuruz.' || E'\n' ||
  '3. Začinite limunovim sokom, solju, biberom i kašikom maslinovog ulja, pa lagano promiješajte.',
  10,
  'večera',
  2
),
(
  'Zapečeni krompir sa pavlakom i sirom',
  '1. Krompir ogulite i isijecite na tanke kolutove.' || E'\n' ||
  '2. Posolite, pobiberite i pomiješajte sa pavlakom i sitno sjeckanim bijelim lukom.' || E'\n' ||
  '3. Poredajte u vatrostalnu posudu, pospite rendanim sirom i pecite na 200°C oko 35 minuta dok ne porumeni.',
  45,
  'večera',
  3
),
(
  'Čokoladni kolač na čaše',
  '1. Umutite jaja sa šećerom i vanilin šećerom.' || E'\n' ||
  '2. Dodajte mlijeko, ulje, brašno, kakao i prašak za pecivo.' || E'\n' ||
  '3. Smjesu izlijte u podmazan pleh i pecite 25 minuta na 180°C.' || E'\n' ||
  '4. Topao kolač prelijte otopljenom čokoladom sa malo mlijeka.',
  40,
  'desert',
  3
),
(
  'Rižoto sa piletinom i povrćem',
  '1. Na ulju prodinstajte sitno sjeckani luk, mrkvu i papriku.' || E'\n' ||
  '2. Dodajte piletinu narezanu na kockice i kratko propržite.' || E'\n' ||
  '3. Ubacite rižu, kratko je tostirajte, pa postepeno dolijevajte toplu vodu uz miješanje dok riža ne omekša.',
  30,
  'ručak',
  1
),
(
  'Topli sendvič iz rerne sa šunkom i sirom',
  '1. Kriške hljeba premažite tankim slojem maslaca ili pavlake.' || E'\n' ||
  '2. Na svaku krišku stavite šunku, rendani sir i malo origana.' || E'\n' ||
  '3. Zapecite u rerni zagrijanoj na 200°C oko 8 minuta dok sir ne postane hrskav i zlatan.',
  12,
  'doručak',
  2
),
(
  'Krem čorba od tikvica i krompira',
  '1. Na malo maslaca prodinstajte luk i bijeli luk.' || E'\n' ||
  '2. Dodajte oguljen i na kockice narezan krompir i tikvicu.' || E'\n' ||
  '3. Nalijte vodom da prekrije povrće, posolite i kuhajte 20 minuta.' || E'\n' ||
  '4. Izblendajte štapnim mikserom i umiješajte kašiku pavlake prije serviranja.',
  25,
  'večera',
  3
),
(
  'Šakšuka — jaja u sosu od paradajza i paprike',
  '1. Na ulju propržite sitno sjeckani luk i papriku narezanu na trakice dok ne omekšaju.' || E'\n' ||
  '2. Dodajte bijeli luk, paradajz, so, biber i crvenu papriku u prahu, pa krčkajte 10 minuta.' || E'\n' ||
  '3. Kašikom napravite udubljenja u sosu, razbijte jaja u njih, poklopite i pecite 5 minuta dok bjelance ne očvrsne.',
  20,
  'doručak',
  1
),
(
  'Zobena kaša sa bananom, medom i cimetom',
  '1. U šerpicu stavite zobene pahuljice i mlijeko, pa kuhajte na laganoj vatri 5 minuta uz miješanje.' || E'\n' ||
  '2. Sklonite sa vatre, umiješajte med i prstohvat cimeta.' || E'\n' ||
  '3. Prebacite u zdjelicu i posložite kolutove svježe banane na vrh.',
  8,
  'doručak',
  2
),
(
  'Domaće varivo grah sa mrkvom',
  '1. Na ulju prodinstajte sitno sjeckani luk, bijeli luk i kolutove mrkve.' || E'\n' ||
  '2. Dodajte kuhani ili prethodno namočeni grah, crvenu papriku, so i biber.' || E'\n' ||
  '3. Dolijte toplu vodu i kuhajte na laganoj vatri 30 minuta dok se ukusi ne povežu.',
  40,
  'ručak',
  3
),
(
  'Tjestenina u kremastom sosu od špinata i bijelog luka',
  '1. Skuhajte tjesteninu u posoljenoj vodi i sačuvajte malo vode od kuhanja.' || E'\n' ||
  '2. Na maslacu kratko propržite bijeli luk, dodajte svježi špinat i pavlaku za kuhanje.' || E'\n' ||
  '3. Umiješajte kuhanu tjesteninu, parmezan i malo vode od tjestenine da sos postane svilenkast.',
  18,
  'večera',
  1
),
(
  'Hrskava pita od jabuka i cimeta',
  '1. Jabuke ogulite, izrendajte i pomiješajte sa šećerom, vanilin šećerom i cimetom.' || E'\n' ||
  '2. Umutite jaja sa jogurtom, uljem, brašnom i praškom za pecivo.' || E'\n' ||
  '3. Sipajte polovinu tijesta u pleh, rasporedite jabuke, prelijte ostatkom tijesta i pecite 35 minuta na 180°C.',
  45,
  'desert',
  2
),
(
  'Mediteranska salata sa feta sirom i maslinovim uljem',
  '1. Paradajz, krastavac i papriku isijecite na krupnije kocke, a luk na tanke polumjesece.' || E'\n' ||
  '2. Dodajte feta sir narezan na kockice i pospite suhim origanom.' || E'\n' ||
  '3. Prelijte uljem i limunovim sokom, lagano posolite i odmah poslužite.',
  10,
  'večera',
  3
),
(
  'Piletina sa brokulom i rižom u woku',
  '1. Piletinu narezanu na zalogaje propržite na jakoj vatri sa malo ulja i bijelog luka.' || E'\n' ||
  '2. Dodajte cvjetove brokule i mrkvu narezanu na tanke štapiće, pa pržite još 6-7 minuta da povrće ostane hrskavo.' || E'\n' ||
  '3. Začinite solju, biberom i limunovim sokom i poslužite uz kuhanu rižu.',
  25,
  'ručak',
  1
),
(
  'Brzi čokoladni mus od tri sastojka',
  '1. Čokoladu izlomite i otopite na pari ili na vrlo laganoj vatri sa malo mlijeka.' || E'\n' ||
  '2. Umutite hladnu slatku pavlaku dok ne postane čvrsta.' || E'\n' ||
  '3. Pažljivo umiješajte prohlađenu otopljenu čokoladu u šlag, rasporedite u čaše i ohladite 20 minuta.',
  25,
  'desert',
  2
);

-- 3. Sastojci za svih 18 recepata
INSERT INTO sastojak (naziv_sastojka, kolicina, recept_id) VALUES
-- Recept 1
('Jaja', '3 kom', 1),
('Mlijeko', '50 ml', 1),
('Špinat', '1 šaka', 1),
('Sir', '50 g', 1),
('Maslac', '1 kašika', 1),
('So', 'prstohvat', 1),
('Biber', 'prstohvat', 1),

-- Recept 2
('Jaja', '2 kom', 2),
('Mlijeko', '300 ml', 2),
('Brašno', '200 g', 2),
('Ulje', '2 kašike', 2),
('Šećer', '1 kašika', 2),
('Vanilin šećer', '1 kesica', 2),
('So', 'prstohvat', 2),

-- Recept 3
('Piletina', '400 g', 3),
('Gljive', '250 g', 3),
('Pavlaka', '200 ml', 3),
('Luk', '1 glavica', 3),
('Bijeli luk', '2 čehna', 3),
('Ulje', '2 kašike', 3),
('So', '1 kašičica', 3),
('Biber', 'pola kašičice', 3),

-- Recept 4
('Tjestenina', '350 g', 4),
('Mljeveno meso', '400 g', 4),
('Paradajz', '400 ml', 4),
('Luk', '1 glavica', 4),
('Mrkva', '1 kom', 4),
('Bijeli luk', '2 čehna', 4),
('Ulje', '2 kašike', 4),
('Origano', '1 kašičica', 4),
('Parmezan', '40 g', 4),
('So', '1 kašičica', 4),

-- Recept 5
('Tuna', '1 konzerva', 5),
('Paradajz', '2 kom', 5),
('Krastavac', '1 kom', 5),
('Paprika', '1 kom', 5),
('Kukuruz', '100 g', 5),
('Limun', 'pola komada', 5),
('Ulje', '1 kašika', 5),
('So', 'prstohvat', 5),

-- Recept 6
('Krompir', '700 g', 6),
('Pavlaka', '200 g', 6),
('Sir', '150 g', 6),
('Bijeli luk', '2 čehna', 6),
('Maslac', '1 kašika', 6),
('So', '1 kašičica', 6),
('Biber', 'pola kašičice', 6),

-- Recept 7
('Jaja', '3 kom', 7),
('Šećer', '1 čaša', 7),
('Mlijeko', '1 čaša', 7),
('Ulje', 'pola čaše', 7),
('Brašno', '1.5 čaša', 7),
('Kakao', '3 kašike', 7),
('Prašak za pecivo', '1 kesica', 7),
('Čokolada', '100 g', 7),
('Vanilin šećer', '1 kesica', 7),

-- Recept 8
('Riža', '250 g', 8),
('Piletina', '300 g', 8),
('Luk', '1 glavica', 8),
('Mrkva', '1 kom', 8),
('Paprika', '1 kom', 8),
('Ulje', '2 kašike', 8),
('So', '1 kašičica', 8),
('Biber', 'prstohvat', 8),

-- Recept 9
('Hljeb', '4 kriške', 9),
('Šunka', '100 g', 9),
('Sir', '100 g', 9),
('Maslac', '20 g', 9),
('Origano', 'prstohvat', 9),

-- Recept 10
('Tikvica', '2 kom', 10),
('Krompir', '2 kom', 10),
('Luk', '1 glavica', 10),
('Bijeli luk', '1 čehno', 10),
('Maslac', '1 kašika', 10),
('Pavlaka', '2 kašike', 10),
('So', '1 kašičica', 10),

-- Recept 11
('Jaja', '4 kom', 11),
('Paradajz', '3 kom', 11),
('Paprika', '2 kom', 11),
('Luk', '1 glavica', 11),
('Bijeli luk', '2 čehna', 11),
('Crvena paprika', '1 kašičica', 11),
('Ulje', '2 kašike', 11),
('So', '1 kašičica', 11),

-- Recept 12
('Zobene pahuljice', '80 g', 12),
('Mlijeko', '250 ml', 12),
('Banana', '1 kom', 12),
('Med', '1 kašika', 12),
('Cimet', 'pola kašičice', 12),

-- Recept 13
('Grah', '400 g', 13),
('Mrkva', '2 kom', 13),
('Luk', '1 glavica', 13),
('Bijeli luk', '2 čehna', 13),
('Crvena paprika', '1 kašičica', 13),
('Ulje', '2 kašike', 13),
('So', '1 kašičica', 13),
('Biber', 'pola kašičice', 13),

-- Recept 14
('Tjestenina', '300 g', 14),
('Špinat', '150 g', 14),
('Pavlaka', '200 ml', 14),
('Bijeli luk', '2 čehna', 14),
('Maslac', '1 kašika', 14),
('Parmezan', '40 g', 14),
('So', '1 kašičica', 14),

-- Recept 15
('Jabuka', '4 kom', 15),
('Jaja', '3 kom', 15),
('Jogurt', '200 ml', 15),
('Brašno', '250 g', 15),
('Šećer', '150 g', 15),
('Ulje', '100 ml', 15),
('Prašak za pecivo', '1 kesica', 15),
('Vanilin šećer', '1 kesica', 15),
('Cimet', '1 kašičica', 15),

-- Recept 16
('Paradajz', '2 kom', 16),
('Krastavac', '1 kom', 16),
('Paprika', '1 kom', 16),
('Luk', 'pola glavice', 16),
('Feta sir', '150 g', 16),
('Origano', '1 kašičica', 16),
('Limun', 'pola komada', 16),
('Ulje', '2 kašike', 16),

-- Recept 17
('Piletina', '350 g', 17),
('Brokula', '250 g', 17),
('Mrkva', '1 kom', 17),
('Riža', '200 g', 17),
('Bijeli luk', '2 čehna', 17),
('Ulje', '2 kašike', 17),
('Limun', 'pola komada', 17),
('So', '1 kašičica', 17),

-- Recept 18
('Čokolada', '150 g', 18),
('Pavlaka', '250 ml', 18),
('Mlijeko', '2 kašike', 18);