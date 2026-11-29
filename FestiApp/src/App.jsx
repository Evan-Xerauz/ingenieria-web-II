import { useEffect, useState } from "react";
import { API_BASE_URL } from "./services/config";
import { getArtistas, createArtista } from "./services/artistaService";
import {
  getPresentaciones,
  createPresentacion,
  deletePresentacion,
} from "./services/presentacionService";
import AlertMessage from "./components/AlertMessage";
import ArtistaForm from "./components/ArtistaForm";
import ArtistaList from "./components/ArtistaList";
import PresentacionForm from "./components/PresentacionForm";
import PresentacionList from "./components/PresentacionList";
import "./App.css";

function App() {
  const [artistas, setArtistas] = useState([]);
  const [presentaciones, setPresentaciones] = useState([]);
  const [filtroArtistaId, setFiltroArtistaId] = useState("");
  const [mensaje, setMensaje] = useState(null);
  const [cargando, setCargando] = useState(true);

  const notificar = (tipo, texto) => {
    setMensaje({ tipo, texto });
  };

  const cargarDatosIniciales = async () => {
    if (API_BASE_URL.includes("REEMPLAZA_CON_TU_URL")) {
      notificar(
        "error",
        "Configura tu URL de MockAPI en src/services/config.js antes de realizar peticiones."
      );
      setCargando(false);
      return;
    }

    setCargando(true);
    try {
      const [listaArtistas, listaPresentaciones] = await Promise.all([
        getArtistas(),
        getPresentaciones(),
      ]);
      setArtistas(listaArtistas);
      setPresentaciones(listaPresentaciones);
    } catch (error) {
      notificar(
        "error",
        `No se pudo conectar con MockAPI: ${error.message}`
      );
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatosIniciales();
  }, []);

  const handleAgregarArtista = async (nuevoArtista) => {
    try {
      const creado = await createArtista(nuevoArtista);
      setArtistas((prev) => [...prev, creado]);
      notificar("exito", `Artista "${creado.nombre}" registrado correctamente.`);
      return true;
    } catch (error) {
      notificar("error", error.message);
      return false;
    }
  };

  const handleAgregarPresentacion = async (nuevaPresentacion) => {
    try {
      const creada = await createPresentacion(nuevaPresentacion);
      setPresentaciones((prev) => [...prev, creada]);
      notificar("exito", "Presentación programada correctamente.");
      return true;
    } catch (error) {
      notificar("error", error.message);
      return false;
    }
  };

  const handleEliminarPresentacion = async (id) => {
    try {
      await deletePresentacion(id);
      setPresentaciones((prev) =>
        prev.filter((item) => String(item.id) !== String(id))
      );
      notificar("exito", `Presentación #${id} eliminada correctamente.`);
    } catch (error) {
      notificar("error", error.message);
    }
  };

  return (
    <div className="contenedor">
      <header className="header">
        <h1>FestiApp</h1>
        <p>Administración de Artistas y Presentaciones · Festival Musical</p>
      </header>

      <AlertMessage mensaje={mensaje} onCerrar={() => setMensaje(null)} />

      {cargando ? (
        <p className="cargando">Cargando datos desde MockAPI...</p>
      ) : (
        <main className="layout-principal">
          <div className="columna-formularios">
            <ArtistaForm
              onAgregarArtista={handleAgregarArtista}
              onNotificar={notificar}
            />
            <PresentacionForm
              artistas={artistas}
              onAgregarPresentacion={handleAgregarPresentacion}
              onNotificar={notificar}
            />
          </div>

          <div className="columna-listados">
            <ArtistaList
              artistas={artistas}
              onSeleccionarFiltro={(id) => setFiltroArtistaId(id)}
            />
            <PresentacionList
              presentaciones={presentaciones}
              artistas={artistas}
              filtroArtistaId={filtroArtistaId}
              onCambiarFiltro={setFiltroArtistaId}
              onEliminarPresentacion={handleEliminarPresentacion}
            />
          </div>
        </main>
      )}
    </div>
  );
}

export default App;
