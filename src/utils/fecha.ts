const MINUTO = 60 * 1000;
const HORA = 60 * MINUTO;
const DIA = 24 * HORA;

export function tiempoRelativo(fechaIso: string, ahora: number = Date.now()): string {
  const diferencia = ahora - Date.parse(fechaIso);

  if (diferencia < MINUTO) {
    return 'recién';
  }
  if (diferencia < HORA) {
    return `hace ${Math.floor(diferencia / MINUTO)} min`;
  }
  if (diferencia < DIA) {
    const horas = Math.floor(diferencia / HORA);
    return `hace ${horas} h`;
  }
  const dias = Math.floor(diferencia / DIA);
  if (dias === 1) {
    return 'ayer';
  }
  if (dias < 30) {
    return `hace ${dias} días`;
  }
  const meses = Math.floor(dias / 30);
  return meses === 1 ? 'hace 1 mes' : `hace ${meses} meses`;
}

export function formatearFecha(fechaIso: string): string {
  return new Date(fechaIso).toLocaleDateString('es-AR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  });
}

export function formatearFechaHora(fechaIso: string): string {
  const fecha = new Date(fechaIso);
  const hora = fecha.toLocaleTimeString('es-AR', { hour: '2-digit', minute: '2-digit' });
  return `${formatearFecha(fechaIso)} · ${hora}`;
}

export function formatearDuracion(segundos: number): string {
  if (segundos < 60) {
    return `${segundos} s`;
  }
  const minutos = Math.floor(segundos / 60);
  const resto = segundos % 60;
  return resto === 0 ? `${minutos} min` : `${minutos} min ${resto} s`;
}
