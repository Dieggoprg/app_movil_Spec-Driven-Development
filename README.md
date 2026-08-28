# Monitor de Automatizaciones

App móvil en React Native + Expo para monitorear el estado de un conjunto de automatizaciones.
Trabaja **100% con datos mock en memoria**: no hay backend, ni base de datos, ni ejecución real de nada.

## Requisitos

- Node.js 22 (React Native 0.86 pide `^20.19.4 || ^22.13.0 || ^24.3.0 || >= 25`)
- La app [Expo Go](https://expo.dev/go) en un teléfono, o un emulador Android / simulador iOS

## Instalación y ejecución

```bash
npm install
npm start
```

Después escaneá el QR con Expo Go, o presioná `a` para Android y `i` para iOS.

## Scripts

| Comando | Qué hace |
|---|---|
| `npm start` | Levanta el servidor de desarrollo de Expo |
| `npm run android` / `npm run ios` | Abre la app en el emulador/simulador |
| `npm run lint` | Corre ESLint (`eslint-config-expo`) |
| `npm run typecheck` | Corre `tsc --noEmit` |

## Pantallas

| Pantalla | Ruta | Qué muestra |
|---|---|---|
| Inicio | `/` | Contadores por estado y las 5 últimas ejecuciones |
| Listado | `/automatizaciones` | Todas las automatizaciones, con búsqueda y filtro por estado |
| Nueva | `/nueva` | Formulario de alta con validación |
| Detalle | `/automatizacion/[id]` | Metadatos, acción de pausar/reactivar e historial |

## Estructura

```
app/                      rutas de expo-router (sólo composición, sin lógica de negocio)
├── _layout.tsx           stack raíz + providers
├── (tabs)/               Inicio, Listado y Nueva
└── automatizacion/[id]   Detalle, apilado sobre los tabs

src/
├── components/ui/        componentes genéricos (Card, Badge, Chip, Boton, CampoTexto…)
├── components/dominio/   componentes que conocen el modelo (TarjetaAutomatizacion, BadgeEstado…)
├── domain/               tipos, reglas de negocio y validación (funciones puras)
├── hooks/                formulario de alta, filtrado y carga simulada
├── mocks/                datos semilla
├── store/                Context + useReducer y selectors
├── theme/                colores, espaciado y tipografía
└── utils/                helpers de fecha y texto
```

El alias `@/` apunta a `src/`.

## Decisiones técnicas

- **expo-router** para navegación por archivos: tab navigator con 3 pestañas y el detalle en un stack por encima.
- **Context + `useReducer`** en lugar de una librería de estado: el set de datos es chico y así queda a la vista cómo fluye el estado.
- **Sin librería de formularios**: la validación vive en `src/domain/validacion.ts` como función pura, y el hook `useFormularioAlta` maneja valores, campos tocados y envío.
- **Lógica pura separada de React** (`domain/`, `store/selectors.ts`, `utils/`) para poder testearla sin renderizar.
- **Latencia simulada** (`useCargaSimulada`) para que se vean los estados de carga y el pull-to-refresh como en una app con API real.

## Limitaciones conocidas

- Los datos viven en memoria: todo lo que crees o pauses se pierde al cerrar la app.
- No se pueden editar ni eliminar automatizaciones.
- Sólo español, sólo modo claro, sólo orientación vertical.
