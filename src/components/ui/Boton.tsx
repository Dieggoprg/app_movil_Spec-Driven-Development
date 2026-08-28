import { ActivityIndicator, Pressable, StyleSheet, Text, type StyleProp, type ViewStyle } from 'react-native';

import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';

type Variante = 'primario' | 'secundario';

interface Props {
  etiqueta: string;
  onPress: () => void;
  variante?: Variante;
  deshabilitado?: boolean;
  cargando?: boolean;
  style?: StyleProp<ViewStyle>;
}

export function Boton({
  etiqueta,
  onPress,
  variante = 'primario',
  deshabilitado = false,
  cargando = false,
  style,
}: Props) {
  const inactivo = deshabilitado || cargando;
  const esPrimario = variante === 'primario';

  return (
    <Pressable
      onPress={onPress}
      disabled={inactivo}
      accessibilityRole="button"
      accessibilityLabel={etiqueta}
      accessibilityState={{ disabled: inactivo, busy: cargando }}
      style={({ pressed }) => [
        estilos.boton,
        esPrimario ? estilos.primario : estilos.secundario,
        inactivo && (esPrimario ? estilos.primarioInactivo : estilos.secundarioInactivo),
        pressed && !inactivo && estilos.presionado,
        style,
      ]}>
      {cargando && (
        <ActivityIndicator
          size="small"
          color={esPrimario ? colores.textoInverso : colores.primario}
        />
      )}
      <Text
        style={[
          estilos.texto,
          esPrimario ? estilos.textoPrimario : estilos.textoSecundario,
          inactivo && !esPrimario && estilos.textoInactivo,
        ]}>
        {etiqueta}
      </Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: espaciado.sm,
    paddingVertical: espaciado.md + 2,
    paddingHorizontal: espaciado.lg,
    borderRadius: radio.md,
    borderWidth: 1,
  },
  primario: {
    backgroundColor: colores.primario,
    borderColor: colores.primario,
  },
  secundario: {
    backgroundColor: colores.superficie,
    borderColor: colores.borde,
  },
  primarioInactivo: {
    backgroundColor: colores.deshabilitado,
    borderColor: colores.deshabilitado,
  },
  secundarioInactivo: {
    borderColor: colores.deshabilitado,
  },
  presionado: {
    opacity: 0.8,
  },
  texto: {
    fontSize: 15,
    fontWeight: '600',
  },
  textoPrimario: {
    color: colores.textoInverso,
  },
  textoSecundario: {
    color: colores.primario,
  },
  textoInactivo: {
    color: colores.deshabilitado,
  },
});
