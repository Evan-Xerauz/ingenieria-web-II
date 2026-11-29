import { useState } from "react";

function PresentacionForm({ artistas, onAgregarPresentacion, onNotificar }) {
  const [artistaId, setArtistaId] = useState("");
  const [escenario, setEscenario] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!artistaId || !escenario.trim() || !fecha || !hora) {
      onNotificar("error", "Completa todos los campos y selecciona un artista.");
      return;
    }

    setEnviando(true);
    const exito = await onAgregarPresentacion({
      artistaId: String(artistaId),
      escenario: escenario.trim(),
      fecha,
      hora,
    });
    setEnviando(false);

    if (exito) {
      setArtistaId("");
      setEscenario("");
      setFecha("");
      setHora("");
    }
  };

  return (
    <section className="card">
      <h2>Programar Presentación</h2>
      <form onSubmit={handleSubmit} className="formulario" noValidate>
        <div className="campo">
          <label htmlFor="select-artista">Artista *</label>
          <select
            id="select-artista"
            value={artistaId}
            onChange={(e) => setArtistaId(e.target.value)}
          >
            <option value="">-- Seleccione un artista --</option>
            {artistas.map((artista) => (
              <option key={artista.id} value={artista.id}>
                {artista.nombre} ({artista.genero})
              </option>
            ))}
          </select>
        </div>

        <div className="campo">
          <label htmlFor="escenario">Escenario *</label>
          <input
            id="escenario"
            type="text"
            placeholder="Ej. Escenario Principal"
            value={escenario}
            onChange={(e) => setEscenario(e.target.value)}
          />
        </div>

        <div className="fila-doble">
          <div className="campo">
            <label htmlFor="fecha">Fecha *</label>
            <input
              id="fecha"
              type="date"
              value={fecha}
              onChange={(e) => setFecha(e.target.value)}
            />
          </div>

          <div className="campo">
            <label htmlFor="hora">Hora *</label>
            <input
              id="hora"
              type="time"
              value={hora}
              onChange={(e) => setHora(e.target.value)}
            />
          </div>
        </div>

        <button
          type="submit"
          className="btn-primario"
          disabled={enviando || artistas.length === 0}
        >
          {enviando ? "Programando..." : "Registrar Presentación"}
        </button>
      </form>
    </section>
  );
}

export default PresentacionForm;
