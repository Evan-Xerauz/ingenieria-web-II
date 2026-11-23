/**
 * Componente reutilizable para mostrar estados de carga en la interfaz.
 */
function LoadingSpinner({ message = 'Cargando información...' }) {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
      <div
        className="spinner-border text-primary mb-3"
        role="status"
        style={{ width: '2.75rem', height: '2.75rem' }}
      >
        <span className="visually-hidden">{message}</span>
      </div>
      <p className="text-secondary fw-medium mb-0">{message}</p>
    </div>
  );
}

export default LoadingSpinner;
