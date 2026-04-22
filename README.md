# Senda URJC — Prototipo de Aplicación Móvil

> ⚠️ **Este repositorio contiene un prototipo de interfaz de usuario** desarrollado con fines académicos para la asignatura de AIR (Universidad Rey Juan Carlos). No es una aplicación en producción.

---

## ¿Qué es Senda URJC?

**Senda URJC** es una aplicación móvil conceptual orientada a mejorar la **seguridad y movilidad** en el campus universitario de Móstoles (URJC). Permite a los estudiantes:

- 🗺️ Trazar rutas seguras e iluminadas por el campus
- 👫 Activar el modo **"Voy Contigo"** para compartir su trayecto en tiempo real
- 🚨 Lanzar una **alerta de emergencia** con temporizador automático
- 📋 Consultar y responder solicitudes de acompañamiento en el **Tablón de Apoyo**
- 📊 Comparar rutas por puntuación de seguridad (iluminación, afluencia, estado)
- ⚠️ Reportar incidencias de forma anónima
- 👤 Gestionar perfil y preferencias de la cuenta

---

## Pantallas del prototipo

| Pantalla | Ruta |
|---|---|
| Mapa principal | `/` |
| Modo Voy Contigo | `/voy-contigo` |
| Alerta de Emergencia | `/emergency` |
| Tablón de Voluntarios | `/volunteers` |
| Comparador de Rutas | `/comparator` |
| Reportar Incidencia | `/report` |
| Perfil de Usuario | `/profile` |

---

## Stack tecnológico

- **React 19** + **TypeScript**
- **Vite** — servidor de desarrollo y bundler
- **Tailwind CSS v4** — estilos con tema personalizado URJC
- **React Router v7** — navegación entre pantallas
- **Material Symbols** — iconografía (Google)
- **Google Fonts** — Inter (cuerpo) + Gill Sans (marca)

---

## Cómo ejecutarlo localmente

### Requisitos previos

- Node.js ≥ 18
- npm ≥ 9

### Instalación y arranque

```bash
# 1. Clonar o acceder al directorio del proyecto
cd senda-urjc-app

# 2. Instalar dependencias (solo la primera vez)
npm install

# 3. Arrancar el servidor de desarrollo
npm run dev
```

Abre tu navegador en **http://localhost:5173** y se recomienda usar las **DevTools** (F12 → Toggle Device Toolbar) para simular la vista de un dispositivo móvil (ej. iPhone 14 Pro, Pixel 7).

### Build de producción (opcional)

```bash
npm run build
npm run preview
```

---

## Estructura del proyecto

```
senda-urjc-app/
├── src/
│   ├── components/
│   │   └── BottomNav.tsx       # Barra de navegación inferior compartida
│   ├── pages/
│   │   ├── Home.tsx            # Pantalla principal (mapa)
│   │   ├── VoyContigo.tsx      # Modo seguimiento de ruta
│   │   ├── EmergencyAlert.tsx  # Alerta de emergencia
│   │   ├── VolunteersBoard.tsx # Tablón de apoyo
│   │   ├── RouteComparator.tsx # Comparador de rutas
│   │   ├── ReportIncident.tsx  # Reportar incidencia
│   │   └── UserProfile.tsx     # Perfil de usuario
│   ├── App.tsx                 # Enrutador principal
│   ├── main.tsx                # Punto de entrada
│   └── index.css               # Tema global Tailwind
├── index.html
├── vite.config.ts
└── package.json
```

---

## Origen del diseño

Las pantallas fueron generadas con **Google Stitch** a partir de requisitos funcionales de la aplicación. Este repositorio toma esos HTML estáticos y los convierte en un prototipo navegable con React + React Router.

---

*Proyecto académico — URJC · AIR · Curso 2025/26*
