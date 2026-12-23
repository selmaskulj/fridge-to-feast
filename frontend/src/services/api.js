import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Automatski dodaj ID prijavljenog korisnika u zaglavlje ako postoji
api.interceptors.request.use((config) => {
  const sacuvaniKorisnik = localStorage.getItem('korisnik');
  if (sacuvaniKorisnik) {
    try {
      const korisnik = JSON.parse(sacuvaniKorisnik);
      if (korisnik?.id) {
        config.headers['x-user-id'] = korisnik.id;
      }
    } catch {
      localStorage.removeItem('korisnik');
    }
  }
  return config;
});

export default api;