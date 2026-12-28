import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import ReceptKartica from '../components/ReceptKartica';
import { IkonaSat, IkonaPlus, IkonaZatvori } from '../components/Ikone';

const KATEGORIJE = ['', 'doručak', 'ručak', 'večera', 'desert'];

function SviRecepti() {
  const { id: aktivniId } = useParams();
  const location = useLocation();
  const { korisnik } = useAuth();

  const [recepti, setRecepti] = useState([]);
  const [pretragaNaziva, setPretragaNaziva] = useState('');
  const [kategorija, setKategorija] = useState('');
  const [maxVrijeme, setMaxVrijeme] = useState('');

  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState('');
  const [poruka, setPoruka] = useState(location.state?.poruka || '');
  const [briseId, setBriseId] = useState(null);

  const [odabraniRecept, setOdabraniRecept] = useState(null);
  const [sastojciDetalja, setSastojciDetalja] = useState([]);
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
      setSastojciDetalja([]);
      return;
    }

    let aktivan = true;
    const ucitajDetalje = async () => {
      setUcitavanjeDetalja(true);
      try {
        const [receptRes, sastojciRes] = await Promise.all([
          api.get(`/recepti/${aktivniId}`),
          api.get(`/sastojci/recept/${aktivniId}`),
        ]);
        if (aktivan) {
          setOdabraniRecept(receptRes.data?.recept ?? receptRes.data);
          setSastojciDetalja(Array.isArray(sastojciRes.data) ? sastojciRes.data : []);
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

  const filtriraniRecepti = useMemo(() => {
    const upit = pretragaNaziva.trim().toLowerCase();
    if (!upit) return recepti;
    return recepti.filter((r) => r.naziv?.toLowerCase().includes(upit));
  }, [recepti, pretragaNaziva]);

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    ucitajRecepte(kategorija, maxVrijeme);
  };

  const handleResetFiltera = () => {
    setPretragaNaziva('');
    setKategorija('');
    setMaxVrijeme('');
    ucitajRecepte('', '');
  };

  const handleObrisi = async (id) => {
    setBriseId(id);
    setGreska('');
    setPoruka('');

    try {
      await api.delete(`/recepti/${id}`);
      setRecepti((prev) => prev.filter((r) => r.id !== id));
      if (odabraniRecept?.id === id) {
        setOdabraniRecept(null);
        setSastojciDetalja([]);
      }
      setPoruka('Recept je uspješno obrisan.');
      setTimeout(() => setPoruka(''), 3500);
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
          <h2>Svi recepti</h2>
          <p className="opis-forme">
            Pregled, pretraga i filtriranje recepata po kategoriji i vremenu pripreme.
          </p>
        </div>
        {korisnik && (
          <Link to="/dodaj-recept" className="btn btn-primarna">
            <IkonaPlus /> Dodaj recept
          </Link>
        )}
      </div>

      {poruka && <div className="poruka-uspjeh">{poruka}</div>}
      {greska && <div className="poruka-greska">{greska}</div>}

      <form className="filter-traka" onSubmit={handleFilterSubmit}>
        <input
          type="text"
          className="filter-input"
          placeholder="Pretraži recepte po nazivu..."
          value={pretragaNaziva}
          onChange={(e) => setPretragaNaziva(e.target.value)}
        />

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
            <p>Učitavanje detalja recepta...</p>
          ) : odabraniRecept ? (
            <>
              <div className="detalji-zaglavlje">
                <div>
                  <span className="oznaka-kategorije">
                    {odabraniRecept.kategorija || 'Općenito'}
                  </span>
                  <h3 style={{ marginTop: '0.45rem', fontSize: '1.45rem' }}>
                    {odabraniRecept.naziv}
                  </h3>
                </div>
                <Link to="/recepti" className="btn btn-outline btn-mala">
                  <IkonaZatvori /> Zatvori detalje
                </Link>
              </div>

              <p className="recept-vrijeme" style={{ marginBottom: '1rem' }}>
                <IkonaSat />
                <span>
                  Vrijeme pripreme: <strong>{odabraniRecept.vrijeme_pripreme} min</strong>
                </span>
              </p>

              <div className="detalji-sastojci-blok">
                <h4>Potrebni sastojci ({sastojciDetalja.length})</h4>
                {sastojciDetalja.length === 0 ? (
                  <p className="opis-forme">Za ovaj recept nisu navedeni sastojci.</p>
                ) : (
                  <ul className="detalji-sastojci-lista">
                    {sastojciDetalja.map((s) => (
                      <li key={s.id}>
                        <span>{s.naziv_sastojka}</span>
                        <strong>{s.kolicina}</strong>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <h4 style={{ marginTop: '1.15rem' }}>Način pripreme</h4>
              <p className="detalji-uputstvo">{odabraniRecept.uputstvo}</p>
            </>
          ) : null}
        </section>
      )}

      {ucitavanje ? (
        <div className="status-poruka">
          <div className="spinner"></div>
          <p>Učitavanje recepata...</p>
        </div>
      ) : filtriraniRecepti.length === 0 ? (
        <div className="prazno-stanje">
          <h3>Nema pronađenih recepata</h3>
          <p>Promijeni pojam pretrage, filtere ili dodaj novi recept.</p>
        </div>
      ) : (
        <div className="mreza-recepata">
          {filtriraniRecepti.map((recept) => (
            <ReceptKartica
              key={recept.id}
              recept={recept}
              onObrisi={handleObrisi}
              briseSe={briseId === recept.id}
              jeVlasnik={
                Boolean(korisnik?.id) &&
                Number(recept.korisnik_id) === Number(korisnik.id)
              }
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default SviRecepti;