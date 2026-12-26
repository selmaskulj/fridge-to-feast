import { Link } from 'react-router-dom';

function ReceptKartica({ recept, onObrisi, briseSe }) {
  const id = recept.id;

  return (
    <article className="recept-kartica">
      <div className="recept-kartica-zaglavlje">
        <h3>{recept.naziv}</h3>
        {recept.kategorija && (
          <span className="oznaka-kategorije">{recept.kategorija}</span>
        )}
      </div>

      {recept.vrijeme_pripreme !== undefined && recept.vrijeme_pripreme !== null && (
        <p className="recept-vrijeme">⏱️ {recept.vrijeme_pripreme} min</p>
      )}

      {recept.uputstvo && (
        <p className="recept-opis">
          {recept.uputstvo.length > 120
            ? `${recept.uputstvo.slice(0, 120)}...`
            : recept.uputstvo}
        </p>
      )}

      <div className="recept-akcije">
        <Link to={`/recepti/${id}`} className="btn btn-primarna">
          Detalji
        </Link>
        <Link to={`/uredi-recept/${id}`} className="btn btn-sekundarna">
          Uredi
        </Link>
        <button
          type="button"
          className="btn btn-opasno"
          onClick={() => onObrisi(id)}
          disabled={briseSe}
        >
          {briseSe ? 'Brisanje...' : 'Obriši'}
        </button>
      </div>
    </article>
  );
}

export default ReceptKartica;