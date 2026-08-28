import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { AutomatizacionesProvider } from '@/store/AutomatizacionesContext';
import { BorradorProvider } from '@/store/BorradorContext';
import { colores } from '@/theme/colores';

export { ErrorBoundary } from 'expo-router';

export const unstable_settings = {
  initialRouteName: '(tabs)',
};

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AutomatizacionesProvider>
        <BorradorProvider>
          <StatusBar style="dark" />
          <Stack
            screenOptions={{
              headerStyle: { backgroundColor: colores.superficie },
              headerTintColor: colores.texto,
              headerTitleStyle: { fontWeight: '700' },
              contentStyle: { backgroundColor: colores.fondo },
            }}>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="automatizacion/[id]"
              options={{ title: 'Detalle', headerBackTitle: 'Volver' }}
            />
          </Stack>
        </BorradorProvider>
      </AutomatizacionesProvider>
    </SafeAreaProvider>
  );
}
