import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const [ime, setIme] = useState('');
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [potvrdaLozinke, setPotvrdaLozinke] = useState('');
  const [prikaziLozinku, setPrikaziLozinku] = useState(false);
  const [greska, setGreska] = useState('');
  const [slanje, setSlanje] = useState(false);

  const { registracija } = useAuth();
  const navigate = useNavigate();

  const izracunajJacinuLozinke = (tekst) => {
    if (!tekst) return { nivo: '', tekst: '' };
    if (tekst.length < 6) return { nivo: 'slaba', tekst: 'Prekratka (min. 6 karaktera)' };
    const imaBroj = /\d/.test(tekst);
    const imaVelikoSlovo = /[A-Z]/.test(tekst);
    if (tekst.length >= 8 && imaBroj && imaVelikoSlovo) {
      return { nivo: 'jaka', tekst: 'Jaka lozinka' };
    }
    return { nivo: 'srednja', tekst: 'Srednja jačina' };
  };

  const jacina = izracunajJacinuLozinke(lozinka);

  const validirajFormu = () => {
    const ociscenoIme = ime.trim();
    const ociscenEmail = email.trim();

    if (!ociscenoIme || !ociscenEmail || !lozinka || !potvrdaLozinke) {
      return 'Sva polja su obavezna.';
    }
    if (ociscenoIme.length < 2) {
      return 'Ime mora sadržavati najmanje 2 karaktera.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(ociscenEmail)) {
      return 'Unesite ispravan format email adrese.';
    }
    if (lozinka.length < 6) {
      return 'Lozinka mora imati najmanje 6 karaktera.';
    }
    if (lozinka !== potvrdaLozinke) {
      return 'Lozinke se ne podudaraju.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGreska('');

    const greskaValidacije = validirajFormu();
    if (greskaValidacije) {
      setGreska(greskaValidacije);
      return;
    }

    try {
      setSlanje(true);
      await registracija(ime.trim(), email.trim(), lozinka);
      navigate('/profil', { replace: true });
    } catch (err) {
      if (!err.response) {
        setGreska('Server nije dostupan. Provjerite da li je backend pokrenut.');
      } else {
        setGreska(err.response.data?.poruka || 'Greška prilikom registracije.');
      }
    } finally {
      setSlanje(false);
    }
  };

  return (
    <div className="auth-stranica">
      <div className="auth-kartica">
        <div className="auth-zaglavlje">
          <span className="auth-bedz">Novi račun</span>
          <h1>Kreirajte profil</h1>
          <p>Sačuvajte svoje omiljene recepte i pronađite ideje od namirnica koje imate.</p>
        </div>

        {greska && (
          <div className="alert alert-greska" role="alert">
            {greska}
          </div>
        )}

        <form onSubmit={handleSubmit} className="forma" noValidate>
          <div className="forma-grupa">
            <label htmlFor="reg-ime">Ime i prezime</label>
            <input
              id="reg-ime"
              type="text"
              placeholder="npr. Selma Škulj"
              value={ime}
              onChange={(e) => setIme(e.target.value)}
              autoComplete="name"
              disabled={slanje}
            />
          </div>

          <div className="forma-grupa">
            <label htmlFor="reg-email">Email adresa</label>
            <input
              id="reg-email"
              type="email"
              placeholder="npr. selma@test.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              disabled={slanje}
            />
          </div>

          <div className="forma-grupa">
            <label htmlFor="reg-lozinka">Lozinka</label>
            <div className="lozinka-polje">
              <input
                id="reg-lozinka"
                type={prikaziLozinku ? 'text' : 'password'}
                placeholder="Najmanje 6 karaktera"
                value={lozinka}
                onChange={(e) => setLozinka(e.target.value)}
                autoComplete="new-password"
                disabled={slanje}
              />
              <button
                type="button"
                className="lozinka-toggle"
                onClick={() => setPrikaziLozinku((prev) => !prev)}
              >
                {prikaziLozinku ? 'Sakrij' : 'Prikaži'}
              </button>
            </div>
            {lozinka && (
              <span className={`jacina-lozinke ${jacina.nivo}`}>
                Jačina lozinke: {jacina.tekst}
              </span>
            )}
          </div>

          <div className="forma-grupa">
            <label htmlFor="reg-potvrda">Potvrdite lozinku</label>
            <input
              id="reg-potvrda"
              type={prikaziLozinku ? 'text' : 'password'}
              placeholder="Ponovite lozinku"
              value={potvrdaLozinke}
              onChange={(e) => setPotvrdaLozinke(e.target.value)}
              autoComplete="new-password"
              disabled={slanje}
            />
          </div>

          <button type="submit" className="btn btn-primarna btn-puna" disabled={slanje}>
            {slanje ? 'Kreiranje računa...' : 'Registruj se'}
          </button>
        </form>

        <div className="auth-podnozje">
          <span>Već imate račun?</span>
          <Link to="/login">Prijavite se ovdje</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;