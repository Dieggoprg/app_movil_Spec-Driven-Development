import { createContext, useCallback, useContext, useMemo, useReducer, type ReactNode } from 'react';

import type { Automatizacion, DatosFormularioAlta } from '@/domain/types';
import { automatizacionesMock } from '@/mocks/automatizaciones';

import { crearEstadoInicial, reducer } from './reducer';

interface ValorContexto {
  automatizaciones: Automatizacion[];
  actualizadoEn: string;
  agregar: (datos: DatosFormularioAlta) => string;
  alternarEstado: (id: string) => void;
  refrescar: () => void;
}

const AutomatizacionesContext = createContext<ValorContexto | null>(null);

export function AutomatizacionesProvider({ children }: { children: ReactNode }) {
  const [estado, dispatch] = useReducer(reducer, automatizacionesMock, crearEstadoInicial);

  const agregar = useCallback((datos: DatosFormularioAlta) => {
    const id = `aut-${Date.now()}`;
    dispatch({ tipo: 'AGREGAR', datos, id, creadaEn: new Date().toISOString() });
    return id;
  }, []);

  const alternarEstado = useCallback((id: string) => {
    dispatch({ tipo: 'ALTERNAR_ESTADO', id });
  }, []);

  const refrescar = useCallback(() => {
    dispatch({ tipo: 'REFRESCAR', actualizadoEn: new Date().toISOString() });
  }, []);

  const valor = useMemo<ValorContexto>(
    () => ({
      automatizaciones: estado.automatizaciones,
      actualizadoEn: estado.actualizadoEn,
      agregar,
      alternarEstado,
      refrescar,
    }),
    [estado.automatizaciones, estado.actualizadoEn, agregar, alternarEstado, refrescar]
  );

  return (
    <AutomatizacionesContext.Provider value={valor}>{children}</AutomatizacionesContext.Provider>
  );
}

export function useAutomatizaciones(): ValorContexto {
  const contexto = useContext(AutomatizacionesContext);
  if (contexto === null) {
    throw new Error('useAutomatizaciones debe usarse dentro de <AutomatizacionesProvider>');
  }
  return contexto;
}
