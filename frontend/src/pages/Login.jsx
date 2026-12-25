import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
  const [email, setEmail] = useState('');
  const [lozinka, setLozinka] = useState('');
  const [prikaziLozinku, setPrikaziLozinku] = useState(false);
  const [greska, setGreska] = useState('');
  const [slanje, setSlanje] = useState(false);

  const { prijava } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const odrediste = location.state?.odakle || '/profil';
  const infoPoruka = location.state?.infoPoruka || '';

  const validirajFormu = () => {
    const ociscenEmail = email.trim();
    if (!ociscenEmail || !lozinka) {
      return 'Molimo unesite email adresu i lozinku.';
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(ociscenEmail)) {
      return 'Unesite ispravan format email adrese (npr. ime@domen.com).';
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
      await prijava(email.trim(), lozinka);
      navigate(odrediste, { replace: true });
    } catch (err) {
      if (!err.response) {
        setGreska('Server nije dostupan. Provjerite da li je backend pokrenut.');
      } else {
        setGreska(err.response.data?.poruka || 'Pogrešan email ili lozinka.');
      }
    } finally {
      setSlanje(false);
    }
  };

  return (
    <div className="auth-stranica">
      <div className="auth-kartica">
        <div className="auth-zaglavlje">
          <span className="auth-bedz">Dobrodošli nazad</span>
          <h1>Prijava u Fridge to Feast</h1>
          <p>Prijavite se kako biste upravljali svojim receptima i namirnicama.</p>
        </div>

        {infoPoruka && !greska && (
          <div className="alert alert-info" role="status">
            {infoPoruka}
          </div>
        )}

        {greska && (
          <div className="alert alert-greska" role="alert">
            {greska}
          </div>
        )}

        <form onSubmit={handleSubmit} className="forma" noValidate>
          <div className="forma-grupa">
            <label htmlFor="login-email">Email adresa</label>
            <input
              id="login-email"
              type="email"
              placeholder="npr. selma@test.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              disabled={slanje}
            />
          </div>

          <div className="forma-grupa">
            <label htmlFor="login-lozinka">Lozinka</label>
            <div className="lozinka-polje">
              <input
                id="login-lozinka"
                type={prikaziLozinku ? 'text' : 'password'}
                placeholder="Unesite vašu lozinku"
                value={lozinka}
                onChange={(e) => setLozinka(e.target.value)}
                autoComplete="current-password"
                disabled={slanje}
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

          <button type="submit" className="btn btn-primarna btn-puna" disabled={slanje}>
            {slanje ? 'Prijavljivanje...' : 'Prijavi se'}
          </button>
        </form>

        <div className="auth-podnozje">
          <span>Nemate kreiran račun?</span>
          <Link to="/register">Registrujte se besplatno</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;