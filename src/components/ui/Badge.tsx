import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { espaciado, radio } from '@/theme/espaciado';

interface Props {
  etiqueta: string;
  colorFondo: string;
  colorTexto: string;
  icono?: keyof typeof Ionicons.glyphMap;
}

export function Badge({ etiqueta, colorFondo, colorTexto, icono }: Props) {
  return (
    <View style={[estilos.contenedor, { backgroundColor: colorFondo }]}>
      {icono !== undefined && <Ionicons name={icono} size={13} color={colorTexto} />}
      <Text style={[estilos.texto, { color: colorTexto }]}>{etiqueta}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: espaciado.xs,
    paddingHorizontal: espaciado.sm,
    paddingVertical: espaciado.xs,
    borderRadius: radio.completo,
  },
  texto: {
    fontSize: 12,
    fontWeight: '600',
  },
});
