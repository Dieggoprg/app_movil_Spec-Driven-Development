# Monitor de Automatizaciones — Especificación de Producto

**Versión:** 1.0 (borrador para revisión)
**Stack objetivo:** React Native + Expo (managed workflow), TypeScript, Expo Router
**Datos:** 100% mock en memoria (sin backend real, sin persistencia remota)

---

## 1. Visión del producto

**Problema.** Los equipos ejecutan automatizaciones (scripts, jobs, integraciones, flujos de n8n/Zapier/CI) y no tienen una forma rápida de saber, desde el celular, cuáles están corriendo, cuáles fallaron y qué pasó en la última ejecución.

**Producto.** Una app móvil de solo lectura + alta manual que muestra el estado de un conjunto de automatizaciones, su historial de ejecuciones y permite registrar una automatización nueva.

**Usuario objetivo.** Persona técnica o semi-técnica (dev, analista de operaciones, estudiante) responsable de vigilar automatizaciones.

**Métrica de éxito (didáctica).** El usuario puede responder en menos de 10 segundos: "¿hay algo fallando ahora mismo?".

---

## 2. Glosario

| Término | Definición |
|---|---|
| **Automatización** | Proceso configurado que se ejecuta según una frecuencia. Entidad principal. |
| **Ejecución (Run)** | Instancia de una automatización que corrió en un momento dado. Tiene resultado y duración. |
| **Estado** | Situación actual de la automatización: `activa`, `pausada`, `con error`. |
| **Resultado de ejecución** | `éxito`, `fallo`, `en curso`. |
| **Frecuencia** | Cada cuánto corre: `cada hora`, `diaria`, `semanal`, `manual`. |

---

## 3. Modelo de datos (mock)

```ts
type Estado = 'activa' | 'pausada' | 'error';
type Frecuencia = 'horaria' | 'diaria' | 'semanal' | 'manual';
type ResultadoRun = 'exito' | 'fallo' | 'en_curso';

interface Automatizacion {
  id: string;
  nombre: string;              // "Sincronizar CRM"
  descripcion: string;
  categoria: 'ventas' | 'marketing' | 'soporte' | 'datos' | 'infraestructura';
  estado: Estado;
  frecuencia: Frecuencia;
  responsable: string;         // nombre libre
  creadaEn: string;            // ISO date
  ultimaEjecucion?: Run;
}

interface Run {
  id: string;
  automatizacionId: string;
  fecha: string;               // ISO date-time
  resultado: ResultadoRun;
  duracionSegundos: number;
  mensaje?: string;            // detalle de error o resumen
}
```

**Semilla mock sugerida:** 8–12 automatizaciones, con 5–10 ejecuciones cada una, distribuidas para que existan los tres estados y los tres resultados. Se recomienda un archivo `src/mocks/automatizaciones.ts` y un store en memoria (Context + `useReducer`, o Zustand) para que el alta se refleje en la lista durante la sesión.

---

## 4. Historias de usuario

Formato: `Como <rol> quiero <acción> para <beneficio>`. Prioridad: **P0** = imprescindible para la entrega, **P1** = deseable, **P2** = opcional.

### Épica A — Ver el panorama general

**HU-01 (P0) — Ver el resumen de estado**
Como responsable de automatizaciones quiero ver un resumen con la cantidad de automatizaciones activas, pausadas y con error para saber de un vistazo si hay algo mal.
*Criterios de aceptación:*
- Dado que abro la app, veo tres contadores (activas / pausadas / con error) calculados desde los datos mock.
- Los contadores reflejan cualquier alta hecha en la sesión actual.
- El contador de "con error" se destaca visualmente cuando es mayor a cero.

**HU-02 (P0) — Ver las últimas ejecuciones**
Como usuario quiero ver en el inicio las 5 ejecuciones más recientes con su resultado y hora para enterarme de lo que acaba de pasar.
*Criterios de aceptación:*
- La lista está ordenada de más reciente a más antigua.
- Cada ítem muestra nombre de la automatización, resultado (con color/ícono) y tiempo relativo ("hace 12 min").
- Al tocar un ítem navego al detalle de esa automatización.

**HU-03 (P1) — Refrescar datos**
Como usuario quiero deslizar hacia abajo para refrescar y ver datos actualizados.
*Criterios de aceptación:* el gesto pull-to-refresh muestra un spinner por ~1s y vuelve a leer del store mock (simula latencia).

### Épica B — Explorar el listado

**HU-04 (P0) — Listar todas las automatizaciones**
Como usuario quiero ver la lista completa de automatizaciones con su estado y frecuencia para poder recorrerlas.
*Criterios de aceptación:*
- Cada tarjeta muestra: nombre, categoría, estado (badge de color), frecuencia y resultado de la última ejecución.
- La lista es desplazable y usa `FlatList`.
- Si no hay resultados, se muestra un estado vacío con texto explicativo y acción "Crear automatización".

**HU-05 (P0) — Filtrar por estado**
Como usuario quiero filtrar la lista por estado (todas / activas / pausadas / con error) para enfocarme en lo que importa.
*Criterios de aceptación:* chips de filtro seleccionables; el filtro se aplica de inmediato; el filtro activo queda visualmente marcado.

**HU-06 (P1) — Buscar por nombre**
Como usuario quiero buscar por texto para encontrar rápido una automatización específica.
*Criterios de aceptación:* la búsqueda es insensible a mayúsculas y acentos y se combina con el filtro por estado.

**HU-07 (P2) — Ordenar la lista**
Como usuario quiero ordenar por nombre o por fecha de última ejecución.

### Épica C — Detalle

**HU-08 (P0) — Ver el detalle de una automatización**
Como usuario quiero abrir una automatización y ver todos sus datos y su historial de ejecuciones para entender su comportamiento.
*Criterios de aceptación:*
- Muestra: nombre, descripción, categoría, estado, frecuencia, responsable, fecha de creación.
- Muestra el historial de ejecuciones (fecha, resultado, duración, mensaje si falló).
- Existe un botón de volver.

**HU-09 (P1) — Pausar o reactivar**
Como usuario quiero pausar o reactivar una automatización desde el detalle para simular el control operativo.
*Criterios de aceptación:* el cambio se refleja en el detalle, en la lista y en los contadores del inicio, sólo durante la sesión.

**HU-10 (P2) — Ver el error de la última ejecución destacado**
Como usuario quiero que, si la última ejecución falló, el mensaje de error aparezca resaltado arriba del historial.

### Épica D — Alta de automatización (formulario)

**HU-11 (P0) — Crear una automatización nueva**
Como usuario quiero completar un formulario para registrar una automatización nueva y verla en la lista.
*Campos:*

| Campo | Tipo | Obligatorio | Validación |
|---|---|---|---|
| Nombre | texto | Sí | 3–50 caracteres, no duplicado |
| Descripción | texto multilínea | No | máx. 200 caracteres |
| Categoría | selector | Sí | una de las 5 categorías |
| Frecuencia | selector | Sí | una de las 4 frecuencias |
| Responsable | texto | Sí | 3–40 caracteres |
| Estado inicial | switch activa/pausada | Sí | por defecto: activa |

*Criterios de aceptación:*
- El botón "Guardar" está deshabilitado mientras el formulario es inválido.
- Los errores se muestran bajo cada campo, al perder foco y al intentar guardar.
- Al guardar exitosamente: mensaje de confirmación, se limpia el formulario y se navega a la lista con la nueva automatización visible arriba.
- La automatización nueva no tiene ejecuciones y muestra "Sin ejecuciones aún".

**HU-12 (P1) — Cancelar el alta sin perder datos por accidente**
Como usuario quiero que, si salgo del formulario con datos cargados, se me pida confirmación.

**HU-13 (P2) — Estado de envío**
Como usuario quiero ver un indicador de carga de ~1s al guardar para que la app simule una llamada real.

### Épica E — Transversal

**HU-14 (P1) — Navegación por pestañas**
Como usuario quiero moverme entre las secciones principales mediante una barra de pestañas inferior.

**HU-15 (P2) — Accesibilidad básica**
Como usuario con lector de pantalla quiero que los elementos interactivos tengan etiquetas accesibles y que el estado no se comunique sólo por color (también por ícono/texto).

---

## 5. Pantallas

La app tiene **4 pantallas**. Navegación: Tab Navigator inferior con 3 pestañas (Inicio, Automatizaciones, Nueva) + 1 pantalla apilada de Detalle que se abre desde Inicio o Automatizaciones.

```
Tabs
├── Inicio (P1)
├── Automatizaciones (P2) ──► Detalle (P4)  [stack]
└── Nueva (P3)
```

### P1 — Inicio / Dashboard
**Objetivo:** responder "¿está todo bien?" en un vistazo.
**Contenido:**
- Encabezado con título y fecha/hora de la última actualización.
- Tres tarjetas de contador: Activas, Pausadas, Con error.
- Sección "Últimas ejecuciones": lista de 5 ítems (nombre, resultado con color/ícono, tiempo relativo).
- Pull-to-refresh.
**Interacciones:** tocar un contador filtra y navega a P2; tocar una ejecución navega a P4.
**Estados:** cargando (skeleton ~800 ms), vacío ("Todavía no hay automatizaciones"), normal.
**Historias:** HU-01, HU-02, HU-03.

### P2 — Automatizaciones (listado)
**Objetivo:** explorar y filtrar el inventario completo.
**Contenido:**
- Barra de búsqueda.
- Chips de filtro: Todas / Activas / Pausadas / Con error.
- `FlatList` de tarjetas: nombre, categoría, badge de estado, frecuencia, resultado de la última ejecución.
- Botón flotante "+" que lleva a P3.
**Estados:** cargando, vacío por falta de datos, vacío por filtros ("Sin resultados para tu búsqueda", con acción "Limpiar filtros").
**Historias:** HU-04, HU-05, HU-06, HU-07.

### P3 — Nueva automatización (formulario de alta)
**Objetivo:** registrar una automatización.
**Contenido:** los 6 campos de HU-11, con `KeyboardAvoidingView`, mensajes de error por campo y botones "Guardar" / "Cancelar".
**Estados:** inicial, con errores de validación, enviando (botón con spinner, campos deshabilitados), éxito (toast + navegación a P2).
**Historias:** HU-11, HU-12, HU-13.

### P4 — Detalle de automatización
**Objetivo:** profundizar en una automatización.
**Contenido:**
- Encabezado: nombre, badge de estado, categoría.
- Bloque de metadatos: descripción, frecuencia, responsable, creada el, última ejecución.
- Acción "Pausar" / "Reactivar".
- Historial de ejecuciones: lista con fecha, resultado, duración y mensaje.
**Estados:** normal, sin ejecuciones ("Sin ejecuciones aún"), última ejecución fallida (banner de error).
**Historias:** HU-08, HU-09, HU-10.

---

## 6. Reglas de negocio

1. Una automatización con última ejecución `fallo` se muestra con estado `error`, salvo que esté `pausada` (pausada gana).
2. El nombre es único (comparación sin distinguir mayúsculas ni espacios extremos).
3. Las automatizaciones creadas en la app no generan ejecuciones automáticamente.
4. Todos los cambios viven en memoria: se pierden al cerrar la app (salvo que se agregue persistencia local, ver §8 opcionales).

---

## 7. Fuera de alcance (no se construye)

**Backend e infraestructura**
- No hay API real, base de datos, ni servidor propio.
- No hay ejecución real de automatizaciones: la app **no dispara, no agenda ni conecta** con n8n, Zapier, CI, cron ni ningún sistema externo.
- No hay webhooks, polling ni tiempo real (WebSockets/SSE).
- No hay sincronización entre dispositivos ni multiusuario.

**Cuentas y seguridad**
- No hay registro, login, recuperación de contraseña, SSO ni biometría.
- No hay roles, permisos ni auditoría.

**Funcionalidad**
- No se editan ni se eliminan automatizaciones (sólo alta y pausar/reactivar).
- No hay notificaciones push ni alertas por email/Slack.
- No hay gráficos ni analítica de tendencias.
- No hay exportación (CSV/PDF) ni compartir.
- No hay adjuntos, logs crudos descargables ni reintentos de ejecución.
- No hay paginación infinita ni carga por lotes (el set mock es chico).

**Producto y plataforma**
- No hay internacionalización: la app es sólo en español.
- No hay modo oscuro (opcional, ver §8).
- No hay soporte para tablet, web ni orientación horizontal: sólo teléfono en vertical.
- No hay soporte offline explícito ni caché (los datos ya son locales).
- No hay onboarding, tour ni sistema de ayuda.
- No hay telemetría, crash reporting ni A/B testing.
- No se publica en App Store ni Google Play: la entrega es vía Expo Go.

---

## 8. Extras opcionales (si sobra tiempo)

- Persistencia con `AsyncStorage` para que las altas sobrevivan al cierre.
- Modo oscuro con `useColorScheme`.
- Simulación de "nueva ejecución" con un botón de prueba en el detalle.
- Tests con Jest + React Native Testing Library sobre la validación del formulario y el filtrado.

---

## 9. Criterios de entrega (Definition of Done)

- [ ] Las 4 pantallas navegables en Expo Go (iOS y Android).
- [ ] Todas las historias P0 implementadas y verificables manualmente.
- [ ] Datos mock cargados y coherentes (existen los 3 estados y los 3 resultados).
- [ ] El formulario valida y el alta se ve reflejada en Inicio y en el listado.
- [ ] Estados de carga, vacío y error contemplados en cada pantalla que corresponda.
- [ ] Sin errores ni warnings en consola al recorrer el flujo completo.
- [ ] README con instrucciones de instalación y ejecución.
