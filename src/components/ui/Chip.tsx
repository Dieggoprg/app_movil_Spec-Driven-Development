import { Pressable, StyleSheet, Text } from 'react-native';

import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';

interface Props {
  etiqueta: string;
  seleccionado: boolean;
  onPress: () => void;
}

export function Chip({ etiqueta, seleccionado, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: seleccionado }}
      accessibilityLabel={`Filtrar por ${etiqueta}`}
      style={({ pressed }) => [
        estilos.chip,
        seleccionado && estilos.seleccionado,
        pressed && estilos.presionado,
      ]}>
      <Text style={[estilos.texto, seleccionado && estilos.textoSeleccionado]}>{etiqueta}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  chip: {
    paddingHorizontal: espaciado.md,
    paddingVertical: espaciado.sm,
    borderRadius: radio.completo,
    borderWidth: 1,
    borderColor: colores.borde,
    backgroundColor: colores.superficie,
  },
  seleccionado: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
  },
  presionado: {
    opacity: 0.7,
  },
  texto: {
    fontSize: 13,
    fontWeight: '600',
    color: colores.textoSecundario,
  },
  textoSeleccionado: {
    color: colores.textoInverso,
  },
});
