import { useState } from 'react';
import { Link } from 'react-router-dom';
import { IkonaSat, IkonaUredi, IkonaObrisi } from './Ikone';

function ReceptKartica({ recept, onObrisi, briseSe, jeVlasnik = false }) {
  const [potvrdaBrisanja, setPotvrdaBrisanja] = useState(false);
  const id = recept.id;

  const potvrdi = () => {
    setPotvrdaBrisanja(false);
    onObrisi(id);
  };

  return (
    <article className="recept-kartica">
      <div className="recept-kartica-zaglavlje">
        <h3>{recept.naziv}</h3>
        {recept.kategorija && (
          <span className="oznaka-kategorije">{recept.kategorija}</span>
        )}
      </div>

      {recept.vrijeme_pripreme !== undefined && recept.vrijeme_pripreme !== null && (
        <p className="recept-vrijeme">
          <IkonaSat />
          <span>{recept.vrijeme_pripreme} min</span>
        </p>
      )}

      {recept.uputstvo && (
        <p className="recept-opis">
          {recept.uputstvo.length > 120
            ? `${recept.uputstvo.slice(0, 120)}...`
            : recept.uputstvo}
        </p>
      )}

      {potvrdaBrisanja ? (
        <div className="potvrda-brisanja">
          <span>Sigurno obrisati ovaj recept?</span>
          <div className="potvrda-dugmad">
            <button
              type="button"
              className="btn btn-opasnost btn-mala"
              onClick={potvrdi}
              disabled={briseSe}
            >
              {briseSe ? 'Brisanje...' : 'Da, obriši'}
            </button>
            <button
              type="button"
              className="btn btn-outline btn-mala"
              onClick={() => setPotvrdaBrisanja(false)}
              disabled={briseSe}
            >
              Odustani
            </button>
          </div>
        </div>
      ) : (
        <div className="recept-akcije">
          <Link to={`/recepti/${id}`} className="btn btn-primarna">
            Detalji
          </Link>

          {jeVlasnik && (
            <>
              <Link to={`/uredi-recept/${id}`} className="btn btn-sekundarna">
                <IkonaUredi /> Uredi
              </Link>
              <button
                type="button"
                className="btn btn-opasnost-outline"
                onClick={() => setPotvrdaBrisanja(true)}
                disabled={briseSe}
              >
                <IkonaObrisi /> {briseSe ? 'Brisanje...' : 'Obriši'}
              </button>
            </>
          )}
        </div>
      )}
    </article>
  );
}

export default ReceptKartica;