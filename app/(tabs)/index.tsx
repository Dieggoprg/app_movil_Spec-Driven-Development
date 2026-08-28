import { useRouter } from 'expo-router';
import { RefreshControl, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ItemEjecucion } from '@/components/dominio/ItemEjecucion';
import { TarjetaContador } from '@/components/dominio/TarjetaContador';
import { EstadoVacio } from '@/components/ui/EstadoVacio';
import { Skeleton, SkeletonTarjeta } from '@/components/ui/Skeleton';
import { useCargaSimulada } from '@/hooks/useCargaSimulada';
import { useAutomatizaciones } from '@/store/AutomatizacionesContext';
import { contadoresPorEstado, ultimasEjecuciones } from '@/store/selectors';
import { colores } from '@/theme/colores';
import { espaciado } from '@/theme/espaciado';
import { tipografia } from '@/theme/tipografia';
import { formatearFechaHora } from '@/utils/fecha';

const CANTIDAD_EJECUCIONES = 5;

export default function InicioScreen() {
  const router = useRouter();
  const { automatizaciones, actualizadoEn } = useAutomatizaciones();
  const { cargando, refrescando, alRefrescar } = useCargaSimulada();

  const contadores = contadoresPorEstado(automatizaciones);
  const ejecuciones = ultimasEjecuciones(automatizaciones, CANTIDAD_EJECUCIONES);

  return (
    <ScrollView
      style={estilos.pantalla}
      contentContainerStyle={estilos.contenido}
      refreshControl={<RefreshControl refreshing={refrescando} onRefresh={alRefrescar} />}>
      <View style={estilos.encabezado}>
        <Text style={tipografia.titulo}>Monitor</Text>
        <Text style={tipografia.secundario}>
          Actualizado el {formatearFechaHora(actualizadoEn)}
        </Text>
      </View>

      {cargando ? (
        <View style={estilos.seccion}>
          <Skeleton alto={72} />
          <SkeletonTarjeta />
        </View>
      ) : automatizaciones.length === 0 ? (
        <EstadoVacio
          icono="cube-outline"
          titulo="Todavía no hay automatizaciones"
          descripcion="Creá la primera para empezar a monitorear su estado."
          accion={{
            etiqueta: 'Crear automatización',
            onPress: () => router.push('/nueva'),
          }}
        />
      ) : (
        <>
          <View style={estilos.contadores}>
            <TarjetaContador
              etiqueta="Activas"
              cantidad={contadores.activas}
              icono="checkmark-circle"
              color={colores.exito}
              colorFondo={colores.exitoSuave}
              onPress={() => router.push('/automatizaciones?estado=activa')}
            />
            <TarjetaContador
              etiqueta="Pausadas"
              cantidad={contadores.pausadas}
              icono="pause-circle"
              color={colores.advertencia}
              colorFondo={colores.advertenciaSuave}
              onPress={() => router.push('/automatizaciones?estado=pausada')}
            />
            <TarjetaContador
              etiqueta="Con error"
              cantidad={contadores.conError}
              icono="alert-circle"
              color={colores.peligro}
              colorFondo={colores.peligroSuave}
              destacado={contadores.conError > 0}
              onPress={() => router.push('/automatizaciones?estado=error')}
            />
          </View>

          <View style={estilos.seccion}>
            <Text style={tipografia.subtitulo}>Últimas ejecuciones</Text>
            {ejecuciones.length === 0 ? (
              <Text style={tipografia.secundario}>Todavía no se registraron ejecuciones.</Text>
            ) : (
              ejecuciones.map(({ run, automatizacion }) => (
                <ItemEjecucion
                  key={run.id}
                  run={run}
                  titulo={automatizacion.nombre}
                  onPress={() => router.push(`/automatizacion/${automatizacion.id}`)}
                />
              ))
            )}
          </View>
        </>
      )}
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
    gap: espaciado.xl,
  },
  encabezado: {
    gap: espaciado.xs,
  },
  contadores: {
    flexDirection: 'row',
    gap: espaciado.sm,
  },
  seccion: {
    gap: espaciado.sm,
  },
});
