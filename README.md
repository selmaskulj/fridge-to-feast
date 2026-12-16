# Fridge to Feast

![Node.js](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-green)
![React](https://img.shields.io/badge/Frontend-React.js-blue)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-336791)

Web aplikacija za pretragu recepata na osnovu namirnica koje korisnik trenutno ima u frižideru. Aplikacija računa procenat poklapanja sastojaka i prikazuje listu namirnica koje nedostaju.

## Članovi tima
* **Selma Škulj** – MVC postavka, baza korisnika i autentifikacija
* **Aida Terzić** – CRUD operacije za recepte, filtriranje i stilizovanje
* **Ines Murtezanović** – Upravljanje sastojcima, pretraga po frižideru i dokumentacija

## Struktura projekta (MVC)
* `backend/models` – SQL upiti i rad sa PostgreSQL tabelama
* `backend/controllers` – Logika aplikacije i obrada zahtjeva
* `backend/routes` – API rute (`GET`, `POST`, `PUT`, `DELETE`)
* `frontend/src` – React komponente i korisnički interfejs

## Baza podataka (ER dijagram)

```mermaid
erDiagram
    KORISNIK ||--o{ RECEPT : kreira
    RECEPT ||--|{ SASTOJAK : sadrzi

    KORISNIK {
        int id PK
        string ime
        string email
        string lozinka
    }
    RECEPT {
        int id PK
        string naziv
        text uputstvo
        int vrijeme_pripreme
        string kategorija
        int korisnik_id FK
    }
    SASTOJAK {
        int id PK
        string naziv_sastojka
        string kolicina
        int recept_id FK
    }
```

## Pokretanje lokalno
1. Klonirati repozitorij: `git clone https://github.com/selmaskulj/fridge-to-feast.git`
2. U PostgreSQL-u kreirati bazu `fridge_to_feast` i pokrenuti skriptu `database.sql`.
3. U folderu `backend` kreirati `.env` fajl (po uzoru na `.env.example`) i pokrenuti `npm install && npm start`.
4. U folderu `frontend` pokrenuti `npm install && npm start`.
