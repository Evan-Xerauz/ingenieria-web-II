import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import LoadingSpinner from '../components/LoadingSpinner.jsx';

/**
 * Vista pública de inicio de sesión autenticada con Supabase Auth.
 * Incluye validación de campos vacíos, formato de correo, estado de carga y errores en interfaz.
 */
function LoginPage() {
  const { isAuthenticated, loadingAuth, login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({ email: '', password: '' });
  const [authError, setAuthError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (loadingAuth) {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center">
        <LoadingSpinner message="Verificando sesión..." />
      </div>
    );
  }

  // Si ya existe sesión activa, redirige directamente al panel de productos
  if (isAuthenticated) {
    return <Navigate to="/productos" replace />;
  }

  function validateForm() {
    const errors = { email: '', password: '' };
    const cleanEmail = email.trim();

    if (!cleanEmail) {
      errors.email = 'El correo electrónico es obligatorio.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      errors.email = 'Ingresa un correo electrónico con formato válido.';
    }

    if (!password.trim()) {
      errors.password = 'La contraseña es obligatoria.';
    }

    setFieldErrors(errors);
    return !errors.email && !errors.password;
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setAuthError('');

    if (!validateForm()) {
      setAuthError('Por favor completa correctamente los campos obligatorios antes de continuar.');
      return;
    }

    setSubmitting(true);
    try {
      await login(email, password);
      navigate('/productos', { replace: true });
    } catch (error) {
      setAuthError(error.message || 'No fue posible iniciar sesión.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="sp-login-wrapper d-flex align-items-center justify-content-center p-3">
      <div className="card border-0 shadow-lg rounded-4 w-100" style={{ maxWidth: '440px' }}>
        <div className="card-body p-4 p-sm-5">
          <div className="text-center mb-4">
            <div
              className="d-inline-flex align-items-center justify-content-center bg-primary bg-opacity-10 text-primary rounded-3 mb-3"
              style={{ width: '56px', height: '56px' }}
            >
              <i className="bi bi-bag-check-fill fs-2"></i>
            </div>
            <h1 className="h4 fw-bold mb-1">ShopPanel</h1>
            <p className="text-secondary small mb-0">
              Ingresa con tu usuario de Supabase Auth para gestionar tus pedidos
            </p>
          </div>

          {authError && (
            <div className="alert alert-danger d-flex align-items-start gap-2 small" role="alert">
              <i className="bi bi-exclamation-circle-fill mt-1"></i>
              <span>{authError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate>
            <div className="mb-3">
              <label htmlFor="emailInput" className="form-label fw-medium small">
                Correo electrónico
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="bi bi-envelope text-secondary"></i>
                </span>
                <input
                  id="emailInput"
                  type="email"
                  className={`form-control ${fieldErrors.email ? 'is-invalid' : ''}`}
                  placeholder="usuario@ejemplo.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: '' }));
                  }}
                  disabled={submitting}
                  autoComplete="email"
                />
                {fieldErrors.email && (
                  <div className="invalid-feedback">{fieldErrors.email}</div>
                )}
              </div>
            </div>

            <div className="mb-4">
              <label htmlFor="passwordInput" className="form-label fw-medium small">
                Contraseña
              </label>
              <div className="input-group">
                <span className="input-group-text bg-light">
                  <i className="bi bi-lock text-secondary"></i>
                </span>
                <input
                  id="passwordInput"
                  type={showPassword ? 'text' : 'password'}
                  className={`form-control ${fieldErrors.password ? 'is-invalid' : ''}`}
                  placeholder="Ingresa tu contraseña"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (fieldErrors.password) setFieldErrors((prev) => ({ ...prev, password: '' }));
                  }}
                  disabled={submitting}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setShowPassword((prev) => !prev)}
                  disabled={submitting}
                  title={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
                >
                  <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                </button>
                {fieldErrors.password && (
                  <div className="invalid-feedback">{fieldErrors.password}</div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-semibold"
              disabled={submitting}
            >
              {submitting ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status"></span>
                  Iniciando sesión...
                </>
              ) : (
                <>
                  <i className="bi bi-box-arrow-in-right me-2"></i>
                  Iniciar sesión
                </>
              )}
            </button>
          </form>

          <hr className="my-4" />
          <p className="text-center text-muted small mb-0">
            Autenticación gestionada con <strong>Supabase Auth</strong>
          </p>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
