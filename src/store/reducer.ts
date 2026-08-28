import type { Automatizacion, DatosFormularioAlta } from '@/domain/types';

export interface EstadoStore {
  automatizaciones: Automatizacion[];
  actualizadoEn: string;
}

export type AccionStore =
  | { tipo: 'AGREGAR'; datos: DatosFormularioAlta; id: string; creadaEn: string }
  | { tipo: 'ALTERNAR_ESTADO'; id: string }
  | { tipo: 'REFRESCAR'; actualizadoEn: string };

export function crearEstadoInicial(automatizaciones: Automatizacion[]): EstadoStore {
  return { automatizaciones, actualizadoEn: new Date().toISOString() };
}

export function reducer(estado: EstadoStore, accion: AccionStore): EstadoStore {
  switch (accion.tipo) {
    case 'AGREGAR': {
      const { datos, id, creadaEn } = accion;
      if (datos.categoria === null || datos.frecuencia === null) {
        return estado;
      }
      const nueva: Automatizacion = {
        id,
        nombre: datos.nombre.trim(),
        descripcion: datos.descripcion.trim(),
        categoria: datos.categoria,
        frecuencia: datos.frecuencia,
        responsable: datos.responsable.trim(),
        estado: datos.activa ? 'activa' : 'pausada',
        creadaEn,
        ejecuciones: [],
      };
      return { ...estado, automatizaciones: [nueva, ...estado.automatizaciones] };
    }

    case 'ALTERNAR_ESTADO': {
      return {
        ...estado,
        automatizaciones: estado.automatizaciones.map((automatizacion) =>
          automatizacion.id === accion.id
            ? {
                ...automatizacion,
                estado: automatizacion.estado === 'pausada' ? 'activa' : 'pausada',
              }
            : automatizacion
        ),
      };
    }

    case 'REFRESCAR':
      return { ...estado, actualizadoEn: accion.actualizadoEn };
  }
}
