import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Login = () => {
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [prikaziLozinku, setPrikaziLozinku] = useState(false);
  const [greska, setGreska] = useState('');
  const [ucitavanje, setUcitavanje] = useState(false);

  const { prijava } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const odrediste = location.state?.odakle?.pathname || '/profil';
  const porukaUspjeha = location.state?.uspjesnaRegistracija || '';

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGreska('');

    const ociscenEmail = email.trim();
    if (!ociscenEmail || !lozinka) {
      setGreska('Unesite email adresu i lozinku.');
      return;
    }

    try {
      setUcitavanje(true);
      const res = await api.post('/auth/login', {
        email: ociscenEmail,
        lozinka,
      });

      prijava(res.data.korisnik);
      navigate(odrediste, { replace: true });
    } catch (err) {
      if (!err.response) {
        setGreska('Nije moguće povezati se sa serverom. Provjerite da li je backend pokrenut.');
      } else {
        setGreska(err.response.data?.poruka || 'Pogrešan email ili lozinka.');
      }
    } finally {
      setUcitavanje(false);
    }
  };

  return (
    <div className="stranica-kontejner auth-stranica">
      <div className="auth-kartica">
        <div className="auth-zaglavlje">
          <span className="auth-bedz">Dobrodošli nazad</span>
          <h1>Prijava u Fridge to Feast</h1>
          <p>Prijavite se kako biste upravljali svojim receptima i namirnicama.</p>
        </div>

        {porukaUspjeha && (
          <div className="alert alert-uspjeh" role="status">
            {porukaUspjeha}
          </div>
        )}

        {greska && (
          <div className="alert alert-greska" role="alert">
            {greska}
          </div>
        )}

        <form onSubmit={handleSubmit} className="forma" noValidate>
          <div className="forma-grupa">
            <label htmlFor="email">Email adresa</label>
            <input
              id="email"
              type="email"
              placeholder="npr. selma@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              required
            />
          </div>

          <div className="forma-grupa">
            <label htmlFor="lozinka">Lozinka</label>
            <div className="lozinka-polje">
              <input
                id="lozinka"
                type={prikaziLozinku ? 'text' : 'password'}
                placeholder="Unesite lozinku"
                value={lozinka}
                onChange={(e) => setLozinka(e.target.value)}
                autoComplete="current-password"
                required
              />
              <button
                type="button"
                className="lozinka-toggle"
                onClick={() => setPrikaziLozinku((prev) => !prev)}
                aria-label={prikaziLozinku ? 'Sakrij lozinku' : 'Prikaži lozinku'}
              >
                {prikaziLozinku ? 'Sakrij' : 'Prikaži'}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn btn-primarna btn-puna"
            disabled={ucitavanje}
          >
            {ucitavanje ? 'Prijavljivanje...' : 'Prijavi se'}
          </button>
        </form>

        <div className="auth-podnozje">
          <span>Nemate kreiran račun?</span>
          <Link to="/register">Registrujte se</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;