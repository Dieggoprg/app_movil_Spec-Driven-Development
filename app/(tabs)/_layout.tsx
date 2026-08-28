import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs, useRouter } from 'expo-router';
import { Alert } from 'react-native';

import { useBorrador } from '@/store/BorradorContext';
import { colores } from '@/theme/colores';

export default function TabLayout() {
  const router = useRouter();
  const { sucio, setSucio } = useBorrador();

  return (
    <Tabs
      screenListeners={({ navigation, route }) => ({
        tabPress: (evento) => {
          const estado = navigation.getState();
          const rutaActual = estado?.routes[estado.index]?.name;
          if (!sucio || rutaActual !== 'nueva' || route.name === 'nueva') {
            return;
          }
          evento.preventDefault();
          Alert.alert(
            'Descartar la automatización',
            'Cargaste datos que todavía no se guardaron. ¿Querés salir igual?',
            [
              { text: 'Seguir editando', style: 'cancel' },
              {
                text: 'Salir y descartar',
                style: 'destructive',
                onPress: () => {
                  setSucio(false);
                  router.replace(route.name === 'index' ? '/' : '/automatizaciones');
                },
              },
            ]
          );
        },
      })}
      screenOptions={{
        tabBarActiveTintColor: colores.primario,
        tabBarInactiveTintColor: colores.textoSecundario,
        headerStyle: { backgroundColor: colores.superficie },
        headerTitleStyle: { fontWeight: '700', color: colores.texto },
        sceneStyle: { backgroundColor: colores.fondo },
      }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Inicio',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="automatizaciones"
        options={{
          title: 'Automatizaciones',
          tabBarLabel: 'Listado',
          tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
        }}
      />
      <Tabs.Screen
        name="nueva"
        options={{
          title: 'Nueva automatización',
          tabBarLabel: 'Nueva',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
