const pool = require('../config/db');

// POST /api/pretraga
// Prima JSON: { "namirnice": ["jaja", "mlijeko", "brašno"] }
const pretraziRecepte = async (req, res) => {
    try {
        const { namirnice } = req.body;

        if (!Array.isArray(namirnice) || namirnice.length === 0) {
            return res.status(400).json({
                poruka: 'Pošaljite niz namirnica (npr. ["jaja", "mlijeko"]).'
            });
        }

        // Normalizacija unesenih namirnica (mala slova, bez viška razmaka)
        const korisnikoveNamirnice = namirnice.map(n => n.trim().toLowerCase());

        // Dohvati sve recepte i sve sastojke iz baze
        const receptiResult = await pool.query('SELECT * FROM recept');
        const sastojciResult = await pool.query('SELECT * FROM sastojak');

        const recepti = receptiResult.rows;
        const sviSastojci = sastojciResult.rows;

        // Izračunaj procenat poklapanja za svaki recept
        const rezultati = recepti.map(recept => {
            const sastojciRecepta = sviSastojci.filter(s => s.recept_id === recept.id);
            const ukupno = sastojciRecepta.length;

            if (ukupno === 0) {
                return {
                    ...recept,
                    procenat_poklapanja: 0,
                    poklopljeni_sastojci: [],
                    nedostajuci_sastojci: []
                };
            }

            const poklopljeni = [];
            const nedostajuci = [];

            sastojciRecepta.forEach(sastojak => {
                const naziv = sastojak.naziv_sastojka.trim().toLowerCase();
                const ima = korisnikoveNamirnice.some(
                    namirnica => naziv.includes(namirnica) || namirnica.includes(naziv)
                );

                if (ima) {
                    poklopljeni.push(sastojak.naziv_sastojka);
                } else {
                    nedostajuci.push(sastojak.naziv_sastojka);
                }
            });

            const procenat = Math.round((poklopljeni.length / ukupno) * 100);

            return {
                ...recept,
                procenat_poklapanja: procenat,
                poklopljeni_sastojci: poklopljeni,
                nedostajuci_sastojci: nedostajuci
            };
        });

        // Sortiraj recepte od najvećeg ka najmanjem procentu poklapanja
        rezultati.sort((a, b) => b.procenat_poklapanja - a.procenat_poklapanja);

        res.status(200).json(rezultati);
    } catch (err) {
        console.error('Greška pri pretrazi recepata:', err);
        res.status(500).json({ poruka: 'Greška na serveru pri pretrazi recepata.' });
    }
};

module.exports = {
    pretraziRecepte
};