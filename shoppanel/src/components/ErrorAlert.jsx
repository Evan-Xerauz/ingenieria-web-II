/**
 * Componente reutilizable para presentar mensajes de error claros al usuario.
 */
function ErrorAlert({ title = 'Ocurrió un problema', message, onRetry }) {
  if (!message) return null;

  return (
    <div className="alert alert-danger d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 shadow-sm" role="alert">
      <div className="d-flex align-items-start gap-2">
        <i className="bi bi-exclamation-triangle-fill fs-5 mt-1"></i>
        <div>
          <strong className="d-block">{title}</strong>
          <span>{message}</span>
        </div>
      </div>

      {onRetry && (
        <button
          type="button"
          className="btn btn-outline-danger btn-sm flex-shrink-0"
          onClick={onRetry}
        >
          <i className="bi bi-arrow-clockwise me-1"></i>
          Reintentar
        </button>
      )}
    </div>
  );
}

export default ErrorAlert;
