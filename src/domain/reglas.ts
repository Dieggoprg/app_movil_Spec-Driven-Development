import type { Automatizacion, Estado, Run } from './types';

/**
 * Última ejecución del historial (el más reciente por fecha).
 */
export function ultimaEjecucion(automatizacion: Automatizacion): Run | undefined {
  return [...automatizacion.ejecuciones].sort(
    (a, b) => Date.parse(b.fecha) - Date.parse(a.fecha)
  )[0];
}

/**
 * Estado que se muestra al usuario: si la última ejecución falló la automatización
 * pasa a `error`, salvo que esté pausada (pausada gana).
 */
export function estadoEfectivo(automatizacion: Automatizacion): Estado {
  if (automatizacion.estado === 'pausada') {
    return 'pausada';
  }
  return ultimaEjecucion(automatizacion)?.resultado === 'fallo' ? 'error' : 'activa';
}

export function nombreDuplicado(
  nombre: string,
  automatizaciones: readonly Automatizacion[]
): boolean {
  const buscado = nombre.trim().toLocaleLowerCase();
  return automatizaciones.some((a) => a.nombre.trim().toLocaleLowerCase() === buscado);
}
