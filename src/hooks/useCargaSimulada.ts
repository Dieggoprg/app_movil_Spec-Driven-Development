import { useCallback, useEffect, useState } from 'react';

import { useAutomatizaciones } from '@/store/AutomatizacionesContext';

const DEMORA_CARGA_MS = 800;
const DEMORA_REFRESCO_MS = 1000;

/**
 * Simula la latencia de una API: muestra un skeleton al montar y soporta pull-to-refresh.
 */
export function useCargaSimulada() {
  const { refrescar } = useAutomatizaciones();
  const [cargando, setCargando] = useState(true);
  const [refrescando, setRefrescando] = useState(false);

  useEffect(() => {
    const temporizador = setTimeout(() => setCargando(false), DEMORA_CARGA_MS);
    return () => clearTimeout(temporizador);
  }, []);

  const alRefrescar = useCallback(() => {
    setRefrescando(true);
    setTimeout(() => {
      refrescar();
      setRefrescando(false);
    }, DEMORA_REFRESCO_MS);
  }, [refrescar]);

  return { cargando, refrescando, alRefrescar };
}
