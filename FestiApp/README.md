# FestiApp - Simulación y Consumo de API REST en React

Aplicación front-end desarrollada en **React** para administrar los artistas participantes y la programación de presentaciones de un festival musical, integrando una API REST simulada en **MockAPI**.

## Arquitectura del Proyecto

```text
FestiApp/
├── mockapi-estructura.json     # Estructura y datos de referencia para reproducir en MockAPI
├── package.json
└── src/
    ├── services/
    │   ├── config.js               # URL base de MockAPI
    │   ├── artistaService.js       # Peticiones GET y POST a /artistas con fetch
    │   └── presentacionService.js  # Peticiones GET, POST y DELETE a /presentaciones con fetch
    ├── components/
    │   ├── AlertMessage.jsx        # Notificaciones visuales de éxito y error
    │   ├── ArtistaForm.jsx         # Formulario controlado para registrar artistas
    │   ├── ArtistaList.jsx         # Listado de artistas registrados
    │   ├── PresentacionForm.jsx    # Formulario con selector dinámico de artistas
    │   └── PresentacionList.jsx    # Cartelera, filtro por artista y eliminación
    ├── App.jsx                     # Estado global con useState y paso de props
    ├── App.css                     # Estilos de la interfaz
    └── main.jsx
```

## Configuración de MockAPI (`mockapi.io`)

1. Crea un nuevo proyecto en [MockAPI](https://mockapi.io/) (por ejemplo, con prefijo `/api/v1`).
2. Crea el recurso **`artistas`** con los campos:
   - `nombre` (String)
   - `genero` (String)
   - `pais` (String)
3. Crea el recurso **`presentaciones`** con los campos:
   - `artistaId` (String) — *Relaciona cada presentación con el `id` de un artista*
   - `escenario` (String)
   - `fecha` (String)
   - `hora` (String)
4. Copia la URL base de tu proyecto en `src/services/config.js`:
   ```js
   export const API_BASE_URL = "[https://6b0208d04a8cad87bd8f7999.mockapi.io](https://6b0208d04a8cad87bd8f7999.mockapi.io)";
   ```

## Ejecución Local

```bash
npm install
npm run dev
```
