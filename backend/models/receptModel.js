const pool = require('../config/db');

const getAllRecepti = async ({ kategorija, maxVrijeme } = {}) => {
  const uslovi = [];
  const parametri = [];

  if (kategorija) {
    parametri.push(kategorija);
    uslovi.push(`LOWER(kategorija) = LOWER($${parametri.length})`);
  }

  if (maxVrijeme !== undefined) {
    parametri.push(maxVrijeme);
    uslovi.push(`vrijeme_pripreme <= $${parametri.length}`);
  }

  let upit = 'SELECT * FROM recept';
  if (uslovi.length > 0) {
    upit += ` WHERE ${uslovi.join(' AND ')}`;
  }
  upit += ' ORDER BY id DESC';

  const result = await pool.query(upit, parametri);
  return result.rows;
};

const getReceptById = async (id) => {
  const result = await pool.query('SELECT * FROM recept WHERE id = $1', [id]);
  return result.rows[0];
};

const createRecept = async ({ naziv, uputstvo, vrijeme_pripreme, kategorija, korisnik_id }) => {
  const result = await pool.query(
    `INSERT INTO recept (naziv, uputstvo, vrijeme_pripreme, kategorija, korisnik_id)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING *`,
    [naziv, uputstvo, vrijeme_pripreme, kategorija, korisnik_id]
  );
  return result.rows[0];
};

const updateRecept = async (id, { naziv, uputstvo, vrijeme_pripreme, kategorija }) => {
  const result = await pool.query(
    `UPDATE recept
     SET naziv = $1, uputstvo = $2, vrijeme_pripreme = $3, kategorija = $4
     WHERE id = $5
     RETURNING *`,
    [naziv, uputstvo, vrijeme_pripreme, kategorija, id]
  );
  return result.rows[0];
};

const deleteRecept = async (id) => {
  const result = await pool.query(
    'DELETE FROM recept WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};

module.exports = {
  getAllRecepti,
  getReceptById,
  createRecept,
  updateRecept,
  deleteRecept,
};