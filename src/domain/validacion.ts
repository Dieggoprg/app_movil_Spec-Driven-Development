import { nombreDuplicado } from './reglas';
import type { Automatizacion, DatosFormularioAlta, ErroresFormularioAlta } from './types';

export const LIMITES = {
  nombreMin: 3,
  nombreMax: 50,
  descripcionMax: 200,
  responsableMin: 3,
  responsableMax: 40,
} as const;

export const FORMULARIO_VACIO: DatosFormularioAlta = {
  nombre: '',
  descripcion: '',
  categoria: null,
  frecuencia: null,
  responsable: '',
  activa: true,
};

export function validarFormulario(
  datos: DatosFormularioAlta,
  automatizaciones: readonly Automatizacion[]
): ErroresFormularioAlta {
  const errores: ErroresFormularioAlta = {};

  const nombre = datos.nombre.trim();
  if (nombre.length === 0) {
    errores.nombre = 'El nombre es obligatorio.';
  } else if (nombre.length < LIMITES.nombreMin) {
    errores.nombre = `El nombre necesita al menos ${LIMITES.nombreMin} caracteres.`;
  } else if (nombre.length > LIMITES.nombreMax) {
    errores.nombre = `El nombre no puede superar los ${LIMITES.nombreMax} caracteres.`;
  } else if (nombreDuplicado(nombre, automatizaciones)) {
    errores.nombre = 'Ya existe una automatización con ese nombre.';
  }

  if (datos.descripcion.trim().length > LIMITES.descripcionMax) {
    errores.descripcion = `La descripción no puede superar los ${LIMITES.descripcionMax} caracteres.`;
  }

  if (datos.categoria === null) {
    errores.categoria = 'Elegí una categoría.';
  }

  if (datos.frecuencia === null) {
    errores.frecuencia = 'Elegí una frecuencia.';
  }

  const responsable = datos.responsable.trim();
  if (responsable.length === 0) {
    errores.responsable = 'El responsable es obligatorio.';
  } else if (responsable.length < LIMITES.responsableMin) {
    errores.responsable = `El responsable necesita al menos ${LIMITES.responsableMin} caracteres.`;
  } else if (responsable.length > LIMITES.responsableMax) {
    errores.responsable = `El responsable no puede superar los ${LIMITES.responsableMax} caracteres.`;
  }

  return errores;
}

export function formularioTieneDatos(datos: DatosFormularioAlta): boolean {
  return (
    datos.nombre.trim().length > 0 ||
    datos.descripcion.trim().length > 0 ||
    datos.categoria !== null ||
    datos.frecuencia !== null ||
    datos.responsable.trim().length > 0
  );
}
