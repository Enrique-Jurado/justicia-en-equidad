# Micrositio Institucional — Justicia en Equidad

Micrositio informativo y pedagógico del Programa Nacional de Justicia en Equidad (PNJE) — Dirección de Métodos Alternativos de Solución de Conflictos (MASC), Ministerio de Justicia y del Derecho de Colombia (Ley 2220 de 2022 y Decreto 0042 de 2026).

## Stack tecnológico

- **React 19** + **TypeScript**
- **Vite 6** (build web modular compatible con CSP estricta y `base: './'`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Lucide React** (iconografía local empaquetada, sin dependencias de CDN)

## Requisitos previos

- Node.js 22 (o superior)
- npm

## Comandos principales

```bash
# 1. Instalar dependencias exactas según package-lock.json
npm ci

# 2. Validar tipado TypeScript sin emitir archivos
npm run validate

# 3. Compilar versión web de producción (carpeta dist/ con JS/CSS externos)
npm run build

# 4. Ejecutar servidor local de desarrollo (puerto 3000)
npm run dev

# 5. Previsualizar el build de producción
npm run preview
```

### Empaquetado offline (opcional)

Para generar un paquete monolítico autónomo destinado a distribución sin conexión (`vite-plugin-singlefile`), active explícitamente la variable de entorno `VITE_SINGLEFILE=true`:

```bash
# En Linux / macOS
VITE_SINGLEFILE=true npm run build:offline

# En Windows PowerShell
$env:VITE_SINGLEFILE="true"; npm run build:offline
```

## Estructura principal

- `src/views/`: vistas funcionales del micrositio (Inicio, Ruta Ciudadana, ¿Qué es?, Conciliadores, PLJE, PACE, Estructura, Recursos, FAQ y Glosario).
- `src/components/`: componentes reutilizables (cabecera, pie institucional, orientador ciudadano, lista de verificación PLJE y directorio territorial PACE).
- `src/data/`: bancos estructurados de preguntas frecuentes, glosario, directorio PACE, etapas PLJE y catálogo de recursos.
- `public/`: activos estáticos servidos directamente (`images/branding/`, `images/contenido/`, `images/secciones/` y `documentos/recursos/`).
