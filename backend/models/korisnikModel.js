const pool = require('../config/db');

const pronadjiPoEmailu = async (email) => {
    const rezultat = await pool.query(
        'SELECT * FROM korisnik WHERE email = $1',
        [email]
    );
    return rezultat.rows[0];
};

const pronadjiPoId = async (id) => {
    const rezultat = await pool.query(
        'SELECT id, ime, email FROM korisnik WHERE id = $1',
        [id]
    );
    return rezultat.rows[0];
};

const kreirajKorisnika = async (ime, email, heshiranaLozinka) => {
    const rezultat = await pool.query(
        'INSERT INTO korisnik (ime, email, lozinka) VALUES ($1, $2, $3) RETURNING id, ime, email',
        [ime, email, heshiranaLozinka]
    );
    return rezultat.rows[0];
};

module.exports = {
    pronadjiPoEmailu,
    pronadjiPoId,
    kreirajKorisnika
};