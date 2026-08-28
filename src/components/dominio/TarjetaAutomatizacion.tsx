import { StyleSheet, Text, View } from 'react-native';

import { estadoEfectivo, ultimaEjecucion } from '@/domain/reglas';
import {
  ETIQUETAS_CATEGORIA,
  ETIQUETAS_ESTADO,
  ETIQUETAS_FRECUENCIA,
  type Automatizacion,
} from '@/domain/types';
import { espaciado } from '@/theme/espaciado';
import { tipografia } from '@/theme/tipografia';
import { tiempoRelativo } from '@/utils/fecha';

import { Card } from '../ui/Card';
import { BadgeEstado } from './BadgeEstado';
import { BadgeResultado } from './BadgeResultado';

interface Props {
  automatizacion: Automatizacion;
  onPress: () => void;
}

export function TarjetaAutomatizacion({ automatizacion, onPress }: Props) {
  const estado = estadoEfectivo(automatizacion);
  const ultima = ultimaEjecucion(automatizacion);

  return (
    <Card
      onPress={onPress}
      accessibilityLabel={`${automatizacion.nombre}, ${ETIQUETAS_ESTADO[estado]}`}
      style={estilos.card}>
      <View style={estilos.encabezado}>
        <Text style={[tipografia.cuerpoFuerte, estilos.nombre]} numberOfLines={1}>
          {automatizacion.nombre}
        </Text>
        <BadgeEstado estado={estado} />
      </View>

      <Text style={tipografia.secundario}>
        {ETIQUETAS_CATEGORIA[automatizacion.categoria]} ·{' '}
        {ETIQUETAS_FRECUENCIA[automatizacion.frecuencia]}
      </Text>

      <View style={estilos.pie}>
        {ultima === undefined ? (
          <Text style={tipografia.secundario}>Sin ejecuciones aún</Text>
        ) : (
          <>
            <BadgeResultado resultado={ultima.resultado} />
            <Text style={tipografia.secundario}>{tiempoRelativo(ultima.fecha)}</Text>
          </>
        )}
      </View>
    </Card>
  );
}

const estilos = StyleSheet.create({
  card: {
    gap: espaciado.sm,
  },
  encabezado: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaciado.sm,
  },
  nombre: {
    flexShrink: 1,
  },
  pie: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.sm,
  },
});
