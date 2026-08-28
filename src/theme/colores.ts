import type { Estado, ResultadoRun } from '@/domain/types';

export const colores = {
  fondo: '#F4F6FA',
  superficie: '#FFFFFF',
  borde: '#E2E8F0',
  texto: '#0F172A',
  textoSecundario: '#64748B',
  textoInverso: '#FFFFFF',
  primario: '#2563EB',
  primarioSuave: '#DBEAFE',
  deshabilitado: '#CBD5E1',
  exito: '#15803D',
  exitoSuave: '#DCFCE7',
  advertencia: '#B45309',
  advertenciaSuave: '#FEF3C7',
  peligro: '#B91C1C',
  peligroSuave: '#FEE2E2',
  neutralSuave: '#E2E8F0',
} as const;

interface ParColor {
  fondo: string;
  texto: string;
}

export const colorPorEstado: Record<Estado, ParColor> = {
  activa: { fondo: colores.exitoSuave, texto: colores.exito },
  pausada: { fondo: colores.advertenciaSuave, texto: colores.advertencia },
  error: { fondo: colores.peligroSuave, texto: colores.peligro },
};

export const colorPorResultado: Record<ResultadoRun, ParColor> = {
  exito: { fondo: colores.exitoSuave, texto: colores.exito },
  fallo: { fondo: colores.peligroSuave, texto: colores.peligro },
  en_curso: { fondo: colores.primarioSuave, texto: colores.primario },
};
