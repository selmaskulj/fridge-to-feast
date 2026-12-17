CREATE TABLE korisnik (
    id SERIAL PRIMARY KEY,
    ime VARCHAR(100) NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    lozinka VARCHAR(255) NOT NULL
);

CREATE TABLE recept (
    id SERIAL PRIMARY KEY,
    naziv VARCHAR(150) NOT NULL,
    uputstvo TEXT NOT NULL,
    vrijeme_pripreme INT NOT NULL,
    kategorija VARCHAR(50) NOT NULL,
    korisnik_id INT REFERENCES korisnik(id) ON DELETE CASCADE
);

CREATE TABLE sastojak (
    id SERIAL PRIMARY KEY,
    naziv_sastojka VARCHAR(100) NOT NULL,
    kolicina VARCHAR(50) NOT NULL,
    recept_id INT REFERENCES recept(id) ON DELETE CASCADE
);