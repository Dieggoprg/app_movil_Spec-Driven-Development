import { StyleSheet } from 'react-native';

import { colores } from './colores';

export const tipografia = StyleSheet.create({
  titulo: {
    fontSize: 26,
    fontWeight: '700',
    color: colores.texto,
  },
  subtitulo: {
    fontSize: 18,
    fontWeight: '700',
    color: colores.texto,
  },
  cuerpo: {
    fontSize: 15,
    fontWeight: '400',
    color: colores.texto,
  },
  cuerpoFuerte: {
    fontSize: 15,
    fontWeight: '600',
    color: colores.texto,
  },
  secundario: {
    fontSize: 13,
    fontWeight: '400',
    color: colores.textoSecundario,
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    color: colores.textoSecundario,
  },
});
