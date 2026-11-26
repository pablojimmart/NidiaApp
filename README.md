# NIDIA Móvil · Crecer acompañados

Versión móvil de NIDIA, hecha como proyecto nuevo en Angular 19 (componentes standalone y signals). Está pensada primero para el móvil y mantiene la paleta, la tipografía y los contenidos de la versión web.

## Novedades respecto a la versión web
- **Barra de navegación inferior** con 5 secciones: Inicio, Niños, Actividades, Evolución y Mensajes (con contador de fichas).
- **Barra superior fija** con acceso a Indicadores IA y al perfil.
- **Hojas inferiores (bottom sheets)** en lugar de ventanas modales: detalle de la actividad, registro de una observación, nueva ficha, nuevo mensaje y perfil. Se cierran tocando fuera, con la X o con Esc.
- **Botón flotante (+)** para añadir fichas y mensajes.
- **Filtros en chips deslizables** por área y por edad, con buscador fijo al hacer scroll.
- **Selector de resultado con botones grandes**, en lugar de un desplegable.
- **Evolución:** se elige la ficha con avatares deslizables y los registros se muestran como línea de tiempo.
- **Avisos (toast)** al guardar.
- **Saludo y fecha dinámicos**, con fechas en español.
- **Los mensajes también se guardan**, y desde el perfil se pueden restablecer los datos de ejemplo.
- **Pensado para el dedo y para iOS:** zonas táctiles de 44 px o más, inputs a 16 px (iOS no hace zoom) y márgenes de zona segura (notch y barra de inicio) con `env(safe-area-inset-*)`.

## Media queries (`src/styles.css`)
| Punto de corte | Comportamiento |
|---|---|
| base (< 600 px) | Diseño móvil: 1 columna, estadísticas en 2×2 y hojas inferiores |
| `max-width: 359px` | Móviles pequeños: márgenes y textos más compactos |
| `max-height: 480px` en horizontal | Barra inferior más baja, con icono y texto en línea |
| `min-width: 600px` | Tablet: 4 estadísticas, cuadrículas de 2 columnas; las hojas pasan a diálogo centrado |
| `min-width: 900px` | Tablet en horizontal: resumen y cuadrículas en 2–3 columnas |
| `min-width: 1024px` | Escritorio: la app se muestra en una columna centrada |
| `prefers-reduced-motion` | Desactiva las animaciones |

## Estructura
```text
nidia-movil/
├── src/
│   ├── app/
│   │   ├── app.component.ts          # Barra superior, barra inferior, perfil y avisos
│   │   ├── core/
│   │   │   ├── models.ts             # Tipos
│   │   │   ├── data.ts               # Datos de ejemplo
│   │   │   └── nidia.store.ts        # Estado (signals) y guardado local
│   │   ├── shared/
│   │   │   ├── icon.component.ts     # Iconos SVG
│   │   │   └── bottom-sheet.component.ts
│   │   └── pages/
│   │       ├── home.page.ts
│   │       ├── children.page.ts
│   │       ├── activities.page.ts
│   │       ├── progress.page.ts
│   │       ├── insights.page.ts
│   │       └── messages.page.ts
│   ├── main.ts
│   ├── index.html
│   └── styles.css
├── angular.json
├── package.json
└── tsconfig*.json
```

## Ejecutar
1. Abre la carpeta `nidia-movil` en VS Code.
2. `npm install`
3. `npm start` (se abre en `http://localhost:4200`).

Para probarlo en tu móvil, conéctalo a la misma red wifi y abre `http://IP-DE-TU-PC:4200` (el script `start` usa `--host 0.0.0.0`). También puedes usar el modo dispositivo de las DevTools del navegador (Ctrl+Shift+M).

Para compilar: `npm run build`.

## Alcance
Prototipo con datos ficticios. Fichas, registros y mensajes se guardan solo en el `localStorage` del navegador. Los mensajes no se envían a nadie y el apartado de IA contiene textos orientativos: no hay un modelo conectado ni se generan diagnósticos. Antes de usar datos reales de menores hay que añadir autenticación, permisos, backend, almacenamiento seguro y cumplir la normativa de protección de datos.

## Publicación en GitHub Pages
El workflow `.github/workflows/deploy.yml` compila la app y la publica cada vez que se sube un cambio a `main`. Para activarlo, ve a **Settings → Pages → Source** en el repositorio y elige **GitHub Actions**. La app queda en `https://pablojimmart.github.io/NidiaApp/`.
