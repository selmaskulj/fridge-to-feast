const receptModel = require('../models/receptModel');

const DOZVOLJENE_KATEGORIJE = ['doručak', 'ručak', 'večera', 'desert'];

const getAll = async (req, res) => {
  try {
    const rawKategorija = req.query.kategorija?.trim().toLowerCase();
    const rawMaxVrijeme = req.query.max_vrijeme ?? req.query.vrijeme_pripreme;

    let kategorija;
    if (rawKategorija) {
      if (!DOZVOLJENE_KATEGORIJE.includes(rawKategorija)) {
        return res.status(400).json({
          message: 'Neispravna kategorija. Dozvoljene su: doručak, ručak, večera, desert.',
        });
      }
      kategorija = rawKategorija;
    }

    let maxVrijeme;
    if (rawMaxVrijeme !== undefined) {
      const parsed = Number(rawMaxVrijeme);
      if (!Number.isFinite(parsed) || parsed < 0) {
        return res.status(400).json({
          message: 'Maksimalno vrijeme pripreme mora biti pozitivan broj.',
        });
      }
      maxVrijeme = parsed;
    }

    const recepti = await receptModel.getAllRecepti({ kategorija, maxVrijeme });
    res.status(200).json(recepti);
  } catch (err) {
    console.error('Greška pri dohvatanju recepata:', err);
    res.status(500).json({ message: 'Greška na serveru.' });
  }
};

const getById = async (req, res) => {
  try {
    const { id } = req.params;
    const recept = await receptModel.getReceptById(id);

    if (!recept) {
      return res.status(404).json({ message: 'Recept nije pronađen.' });
    }

    res.status(200).json(recept);
  } catch (err) {
    console.error('Greška pri dohvatanju recepta:', err);
    res.status(500).json({ message: 'Greška na serveru.' });
  }
};

const create = async (req, res) => {
  try {
    const { naziv, uputstvo, vrijeme_pripreme, kategorija } = req.body;

    if (!naziv || !uputstvo || vrijeme_pripreme === undefined) {
      return res.status(400).json({
        message: 'Polja naziv, uputstvo i vrijeme_pripreme su obavezna.',
      });
    }

    const korisnik_id = req.body.korisnik_id || 1;

    const noviRecept = await receptModel.createRecept({
      naziv,
      uputstvo,
      vrijeme_pripreme,
      kategorija: kategorija || null,
      korisnik_id,
    });

    res.status(201).json(noviRecept);
  } catch (err) {
    console.error('Greška pri kreiranju recepta:', err);
    res.status(500).json({ message: 'Greška na serveru.' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { naziv, uputstvo, vrijeme_pripreme, kategorija } = req.body;

    const azurirani = await receptModel.updateRecept(id, {
      naziv,
      uputstvo,
      vrijeme_pripreme,
      kategorija,
    });

    if (!azurirani) {
      return res.status(404).json({ message: 'Recept nije pronađen.' });
    }

    res.status(200).json(azurirani);
  } catch (err) {
    console.error('Greška pri ažuriranju recepta:', err);
    res.status(500).json({ message: 'Greška na serveru.' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const obrisani = await receptModel.deleteRecept(id);

    if (!obrisani) {
      return res.status(404).json({ message: 'Recept nije pronađen.' });
    }

    res.status(200).json({ message: 'Recept uspješno obrisan.', recept: obrisani });
  } catch (err) {
    console.error('Greška pri brisanju recepta:', err);
    res.status(500).json({ message: 'Greška na serveru.' });
  }
};

module.exports = {
  getAll,
  getById,
  create,
  update,
  remove,
};