import { Stack, useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { EstadoVacio } from '@/components/ui/EstadoVacio';
import { colores } from '@/theme/colores';

export default function NotFoundScreen() {
  const router = useRouter();

  return (
    <>
      <Stack.Screen options={{ title: 'Pantalla no encontrada' }} />
      <View style={estilos.pantalla}>
        <EstadoVacio
          icono="compass-outline"
          titulo="Esta pantalla no existe"
          descripcion="Volvé al inicio para seguir monitoreando tus automatizaciones."
          accion={{ etiqueta: 'Ir al inicio', onPress: () => router.replace('/') }}
        />
      </View>
    </>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: colores.fondo,
  },
});
