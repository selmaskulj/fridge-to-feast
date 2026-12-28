import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import SastojciForma from '../components/SastojciForma';

const KATEGORIJE = ['doručak', 'ručak', 'večera', 'desert'];

function DodajRecept() {
  const navigate = useNavigate();
  const { korisnik } = useAuth();

  const [naziv, setNaziv] = useState('');
  const [kategorija, setKategorija] = useState('ručak');
  const [vrijemePripreme, setVrijemePripreme] = useState('');
  const [uputstvo, setUputstvo] = useState('');
  const [sastojci, setSastojci] = useState([]);

  const [greska, setGreska] = useState('');
  const [ucitavanje, setUcitavanje] = useState(false);

  const validirajFormu = () => {
    if (!naziv.trim()) {
      return 'Naziv recepta je obavezan.';
    }
    if (!KATEGORIJE.includes(kategorija)) {
      return 'Odaberi ispravnu kategoriju.';
    }
    const vrijeme = Number(vrijemePripreme);
    if (!vrijemePripreme || Number.isNaN(vrijeme) || vrijeme <= 0) {
      return 'Vrijeme pripreme mora biti pozitivan broj (u minutama).';
    }
    if (!uputstvo.trim()) {
      return 'Uputstvo za pripremu je obavezno.';
    }
    return '';
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGreska('');

    const porukaGreske = validirajFormu();
    if (porukaGreske) {
      setGreska(porukaGreske);
      return;
    }

    setUcitavanje(true);
    try {
      const payload = {
        naziv: naziv.trim(),
        kategorija,
        vrijeme_pripreme: Number(vrijemePripreme),
        uputstvo: uputstvo.trim(),
        korisnik_id: korisnik?.id,
      };

      const res = await api.post('/recepti', payload);
      const noviId = res.data?.id ?? res.data?.recept?.id;

      // Spremi sve dodane sastojke za novokreirani recept
      if (noviId && sastojci.length > 0) {
        await Promise.all(
          sastojci.map((s) =>
            api.post('/sastojci', {
              naziv_sastojka: s.naziv_sastojka,
              kolicina: s.kolicina,
              recept_id: noviId,
            })
          )
        );
      }

      navigate('/profil', {
        state: { poruka: 'Recept i sastojci su uspješno sačuvani!' },
      });
    } catch (err) {
      const backendPoruka =
        err.response?.data?.poruka ||
        err.response?.data?.message ||
        'Došlo je do greške prilikom dodavanja recepta.';
      setGreska(backendPoruka);
    } finally {
      setUcitavanje(false);
    }
  };

  return (
    <div className="stranica-kontejner">
      <div className="forma-kartica">
        <h2>✍️ Dodaj novi recept</h2>
        <p className="opis-forme">
          Unesi osnovne podatke o receptu i potrebne sastojke kako bi bio dostupan u bazi.
        </p>

        {greska && <div className="poruka-greska">{greska}</div>}

        <form onSubmit={handleSubmit} noValidate>
          <div className="polje-forme">
            <label htmlFor="naziv">Naziv recepta</label>
            <input
              id="naziv"
              type="text"
              value={naziv}
              onChange={(e) => setNaziv(e.target.value)}
              placeholder="npr. Piletina sa rižom"
              required
            />
          </div>

          <div className="red-forme">
            <div className="polje-forme">
              <label htmlFor="kategorija">Kategorija</label>
              <select
                id="kategorija"
                value={kategorija}
                onChange={(e) => setKategorija(e.target.value)}
              >
                {KATEGORIJE.map((kat) => (
                  <option key={kat} value={kat}>
                    {kat.charAt(0).toUpperCase() + kat.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            <div className="polje-forme">
              <label htmlFor="vrijeme_pripreme">Vrijeme pripreme (min)</label>
              <input
                id="vrijeme_pripreme"
                type="number"
                min="1"
                value={vrijemePripreme}
                onChange={(e) => setVrijemePripreme(e.target.value)}
                placeholder="npr. 30"
                required
              />
            </div>
          </div>

          <div className="polje-forme">
            <label htmlFor="uputstvo">Uputstvo</label>
            <textarea
              id="uputstvo"
              rows="6"
              value={uputstvo}
              onChange={(e) => setUputstvo(e.target.value)}
              placeholder="Opiši korake pripreme..."
              required
            />
          </div>

          <SastojciForma sastojci={sastojci} onChange={setSastojci} />

          <div className="akcije-forme">
            <button
              type="submit"
              className="btn btn-primarna"
              disabled={ucitavanje}
            >
              {ucitavanje ? 'Spremanje...' : 'Sačuvaj recept'}
            </button>
            <Link to="/recepti" className="btn btn-sekundarna">
              Otkaži
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default DodajRecept;