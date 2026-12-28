import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import './MojFrizider.css';

// Unaprijed ponuđene česte namirnice grupisane radi lakšeg odabira
const KATEGORIJE_NAMIRNICA = [
  {
    naziv: 'Osnovno',
    stavke: ['Jaja', 'Mlijeko', 'Brašno', 'Ulje', 'Maslac', 'Šećer', 'So', 'Biber', 'Prašak za pecivo'],
  },
  {
    naziv: 'Povrće',
    stavke: ['Luk', 'Bijeli luk', 'Paradajz', 'Paprika', 'Krompir', 'Mrkva', 'Krastavac', 'Tikvica', 'Špinat'],
  },
  {
    naziv: 'Meso i mliječno',
    stavke: ['Piletina', 'Mljeveno meso', 'Sir', 'Pavlaka', 'Jogurt', 'Šunka', 'Tuna'],
  },
  {
    naziv: 'Ostalo',
    stavke: ['Riža', 'Tjestenina', 'Hljeb', 'Limun', 'Gljive', 'Kakao', 'Čokolada', 'Vanilin šećer'],
  },
];

function MojFrizider() {
  const [odabraneNamirnice, setOdabraneNamirnice] = useState([]);
  const [novaNamirnica, setNovaNamirnica] = useState('');

  const [rezultati, setRezultati] = useState([]);
  const [pretrazeno, setPretrazeno] = useState(false);
  const [samoSaPoklapanjem, setSamoSaPoklapanjem] = useState(false);

  const [ucitavanje, setUcitavanje] = useState(false);
  const [greska, setGreska] = useState('');
  const [kopiranId, setKopiranId] = useState(null);

  const normalizuj = (tekst) => tekst.trim().toLowerCase();

  const jeOdabrano = (namirnica) =>
    odabraneNamirnice.some((n) => normalizuj(n) === normalizuj(namirnica));

  const toggleNamirnica = (namirnica) => {
    setGreska('');
    if (jeOdabrano(namirnica)) {
      setOdabraneNamirnice((prev) =>
        prev.filter((n) => normalizuj(n) !== normalizuj(namirnica))
      );
    } else {
      setOdabraneNamirnice((prev) => [...prev, namirnica]);
    }
  };

  const handleDodajNamirnicu = (e) => {
    e.preventDefault();
    setGreska('');
    const ocisceno = novaNamirnica.trim();

    if (!ocisceno) {
      return;
    }

    if (jeOdabrano(ocisceno)) {
      setGreska(`Namirnica „${ocisceno}" je već dodana u vaš frižider.`);
      setNovaNamirnica('');
      return;
    }

    setOdabraneNamirnice((prev) => [...prev, ocisceno]);
    setNovaNamirnica('');
  };

  const handleUkloniNamirnicu = (namirnica) => {
    setOdabraneNamirnice((prev) =>
      prev.filter((n) => normalizuj(n) !== normalizuj(namirnica))
    );
  };

  const handleOcistiSve = () => {
    setOdabraneNamirnice([]);
    setRezultati([]);
    setPretrazeno(false);
    setGreska('');
  };

  const handlePretrazi = async () => {
    setGreska('');

    if (odabraneNamirnice.length === 0) {
      setGreska('Odaberite ili upišite barem jednu namirnicu prije pretrage.');
      return;
    }

    try {
      setUcitavanje(true);
      const res = await api.post('/pretraga', { namirnice: odabraneNamirnice });
      setRezultati(Array.isArray(res.data) ? res.data : []);
      setPretrazeno(true);
    } catch (err) {
      if (!err.response) {
        setGreska('Server nije dostupan. Provjerite da li je backend pokrenut.');
      } else {
        setGreska(
          err.response.data?.poruka || 'Došlo je do greške prilikom pretrage recepata.'
        );
      }
    } finally {
      setUcitavanje(false);
    }
  };

  const handleKopirajKupovinu = async (recept) => {
    const tekst = `${recept.naziv} – nedostaje: ${recept.nedostajuci_sastojci.join(', ')}`;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(tekst);
        setKopiranId(recept.id);
        setTimeout(() => setKopiranId(null), 2000);
      }
    } catch {
      setGreska('Nije moguće kopirati listu u međuspremnik.');
    }
  };

  const vidljiviRezultati = useMemo(() => {
    if (!samoSaPoklapanjem) return rezultati;
    return rezultati.filter((r) => r.procenat_poklapanja > 0);
  }, [rezultati, samoSaPoklapanjem]);

  const brojPotpunih = useMemo(
    () =>
      rezultati.filter(
        (r) =>
          r.procenat_poklapanja === 100 &&
          (r.poklopljeni_sastojci?.length || 0) > 0
      ).length,
    [rezultati]
  );

  const dobijNivoKlase = (procenat) => {
    if (procenat >= 75) return 'visoko';
    if (procenat >= 40) return 'srednje';
    return 'nisko';
  };

  return (
    <div className="stranica-kontejner">
      {/* Zaglavlje ekrana */}
      <section className="frizider-hero">
        <div>
          <span className="frizider-bedz">Pametna pretraga recepata</span>
          <h1>🥗 Moj Frižider</h1>
          <p>
            Odaberite namirnice koje trenutno imate kod kuće, a mi ćemo pronaći recepte
            sortirane po procentu poklapanja i prikazati šta vam nedostaje za kupovinu.
          </p>
        </div>

        <div className="frizider-hero-brojac">
          <span className="frizider-brojac-broj">{odabraneNamirnice.length}</span>
          <span className="frizider-brojac-tekst">
            {odabraneNamirnice.length === 1 ? 'odabrana namirnica' : 'odabranih namirnica'}
          </span>
        </div>
      </section>

      {/* Panel za unos i odabir namirnica */}
      <section className="frizider-panel">
        <form onSubmit={handleDodajNamirnicu} className="frizider-unos-forma">
          <input
            type="text"
            className="frizider-unos-input"
            placeholder="Upišite namirnicu (npr. jaja, piletina, paprika)..."
            value={novaNamirnica}
            onChange={(e) => setNovaNamirnica(e.target.value)}
            aria-label="Unesite naziv namirnice"
          />
          <button type="submit" className="btn btn-sekundarna">
            + Dodaj namirnicu
          </button>
        </form>

        <div className="frizider-kategorije">
          {KATEGORIJE_NAMIRNICA.map((grupa) => (
            <div key={grupa.naziv}>
              <p className="frizider-kategorija-naslov">{grupa.naziv}</p>
              <div className="frizider-cipovi">
                {grupa.stavke.map((stavka) => {
                  const aktivna = jeOdabrano(stavka);
                  return (
                    <button
                      key={stavka}
                      type="button"
                      className={`frizider-cip ${aktivna ? 'odabrano' : ''}`}
                      onClick={() => toggleNamirnica(stavka)}
                      aria-pressed={aktivna}
                    >
                      {aktivna ? '✓ ' : ''}
                      {stavka}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Lista trenutno odabranih namirnica */}
        <div className="frizider-odabrano-sekcija">
          <div className="frizider-odabrano-zaglavlje">
            <h2>U vašem frižideru ({odabraneNamirnice.length})</h2>
            {odabraneNamirnice.length > 0 && (
              <button
                type="button"
                className="btn btn-outline btn-mala"
                onClick={handleOcistiSve}
              >
                Očisti sve
              </button>
            )}
          </div>

          {odabraneNamirnice.length === 0 ? (
            <p className="frizider-prazan-odabir">
              Još niste odabrali nijednu namirnicu. Kliknite na dugmad iznad ili upišite vlastitu namirnicu.
            </p>
          ) : (
            <div className="frizider-odabrano-lista">
              {odabraneNamirnice.map((namirnica) => (
                <span key={namirnica} className="frizider-tag">
                  {namirnica}
                  <button
                    type="button"
                    className="frizider-tag-ukloni"
                    onClick={() => handleUkloniNamirnicu(namirnica)}
                    aria-label={`Ukloni ${namirnica}`}
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}

          {greska && (
            <div className="alert alert-greska" role="alert">
              {greska}
            </div>
          )}

          <div className="frizider-akcije">
            <button
              type="button"
              className="btn btn-primarna frizider-pretraga-btn"
              onClick={handlePretrazi}
              disabled={ucitavanje || odabraneNamirnice.length === 0}
            >
              {ucitavanje ? 'Pretražujem...' : 'Pronađi recepte'}
            </button>
          </div>
        </div>
      </section>

      {/* Rezultati pretrage */}
      {ucitavanje && (
        <div className="status-poruka">
          <div className="spinner"></div>
          <p>Tražim recepte koji se najviše poklapaju sa vašim frižiderom...</p>
        </div>
      )}

      {!ucitavanje && pretrazeno && (
        <section>
          <div className="frizider-rezultati-zaglavlje">
            <div>
              <h2>Predloženi recepti</h2>
              <p className="frizider-rezultati-meta">
                Pronađeno recepata: <strong>{vidljiviRezultati.length}</strong>
                {brojPotpunih > 0 && (
                  <>
                    {' '}
                    · Spremno odmah (100%): <strong>{brojPotpunih}</strong>
                  </>
                )}
              </p>
            </div>

            {rezultati.length > 0 && (
              <label className="frizider-filter-checkbox">
                <input
                  type="checkbox"
                  checked={samoSaPoklapanjem}
                  onChange={(e) => setSamoSaPoklapanjem(e.target.checked)}
                />
                <span>Samo recepti sa poklapanjem (&gt; 0%)</span>
              </label>
            )}
          </div>

          {vidljiviRezultati.length === 0 ? (
            <div className="prazno-stanje">
              <h3>Nema pronađenih recepata</h3>
              <p>
                {rezultati.length === 0
                  ? 'Trenutno u bazi nema unesenih recepata. Dodajte prvi recept da biste vidjeli preporuke.'
                  : 'Nijedan recept ne sadrži odabrane namirnice. Isključite filter ili dodajte još namirnica.'}
              </p>
              {rezultati.length === 0 ? (
                <Link to="/dodaj-recept" className="btn btn-primarna">
                  + Dodaj recept
                </Link>
              ) : (
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setSamoSaPoklapanjem(false)}
                >
                  Prikaži sve recepte
                </button>
              )}
            </div>
          ) : (
            <div className="frizider-rezultati-grid">
              {vidljiviRezultati.map((recept) => {
                const poklopljeni = recept.poklopljeni_sastojci || [];
                const nedostajuci = recept.nedostajuci_sastojci || [];
                const procenat = recept.procenat_poklapanja ?? 0;
                const nivo = dobijNivoKlase(procenat);
                const nemaSastojaka =
                  poklopljeni.length === 0 && nedostajuci.length === 0;

                return (
                  <article key={recept.id} className="frizider-kartica">
                    <div className="frizider-kartica-vrh">
                      <span className="kategorija-bedz">
                        {recept.kategorija || 'Općenito'}
                      </span>
                      {recept.vrijeme_pripreme !== undefined &&
                        recept.vrijeme_pripreme !== null && (
                          <span className="frizider-vrijeme">
                            ⏱ {recept.vrijeme_pripreme} min
                          </span>
                        )}
                    </div>

                    <h3 className="frizider-kartica-naslov">{recept.naziv}</h3>

                    {/* Procenat poklapanja i traka napretka */}
                    <div className="frizider-poklapanje-blok">
                      <div className="frizider-poklapanje-tekst">
                        <span>Poklapanje sastojaka</span>
                        <span className={`frizider-procenat-${nivo}`}>{procenat}%</span>
                      </div>
                      <div className="frizider-napredak-traka">
                        <div
                          className={`frizider-napredak-ispuna ${nivo}`}
                          style={{ width: `${procenat}%` }}
                        ></div>
                      </div>
                    </div>

                    {nemaSastojaka ? (
                      <p className="frizider-bez-sastojaka">
                        Ovaj recept još nema unesenih sastojaka u bazi.
                      </p>
                    ) : (
                      <>
                        {poklopljeni.length > 0 && (
                          <div className="frizider-sastojci-grupa">
                            <h4>Imate kod kuće ({poklopljeni.length})</h4>
                            <div className="frizider-mini-lista">
                              {poklopljeni.map((s) => (
                                <span key={s} className="frizider-pill-ima">
                                  ✓ {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {nedostajuci.length > 0 ? (
                          <div className="frizider-sastojci-grupa">
                            <h4>Nedostaje za kupovinu ({nedostajuci.length})</h4>
                            <div className="frizider-mini-lista">
                              {nedostajuci.map((s) => (
                                <span key={s} className="frizider-pill-nedostaje">
                                  + {s}
                                </span>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="frizider-sve-spremno">
                            Imate sve sastojke za ovaj recept!
                          </div>
                        )}
                      </>
                    )}

                    <div className="frizider-kartica-akcije">
                      <Link
                        to={`/recepti/${recept.id}`}
                        className="btn btn-primarna btn-mala"
                      >
                        Pogledaj recept
                      </Link>
                      {nedostajuci.length > 0 && (
                        <button
                          type="button"
                          className="btn btn-outline btn-mala"
                          onClick={() => handleKopirajKupovinu(recept)}
                        >
                          {kopiranId === recept.id
                            ? '✓ Kopirano!'
                            : 'Kopiraj za kupovinu'}
                        </button>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default MojFrizider;