# Dashboard de Inversiones Personales

> Una aplicación web moderna para gestionar tu portfolio de inversiones. Construida como proyecto docente para demostrar conceptos fundamentales de desarrollo frontend.

![Dashboard Preview](docs/images/preview-dark.png)

## Tabla de contenidos

1. [Acerca del proyecto](#acerca-del-proyecto)
2. [Características](#características)
3. [Stack tecnológico](#stack-tecnológico)
4. [Estructura del proyecto](#estructura-del-proyecto)
5. [快速启动 (Quick Start)](#快速启动-quick-start)
6. [Guía de desarrollo](#guía-de-desarrollo)
7. [Arquitectura](#arquitectura)
8. [API Reference](#api-reference)
9. [Decisiones técnicas](#decisiones-técnicas)
10. [Accesibilidad](#accesibilidad)
11. [Para docentes](#para-docentes)
12. [Contribuir](#contribuir)

---

## Acerca del proyecto

Este proyecto surge como herramienta pedagógica para la carrera de **Programación III** de la Tecnicatura Universitaria en Programación. El objetivo es proporcionar un caso de uso real donde los estudiantes puedan aplicar y consolidar conceptos de desarrollo web moderno.

El Dashboard simula una aplicación financiera real donde los usuarios pueden:

- Visualizar su portfolio de inversiones
- Filtrar y buscar activos específicos
- Marcar favoritos con persistencia
- Ver detalles ampliados de cada inversión

### Público objetivo

- **Estudiantes**: que aprenden desarrollo web frontend
- **Docentes**: que buscan ejemplos prácticos y estructurados
- **Bootcamps**: que enseñan vanilla JS moderno

---

## Características

### Funcionalidades implementadas

| Feature | Descripción | Estado |
|---------|-------------|--------|
| Carga de datos | Fetch de JSON local con estados de carga | ✅ |
| Resumen de cartera | Métricas calculadas dinámicamente | ✅ |
| Búsqueda | Filtrado por nombre o símbolo | ✅ |
| Filtro por riesgo | Bajo, Medio, Alto | ✅ |
| Ordenamiento | Por monto o variación diaria | ✅ |
| Favoritos | Con persistencia en localStorage | ✅ |
| Modal de detalle | Panel accesible con información ampliada | ✅ |
| Estado vacío | Mensaje cuando no hay resultados | ✅ |
| Responsive | Desktop, tablet, mobile | ✅ |
| Accesibilidad | WCAG 2.2 nivel AA | ✅ |

### Estados de la interfaz

```
┌─────────────────────────────────────────────────────────┐
│  [Loading] →Spinner animado + texto "Cargando..."       │
├─────────────────────────────────────────────────────────┤
│  [Error] → Icono + mensaje + botón Reintentar          │
├─────────────────────────────────────────────────────────┤
│  [Content] → Resumen + Filtros + Listado                │
├─────────────────────────────────────────────────────────┤
│  [Empty] → Sin resultados + Resetear filtros           │
└─────────────────────────────────────────────────────────┘
```

---

## Stack tecnológico

```
┌─────────────────────────────────────────────────────────┐
│                    Frontend Stack                       │
├─────────────────────────────────────────────────────────┤
│  HTML5          │ Semántico + Accesible                │
│  CSS3           │ Tailwind CSS 3.4                     │
│  JavaScript     │ ES Modules (Vanilla)                 │
│  Build Tool     │ Vite 5.2                             │
│  Package Manager│ npm                                   │
└─────────────────────────────────────────────────────────┘
```

### Por qué este stack

| Tecnología | Justificación pedagógica |
|------------|--------------------------|
| **Vanilla JS** | Entender el lenguaje sin abstracciones. Sin black boxes. |
| **ES Modules** | Aprender import/export nativo del navegador. |
| **Tailwind CSS** | Productividad, consistencia, sistema de diseño. |
| **Vite** | DX moderna, HMR instantáneo, zero-config. |

---

## Estructura del proyecto

```
dashboard-inversiones/
│
├── index.html                 # Punto de entrada HTML
├── package.json               # Dependencias y scripts
├── vite.config.js             # Configuración de Vite
├── tailwind.config.js        # Configuración de Tailwind
├── postcss.config.js         # PostCSS para Tailwind
│
├── src/
│   ├── main.js               # Punto de entrada JS
│   ├── styles.css            # Estilos base + componentes
│   │
│   ├── data/
│   │   └── investments.json  # Dataset local de inversiones
│   │
│   ├── services/
│   │   └── investment-service.js   # Carga de datos + localStorage
│   │
│   ├── state/
│   │   └── investment-store.js     # Estado global reactivo
│   │
│   ├── ui/
│   │   ├── render-summary.js       # Componente resumen
│   │   ├── render-investment-list.js  # Lista de tarjetas
│   │   └── render-detail-panel.js     # Modal de detalle
│   │
│   └── utils/
│       └── dom.js            # Utilidades DOM seguras
│
├── .sdd/                     # Artefactos SDD (Specs + Design)
│   ├── PROJECT.md
│   ├── proposal.md
│   ├── specs.md
│   ├── design.md
│   └── tasks.md
│
└── docs/
    └── images/              # Screenshots y diagramas
```

### Flujo de datos

```
┌──────────────┐
│  JSON File   │
└──────┬───────┘
       │ fetch
       ▼
┌──────────────┐     ┌──────────────┐
│   Service    │────▶│    Store     │
└──────────────┘     └──────┬───────┘
                             │
              ┌──────────────┼──────────────┐
              ▼              ▼              ▼
       ┌────────────┐ ┌────────────┐ ┌────────────┐
       │  Summary   │ │   List     │ │   Detail   │
       └────────────┘ └────────────┘ └────────────┘
```

---

## 快速启动 (Quick Start)

### Prerrequisitos

- Node.js 18+ 
- npm 9+

### Instalación

```bash
# Clonar el repositorio
git clone <repo-url>
cd dashboard-inversiones

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

El servidor se abrirá automáticamente en `http://localhost:3000`.

### Scripts disponibles

| Script | Descripción |
|--------|-------------|
| `npm run dev` | Inicia servidor de desarrollo con HMR |
| `npm run build` | Genera build de producción en `dist/` |
| `npm run preview` | Previsualiza el build de producción |

---

## Guía de desarrollo

### Agregar una nueva inversión al dataset

Editar `src/data/investments.json`:

```json
{
  "id": "inv-011",
  "name": "Amazon.com Inc.",
  "symbol": "AMZN",
  "category": "Acciones",
  "riskLevel": "Medio",
  "investedAmount": 10000.00,
  "currentValue": 11500.00,
  "dailyChangePercent": 0.75,
  "favorite": false,
  "description": "Amazon es una empresa de comercio electrónico y cloud computing."
}
```

### Crear un nuevo módulo de UI

1. Crear archivo en `src/ui/mi-componente.js`
2. Exportar función de render
3. Importar desde `main.js`

```javascript
// src/ui/mi-componente.js
export function renderMiComponente(data, container) {
  // Implementación
}
```

### Agregar un nuevo filtro

1. Añadir estado en `investment-store.js`
2. Actualizar `applyFilters()`
3. Crear evento en `main.js`
4. Actualizar UI si es necesario

---

## Arquitectura

### Patrón de diseño

El proyecto sigue una **arquitectura simple basada en estado** inspirada en la metodología SDD (Structured Development Design):

```
┌─────────────────────────────────────────────────────────────┐
│                      PRESENTATION                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐        │
│  │   Summary   │  │    List     │  │   Detail     │        │
│  └─────────────┘  └─────────────┘  └─────────────┘        │
├─────────────────────────────────────────────────────────────┤
│                        STATE                                │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Investment Store (Observer)             │   │
│  │  - investments    - favorites      - filters       │   │
│  │  - filtered       - ui states       - subscriptions │   │
│  └─────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│                       SERVICES                              │
│  ┌──────────────────┐  ┌────────────────────────────────┐   │
│  │ Investment Svc   │  │  (Futuro: API real, IndexedDB)│   │
│  │ - loadInvestments│  └────────────────────────────────┘   │
│  │ - loadFavorites  │                                      │
│  │ - saveFavorites  │                                      │
│  └──────────────────┘                                      │
└───────────────────────────────────────��─────────────────────┘
```

### Estado del store

```javascript
{
  investments: [],      // Array original de inversiones
  filtered: [],          // Array filtrado/ordenado
  favorites: [],        // IDs de favoritos
  filters: {
    search: '',         // Texto de búsqueda
    riskLevel: 'Todos', // 'Todos' | 'Bajo' | 'Medio' | 'Alto'
    sortBy: 'none'     // 'none' | 'amount' | 'change'
  },
  ui: {
    loading: true,      // Estado de carga
    error: null,        // Mensaje de error
    detailId: null      // ID del modal abierto
  }
}
```

---

## API Reference

### investment-service.js

```javascript
// Cargar inversiones desde JSON
loadInvestments(): Promise<Investment[]>

// Cargar favoritos desde localStorage
loadFavorites(): string[]

// Guardar favoritos en localStorage
saveFavorites(favoriteIds: string[]): void

// Agregar un favorito
addFavorite(id: string): string[]

// Quitar un favorito
removeFavorite(id: string): string[]
```

### investment-store.js

```javascript
// Obtener estado actual (copia)
getState(): State

// Actualizar una propiedad del estado
updateState(path: string, value: any): void

// Reemplazar estado completamente
setState(newState: Partial<State>): void

// Suscribirse a cambios de estado
subscribe(fn: (state: State) => void): () => void

// Aplicar filtros al array de inversiones
applyFilters(): Investment[]

// Toggle favorito por ID
toggleFavorite(id: string): string[]
```

### Investment Data Model

```typescript
interface Investment {
  id: string;                    // Identificador único
  name: string;                 // Nombre completo
  symbol: string;               // Símbolo/ticker
  category: string;             // Categoría (Acciones, Bonos, etc.)
  riskLevel: 'Bajo' | 'Medio' | 'Alto';
  investedAmount: number;       // Monto invertido
  currentValue: number;         // Valor actual
  dailyChangePercent: number;   // Cambio porcentual diario
  favorite: boolean;            // Estado de favorito
  description: string;          // Descripción extendida
}
```

---

## Decisiones técnicas

### Por qué NO usar frameworks

| Aspecto | Vanilla JS | React/Vue/etc |
|----------|------------|---------------|
| **Curva de aprendizaje** | Directa, el lenguaje es la documentación | Necesitas aprender el framework primero |
| **Conceptos fundamentales** | Entender browser APIs | Memorizar abstracciones |
| **Debugging** | Source maps claros | Más capas de abstracción |
| **Peso** | ~0KB runtime | 30-100KB runtime |
| **Portabilidad** | Funciona en cualquier lado | Depende del ecosistema |

> **Nota del autor**: Pasé 15 años enseñando a programar. El error más común es enseñar frameworks antes de entender JavaScript. Este proyecto prioriza el aprendizaje profundo.

### Seguridad: textContent vs innerHTML

```javascript
// ✅ CORRECTO - Seguro
element.textContent = userInput;

// ❌ INCORRECTO - Vulnerable a XSS
element.innerHTML = userInput;
```

**Regla del proyecto**: Todo dato dinámico usa `textContent`. El único `innerHTML` permitido es en templates literales con contenido hardcodeado (no usuario).

### Por qué localStorage para favoritos

1. **Simplicidad**: No requiere backend
2. **Persistencia**: Sobrevive recargas
3. **Tamaño suficiente**: localStorage soporta ~5MB
4. **API simple**: `getItem`/`setItem` sin async

**Limitación conocida**: No sincroniza entre dispositivos/tabs. Para producción, usar backend + API.

---

## Accesibilidad

### Checklist WCAG 2.2 implementado

| Criterio | Implementación |
|----------|----------------|
| **1.1.1** Contenido no textual | `alt` en imágenes, `aria-label` en iconos |
| **1.3.1** Información y relaciones | HTML semántico, labels asociados |
| **1.4.3** Contraste mínimo | Ratio 4.5:1 en texto, 3:1 en UI |
| **2.1.1** Teclado | Todos los interactivos accesibles por tab |
| **2.4.3** Orden del foco | Flujo lógico de navegación |
| **2.4.7** Foco visible | Outline visible en focus |
| **2.4.11** Foco visible (mejora AA) | Ring de 2px visible |
| **3.2.2** En entrada | No cambiar contexto automáticamente |
| **4.1.2** Nombre, rol, valor | ARIA donde necesario |

### Navegación por teclado

| Tecla | Acción |
|-------|--------|
| `Tab` | Mover entre elementos interactivos |
| `Enter` | Activar botón/enlace |
| `Escape` | Cerrar modal de detalle |
| `Space` | Activar botones |

### Skip link

Un enlace oculto al inicio permite saltar directamente al contenido principal:

```html
<a href="#main-content" class="sr-only focus:not-sr-only ...">
  Saltar al contenido principal
</a>
```

---

## Para docentes

### Cómo usar este proyecto en clase

#### Sesión 1: Arquitectura y estructura

1. Presentar el proyecto completo
2. Explicar la estructura de carpetas
3. Mostrar cómo fluyen los datos
4. Discutir las decisiones técnicas

#### Sesión 2: HTML semántico y accesibilidad

1. Validar el HTML con Lighthouse/WAVE
2. Revisar estructura semántica
3. Probar navegación por teclado
4. Discutir WCAG

#### Sesión 3: JavaScript modular

1. Explorar los módulos ES
2. Analizar el patrón observer
3. Discutir separación de concerns
4. Refactorizar algo juntos

#### Sesión 4: Estado y DOM

1. Implementar un filtro nuevo
2. Discutir render vs re-render
3. Hablar de performance (DocumentFragment)
4. Preguntas y ejercicios

#### Sesión 5: Tailwind y CSS

1. Revisar el sistema de diseño
2. Explorar los componentes
3. Implementar un estado hover
4. Responsive breakpoints

### Errores comunes a discutir

```
┌─────────────────────────────────────────────────────────────┐
│                    ERRORS TO DISCUSS                       │
├─────────────────────────────────────────────────────────────┤
│  ❌ Usar innerHTML con datos de usuario                    │
│  ❌ No limpiar event listeners                             │
│  ❌ Mutar estado directamente sin notificar                │
│  ❌ Olvidar labels en inputs                               │
│  ❌ innerHTML = '<div>' + variable + '</div>'              │
│  ❌ No handling de errores en fetch                       │
│  ❌ Queries de DOM en cada render                          │
│  ❌ Filtros que no combinan (búsqueda + riesgo)            │
└─────────────────────────────────────────────────────────────┘
```

### Criterios de evaluación sugeridos

| Criterio | Puntos |
|----------|--------|
| Estructura semántica correcta | 15 |
| Accesibilidad (navegación teclado, labels) | 15 |
| Separación de concerns (state/services/ui) | 20 |
| Manejo de estados (loading/error/empty) | 15 |
| Filtros funcionan sin recargar | 15 |
| Favoritos persisten en reload | 10 |
| Código limpio y documentado | 10 |

---

## Contribuir

### Workflow

1. Fork del repositorio
2. Crear branch feature: `git checkout -b feature/nueva-feature`
3. Commit cambios: `git commit -m 'Agregar nueva feature'`
4. Push: `git push origin feature/nueva-feature`
5. Pull Request

### Convenciones de commit

```
feat: nueva funcionalidad
fix: corrección de bug
docs: documentación
style: cambios de formato (CSS, estilos)
refactor: refactoring sin cambiar funcionalidad
test: agregar tests
chore: mantenimiento general
```

---

## Créditos

**Autor**: Desarrollador Frontend Senior con 20 años de experiencia y 15 años como profesor de programación.

**Institución**: Tecnicatura Universitaria en Programación - Programación III

**Licencia**: MIT

---
