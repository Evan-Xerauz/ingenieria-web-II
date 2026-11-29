function AlertMessage({ mensaje, onCerrar }) {
  if (!mensaje) return null;

  return (
    <div className={`alerta alerta-${mensaje.tipo}`} role="alert">
      <span>{mensaje.texto}</span>
      <button
        type="button"
        className="btn-cerrar-alerta"
        onClick={onCerrar}
        aria-label="Cerrar notificación"
      >
        ×
      </button>
    </div>
  );
}

export default AlertMessage;
