import { Pressable, StyleSheet, Text, View } from 'react-native';

import type { Run } from '@/domain/types';
import { colores } from '@/theme/colores';
import { espaciado } from '@/theme/espaciado';
import { tipografia } from '@/theme/tipografia';
import { formatearDuracion, tiempoRelativo } from '@/utils/fecha';

import { BadgeResultado } from './BadgeResultado';

interface Props {
  run: Run;
  titulo: string;
  onPress?: () => void;
}

export function ItemEjecucion({ run, titulo, onPress }: Props) {
  const contenido = (
    <View style={estilos.fila}>
      <View style={estilos.principal}>
        <Text style={tipografia.cuerpoFuerte} numberOfLines={1}>
          {titulo}
        </Text>
        <Text style={tipografia.secundario}>
          {tiempoRelativo(run.fecha)} · {formatearDuracion(run.duracionSegundos)}
        </Text>
        {run.mensaje !== undefined && (
          <Text style={estilos.mensaje} numberOfLines={2}>
            {run.mensaje}
          </Text>
        )}
      </View>
      <BadgeResultado resultado={run.resultado} />
    </View>
  );

  if (onPress === undefined) {
    return <View style={estilos.contenedor}>{contenido}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`Ejecución de ${titulo}, ${tiempoRelativo(run.fecha)}`}
      style={({ pressed }) => [estilos.contenedor, pressed && estilos.presionado]}>
      {contenido}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    paddingVertical: espaciado.md,
    borderBottomWidth: 1,
    borderBottomColor: colores.borde,
  },
  presionado: {
    opacity: 0.6,
  },
  fila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaciado.md,
  },
  principal: {
    flex: 1,
    gap: 2,
  },
  mensaje: {
    fontSize: 12,
    color: colores.peligro,
  },
});
