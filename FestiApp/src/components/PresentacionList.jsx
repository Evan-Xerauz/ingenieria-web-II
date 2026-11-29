function PresentacionList({
  presentaciones,
  artistas,
  filtroArtistaId,
  onCambiarFiltro,
  onEliminarPresentacion,
}) {
  const obtenerNombreArtista = (artistaId) => {
    const encontrado = artistas.find(
      (a) => String(a.id) === String(artistaId)
    );
    return encontrado
      ? encontrado.nombre
      : `Artista desconocido (ID: ${artistaId})`;
  };

  const presentacionesFiltradas = filtroArtistaId
    ? presentaciones.filter(
        (p) => String(p.artistaId) === String(filtroArtistaId)
      )
    : presentaciones;

  return (
    <section className="card">
      <div className="encabezado-seccion">
        <h2>Cartelera de Presentaciones ({presentacionesFiltradas.length})</h2>
        <div className="filtro-grupo">
          <label htmlFor="filtro-artista">Filtrar por artista:</label>
          <select
            id="filtro-artista"
            value={filtroArtistaId}
            onChange={(e) => onCambiarFiltro(e.target.value)}
          >
            <option value="">Todos los artistas</option>
            {artistas.map((artista) => (
              <option key={artista.id} value={artista.id}>
                {artista.nombre}
              </option>
            ))}
          </select>
        </div>
      </div>

      {presentacionesFiltradas.length === 0 ? (
        <p className="texto-vacio">
          No hay presentaciones registradas para el criterio seleccionado.
        </p>
      ) : (
        <div className="tabla-contenedor">
          <table className="tabla">
            <thead>
              <tr>
                <th>ID</th>
                <th>Artista (artistaId)</th>
                <th>Escenario</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {presentacionesFiltradas.map((pres) => (
                <tr key={pres.id}>
                  <td>{pres.id}</td>
                  <td>
                    <strong>{obtenerNombreArtista(pres.artistaId)}</strong>{" "}
                    <span className="badge-id">#{pres.artistaId}</span>
                  </td>
                  <td>{pres.escenario}</td>
                  <td>{pres.fecha}</td>
                  <td>{pres.hora}</td>
                  <td>
                    <button
                      type="button"
                      className="btn-peligro"
                      onClick={() => onEliminarPresentacion(pres.id)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default PresentacionList;
