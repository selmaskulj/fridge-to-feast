import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [korisnik, setKorisnik] = useState(() => {
    try {
      const sacuvano = localStorage.getItem('korisnik');
      return sacuvano ? JSON.parse(sacuvano) : null;
    } catch {
      localStorage.removeItem('korisnik');
      return null;
    }
  });
  const [ucitavanjeSesije, setUcitavanjeSesije] = useState(true);

  // Provjeri na backendu da li sačuvani korisnik i dalje postoji u bazi
  useEffect(() => {
    const provjeriSesiju = async () => {
      if (!korisnik?.id) {
        setUcitavanjeSesije(false);
        return;
      }

      try {
        const res = await api.get(`/auth/korisnik/${korisnik.id}`);
        setKorisnik(res.data);
        localStorage.setItem('korisnik', JSON.stringify(res.data));
      } catch (err) {
        if (err.response?.status === 404) {
          odjava();
        }
      } finally {
        setUcitavanjeSesije(false);
      }
    };

    provjeriSesiju();
  }, []);

  // Sinhronizuj prijavu/odjavu ako korisnik ima otvoreno više tabova
  useEffect(() => {
    const pratiStorage = (e) => {
      if (e.key === 'korisnik') {
        try {
          setKorisnik(e.newValue ? JSON.parse(e.newValue) : null);
        } catch {
          setKorisnik(null);
        }
      }
    };

    window.addEventListener('storage', pratiStorage);
    return () => window.removeEventListener('storage', pratiStorage);
  }, []);

  const prijava = async (email, lozinka) => {
    const res = await api.post('/auth/login', { email, lozinka });
    const podaciKorisnika = res.data.korisnik;
    setKorisnik(podaciKorisnika);
    localStorage.setItem('korisnik', JSON.stringify(podaciKorisnika));
    return res.data;
  };

  const registracija = async (ime, email, lozinka) => {
    const res = await api.post('/auth/register', { ime, email, lozinka });
    const podaciKorisnika = res.data.korisnik;
    setKorisnik(podaciKorisnika);
    localStorage.setItem('korisnik', JSON.stringify(podaciKorisnika));
    return res.data;
  };

  const azurirajKorisnika = (noviPodaci) => {
    setKorisnik((prev) => {
      if (!prev) return null;
      const azurirano = { ...prev, ...noviPodaci };
      localStorage.setItem('korisnik', JSON.stringify(azurirano));
      return azurirano;
    });
  };

  const odjava = () => {
    setKorisnik(null);
    localStorage.removeItem('korisnik');
  };

  return (
    <AuthContext.Provider
      value={{
        korisnik,
        prijavljen: Boolean(korisnik),
        ucitavanjeSesije,
        prijava,
        registracija,
        azurirajKorisnika,
        odjava,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const kontekst = useContext(AuthContext);
  if (!kontekst) {
    throw new Error('useAuth se mora koristiti unutar AuthProvider komponente.');
  }
  return kontekst;
};