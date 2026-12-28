import { useEffect, useState } from 'react';
import api from '../services/api';
import './SastojciForma.css';

// Komponenta radi u dva režima:
// 1. Ako dobije `receptId` (UrediRecept), čita i snima sastojke direktno u bazu.
// 2. Ako nema `receptId` (DodajRecept), čuva sastojke u listi `sastojci` preko `onChange`.
function SastojciForma({ receptId = null, sastojci = [], onChange = null }) {
  const jeApiRezim = Boolean(receptId);

  const [lista, setLista] = useState(sastojci);
  const [naziv, setNaziv] = useState('');
  const [kolicina, setKolicina] = useState('');

  const [urediKey, setUrediKey] = useState(null);
  const [urediNaziv, setUrediNaziv] = useState('');
  const [urediKolicina, setUrediKolicina] = useState('');

  const [ucitavanje, setUcitavanje] = useState(jeApiRezim);
  const [obrada, setObrada] = useState(false);
  const [greska, setGreska] = useState('');
  const [uspjeh, setUspjeh] = useState('');

  // Sinhronizuj listu kada je komponenta u lokalnom režimu (DodajRecept)
  useEffect(() => {
    if (!jeApiRezim) {
      setLista(sastojci);
    }
  }, [jeApiRezim, sastojci]);

  // Učitaj sastojke sa backenda kada uređujemo postojeći recept
  useEffect(() => {
    if (!jeApiRezim) return;

    let aktivan = true;
    const ucitajSastojke = async () => {
      setUcitavanje(true);
      setGreska('');
      try {
        const res = await api.get(`/sastojci/recept/${receptId}`);
        if (aktivan) {
          setLista(Array.isArray(res.data) ? res.data : []);
        }
      } catch (err) {
        if (aktivan) {
          setGreska(
            err.response?.data?.poruka || 'Nije moguće učitati sastojke za ovaj recept.'
          );
        }
      } finally {
        if (aktivan) setUcitavanje(false);
      }
    };

    ucitajSastojke();
    return () => {
      aktivan = false;
    };
  }, [jeApiRezim, receptId]);

  const prikaziUspjeh = (tekst) => {
    setUspjeh(tekst);
    setTimeout(() => setUspjeh(''), 2500);
  };

  const getKey = (stavka) => stavka.id ?? stavka.tempId;

  const azurirajLokalnuListu = (novaLista) => {
    setLista(novaLista);
    if (!jeApiRezim && onChange) {
      onChange(novaLista);
    }
  };

  const handleDodaj = async () => {
    setGreska('');
    const ociscenNaziv = naziv.trim();
    const ociscenaKolicina = kolicina.trim();

    if (!ociscenNaziv || !ociscenaKolicina) {
      setGreska('Unesite i naziv sastojka i količinu (npr. Jaja, 3 kom).');
      return;
    }

    if (jeApiRezim) {
      setObrada(true);
      try {
        const res = await api.post('/sastojci', {
          naziv_sastojka: ociscenNaziv,
          kolicina: ociscenaKolicina,
          recept_id: Number(receptId),
        });
        setLista((prev) => [...prev, res.data]);
        setNaziv('');
        setKolicina('');
        prikaziUspjeh('Sastojak je dodan.');
      } catch (err) {
        setGreska(err.response?.data?.poruka || 'Greška pri dodavanju sastojka.');
      } finally {
        setObrada(false);
      }
    } else {
      const novaStavka = {
        tempId: `${Date.now()}-${Math.random()}`,
        naziv_sastojka: ociscenNaziv,
        kolicina: ociscenaKolicina,
      };
      azurirajLokalnuListu([...lista, novaStavka]);
      setNaziv('');
      setKolicina('');
    }
  };

  const zapocniUredjivanje = (stavka) => {
    setGreska('');
    setUrediKey(getKey(stavka));
    setUrediNaziv(stavka.naziv_sastojka);
    setUrediKolicina(stavka.kolicina);
  };

  const otkaziUredjivanje = () => {
    setUrediKey(null);
    setUrediNaziv('');
    setUrediKolicina('');
  };

  const handleSacuvajIzmjenu = async (stavka) => {
    setGreska('');
    const ociscenNaziv = urediNaziv.trim();
    const ociscenaKolicina = urediKolicina.trim();

    if (!ociscenNaziv || !ociscenaKolicina) {
      setGreska('Naziv sastojka i količina ne mogu biti prazni.');
      return;
    }

    if (jeApiRezim) {
      setObrada(true);
      try {
        const res = await api.put(`/sastojci/${stavka.id}`, {
          naziv_sastojka: ociscenNaziv,
          kolicina: ociscenaKolicina,
        });
        setLista((prev) => prev.map((s) => (s.id === stavka.id ? res.data : s)));
        otkaziUredjivanje();
        prikaziUspjeh('Sastojak je ažuriran.');
      } catch (err) {
        setGreska(err.response?.data?.poruka || 'Greška pri izmjeni sastojka.');
      } finally {
        setObrada(false);
      }
    } else {
      const novaLista = lista.map((s) =>
        getKey(s) === getKey(stavka)
          ? { ...s, naziv_sastojka: ociscenNaziv, kolicina: ociscenaKolicina }
          : s
      );
      azurirajLokalnuListu(novaLista);
      otkaziUredjivanje();
    }
  };

  const handleObrisi = async (stavka) => {
    setGreska('');

    if (jeApiRezim) {
      setObrada(true);
      try {
        await api.delete(`/sastojci/${stavka.id}`);
        setLista((prev) => prev.filter((s) => s.id !== stavka.id));
        if (urediKey === stavka.id) otkaziUredjivanje();
        prikaziUspjeh('Sastojak je obrisan.');
      } catch (err) {
        setGreska(err.response?.data?.poruka || 'Greška pri brisanju sastojka.');
      } finally {
        setObrada(false);
      }
    } else {
      const novaLista = lista.filter((s) => getKey(s) !== getKey(stavka));
      azurirajLokalnuListu(novaLista);
      if (urediKey === getKey(stavka)) otkaziUredjivanje();
    }
  };

  const handleEnter = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleDodaj();
    }
  };

  return (
    <section className="sastojci-sekcija">
      <div className="sastojci-zaglavlje">
        <h3>🥕 Sastojci recepta</h3>
        <p>
          Dodajte, uredite ili uklonite potrebne namirnice i njihove količine.
        </p>
      </div>

      {greska && <div className="alert alert-greska">{greska}</div>}
      {uspjeh && <div className="alert alert-uspjeh">{uspjeh}</div>}

      <div className="sastojci-unos-red">
        <input
          type="text"
          placeholder="Naziv sastojka (npr. Jaja)"
          value={naziv}
          onChange={(e) => setNaziv(e.target.value)}
          onKeyDown={handleEnter}
          disabled={obrada}
        />
        <input
          type="text"
          placeholder="Količina (npr. 3 kom)"
          value={kolicina}
          onChange={(e) => setKolicina(e.target.value)}
          onKeyDown={handleEnter}
          disabled={obrada}
        />
        <button
          type="button"
          className="btn btn-primarna"
          onClick={handleDodaj}
          disabled={obrada}
        >
          + Dodaj
        </button>
      </div>

      {ucitavanje ? (
        <p>Učitavanje sastojaka...</p>
      ) : lista.length === 0 ? (
        <div className="sastojci-prazno">
          Još nema dodanih sastojaka za ovaj recept.
        </div>
      ) : (
        <ul className="sastojci-lista">
          {lista.map((stavka) => {
            const kljuc = getKey(stavka);
            const seUredjuje = urediKey === kljuc;

            return (
              <li key={kljuc} className="sastojak-stavka">
                {seUredjuje ? (
                  <div className="sastojak-uredi-red">
                    <input
                      type="text"
                      value={urediNaziv}
                      onChange={(e) => setUrediNaziv(e.target.value)}
                      placeholder="Naziv sastojka"
                      disabled={obrada}
                    />
                    <input
                      type="text"
                      value={urediKolicina}
                      onChange={(e) => setUrediKolicina(e.target.value)}
                      placeholder="Količina"
                      disabled={obrada}
                    />
                    <div className="sastojak-akcije">
                      <button
                        type="button"
                        className="btn btn-primarna btn-mala"
                        onClick={() => handleSacuvajIzmjenu(stavka)}
                        disabled={obrada}
                      >
                        Sačuvaj
                      </button>
                      <button
                        type="button"
                        className="btn btn-outline btn-mala"
                        onClick={otkaziUredjivanje}
                        disabled={obrada}
                      >
                        Odustani
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="sastojak-podaci">
                      <span className="sastojak-naziv">{stavka.naziv_sastojka}</span>
                      <span className="sastojak-kolicina">{stavka.kolicina}</span>
                    </div>
                    <div className="sastojak-akcije">
                      <button
                        type="button"
                        className="btn btn-sekundarna btn-mala"
                        onClick={() => zapocniUredjivanje(stavka)}
                        disabled={obrada}
                      >
                        Uredi
                      </button>
                      <button
                        type="button"
                        className="btn btn-opasnost-outline btn-mala"
                        onClick={() => handleObrisi(stavka)}
                        disabled={obrada}
                      >
                        Obriši
                      </button>
                    </div>
                  </>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}

export default SastojciForma;