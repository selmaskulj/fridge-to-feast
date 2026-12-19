const express = require('express');
const cors = require('cors');
require('dotenv').config();
const pool = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const sastojakRoutes = require('./routes/sastojakRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/sastojci', sastojakRoutes);

// Testna ruta za provjeru rada servera i konekcije sa bazom
app.get('/api/test', async (req, res) => {
  try {
    const rezultat = await pool.query('SELECT NOW()');
    res.json({
      poruka: 'Server i PostgreSQL baza uspješno rade!',
      vrijeme: rezultat.rows[0],
    });
  } catch (greska) {
    res.status(500).json({ greska: greska.message });
  }
});

app.use('/api/auth', authRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server je pokrenut na portu ${PORT}`);
});