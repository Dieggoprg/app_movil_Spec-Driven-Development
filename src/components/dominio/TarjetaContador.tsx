import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, StyleSheet, Text } from 'react-native';

import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';

interface Props {
  etiqueta: string;
  cantidad: number;
  icono: keyof typeof Ionicons.glyphMap;
  color: string;
  colorFondo: string;
  destacado?: boolean;
  onPress: () => void;
}

export function TarjetaContador({
  etiqueta,
  cantidad,
  icono,
  color,
  colorFondo,
  destacado = false,
  onPress,
}: Props) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={`${cantidad} ${etiqueta}. Ver el listado filtrado.`}
      style={({ pressed }) => [
        estilos.contenedor,
        { backgroundColor: colorFondo },
        destacado && { borderColor: color, borderWidth: 2 },
        pressed && estilos.presionada,
      ]}>
      <Ionicons name={icono} size={20} color={color} />
      <Text style={[estilos.cantidad, { color }]}>{cantidad}</Text>
      <Text style={[estilos.etiqueta, { color }]}>{etiqueta}</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flex: 1,
    gap: espaciado.xs,
    padding: espaciado.md,
    borderRadius: radio.lg,
    borderWidth: 1,
    borderColor: 'transparent',
  },
  presionada: {
    opacity: 0.7,
  },
  cantidad: {
    fontSize: 28,
    fontWeight: '700',
  },
  etiqueta: {
    fontSize: 12,
    fontWeight: '600',
    color: colores.textoSecundario,
  },
});
