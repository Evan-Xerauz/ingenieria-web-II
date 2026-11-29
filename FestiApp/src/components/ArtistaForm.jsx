import { useState } from "react";

function ArtistaForm({ onAgregarArtista, onNotificar }) {
  const [nombre, setNombre] = useState("");
  const [genero, setGenero] = useState("");
  const [pais, setPais] = useState("");
  const [imagen, setImagen] = useState("");
  const [enviando, setEnviando] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!nombre.trim() || !genero.trim() || !pais.trim()) {
      onNotificar("error", "Nombre, género y país son campos obligatorios.");
      return;
    }

    setEnviando(true);
    const exito = await onAgregarArtista({
      nombre: nombre.trim(),
      genero: genero.trim(),
      pais: pais.trim(),
      imagen: imagen.trim(),
    });
    setEnviando(false);

    if (exito) {
      setNombre("");
      setGenero("");
      setPais("");
      setImagen("");
    }
  };

  return (
    <section className="card">
      <h2>Registrar Artista</h2>
      <form onSubmit={handleSubmit} className="formulario" noValidate>
        <div className="campo">
          <label htmlFor="nombre-artista">Nombre del artista o banda *</label>
          <input
            id="nombre-artista"
            type="text"
            placeholder="Ej. Daft Punk"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="genero-artista">Género musical *</label>
          <input
            id="genero-artista"
            type="text"
            placeholder="Ej. Electrónica"
            value={genero}
            onChange={(e) => setGenero(e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="pais-artista">País de origen *</label>
          <input
            id="pais-artista"
            type="text"
            placeholder="Ej. Francia"
            value={pais}
            onChange={(e) => setPais(e.target.value)}
          />
        </div>

        <div className="campo">
          <label htmlFor="imagen-artista">URL de imagen (opcional)</label>
          <input
            id="imagen-artista"
            type="text"
            placeholder="https://... o /images/archivo.jpg"
            value={imagen}
            onChange={(e) => setImagen(e.target.value)}
          />
        </div>

        <button type="submit" className="btn-primario" disabled={enviando}>
          {enviando ? "Guardando..." : "Guardar Artista"}
        </button>
      </form>
    </section>
  );
}

export default ArtistaForm;