const pool = require('../config/db');

// Dohvati sve sastojke iz baze
const getAllSastojci = async () => {
  const result = await pool.query('SELECT * FROM sastojak ORDER BY id ASC');
  return result.rows;
};

// Dohvati sve sastojke za jedan konkretan recept
const getSastojciByReceptId = async (receptId) => {
  const result = await pool.query(
    'SELECT * FROM sastojak WHERE recept_id = $1 ORDER BY id ASC',
    [receptId]
  );
  return result.rows;
};

// Dodaj novi sastojak za recept
const createSastojak = async ({ naziv_sastojka, kolicina, recept_id }) => {
  const result = await pool.query(
    `INSERT INTO sastojak (naziv_sastojka, kolicina, recept_id)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [naziv_sastojka, kolicina, recept_id]
  );
  return result.rows[0];
};

// Izmijeni postojeći sastojak (naziv i količinu)
const updateSastojak = async (id, { naziv_sastojka, kolicina }) => {
  const result = await pool.query(
    `UPDATE sastojak
     SET naziv_sastojka = $1, kolicina = $2
     WHERE id = $3
     RETURNING *`,
    [naziv_sastojka, kolicina, id]
  );
  return result.rows[0];
};

// Obriši sastojak po ID-u
const deleteSastojak = async (id) => {
  const result = await pool.query(
    'DELETE FROM sastojak WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};

module.exports = {
  getAllSastojci,
  getSastojciByReceptId,
  createSastojak,
  updateSastojak,
  deleteSastojak,
};