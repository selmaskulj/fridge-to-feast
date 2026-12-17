const bcrypt = require('bcryptjs');
const korisnikModel = require('../models/korisnikModel');

const registracija = async (req, res) => {
    try {
        const { ime, email, lozinka } = req.body;

        if (!ime || !email || !lozinka) {
            return res.status(400).json({ poruka: 'Sva polja (ime, email i lozinka) su obavezna.' });
        }

        const postojeciKorisnik = await korisnikModel.pronadjiPoEmailu(email);
        if (postojeciKorisnik) {
            return res.status(400).json({ poruka: 'Korisnik sa ovom email adresom već postoji.' });
        }

        const salt = await bcrypt.genSalt(10);
        const heshiranaLozinka = await bcrypt.hash(lozinka, salt);

        const noviKorisnik = await korisnikModel.kreirajKorisnika(ime, email, heshiranaLozinka);

        res.status(201).json({
            poruka: 'Registracija uspješna!',
            korisnik: noviKorisnik
        });
    } catch (error) {
        console.error('Greška pri registraciji:', error.message);
        res.status(500).json({ poruka: 'Greška na serveru prilikom registracije.' });
    }
};

const prijava = async (req, res) => {
    try {
        const { email, lozinka } = req.body;

        if (!email || !lozinka) {
            return res.status(400).json({ poruka: 'Unesite email i lozinku.' });
        }

        const korisnik = await korisnikModel.pronadjiPoEmailu(email);
        if (!korisnik) {
            return res.status(401).json({ poruka: 'Pogrešan email ili lozinka.' });
        }

        const ispravnaLozinka = await bcrypt.compare(lozinka, korisnik.lozinka);
        if (!ispravnaLozinka) {
            return res.status(401).json({ poruka: 'Pogrešan email ili lozinka.' });
        }

        res.status(200).json({
            poruka: 'Prijava uspješna!',
            korisnik: {
                id: korisnik.id,
                ime: korisnik.ime,
                email: korisnik.email
            }
        });
    } catch (error) {
        console.error('Greška pri prijavi:', error.message);
        res.status(500).json({ poruka: 'Greška na serveru prilikom prijave.' });
    }
};

const dohvatiKorisnika = async (req, res) => {
    try {
        const { id } = req.params;
        const korisnik = await korisnikModel.pronadjiPoId(id);

        if (!korisnik) {
            return res.status(404).json({ poruka: 'Korisnik nije pronađen.' });
        }

        res.status(200).json(korisnik);
    } catch (error) {
        console.error('Greška pri dohvatanju korisnika:', error.message);
        res.status(500).json({ poruka: 'Greška na serveru.' });
    }
};

module.exports = {
    registracija,
    prijava,
    dohvatiKorisnika
};