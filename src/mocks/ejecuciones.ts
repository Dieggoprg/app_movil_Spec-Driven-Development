import type { ResultadoRun, Run } from '@/domain/types';

const MINUTO = 60 * 1000;

export function haceMinutos(minutos: number): string {
  return new Date(Date.now() - minutos * MINUTO).toISOString();
}

interface SemillaRun {
  minutosAtras: number;
  resultado: ResultadoRun;
  duracionSegundos: number;
  mensaje?: string;
}

/**
 * Genera el historial de una automatización, de más reciente a más antiguo.
 */
export function crearEjecuciones(automatizacionId: string, semillas: SemillaRun[]): Run[] {
  return semillas.map((semilla, indice) => ({
    id: `${automatizacionId}-run-${indice + 1}`,
    automatizacionId,
    fecha: haceMinutos(semilla.minutosAtras),
    resultado: semilla.resultado,
    duracionSegundos: semilla.duracionSegundos,
    mensaje: semilla.mensaje,
  }));
}

export const historialExitoso: SemillaRun[] = [
  { minutosAtras: 12, resultado: 'exito', duracionSegundos: 42 },
  { minutosAtras: 72, resultado: 'exito', duracionSegundos: 39 },
  { minutosAtras: 132, resultado: 'exito', duracionSegundos: 45 },
  { minutosAtras: 192, resultado: 'exito', duracionSegundos: 41 },
  { minutosAtras: 252, resultado: 'exito', duracionSegundos: 44 },
];
