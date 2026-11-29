const IMAGEN_FALLBACK =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='200' viewBox='0 0 400 200'><rect width='400' height='200' fill='%231e293b'/><text x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%2394a3b8' font-family='sans-serif' font-size='18'>FestiApp · Artista</text></svg>";

function ArtistaList({ artistas, onSeleccionarFiltro }) {
  return (
    <section className="card">
      <h2>Artistas Registrados ({artistas.length})</h2>
      {artistas.length === 0 ? (
        <p className="texto-vacio">No hay artistas registrados en la API.</p>
      ) : (
        <div className="lista-grid">
          {artistas.map((artista) => (
            <article key={artista.id} className="item-card">
              <div>
                <img
                  src={artista.imagen || IMAGEN_FALLBACK}
                  alt={artista.nombre}
                  className="artista-img"
                  onError={(e) => {
                    e.currentTarget.src = IMAGEN_FALLBACK;
                  }}
                />
                <span className="badge-id">ID: {artista.id}</span>
                <h3>{artista.nombre}</h3>
                <p>
                  <strong>Género:</strong> {artista.genero}
                </p>
                <p>
                  <strong>País:</strong> {artista.pais}
                </p>
              </div>
              <button
                type="button"
                className="btn-secundario"
                onClick={() => onSeleccionarFiltro(String(artista.id))}
              >
                Ver presentaciones
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default ArtistaList;