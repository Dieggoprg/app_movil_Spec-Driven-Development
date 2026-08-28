import { estadoEfectivo, ultimaEjecucion } from '@/domain/reglas';
import type {
  Automatizacion,
  ContadoresPorEstado,
  EjecucionConAutomatizacion,
  FiltroEstado,
} from '@/domain/types';
import { normalizar } from '@/utils/texto';

export function contadoresPorEstado(
  automatizaciones: readonly Automatizacion[]
): ContadoresPorEstado {
  return automatizaciones.reduce<ContadoresPorEstado>(
    (acumulado, automatizacion) => {
      switch (estadoEfectivo(automatizacion)) {
        case 'activa':
          return { ...acumulado, activas: acumulado.activas + 1 };
        case 'pausada':
          return { ...acumulado, pausadas: acumulado.pausadas + 1 };
        case 'error':
          return { ...acumulado, conError: acumulado.conError + 1 };
      }
    },
    { activas: 0, pausadas: 0, conError: 0 }
  );
}

export function ultimasEjecuciones(
  automatizaciones: readonly Automatizacion[],
  cantidad: number
): EjecucionConAutomatizacion[] {
  return automatizaciones
    .flatMap((automatizacion) =>
      automatizacion.ejecuciones.map((run) => ({ run, automatizacion }))
    )
    .sort((a, b) => Date.parse(b.run.fecha) - Date.parse(a.run.fecha))
    .slice(0, cantidad);
}

export interface CriteriosFiltro {
  texto: string;
  estado: FiltroEstado;
}

export function filtrar(
  automatizaciones: readonly Automatizacion[],
  { texto, estado }: CriteriosFiltro
): Automatizacion[] {
  const buscado = normalizar(texto);

  return automatizaciones.filter((automatizacion) => {
    const coincideEstado = estado === 'todas' || estadoEfectivo(automatizacion) === estado;
    if (!coincideEstado) {
      return false;
    }
    if (buscado.length === 0) {
      return true;
    }
    return (
      normalizar(automatizacion.nombre).includes(buscado) ||
      normalizar(automatizacion.responsable).includes(buscado)
    );
  });
}

export function buscarPorId(
  automatizaciones: readonly Automatizacion[],
  id: string
): Automatizacion | undefined {
  return automatizaciones.find((automatizacion) => automatizacion.id === id);
}

export { estadoEfectivo, ultimaEjecucion };
