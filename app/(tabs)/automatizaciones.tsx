import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { FlatList, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { FiltroEstados } from '@/components/dominio/FiltroEstados';
import { TarjetaAutomatizacion } from '@/components/dominio/TarjetaAutomatizacion';
import { EstadoVacio } from '@/components/ui/EstadoVacio';
import { SkeletonTarjeta } from '@/components/ui/Skeleton';
import { useCargaSimulada } from '@/hooks/useCargaSimulada';
import { useFiltroAutomatizaciones } from '@/hooks/useFiltroAutomatizaciones';
import type { FiltroEstado } from '@/domain/types';
import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';

const ESTADOS_VALIDOS: FiltroEstado[] = ['todas', 'activa', 'pausada', 'error'];

function leerFiltroInicial(valor: string | string[] | undefined): FiltroEstado {
  const texto = Array.isArray(valor) ? valor[0] : valor;
  return ESTADOS_VALIDOS.find((estado) => estado === texto) ?? 'todas';
}

export default function AutomatizacionesScreen() {
  const router = useRouter();
  const { estado: estadoParam } = useLocalSearchParams<{ estado?: string }>();
  const { cargando, refrescando, alRefrescar } = useCargaSimulada();
  const { texto, setTexto, estado, setEstado, resultados, hayFiltrosActivos, limpiarFiltros, total } =
    useFiltroAutomatizaciones(leerFiltroInicial(estadoParam));

  if (cargando) {
    return (
      <View style={estilos.cargando}>
        <SkeletonTarjeta />
        <SkeletonTarjeta />
        <SkeletonTarjeta />
      </View>
    );
  }

  return (
    <View style={estilos.pantalla}>
      <FlatList
        data={resultados}
        keyExtractor={(automatizacion) => automatizacion.id}
        contentContainerStyle={estilos.lista}
        refreshing={refrescando}
        onRefresh={alRefrescar}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <View style={estilos.filtros}>
            <View style={estilos.buscador}>
              <Ionicons name="search" size={18} color={colores.textoSecundario} />
              <TextInput
                value={texto}
                onChangeText={setTexto}
                placeholder="Buscar por nombre o responsable"
                placeholderTextColor={colores.textoSecundario}
                accessibilityLabel="Buscar automatizaciones"
                style={estilos.input}
              />
            </View>
            <FiltroEstados seleccionado={estado} onSelect={setEstado} />
          </View>
        }
        ListEmptyComponent={
          total === 0 ? (
            <EstadoVacio
              icono="cube-outline"
              titulo="Todavía no hay automatizaciones"
              descripcion="Creá la primera para empezar a monitorear su estado."
              accion={{ etiqueta: 'Crear automatización', onPress: () => router.push('/nueva') }}
            />
          ) : (
            <EstadoVacio
              icono="search-outline"
              titulo="Sin resultados para tu búsqueda"
              descripcion="Probá con otro texto o cambiá el filtro de estado."
              accion={
                hayFiltrosActivos
                  ? { etiqueta: 'Limpiar filtros', onPress: limpiarFiltros }
                  : undefined
              }
            />
          )
        }
        renderItem={({ item }) => (
          <TarjetaAutomatizacion
            automatizacion={item}
            onPress={() => router.push(`/automatizacion/${item.id}`)}
          />
        )}
      />

      <Pressable
        onPress={() => router.push('/nueva')}
        accessibilityRole="button"
        accessibilityLabel="Crear una automatización nueva"
        style={({ pressed }) => [estilos.flotante, pressed && estilos.flotantePresionado]}>
        <Ionicons name="add" size={28} color={colores.textoInverso} />
      </Pressable>
    </View>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  cargando: {
    flex: 1,
    backgroundColor: colores.fondo,
    padding: espaciado.lg,
    gap: espaciado.md,
  },
  lista: {
    padding: espaciado.lg,
    paddingBottom: 96,
    gap: espaciado.md,
  },
  filtros: {
    gap: espaciado.md,
    marginBottom: espaciado.xs,
  },
  buscador: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: espaciado.sm,
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: radio.md,
    paddingHorizontal: espaciado.md,
  },
  input: {
    flex: 1,
    paddingVertical: espaciado.md,
    fontSize: 15,
    color: colores.texto,
  },
  flotante: {
    position: 'absolute',
    right: espaciado.lg,
    bottom: espaciado.lg,
    width: 56,
    height: 56,
    borderRadius: radio.completo,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colores.primario,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },
  flotantePresionado: {
    opacity: 0.8,
  },
});
