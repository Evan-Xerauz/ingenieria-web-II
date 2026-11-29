# FestiApp - Simulación y Consumo de API REST en React

Aplicación front-end desarrollada en **React** para administrar los artistas participantes y la programación de presentaciones de un festival musical, integrando una API REST simulada en **MockAPI**.

**Integrantes:**
- Brandon Vasquez
- Evan Joel Chiquito

## Estructura del Proyecto

```text
FestiApp/
├── public/images/              # Imágenes locales de los artistas
├── mockapi-estructura.json     # Esquema de referencia de MockAPI
├── package.json
└── src/
    ├── services/
    │   ├── config.js               # URL base de MockAPI
    │   ├── artistaService.js       # Peticiones GET y POST a /artistas
    │   └── presentacionService.js  # Peticiones GET, POST y DELETE a /presentaciones
    ├── components/
    │   ├── AlertMessage.jsx        # Alertas de éxito y error
    │   ├── ArtistaForm.jsx         # Formulario para registrar artistas
    │   ├── ArtistaList.jsx         # Tarjetas de artistas con imagen
    │   ├── PresentacionForm.jsx    # Formulario con selector de artistas
    │   └── PresentacionList.jsx    # Cartelera, filtro por artista y eliminación
    ├── App.jsx
    ├── App.css
    └── main.jsx
```

## Configuración de la API (MockAPI)

- **URL Base:** `https://6b0208d04a8cad87bd8f7999.mockapi.io`
- **Recurso `/artistas` (`GET`, `POST`):** `id`, `nombre`, `genero`, `pais`, `imagen`.
- **Recurso `/presentaciones` (`GET`, `POST`, `DELETE`):** `id`, `artistaId` (relacionado con `artistas.id`), `escenario`, `fecha`, `hora`.

## Ejecución Local

```bash
cd FestiApp
npm install
npm run dev
```
