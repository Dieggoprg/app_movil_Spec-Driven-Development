import Ionicons from '@expo/vector-icons/Ionicons';
import { StyleSheet, Text, View } from 'react-native';

import { colores } from '@/theme/colores';
import { espaciado } from '@/theme/espaciado';
import { tipografia } from '@/theme/tipografia';

import { Boton } from './Boton';

interface Props {
  icono: keyof typeof Ionicons.glyphMap;
  titulo: string;
  descripcion: string;
  accion?: { etiqueta: string; onPress: () => void };
}

export function EstadoVacio({ icono, titulo, descripcion, accion }: Props) {
  return (
    <View style={estilos.contenedor}>
      <Ionicons name={icono} size={44} color={colores.textoSecundario} />
      <Text style={tipografia.subtitulo}>{titulo}</Text>
      <Text style={[tipografia.secundario, estilos.descripcion]}>{descripcion}</Text>
      {accion !== undefined && (
        <Boton etiqueta={accion.etiqueta} onPress={accion.onPress} variante="secundario" />
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    alignItems: 'center',
    gap: espaciado.md,
    paddingVertical: espaciado.xxl,
    paddingHorizontal: espaciado.lg,
  },
  descripcion: {
    textAlign: 'center',
  },
});
