import { useCallback, useMemo, useState } from 'react';

import type { DatosFormularioAlta, ErroresFormularioAlta } from '@/domain/types';
import { FORMULARIO_VACIO, formularioTieneDatos, validarFormulario } from '@/domain/validacion';
import { useAutomatizaciones } from '@/store/AutomatizacionesContext';

const DEMORA_ENVIO_MS = 1000;

type CamposTocados = Partial<Record<keyof DatosFormularioAlta, boolean>>;

export function useFormularioAlta() {
  const { automatizaciones, agregar } = useAutomatizaciones();
  const [datos, setDatos] = useState<DatosFormularioAlta>(FORMULARIO_VACIO);
  const [tocados, setTocados] = useState<CamposTocados>({});
  const [enviando, setEnviando] = useState(false);

  const errores = useMemo(
    () => validarFormulario(datos, automatizaciones),
    [datos, automatizaciones]
  );

  const esValido = Object.keys(errores).length === 0;
  const tieneDatos = formularioTieneDatos(datos);

  const cambiar = useCallback(<C extends keyof DatosFormularioAlta>(
    campo: C,
    valor: DatosFormularioAlta[C]
  ) => {
    setDatos((anterior) => ({ ...anterior, [campo]: valor }));
  }, []);

  const marcarTocado = useCallback((campo: keyof DatosFormularioAlta) => {
    setTocados((anterior) => ({ ...anterior, [campo]: true }));
  }, []);

  const errorVisible = useCallback(
    (campo: keyof DatosFormularioAlta): string | undefined =>
      tocados[campo] === true ? errores[campo] : undefined,
    [tocados, errores]
  );

  const reiniciar = useCallback(() => {
    setDatos(FORMULARIO_VACIO);
    setTocados({});
  }, []);

  const enviar = useCallback(
    (alTerminar: (nombre: string) => void) => {
      if (!esValido || enviando) {
        return;
      }
      setEnviando(true);
      const nombre = datos.nombre.trim();
      setTimeout(() => {
        agregar(datos);
        setEnviando(false);
        reiniciar();
        alTerminar(nombre);
      }, DEMORA_ENVIO_MS);
    },
    [esValido, enviando, datos, agregar, reiniciar]
  );

  return {
    datos,
    errores: errores as ErroresFormularioAlta,
    esValido,
    tieneDatos,
    enviando,
    cambiar,
    marcarTocado,
    errorVisible,
    reiniciar,
    enviar,
  };
}
