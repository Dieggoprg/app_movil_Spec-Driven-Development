import { useMemo, useState } from 'react';

import type { FiltroEstado } from '@/domain/types';
import { useAutomatizaciones } from '@/store/AutomatizacionesContext';
import { filtrar } from '@/store/selectors';

export function useFiltroAutomatizaciones(estadoInicial: FiltroEstado = 'todas') {
  const { automatizaciones } = useAutomatizaciones();
  const [texto, setTexto] = useState('');
  const [estado, setEstado] = useState<FiltroEstado>(estadoInicial);

  const resultados = useMemo(
    () => filtrar(automatizaciones, { texto, estado }),
    [automatizaciones, texto, estado]
  );

  const hayFiltrosActivos = texto.trim().length > 0 || estado !== 'todas';

  function limpiarFiltros() {
    setTexto('');
    setEstado('todas');
  }

  return {
    texto,
    setTexto,
    estado,
    setEstado,
    resultados,
    hayFiltrosActivos,
    limpiarFiltros,
    total: automatizaciones.length,
  };
}
