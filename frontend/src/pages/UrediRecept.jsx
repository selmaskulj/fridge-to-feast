import { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';
import SastojciForma from '../components/SastojciForma';

const KATEGORIJE = ['doručak', 'ručak', 'večera', 'desert'];

function UrediRecept() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [naziv, setNaziv] = useState('');
  const [kategorija, setKategorija] = useState('ručak');
  const [vrijemePripreme, setVrijemePripreme] = useState('');
  const [uputstvo, setUputstvo] = useState('');

  const [ucitavanjePodataka, setUcitavanjePodataka] = useState(true);
  const [cuvanje, setCuvanje] = useState(false);
  const [greska, setGreska] = useState('');
  const [uspjeh, setUspjeh] = useState(location.state?.poruka || '');

  useEffect(() => {
    let aktivan = true;

    const ucitajRecept = async () => {
      setUcitavanjePodataka(true);
      setGreska('');
      try {
        const res = await api.get(`/recepti/${id}`);
        const recept = res.data?.recept ?? res.data;

        if (!aktivan) return;

        setNaziv(recept?.naziv ?? '');
        setKategorija(
          KATEGORIJE.includes(recept?.kategorija) ? recept.kategorija : 'ručak'
        );
        setVrijemePripreme(
          recept?.vrijeme_pripreme !== undefined && recept?.vrijeme_pripreme !== null
            ? String(recept.vrijeme_pripreme)
            : ''
        );
        setUputstvo(recept?.uputstvo ?? '');
      } catch (err) {
        if (!aktivan) return;
        const backendPoruka =
          err.response?.data?.poruka ||
          err.response?.data?.message ||
          'Nije moguće učitati recept za uređivanje.';
        setGreska(backendPoruka);
      } finally {
        if (aktivan) setUcitavanjePodataka(false);
      }
    };

    ucitajRecept();

    return () => {
      aktivan = false;
    };
  }, [id]);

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
    setUspjeh('');

    const porukaGreske = validirajFormu();
    if (porukaGreske) {
      setGreska(porukaGreske);
      return;
    }

    setCuvanje(true);
    try {
      const payload = {
        naziv: naziv.trim(),
        kategorija,
        vrijeme_pripreme: Number(vrijemePripreme),
        uputstvo: uputstvo.trim(),
      };

      await api.put(`/recepti/${id}`, payload);
      setUspjeh('Izmjene su uspješno sačuvane.');
      navigate('/recepti', {
        state: { poruka: 'Recept je uspješno ažuriran.' },
      });
    } catch (err) {
      const backendPoruka =
        err.response?.data?.poruka ||
        err.response?.data?.message ||
        'Došlo je do greške prilikom ažuriranja recepta.';
      setGreska(backendPoruka);
    } finally {
      setCuvanje(false);
    }
  };

  return (
    <div className="stranica-kontejner">
      <div className="forma-kartica">
        <h2>✏️ Uredi recept</h2>
        <p className="opis-forme">Ažuriraj podatke za recept #{id}.</p>

        {uspjeh && <div className="poruka-uspjeh">{uspjeh}</div>}
        {greska && <div className="poruka-greska">{greska}</div>}

        {ucitavanjePodataka ? (
          <p>Učitavanje podataka recepta...</p>
        ) : (
          <>
            <form onSubmit={handleSubmit} noValidate>
              <div className="polje-forme">
                <label htmlFor="uredi-naziv">Naziv recepta</label>
                <input
                  id="uredi-naziv"
                  type="text"
                  value={naziv}
                  onChange={(e) => setNaziv(e.target.value)}
                  required
                />
              </div>

              <div className="red-forme">
                <div className="polje-forme">
                  <label htmlFor="uredi-kategorija">Kategorija</label>
                  <select
                    id="uredi-kategorija"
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
                  <label htmlFor="uredi-vrijeme">Vrijeme pripreme (min)</label>
                  <input
                    id="uredi-vrijeme"
                    type="number"
                    min="1"
                    value={vrijemePripreme}
                    onChange={(e) => setVrijemePripreme(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="polje-forme">
                <label htmlFor="uredi-uputstvo">Uputstvo</label>
                <textarea
                  id="uredi-uputstvo"
                  rows="6"
                  value={uputstvo}
                  onChange={(e) => setUputstvo(e.target.value)}
                  required
                />
              </div>

              <div className="akcije-forme">
                <button
                  type="submit"
                  className="btn btn-primarna"
                  disabled={cuvanje}
                >
                  {cuvanje ? 'Čuvanje...' : 'Sačuvaj izmjene'}
                </button>
                <Link to="/recepti" className="btn btn-sekundarna">
                  Nazad na recepte
                </Link>
              </div>
            </form>

            <SastojciForma receptId={id} />
          </>
        )}
      </div>
    </div>
  );
}

export default UrediRecept;