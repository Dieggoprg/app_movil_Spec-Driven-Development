# Monitor de Automatizaciones — Plan Técnico

**Base:** spec de producto v1.0 aprobada.
**Stack:** Expo SDK 51+ (managed), React Native, TypeScript (strict), **expo-router** (file-based routing), Context + `useReducer` como store en memoria.

---

## 1. Dependencias

| Paquete | Para qué |
|---|---|
| `expo`, `react-native`, `react` | base |
| `expo-router` | navegación por archivos (tabs + stack) |
| `react-native-safe-area-context`, `react-native-screens` | requeridos por expo-router |
| `@expo/vector-icons` | íconos de tabs, badges y estados |
| `expo-constants`, `expo-linking`, `expo-status-bar` | requeridos por expo-router / UI |
| `typescript`, `@types/react` | tipos |
| *(opcional)* `jest-expo`, `@testing-library/react-native` | tests de §6 |

Sin librería de UI externa: componentes propios con `StyleSheet`. Sin librería de formularios: validación manual en un hook (menos superficie para estudiantes).

Creación del proyecto:
```bash
npx create-expo-app@latest monitor-automatizaciones --template tabs
```
(la plantilla `tabs` ya viene con expo-router configurado)

---

## 2. Estructura de carpetas

```
monitor-automatizaciones/
├── app/                                  # rutas (expo-router)
│   ├── _layout.tsx                       # Stack raíz + AutomatizacionesProvider + SafeArea
│   ├── +not-found.tsx                    # ruta no encontrada
│   ├── (tabs)/
│   │   ├── _layout.tsx                   # Tabs: Inicio | Automatizaciones | Nueva
│   │   ├── index.tsx                     # P1 — Inicio / Dashboard
│   │   ├── automatizaciones.tsx          # P2 — Listado
│   │   └── nueva.tsx                     # P3 — Formulario de alta
│   └── automatizacion/
│       └── [id].tsx                      # P4 — Detalle (stack sobre los tabs)
│
├── src/
│   ├── components/
│   │   ├── ui/                           # genéricos, sin lógica de dominio
│   │   │   ├── Badge.tsx
│   │   │   ├── Card.tsx
│   │   │   ├── Chip.tsx
│   │   │   ├── Boton.tsx
│   │   │   ├── CampoTexto.tsx
│   │   │   ├── Selector.tsx
│   │   │   ├── EstadoVacio.tsx
│   │   │   └── Skeleton.tsx
│   │   └── dominio/                      # conocen el modelo
│   │       ├── TarjetaAutomatizacion.tsx
│   │       ├── TarjetaContador.tsx
│   │       ├── ItemEjecucion.tsx
│   │       ├── BadgeEstado.tsx
│   │       ├── BadgeResultado.tsx
│   │       └── FiltroEstados.tsx
│   │
│   ├── store/
│   │   ├── AutomatizacionesContext.tsx   # Provider + hook useAutomatizaciones()
│   │   ├── reducer.ts                    # acciones: agregar, alternarEstado, refrescar
│   │   └── selectors.ts                  # contadores, filtrado, últimas ejecuciones
│   │
│   ├── mocks/
│   │   ├── automatizaciones.ts           # 10 automatizaciones semilla
│   │   └── ejecuciones.ts                # runs por automatización
│   │
│   ├── domain/
│   │   ├── types.ts                      # Automatizacion, Run, Estado, Frecuencia...
│   │   ├── reglas.ts                     # estadoEfectivo(), nombreDuplicado()
│   │   └── validacion.ts                 # validarFormulario() puro
│   │
│   ├── hooks/
│   │   ├── useFormularioAlta.ts          # valores, errores, touched, submit
│   │   ├── useFiltroAutomatizaciones.ts  # búsqueda + filtro por estado
│   │   └── useCargaSimulada.ts           # delay artificial + pull-to-refresh
│   │
│   ├── theme/
│   │   ├── colores.ts
│   │   ├── espaciado.ts
│   │   └── tipografia.ts
│   │
│   └── utils/
│       ├── fecha.ts                      # tiempoRelativo(), formatearFecha()
│       └── texto.ts                      # normalizar() sin acentos/mayúsculas
│
├── assets/
├── app.json
├── tsconfig.json                         # paths: "@/*" -> "./src/*"
└── package.json
```

**Convenciones**
- `app/` sólo contiene rutas: cada archivo arma la pantalla componiendo cosas de `src/`. Nada de lógica de negocio ahí.
- Lógica pura (validación, reglas, selectors, utils) sin imports de React → testeable y fácil de revisar.
- Alias `@/` hacia `src/` en `tsconfig.json`.
- Nombres de dominio en español; APIs de React en inglés.

**Mapeo pantalla ↔ ruta**

| Pantalla | Ruta | Archivo |
|---|---|---|
| P1 Inicio | `/` | `app/(tabs)/index.tsx` |
| P2 Automatizaciones | `/automatizaciones` | `app/(tabs)/automatizaciones.tsx` |
| P3 Nueva | `/nueva` | `app/(tabs)/nueva.tsx` |
| P4 Detalle | `/automatizacion/[id]` | `app/automatizacion/[id].tsx` |

Filtro desde Inicio: `router.push('/automatizaciones?estado=error')`, leído con `useLocalSearchParams()`.

---

## 3. Tareas

Cada tarea es atómica (un PR chico), tiene criterio verificable y no depende de las siguientes.
Estimación en puntos: **S** = <1h, **M** = 1–2h, **L** = 2–4h.

### Fase 0 — Cimientos

| # | Tarea | Tamaño | Verificación |
|---|---|---|---|
| **T-01** | Crear proyecto Expo con plantilla `tabs` + TypeScript strict. Limpiar código de ejemplo. | S | `npx expo start` levanta y la app abre en Expo Go sin warnings. |
| **T-02** | Configurar alias `@/*` → `./src/*` en `tsconfig.json` y crear el árbol de carpetas vacío de §2. | S | Un import `@/domain/types` compila. |
| **T-03** | Definir `src/domain/types.ts` con todos los tipos del modelo de datos. | S | `tsc --noEmit` pasa; no hay `any`. |
| **T-04** | Crear `src/theme/` (colores por estado/resultado, espaciado, tipografía). | S | Los colores de `activa`/`pausada`/`error` y `exito`/`fallo`/`en_curso` están definidos y tipados. |
| **T-05** | Crear `src/mocks/` con 10 automatizaciones y sus ejecuciones, cubriendo los 3 estados y los 3 resultados. | M | Un script/log imprime el conteo por estado y hay ≥1 de cada. |

### Fase 1 — Estado y lógica pura

| # | Tarea | Tamaño | Verificación |
|---|---|---|---|
| **T-06** | `src/domain/reglas.ts`: `estadoEfectivo()` (pausada gana sobre error) y `nombreDuplicado()`. | S | Casos manuales/tests: pausada+fallo ⇒ `pausada`; activa+fallo ⇒ `error`. |
| **T-07** | `src/utils/fecha.ts` (`tiempoRelativo`, `formatearFecha`) y `src/utils/texto.ts` (`normalizar`). | S | `tiempoRelativo` devuelve "hace 12 min" / "hace 2 h" / "ayer"; `normalizar('Automatización')` ⇒ `automatizacion`. |
| **T-08** | `src/store/reducer.ts` con acciones `AGREGAR`, `ALTERNAR_ESTADO`, `REFRESCAR`. | M | Reducer puro; al agregar, el ítem queda primero en la lista. |
| **T-09** | `AutomatizacionesContext.tsx` + hook `useAutomatizaciones()`, montado en `app/_layout.tsx`. | M | Una pantalla temporal imprime `automatizaciones.length === 10`. |
| **T-10** | `src/store/selectors.ts`: `contadoresPorEstado`, `ultimasEjecuciones(n)`, `filtrar({texto, estado})`. | M | Los contadores suman el total; el filtro combina texto + estado. |
| **T-11** | `src/domain/validacion.ts`: `validarFormulario()` pura con todas las reglas de HU-11. | M | Devuelve errores por campo para: nombre corto, nombre duplicado, responsable vacío, descripción >200. |

### Fase 2 — Componentes reutilizables

| # | Tarea | Tamaño | Verificación |
|---|---|---|---|
| **T-12** | `ui/`: `Card`, `Badge`, `Chip`, `Boton` (variantes primario/secundario, estados disabled y loading). | M | Pantalla de prueba (temporal) muestra todas las variantes. |
| **T-13** | `ui/`: `CampoTexto` (label, error, multilínea, contador de caracteres) y `Selector` (opciones tipadas). | M | Muestran el error debajo del campo y marcan el borde en rojo. |
| **T-14** | `ui/`: `EstadoVacio` (ícono, título, descripción, acción opcional) y `Skeleton`. | S | Se renderizan con y sin acción. |
| **T-15** | `dominio/`: `BadgeEstado` y `BadgeResultado` con color **e ícono** (no sólo color, por HU-15). | S | Cada estado/resultado tiene ícono distinto. |
| **T-16** | `dominio/`: `TarjetaAutomatizacion` (nombre, categoría, estado, frecuencia, última ejecución, `onPress`). | M | Renderiza con y sin `ultimaEjecucion`. |
| **T-17** | `dominio/`: `TarjetaContador` e `ItemEjecucion`. | S | Coinciden con lo descripto en P1. |

### Fase 3 — P1 Inicio

| # | Tarea | Tamaño | Verificación |
|---|---|---|---|
| **T-18** | `app/(tabs)/_layout.tsx`: 3 tabs con íconos y títulos en español; `app/automatizacion/[id]` fuera de los tabs. | M | Las 3 tabs navegan; el detalle abre en stack con botón atrás. |
| **T-19** | Inicio: encabezado + 3 tarjetas de contador conectadas a `selectors`. **(HU-01)** | M | Los contadores coinciden con los mocks; "con error" se destaca si >0. |
| **T-20** | Inicio: sección "Últimas ejecuciones" (5 ítems, orden desc, tiempo relativo). **(HU-02)** | M | El primer ítem es el más reciente; tocar navega al detalle correcto. |
| **T-21** | `useCargaSimulada` + skeleton inicial (~800 ms) y pull-to-refresh (~1 s). **(HU-03)** | M | Se ve el skeleton al abrir y el spinner al deslizar. |
| **T-22** | Estado vacío de Inicio cuando no hay automatizaciones. | S | Vaciando el mock, se ve el mensaje y la acción "Crear automatización". |

### Fase 4 — P2 Listado

| # | Tarea | Tamaño | Verificación |
|---|---|---|---|
| **T-23** | Listado con `FlatList` de `TarjetaAutomatizacion` + `keyExtractor` y `contentContainerStyle`. **(HU-04)** | M | Scrollea fluido con 10 ítems; tocar abre el detalle. |
| **T-24** | `FiltroEstados` (chips) + `useFiltroAutomatizaciones`, con filtro inicial leído de la query param. **(HU-05)** | M | Tocar un contador en Inicio abre el listado ya filtrado. |
| **T-25** | Barra de búsqueda insensible a mayúsculas y acentos, combinada con el filtro. **(HU-06)** | M | "automatizacion" encuentra "Automatización de CRM". |
| **T-26** | Estados vacíos del listado: sin datos vs. sin resultados (con "Limpiar filtros"). | S | Ambos se disparan correctamente. |
| **T-27** | Botón flotante "+" que navega a `/nueva`. | S | Visible sobre la lista, no tapa el último ítem. |

### Fase 5 — P3 Formulario

| # | Tarea | Tamaño | Verificación |
|---|---|---|---|
| **T-28** | Maquetar el formulario con los 6 campos y `KeyboardAvoidingView` + `ScrollView`. | M | Con el teclado abierto ningún campo queda tapado (iOS y Android). |
| **T-29** | `useFormularioAlta`: valores, `touched`, errores (usando `validarFormulario`), `esValido`. | L | "Guardar" deshabilitado hasta que el form es válido; errores al perder foco. |
| **T-30** | Submit: dispatch `AGREGAR`, limpiar el form y navegar a `/automatizaciones`. **(HU-11)** | M | La automatización nueva aparece primera y dice "Sin ejecuciones aún". |
| **T-31** | Estado de envío: spinner ~1 s, campos deshabilitados, toast/`Alert` de confirmación. **(HU-13)** | S | No se puede tocar "Guardar" dos veces. |
| **T-32** | Confirmación al salir con datos cargados. **(HU-12)** | M | Cambiar de tab con el form sucio muestra el `Alert`; cancelar mantiene los datos. |

### Fase 6 — P4 Detalle

| # | Tarea | Tamaño | Verificación |
|---|---|---|---|
| **T-33** | Ruta `[id]`: leer `id`, buscar en el store, renderizar encabezado + metadatos. **(HU-08)** | M | Con un id inexistente muestra un estado vacío, no crashea. |
| **T-34** | Historial de ejecuciones (fecha, resultado, duración, mensaje). | M | Ordenado desc; se muestra "Sin ejecuciones aún" si está vacío. |
| **T-35** | Acción Pausar/Reactivar con `ALTERNAR_ESTADO`. **(HU-09)** | M | El cambio se refleja en detalle, listado y contadores de Inicio. |
| **T-36** | Banner de error cuando la última ejecución falló. **(HU-10)** | S | Aparece sólo si `ultimaEjecucion.resultado === 'fallo'`. |

### Fase 7 — Cierre

| # | Tarea | Tamaño | Verificación |
|---|---|---|---|
| **T-37** | Accesibilidad: `accessibilityLabel` y `accessibilityRole` en todo lo interactivo. **(HU-15)** | M | Recorrido con VoiceOver/TalkBack anuncia cada control. |
| **T-38** | Limpieza: borrar pantallas de prueba, `tsc --noEmit` y lint sin errores, cero warnings en consola. | S | Recorrido completo sin warnings. |
| **T-39** | README: instalación, ejecución, estructura y decisiones técnicas. | S | Alguien externo levanta la app siguiendo sólo el README. |
| **T-40** | Repaso del Definition of Done de la spec. | S | Checklist completo. |

### Opcionales (post-entrega)

| # | Tarea | Tamaño |
|---|---|---|
| **T-41** | Tests con `jest-expo` sobre `validacion.ts`, `reglas.ts` y `selectors.ts`. | M |
| **T-42** | Persistencia con `AsyncStorage`. | M |
| **T-43** | Modo oscuro con `useColorScheme`. | M |
| **T-44** | Botón "simular ejecución" en el detalle. | S |

---

## 4. Orden y paralelización (5 personas)

Ruta crítica: **T-01 → T-02 → T-03 → T-09** (nadie avanza sin store ni tipos).

Después de T-09, en paralelo:

| Persona | Tareas |
|---|---|
| A | T-05, T-06, T-07, T-10, T-11 (datos y lógica pura) |
| B | T-12, T-13, T-14 (UI genérica) |
| C | T-15, T-16, T-17 (componentes de dominio) → luego Fase 3 |
| D | Fase 4 (listado) |
| E | Fase 5 (formulario) |

Fase 6 arranca cuando estén T-16/T-17. Fase 7 al final, en conjunto.

---

## 5. Convenciones de trabajo

- Una tarea = una rama = un PR (`feat/T-23-listado-flatlist`).
- Ningún PR mezcla fases distintas.
- Todo PR incluye una captura o un GIF corto de la pantalla afectada.
- `tsc --noEmit` debe pasar antes de pedir review.
- Sin `any`, sin `console.log` en el código final.
