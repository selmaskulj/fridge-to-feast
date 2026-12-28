const sastojakModel = require('../models/sastojakModel');

const getAll = async (req, res) => {
  try {
    const sastojci = await sastojakModel.getAllSastojci();
    res.status(200).json(sastojci);
  } catch (err) {
    console.error('Greška pri dohvatanju sastojaka:', err);
    res.status(500).json({ poruka: 'Greška na serveru pri dohvatanju sastojaka.' });
  }
};

const getByReceptId = async (req, res) => {
  try {
    const { receptId } = req.params;
    const sastojci = await sastojakModel.getSastojciByReceptId(receptId);
    res.status(200).json(sastojci);
  } catch (err) {
    console.error('Greška pri dohvatanju sastojaka za recept:', err);
    res.status(500).json({ poruka: 'Greška na serveru pri dohvatanju sastojaka.' });
  }
};

const create = async (req, res) => {
  try {
    const { naziv_sastojka, kolicina, recept_id } = req.body;

    if (!naziv_sastojka?.trim() || !kolicina?.trim() || !recept_id) {
      return res.status(400).json({
        poruka: 'Polja naziv_sastojka, kolicina i recept_id su obavezna.',
      });
    }

    const noviSastojak = await sastojakModel.createSastojak({
      naziv_sastojka: naziv_sastojka.trim(),
      kolicina: kolicina.trim(),
      recept_id: Number(recept_id),
    });

    res.status(201).json(noviSastojak);
  } catch (err) {
    console.error('Greška pri dodavanju sastojka:', err);
    res.status(500).json({ poruka: 'Greška na serveru pri dodavanju sastojka.' });
  }
};

const update = async (req, res) => {
  try {
    const { id } = req.params;
    const { naziv_sastojka, kolicina } = req.body;

    if (!naziv_sastojka?.trim() || !kolicina?.trim()) {
      return res.status(400).json({
        poruka: 'Naziv sastojka i količina su obavezni.',
      });
    }

    const azurirani = await sastojakModel.updateSastojak(id, {
      naziv_sastojka: naziv_sastojka.trim(),
      kolicina: kolicina.trim(),
    });

    if (!azurirani) {
      return res.status(404).json({ poruka: 'Sastojak nije pronađen.' });
    }

    res.status(200).json(azurirani);
  } catch (err) {
    console.error('Greška pri izmjeni sastojka:', err);
    res.status(500).json({ poruka: 'Greška na serveru pri izmjeni sastojka.' });
  }
};

const remove = async (req, res) => {
  try {
    const { id } = req.params;
    const obrisani = await sastojakModel.deleteSastojak(id);

    if (!obrisani) {
      return res.status(404).json({ poruka: 'Sastojak nije pronađen.' });
    }

    res.status(200).json({ poruka: 'Sastojak uspješno obrisan.', sastojak: obrisani });
  } catch (err) {
    console.error('Greška pri brisanju sastojka:', err);
    res.status(500).json({ poruka: 'Greška na serveru pri brisanju sastojka.' });
  }
};

module.exports = {
  getAll,
  getByReceptId,
  create,
  update,
  remove,
};