import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { IkonaLogo, IkonaPlus } from './Ikone';

const Navbar = () => {
  const { korisnik, prijavljen, odjava } = useAuth();
  const [meniOtvoren, setMeniOtvoren] = useState(false);
  const navigate = useNavigate();

  const handleOdjava = () => {
    odjava();
    setMeniOtvoren(false);
    navigate('/login');
  };

  const zatvoriMeni = () => setMeniOtvoren(false);

  const dobijInicijale = (ime) => {
    if (!ime) return '?';
    return ime
      .trim()
      .split(' ')
      .map((dio) => dio[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="navbar">
      <div className="navbar-kontejner">
        <Link to="/" className="navbar-logo" onClick={zatvoriMeni}>
          <span className="logo-ikona-okvir">
            <IkonaLogo />
          </span>
          <span>Fridge to Feast</span>
        </Link>

        <button
          type="button"
          className="navbar-hamburger"
          onClick={() => setMeniOtvoren((prev) => !prev)}
          aria-label="Otvori ili zatvori meni"
          aria-expanded={meniOtvoren}
        >
          {meniOtvoren ? 'Zatvori' : 'Meni'}
        </button>

        <nav className={`navbar-linkovi ${meniOtvoren ? 'otvoren' : ''}`}>
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link aktivan' : 'nav-link')}
            onClick={zatvoriMeni}
          >
            Moj frižider
          </NavLink>

          <NavLink
            to="/recepti"
            className={({ isActive }) => (isActive ? 'nav-link aktivan' : 'nav-link')}
            onClick={zatvoriMeni}
          >
            Svi recepti
          </NavLink>

          {prijavljen ? (
            <>
              <NavLink
                to="/dodaj-recept"
                className={({ isActive }) => (isActive ? 'nav-link aktivan' : 'nav-link')}
                onClick={zatvoriMeni}
              >
                <span className="inline-ikona">
                  <IkonaPlus /> Novi recept
                </span>
              </NavLink>

              <div className="navbar-korisnik-grupa">
                <NavLink
                  to="/profil"
                  className={({ isActive }) =>
                    isActive ? 'nav-profil-bedz aktivan' : 'nav-profil-bedz'
                  }
                  onClick={zatvoriMeni}
                >
                  <span className="avatar-krug">{dobijInicijale(korisnik?.ime)}</span>
                  <span>{korisnik?.ime}</span>
                </NavLink>

                <button
                  type="button"
                  onClick={handleOdjava}
                  className="btn btn-outline btn-mala"
                >
                  Odjava
                </button>
              </div>
            </>
          ) : (
            <div className="navbar-auth-dugmad">
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? 'btn btn-outline btn-mala aktivan' : 'btn btn-outline btn-mala'
                }
                onClick={zatvoriMeni}
              >
                Prijava
              </NavLink>
              <NavLink
                to="/register"
                className="btn btn-primarna btn-mala"
                onClick={zatvoriMeni}
              >
                Registracija
              </NavLink>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
};

export default Navbar;