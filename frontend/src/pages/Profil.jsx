import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import { IkonaSat, IkonaPlus, IkonaZatvori, IkonaUredi, IkonaObrisi } from '../components/Ikone';

const Profil = () => {
  const { korisnik, azurirajKorisnika } = useAuth();
  const [mojiRecepti, setMojiRecepti] = useState([]);
  const [ucitavanje, setUcitavanje] = useState(true);
  const [greska, setGreska] = useState('');
  const [porukaUspjeha, setPorukaUspjeha] = useState('');

  const [uredjivanjeImena, setUredjivanjeImena] = useState(false);
  const [novoIme, setNovoIme] = useState(korisnik?.ime || '');

  const [pretraga, setPretraga] = useState('');
  const [odabranaKategorija, setOdabranaKategorija] = useState('sve');
  const [sortiranje, setSortiranje] = useState('najnoviji');

  const [idZaBrisanje, setIdZaBrisanje] = useState(null);
  const [brisanjeUToku, setBrisanjeUToku] = useState(false);
  const [odabraniRecept, setOdabraniRecept] = useState(null);

  useEffect(() => {
    setNovoIme(korisnik?.ime || '');
  }, [korisnik?.ime]);

  useEffect(() => {
    const dohvatiMojeRecepte = async () => {
      if (!korisnik?.id) return;

      try {
        setUcitavanje(true);
        setGreska('');
        const res = await api.get('/recepti');
        const korisnikovi = (res.data || []).filter(
          (recept) => Number(recept.korisnik_id) === Number(korisnik.id)
        );
        setMojiRecepti(korisnikovi);
      } catch (err) {
        if (!err.response) {
          setGreska('Nije moguće povezati se sa serverom.');
        } else {
          setGreska('Došlo je do greške pri učitavanju vaših recepata.');
        }
      } finally {
        setUcitavanje(false);
      }
    };

    dohvatiMojeRecepte();
  }, [korisnik?.id]);

  const prikaziObavijest = (tekst) => {
    setPorukaUspjeha(tekst);
    setTimeout(() => setPorukaUspjeha(''), 3500);
  };

  const handleSacuvajIme = (e) => {
    e.preventDefault();
    const ocisceno = novoIme.trim();
    if (ocisceno.length < 2) {
      setGreska('Ime mora sadržavati najmanje 2 karaktera.');
      return;
    }
    setGreska('');
    azurirajKorisnika({ ime: ocisceno });
    setUredjivanjeImena(false);
    prikaziObavijest('Prikazano ime je uspješno ažurirano.');
  };

  const kategorije = useMemo(() => {
    const skup = new Set(
      mojiRecepti.map((r) => r.kategorija).filter((k) => k && k.trim() !== '')
    );
    return ['sve', ...Array.from(skup)];
  }, [mojiRecepti]);

  const filtriraniISortiraniRecepti = useMemo(() => {
    const filtrirani = mojiRecepti.filter((recept) => {
      const poklapaNaziv = recept.naziv
        ?.toLowerCase()
        .includes(pretraga.trim().toLowerCase());
      const poklapaKategorija =
        odabranaKategorija === 'sve' ||
        recept.kategorija?.toLowerCase() === odabranaKategorija.toLowerCase();
      return poklapaNaziv && poklapaKategorija;
    });

    return [...filtrirani].sort((a, b) => {
      if (sortiranje === 'vrijeme-rastuce') {
        return (Number(a.vrijeme_pripreme) || 9999) - (Number(b.vrijeme_pripreme) || 9999);
      }
      if (sortiranje === 'naziv-az') {
        return (a.naziv || '').localeCompare(b.naziv || '', 'bs');
      }
      return Number(b.id) - Number(a.id);
    });
  }, [mojiRecepti, pretraga, odabranaKategorija, sortiranje]);

  const statistika = useMemo(() => {
    const ukupno = mojiRecepti.length;
    if (ukupno === 0) {
      return { ukupno: 0, prosjecnoVrijeme: 0, najcescaKategorija: '—' };
    }

    const validnaVremena = mojiRecepti
      .map((r) => Number(r.vrijeme_pripreme))
      .filter((v) => !Number.isNaN(v) && v > 0);

    const prosjecnoVrijeme =
      validnaVremena.length > 0
        ? Math.round(
            validnaVremena.reduce((zbir, v) => zbir + v, 0) / validnaVremena.length
          )
        : 0;

    const brojacKategorija = {};
    mojiRecepti.forEach((r) => {
      if (r.kategorija) {
        brojacKategorija[r.kategorija] = (brojacKategorija[r.kategorija] || 0) + 1;
      }
    });

    const najcescaKategorija =
      Object.entries(brojacKategorija).sort((a, b) => b[1] - a[1])[0]?.[0] || '—';

    return { ukupno, prosjecnoVrijeme, najcescaKategorija };
  }, [mojiRecepti]);

  const handleObrisiRecept = async (id) => {
    try {
      setBrisanjeUToku(true);
      setGreska('');
      await api.delete(`/recepti/${id}`);
      setMojiRecepti((prev) => prev.filter((r) => r.id !== id));
      setIdZaBrisanje(null);
      if (odabraniRecept?.id === id) setOdabraniRecept(null);
      prikaziObavijest('Recept je uspješno obrisan.');
    } catch {
      setGreska('Brisanje recepta nije uspjelo. Pokušajte ponovo.');
    } finally {
      setBrisanjeUToku(false);
    }
  };

  const inicijali = korisnik?.ime
    ? korisnik.ime
        .trim()
        .split(' ')
        .map((d) => d[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : '?';

  return (
    <div className="stranica-kontejner">
      {/* Zaglavlje profila sa osnovnim podacima */}
      <section className="profil-kartica">
        <div className="profil-info">
          <div className="profil-avatar">{inicijali}</div>
          <div>
            <span className="profil-oznaka">Korisnički profil</span>

            {uredjivanjeImena ? (
              <form onSubmit={handleSacuvajIme} className="profil-uredi-forma">
                <input
                  type="text"
                  value={novoIme}
                  onChange={(e) => setNovoIme(e.target.value)}
                  className="profil-ime-input"
                  autoFocus
                />
                <button type="submit" className="btn btn-primarna btn-mala">
                  Sačuvaj
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-mala"
                  onClick={() => {
                    setUredjivanjeImena(false);
                    setNovoIme(korisnik?.ime || '');
                  }}
                >
                  Odustani
                </button>
              </form>
            ) : (
              <div className="profil-ime-red">
                <h1 className="profil-ime-zeleno">{korisnik?.ime}</h1>
                <button
                  type="button"
                  className="btn-tekst-uredi"
                  onClick={() => setUredjivanjeImena(true)}
                  title="Promijeni prikazano ime"
                >
                  Uredi ime
                </button>
              </div>
            )}

            <p className="profil-email">{korisnik?.email}</p>
            <span className="profil-id-bedz">ID korisnika: #{korisnik?.id}</span>
          </div>
        </div>

        <div className="profil-akcije">
          <Link to="/dodaj-recept" className="btn btn-primarna">
            <IkonaPlus /> Objavi novi recept
          </Link>
        </div>
      </section>

      {/* Statistika korisnika */}
      <section className="statistika-grid">
        <div className="stat-kartica">
          <span className="stat-vrijednost">{statistika.ukupno}</span>
          <span className="stat-opis">Objavljenih recepata</span>
        </div>
        <div className="stat-kartica">
          <span className="stat-vrijednost">
            {statistika.prosjecnoVrijeme > 0 ? `${statistika.prosjecnoVrijeme} min` : '—'}
          </span>
          <span className="stat-opis">Prosječno vrijeme pripreme</span>
        </div>
        <div className="stat-kartica">
          <span className="stat-vrijednost" style={{ textTransform: 'capitalize' }}>
            {statistika.najcescaKategorija}
          </span>
          <span className="stat-opis">Najčešća kategorija</span>
        </div>
      </section>

      {/* Lista vlastitih recepata */}
      <section className="moji-recepti-sekcija">
        <div className="sekcija-zaglavlje">
          <div>
            <h2>Moji objavljeni recepti</h2>
            <p>Pregledajte, filtrirajte ili uklonite recepte koje ste lično dodali.</p>
          </div>
        </div>

        {porukaUspjeha && <div className="alert alert-uspjeh">{porukaUspjeha}</div>}
        {greska && <div className="alert alert-greska">{greska}</div>}

        {mojiRecepti.length > 0 && (
          <div className="filter-traka">
            <input
              type="text"
              className="filter-input"
              placeholder="Pretraži svoje recepte po nazivu..."
              value={pretraga}
              onChange={(e) => setPretraga(e.target.value)}
            />
            <select
              className="filter-select"
              value={odabranaKategorija}
              onChange={(e) => setOdabranaKategorija(e.target.value)}
            >
              {kategorije.map((kat) => (
                <option key={kat} value={kat}>
                  {kat === 'sve'
                    ? 'Sve kategorije'
                    : kat.charAt(0).toUpperCase() + kat.slice(1)}
                </option>
              ))}
            </select>
            <select
              className="filter-select"
              value={sortiranje}
              onChange={(e) => setSortiranje(e.target.value)}
            >
              <option value="najnoviji">Najnoviji prvo</option>
              <option value="vrijeme-rastuce">Najbrža priprema</option>
              <option value="naziv-az">Po nazivu (A–Ž)</option>
            </select>
          </div>
        )}

        {ucitavanje ? (
          <div className="status-poruka">
            <div className="spinner"></div>
            <p>Učitavanje vaših recepata...</p>
          </div>
        ) : mojiRecepti.length === 0 ? (
          <div className="prazno-stanje">
            <h3>Još nemate objavljenih recepata</h3>
            <p>Podijelite svoj prvi recept sa ostalim korisnicima aplikacije.</p>
            <Link to="/dodaj-recept" className="btn btn-primarna">
              <IkonaPlus /> Dodaj prvi recept
            </Link>
          </div>
        ) : filtriraniISortiraniRecepti.length === 0 ? (
          <div className="prazno-stanje">
            <h3>Nema rezultata za zadani filter</h3>
            <p>Pokušajte promijeniti pojam za pretragu ili odabrati drugu kategoriju.</p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => {
                setPretraga('');
                setOdabranaKategorija('sve');
                setSortiranje('najnoviji');
              }}
            >
              Resetuj filtere
            </button>
          </div>
        ) : (
          <div className="recepti-grid">
            {filtriraniISortiraniRecepti.map((recept) => (
              <article key={recept.id} className="recept-kartica">
                <div className="recept-kartica-vrh">
                  <span className="kategorija-bedz">
                    {recept.kategorija || 'Općenito'}
                  </span>
                  {recept.vrijeme_pripreme && (
                    <span className="vrijeme-oznaka">
                      <IkonaSat />
                      <span>{recept.vrijeme_pripreme} min</span>
                    </span>
                  )}
                </div>

                <h3>{recept.naziv}</h3>
                <p className="recept-opis-kratki">
                  {recept.uputstvo?.length > 120
                    ? `${recept.uputstvo.slice(0, 120)}...`
                    : recept.uputstvo || 'Nema unesenog uputstva.'}
                </p>

                {idZaBrisanje === recept.id ? (
                  <div className="potvrda-brisanja">
                    <span>Sigurno obrisati ovaj recept?</span>
                    <div className="potvrda-dugmad">
                      <button
                        type="button"
                        className="btn btn-opasnost btn-mala"
                        disabled={brisanjeUToku}
                        onClick={() => handleObrisiRecept(recept.id)}
                      >
                        {brisanjeUToku ? 'Brisanje...' : 'Da, obriši'}
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-mala"
                        disabled={brisanjeUToku}
                        onClick={() => setIdZaBrisanje(null)}
                      >
                        Odustani
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="recept-kartica-akcije">
                    <button
                      type="button"
                      className="btn btn-outline btn-mala"
                      onClick={() => setOdabraniRecept(recept)}
                    >
                      Detalji
                    </button>
                    <Link
                      to={`/uredi-recept/${recept.id}`}
                      className="btn btn-sekundarna btn-mala"
                    >
                      <IkonaUredi /> Uredi
                    </Link>
                    <button
                      type="button"
                      className="btn btn-opasnost-outline btn-mala"
                      onClick={() => setIdZaBrisanje(recept.id)}
                    >
                      <IkonaObrisi /> Obriši
                    </button>
                  </div>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Modal za brzi pregled uputstva recepta */}
      {odabraniRecept && (
        <div
          className="modal-pozadina"
          onClick={() => setOdabraniRecept(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="modal-sadrzaj" onClick={(e) => e.stopPropagation()}>
            <div className="modal-zaglavlje">
              <div>
                <span className="kategorija-bedz">
                  {odabraniRecept.kategorija || 'Općenito'}
                </span>
                <h2>{odabraniRecept.naziv}</h2>
              </div>
              <button
                type="button"
                className="modal-zatvori"
                onClick={() => setOdabraniRecept(null)}
                aria-label="Zatvori"
              >
                <IkonaZatvori />
              </button>
            </div>

            {odabraniRecept.vrijeme_pripreme && (
              <p className="modal-meta">
                <IkonaSat />
                <span>
                  Vrijeme pripreme: <strong>{odabraniRecept.vrijeme_pripreme} minuta</strong>
                </span>
              </p>
            )}

            <div className="modal-tijelo">
              <h4>Način pripreme:</h4>
              <p style={{ whiteSpace: 'pre-line' }}>
                {odabraniRecept.uputstvo || 'Nema detaljnog uputstva.'}
              </p>
            </div>

            <div className="modal-podnozje">
              <Link
                to={`/uredi-recept/${odabraniRecept.id}`}
                className="btn btn-primarna btn-mala"
              >
                Uredi recept
              </Link>
              <button
                type="button"
                className="btn btn-outline btn-mala"
                onClick={() => setOdabraniRecept(null)}
              >
                Zatvori
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profil;