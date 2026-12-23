import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

// Štiti privatne stranice (npr. Profil, Dodaj recept) od neprijavljenih korisnika
export const ProtectedRoute = ({ children }) => {
  const { prijavljen, ucitavanjeSesije } = useAuth();
  const location = useLocation();

  if (ucitavanjeSesije) {
    return (
      <div className="stranica-kontejner">
        <div className="status-poruka">
          <div className="spinner"></div>
          <p>Provjera prijave...</p>
        </div>
      </div>
    );
  }

  if (!prijavljen) {
    return (
      <Navigate
        to="/login"
        state={{
          odakle: location.pathname,
          infoPoruka: 'Prijavite se kako biste pristupili ovoj stranici.',
        }}
        replace
      />
    );
  }

  return children;
};

// Sprječava već prijavljenog korisnika da ponovo otvara Login ili Register
export const PublicRoute = ({ children }) => {
  const { prijavljen, ucitavanjeSesije } = useAuth();

  if (ucitavanjeSesije) {
    return null;
  }

  if (prijavljen) {
    return <Navigate to="/profil" replace />;
  }

  return children;
};