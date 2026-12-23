import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import { ProtectedRoute, PublicRoute } from './components/ProtectedRoute';
import Login from './pages/Login';
import Register from './pages/Register';
import Profil from './pages/Profil';
import './App.css';

const PrivremenaStranica = ({ naslov, opis }) => (
  <div className="stranica-kontejner">
    <div className="prazno-stanje">
      <h2>{naslov}</h2>
      <p>{opis}</p>
      <Link to="/profil" className="btn btn-primarna">
        Idi na moj profil
      </Link>
    </div>
  </div>
);

const StranicaNijePronadjena = () => (
  <div className="stranica-kontejner">
    <div className="prazno-stanje">
      <h2>404 — Stranica nije pronađena</h2>
      <p>Tražena stranica ne postoji u aplikaciji.</p>
      <Link to="/" className="btn btn-primarna">
        Nazad na početnu
      </Link>
    </div>
  </div>
);

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <div className="app-okvir">
          <Navbar />
          <main className="glavni-sadrzaj">
            <Routes>
              {/* Javne rute */}
              <Route
                path="/"
                element={
                  <PrivremenaStranica
                    naslov="🥗 Moj frižider"
                    opis="Ovdje uskoro stiže Inesin ekran za odabir namirnica i pretragu recepata."
                  />
                }
              />
              <Route
                path="/recepti"
                element={
                  <PrivremenaStranica
                    naslov="📖 Svi recepti"
                    opis="Ovdje uskoro stiže Aidin pregled svih dostupnih recepata."
                  />
                }
              />

              {/* Auth rute (samo za neprijavljene korisnike) */}
              <Route
                path="/login"
                element={
                  <PublicRoute>
                    <Login />
                  </PublicRoute>
                }
              />
              <Route
                path="/register"
                element={
                  <PublicRoute>
                    <Register />
                  </PublicRoute>
                }
              />

              {/* Zaštićene rute (samo za prijavljene korisnike) */}
              <Route
                path="/profil"
                element={
                  <ProtectedRoute>
                    <Profil />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/dodaj-recept"
                element={
                  <ProtectedRoute>
                    <PrivremenaStranica
                      naslov="✍️ Dodavanje novog recepta"
                      opis="Ovdje uskoro stiže Aidina i Inesina forma za unos novog recepta i sastojaka."
                    />
                  </ProtectedRoute>
                }
              />
              <Route
                path="/uredi-recept/:id"
                element={
                  <ProtectedRoute>
                    <PrivremenaStranica
                      naslov="✏️ Uređivanje recepta"
                      opis="Ovdje uskoro stiže forma za uređivanje odabranog recepta."
                    />
                  </ProtectedRoute>
                }
              />

              {/* Fallback za nepostojeće URL-ove */}
              <Route path="*" element={<StranicaNijePronadjena />} />
            </Routes>
          </main>
          <footer className="app-footer">
            <p>Fridge to Feast © {new Date().getFullYear()} — Pametno kuhanje od namirnica koje već imate</p>
          </footer>
        </div>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;