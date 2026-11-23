# ShopPanel - Panel de Usuario para Pedidos de Productos

Proyecto desarrollado para la actividad entregable de la Unidad II de **Ingeniería Web II** (UNIMINUTO).

- **Estudiantes:** Evan Chiquito, Brandon Vasquez
- **Docente / Tutora:** Zaida Patricia Ojeda Guzmán
- **Fecha:** 22/11/2026

## Descripción

**ShopPanel** es una Single Page Application (SPA) construida con **React + Vite** que implementa:
- Autenticación de usuarios con **Supabase Auth** (`@supabase/supabase-js`) administrada globalmente con **Context API**.
- Navegación SPA y protección de rutas mediante **React Router** (rutas públicas, protegidas, dinámicas y 404).
- Consumo del catálogo de productos y su detalle desde **DummyJSON** utilizando `fetch`.
- Registro simulado de pedidos y gestión de estados (`Pendiente`, `Confirmado`, `Enviado`, `Cancelado`) persistidos en el navegador mediante `localStorage`.
- Interfaz responsiva construida con **Bootstrap 5** y **Bootstrap Icons**.

## Estructura del proyecto

```text
src/
├── components/
│   ├── ErrorAlert.jsx        # Alertas reutilizables de error y reintento
│   ├── LoadingSpinner.jsx    # Indicador de carga reutilizable
│   ├── Navbar.jsx            # Barra de navegación con usuario autenticado y cierre de sesión
│   ├── OrderCard.jsx         # Tarjeta reutilizable de pedido con cambio de estado
│   ├── ProductCard.jsx       # Tarjeta reutilizable de producto (datos vía props)
│   └── ProtectedRoute.jsx    # Control de acceso a rutas privadas
├── context/
│   └── AuthContext.jsx       # Estado global de sesión con Supabase Auth y Context API
├── pages/
│   ├── LoginPage.jsx         # Inicio de sesión (ruta pública /login)
│   ├── NotFoundPage.jsx      # Página 404 para rutas inexistentes
│   ├── OrdersPage.jsx        # Gestión y consulta de pedidos simulados (/pedidos)
│   ├── ProductDetailPage.jsx # Detalle de producto por ID (/productos/:id)
│   └── ProductsPage.jsx      # Panel y catálogo de productos (/productos)
├── services/
│   ├── authService.js        # Operaciones de autenticación con Supabase Auth
│   ├── ordersStorageService.js # Persistencia local de pedidos en localStorage
│   ├── productsService.js    # Consumo HTTP GET a DummyJSON con fetch
│   └── supabaseClient.js     # Inicialización del cliente de Supabase con variables de entorno
├── App.jsx                   # Definición de rutas con React Router
├── index.css                 # Estilos complementarios
└── main.jsx                  # Punto de entrada e importación de Bootstrap
```

## Instalación y ejecución local

1. Instalar dependencias:
   ```bash
   npm install
   ```
2. Crear un archivo `.env` en la raíz del proyecto basado en `.env.example`:
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_PUBLISHABLE_KEY=tu_clave_publicable_aqui
   ```
3. Iniciar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Abrir en el navegador la URL indicada por Vite (por defecto `http://localhost:5173`).

> **Nota de seguridad:** El archivo `.env` está excluido mediante `.gitignore` para evitar exponer credenciales en el repositorio. La persistencia de sesión es gestionada internamente por Supabase Auth; no se almacenan contraseñas ni tokens manualmente en `localStorage`.
