import { StyleSheet, View, type DimensionValue } from 'react-native';

import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';

interface Props {
  alto?: number;
  ancho?: DimensionValue;
}

export function Skeleton({ alto = 16, ancho = '100%' }: Props) {
  return <View style={[estilos.bloque, { height: alto, width: ancho }]} />;
}

export function SkeletonTarjeta() {
  return (
    <View style={estilos.tarjeta}>
      <Skeleton alto={18} ancho="60%" />
      <Skeleton alto={12} ancho="85%" />
      <Skeleton alto={12} ancho="40%" />
    </View>
  );
}

const estilos = StyleSheet.create({
  bloque: {
    backgroundColor: colores.neutralSuave,
    borderRadius: radio.sm,
  },
  tarjeta: {
    backgroundColor: colores.superficie,
    borderRadius: radio.lg,
    borderWidth: 1,
    borderColor: colores.borde,
    padding: espaciado.lg,
    gap: espaciado.md,
  },
});
