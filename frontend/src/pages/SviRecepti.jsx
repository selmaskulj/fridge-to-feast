import { useEffect, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import api from '../services/api';
import ReceptKartica from '../components/ReceptKartica';

const KATEGORIJE = ['', 'doručak', 'ručak', 'večera', 'desert'];

function SviRecepti() {
  const { id: aktivniId } = useParams();
  const location = useLocation();

  const [recepti, setRecepti] = useState([]);
  const [kategorija, setKategorija] = useState('');
  const [maxVrijeme, setMaxVrijeme] = useState('');

  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState('');
  const [poruka, setPoruka] = useState(location.state?.poruka || '');
  const [briseId, setBriseId] = useState(null);

  const [odabraniRecept, setOdabraniRecept] = useState(null);
  const [ucitavanjeDetalja, setUcitavanjeDetalja] = useState(false);

  const ucitajRecepte = async (kat = kategorija, maxV = maxVrijeme) => {
    setUcitavanje(true);
    setGreska('');
    try {
      const params = {};
      if (kat) params.kategorija = kat;
      if (maxV !== '' && Number(maxV) > 0) params.max_vrijeme = Number(maxV);

      const res = await api.get('/recepti', { params });
      const lista = Array.isArray(res.data)
        ? res.data
        : res.data?.recepti ?? [];
      setRecepti(lista);
    } catch (err) {
      setGreska(
        err.response?.data?.poruka ||
          err.response?.data?.message ||
          'Nije moguće učitati listu recepata.'
      );
    } finally {
      setUcitavanje(false);
    }
  };

  useEffect(() => {
    ucitajRecepte();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!aktivniId) {
      setOdabraniRecept(null);
      return;
    }

    let aktivan = true;
    const ucitajDetalje = async () => {
      setUcitavanjeDetalja(true);
      try {
        const res = await api.get(`/recepti/${aktivniId}`);
        if (aktivan) {
          setOdabraniRecept(res.data?.recept ?? res.data);
        }
      } catch (err) {
        if (aktivan) {
          setGreska(
            err.response?.data?.poruka ||
              'Nije moguće učitati detalje recepta.'
          );
        }
      } finally {
        if (aktivan) setUcitavanjeDetalja(false);
      }
    };

    ucitajDetalje();
    return () => {
      aktivan = false;
    };
  }, [aktivniId]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    ucitajRecepte(kategorija, maxVrijeme);
  };

  const handleResetFiltera = () => {
    setKategorija('');
    setMaxVrijeme('');
    ucitajRecepte('', '');
  };

  const handleObrisi = async (id) => {
    const potvrda = window.confirm('Jesi li sigurna da želiš obrisati ovaj recept?');
    if (!potvrda) return;

    setBriseId(id);
    setGreska('');
    setPoruka('');

    try {
      await api.delete(`/recepti/${id}`);
      setRecepti((prev) => prev.filter((r) => r.id !== id));
      if (odabraniRecept?.id === id) {
        setOdabraniRecept(null);
      }
      setPoruka('Recept je uspješno obrisan.');
    } catch (err) {
      setGreska(
        err.response?.data?.poruka ||
          err.response?.data?.message ||
          'Greška prilikom brisanja recepta.'
      );
    } finally {
      setBriseId(null);
    }
  };

  return (
    <div className="stranica-kontejner">
      <div className="zaglavlje-stranice">
        <div>
          <h2>📖 Svi recepti</h2>
          <p className="opis-forme">Pregled, filtriranje, detalji i brisanje recepata.</p>
        </div>
        <Link to="/dodaj-recept" className="btn btn-primarna">
          + Dodaj recept
        </Link>
      </div>

      {poruka && <div className="poruka-uspjeh">{poruka}</div>}
      {greska && <div className="poruka-greska">{greska}</div>}

      <form className="filter-traka" onSubmit={handleFilterSubmit}>
        <select
          value={kategorija}
          onChange={(e) => setKategorija(e.target.value)}
          aria-label="Kategorija"
        >
          {KATEGORIJE.map((kat) => (
            <option key={kat || 'sve'} value={kat}>
              {kat ? kat.charAt(0).toUpperCase() + kat.slice(1) : 'Sve kategorije'}
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          placeholder="Maks. vrijeme (min)"
          value={maxVrijeme}
          onChange={(e) => setMaxVrijeme(e.target.value)}
        />

        <button type="submit" className="btn btn-primarna">
          Filtriraj
        </button>
        <button
          type="button"
          className="btn btn-sekundarna"
          onClick={handleResetFiltera}
        >
          Resetuj
        </button>
      </form>

      {aktivniId && (
        <section className="detalji-recepta-box">
          {ucitavanjeDetalja ? (
            <p>Učitavanje detalja...</p>
          ) : odabraniRecept ? (
            <>
              <div className="detalji-zaglavlje">
                <h3>{odabraniRecept.naziv}</h3>
                <Link to="/recepti" className="btn btn-sekundarna">
                  Zatvori detalje
                </Link>
              </div>
              <p>
                <strong>Kategorija:</strong> {odabraniRecept.kategorija || '—'} |{' '}
                <strong>Vrijeme:</strong> {odabraniRecept.vrijeme_pripreme} min
              </p>
              <p className="detalji-uputstvo">{odabraniRecept.uputstvo}</p>
            </>
          ) : null}
        </section>
      )}

      {ucitavanje ? (
        <p>Učitavanje recepata...</p>
      ) : recepti.length === 0 ? (
        <div className="prazno-stanje">
          <h3>Nema pronađenih recepata</h3>
          <p>Promijeni filtere ili dodaj novi recept.</p>
        </div>
      ) : (
        <div className="mreza-recepata">
          {recepti.map((recept) => (
            <ReceptKartica
              key={recept.id}
              recept={recept}
              onObrisi={handleObrisi}
              briseSe={briseId === recept.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SviRecepti;