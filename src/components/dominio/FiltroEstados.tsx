import { ScrollView, StyleSheet } from 'react-native';

import type { FiltroEstado } from '@/domain/types';
import { espaciado } from '@/theme/espaciado';

import { Chip } from '../ui/Chip';

const OPCIONES: { valor: FiltroEstado; etiqueta: string }[] = [
  { valor: 'todas', etiqueta: 'Todas' },
  { valor: 'activa', etiqueta: 'Activas' },
  { valor: 'pausada', etiqueta: 'Pausadas' },
  { valor: 'error', etiqueta: 'Con error' },
];

interface Props {
  seleccionado: FiltroEstado;
  onSelect: (valor: FiltroEstado) => void;
}

export function FiltroEstados({ seleccionado, onSelect }: Props) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={estilos.contenido}>
      {OPCIONES.map((opcion) => (
        <Chip
          key={opcion.valor}
          etiqueta={opcion.etiqueta}
          seleccionado={seleccionado === opcion.valor}
          onPress={() => onSelect(opcion.valor)}
        />
      ))}
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  contenido: {
    gap: espaciado.sm,
    paddingRight: espaciado.lg,
  },
});
