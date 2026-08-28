import { StyleSheet, Text, View } from 'react-native';

import { espaciado } from '@/theme/espaciado';
import { colores } from '@/theme/colores';
import { tipografia } from '@/theme/tipografia';

import { Chip } from './Chip';

export interface Opcion<T extends string> {
  valor: T;
  etiqueta: string;
}

interface Props<T extends string> {
  etiqueta: string;
  opciones: readonly Opcion<T>[];
  seleccionado: T | null;
  onSelect: (valor: T) => void;
  error?: string;
  obligatorio?: boolean;
  deshabilitado?: boolean;
}

export function Selector<T extends string>({
  etiqueta,
  opciones,
  seleccionado,
  onSelect,
  error,
  obligatorio = false,
  deshabilitado = false,
}: Props<T>) {
  return (
    <View style={estilos.contenedor}>
      <Text style={tipografia.etiqueta}>
        {etiqueta}
        {obligatorio ? ' *' : ''}
      </Text>

      <View style={estilos.opciones}>
        {opciones.map((opcion) => (
          <Chip
            key={opcion.valor}
            etiqueta={opcion.etiqueta}
            seleccionado={seleccionado === opcion.valor}
            onPress={() => {
              if (!deshabilitado) {
                onSelect(opcion.valor);
              }
            }}
          />
        ))}
      </View>

      {error !== undefined && (
        <Text style={estilos.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: espaciado.sm,
  },
  opciones: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: espaciado.sm,
  },
  error: {
    fontSize: 12,
    color: colores.peligro,
  },
});
