import Ionicons from '@expo/vector-icons/Ionicons';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BadgeEstado } from '@/components/dominio/BadgeEstado';
import { ItemEjecucion } from '@/components/dominio/ItemEjecucion';
import { Boton } from '@/components/ui/Boton';
import { Card } from '@/components/ui/Card';
import { EstadoVacio } from '@/components/ui/EstadoVacio';
import { estadoEfectivo, ultimaEjecucion } from '@/domain/reglas';
import {
  ETIQUETAS_CATEGORIA,
  ETIQUETAS_FRECUENCIA,
  type Automatizacion,
} from '@/domain/types';
import { useAutomatizaciones } from '@/store/AutomatizacionesContext';
import { buscarPorId } from '@/store/selectors';
import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';
import { tipografia } from '@/theme/tipografia';
import { formatearFecha } from '@/utils/fecha';

function Dato({ etiqueta, valor }: { etiqueta: string; valor: string }) {
  return (
    <View style={estilos.dato}>
      <Text style={tipografia.etiqueta}>{etiqueta}</Text>
      <Text style={tipografia.cuerpo}>{valor}</Text>
    </View>
  );
}

export default function DetalleScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { automatizaciones, alternarEstado } = useAutomatizaciones();
  const automatizacion = buscarPorId(automatizaciones, id);

  if (automatizacion === undefined) {
    return (
      <View style={estilos.pantalla}>
        <EstadoVacio
          icono="help-circle-outline"
          titulo="No encontramos esa automatización"
          descripcion="Puede que se haya eliminado o que el enlace sea incorrecto."
          accion={{ etiqueta: 'Volver al listado', onPress: () => router.replace('/automatizaciones') }}
        />
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: automatizacion.nombre }} />
      <ContenidoDetalle
        automatizacion={automatizacion}
        onAlternar={() => alternarEstado(automatizacion.id)}
      />
    </>
  );
}

function ContenidoDetalle({
  automatizacion,
  onAlternar,
}: {
  automatizacion: Automatizacion;
  onAlternar: () => void;
}) {
  const estado = estadoEfectivo(automatizacion);
  const ultima = ultimaEjecucion(automatizacion);
  const ejecucionesOrdenadas = [...automatizacion.ejecuciones].sort(
    (a, b) => Date.parse(b.fecha) - Date.parse(a.fecha)
  );

  return (
    <ScrollView style={estilos.pantalla} contentContainerStyle={estilos.contenido}>
      <View style={estilos.encabezado}>
        <Text style={tipografia.titulo}>{automatizacion.nombre}</Text>
        <View style={estilos.encabezadoBadges}>
          <BadgeEstado estado={estado} />
          <Text style={tipografia.secundario}>
            {ETIQUETAS_CATEGORIA[automatizacion.categoria]}
          </Text>
        </View>
      </View>

      {ultima?.resultado === 'fallo' && (
        <View style={estilos.banner}>
          <Ionicons name="alert-circle" size={20} color={colores.peligro} />
          <View style={estilos.bannerTexto}>
            <Text style={estilos.bannerTitulo}>La última ejecución falló</Text>
            <Text style={tipografia.secundario}>
              {ultima.mensaje ?? 'No se registró un mensaje de error.'}
            </Text>
          </View>
        </View>
      )}

      <Card style={estilos.tarjetaDatos}>
        {automatizacion.descripcion.length > 0 && (
          <Dato etiqueta="Descripción" valor={automatizacion.descripcion} />
        )}
        <Dato etiqueta="Frecuencia" valor={ETIQUETAS_FRECUENCIA[automatizacion.frecuencia]} />
        <Dato etiqueta="Responsable" valor={automatizacion.responsable} />
        <Dato etiqueta="Creada el" valor={formatearFecha(automatizacion.creadaEn)} />
      </Card>

      <Boton
        etiqueta={automatizacion.estado === 'pausada' ? 'Reactivar' : 'Pausar'}
        variante="secundario"
        onPress={onAlternar}
      />

      <View style={estilos.seccion}>
        <Text style={tipografia.subtitulo}>Historial de ejecuciones</Text>
        {ejecucionesOrdenadas.length === 0 ? (
          <Text style={tipografia.secundario}>Sin ejecuciones aún</Text>
        ) : (
          ejecucionesOrdenadas.map((run) => (
            <ItemEjecucion key={run.id} run={run} titulo={automatizacion.nombre} />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: espaciado.lg,
    gap: espaciado.lg,
  },
  encabezado: {
    gap: espaciado.sm,
  },
  encabezadoBadges: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.sm,
  },
  banner: {
    flexDirection: 'row',
    gap: espaciado.sm,
    backgroundColor: colores.peligroSuave,
    borderRadius: radio.md,
    padding: espaciado.md,
  },
  bannerTexto: {
    flex: 1,
    gap: 2,
  },
  bannerTitulo: {
    fontSize: 14,
    fontWeight: '700',
    color: colores.peligro,
  },
  tarjetaDatos: {
    gap: espaciado.md,
  },
  dato: {
    gap: 2,
  },
  seccion: {
    gap: espaciado.sm,
  },
});
