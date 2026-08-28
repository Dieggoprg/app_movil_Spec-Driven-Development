export type Estado = 'activa' | 'pausada' | 'error';

export type Frecuencia = 'horaria' | 'diaria' | 'semanal' | 'manual';

export type ResultadoRun = 'exito' | 'fallo' | 'en_curso';

export type Categoria = 'ventas' | 'marketing' | 'soporte' | 'datos' | 'infraestructura';

export interface Run {
  id: string;
  automatizacionId: string;
  fecha: string;
  resultado: ResultadoRun;
  duracionSegundos: number;
  mensaje?: string;
}

export interface Automatizacion {
  id: string;
  nombre: string;
  descripcion: string;
  categoria: Categoria;
  estado: Estado;
  frecuencia: Frecuencia;
  responsable: string;
  creadaEn: string;
  ejecuciones: Run[];
}

export interface EjecucionConAutomatizacion {
  run: Run;
  automatizacion: Automatizacion;
}

export interface ContadoresPorEstado {
  activas: number;
  pausadas: number;
  conError: number;
}

export type FiltroEstado = 'todas' | Estado;

export interface DatosFormularioAlta {
  nombre: string;
  descripcion: string;
  categoria: Categoria | null;
  frecuencia: Frecuencia | null;
  responsable: string;
  activa: boolean;
}

export type ErroresFormularioAlta = Partial<Record<keyof DatosFormularioAlta, string>>;

export const CATEGORIAS: readonly Categoria[] = [
  'ventas',
  'marketing',
  'soporte',
  'datos',
  'infraestructura',
];

export const FRECUENCIAS: readonly Frecuencia[] = ['horaria', 'diaria', 'semanal', 'manual'];

export const ETIQUETAS_ESTADO: Record<Estado, string> = {
  activa: 'Activa',
  pausada: 'Pausada',
  error: 'Con error',
};

export const ETIQUETAS_RESULTADO: Record<ResultadoRun, string> = {
  exito: 'Éxito',
  fallo: 'Fallo',
  en_curso: 'En curso',
};

export const ETIQUETAS_FRECUENCIA: Record<Frecuencia, string> = {
  horaria: 'Cada hora',
  diaria: 'Diaria',
  semanal: 'Semanal',
  manual: 'Manual',
};

export const ETIQUETAS_CATEGORIA: Record<Categoria, string> = {
  ventas: 'Ventas',
  marketing: 'Marketing',
  soporte: 'Soporte',
  datos: 'Datos',
  infraestructura: 'Infraestructura',
};
