import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

interface ValorBorrador {
  /** Indica que el formulario de alta tiene datos sin guardar. */
  sucio: boolean;
  setSucio: (sucio: boolean) => void;
}

const BorradorContext = createContext<ValorBorrador | null>(null);

export function BorradorProvider({ children }: { children: ReactNode }) {
  const [sucio, setSucio] = useState(false);
  const valor = useMemo<ValorBorrador>(() => ({ sucio, setSucio }), [sucio]);

  return <BorradorContext.Provider value={valor}>{children}</BorradorContext.Provider>;
}

export function useBorrador(): ValorBorrador {
  const contexto = useContext(BorradorContext);
  if (contexto === null) {
    throw new Error('useBorrador debe usarse dentro de <BorradorProvider>');
  }
  return contexto;
}
