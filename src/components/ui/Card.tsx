import { Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from 'react-native';
import type { ReactNode } from 'react';

import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';

interface Props {
  children: ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
}

export function Card({ children, onPress, accessibilityLabel, style }: Props) {
  if (onPress === undefined) {
    return <View style={[estilos.card, style]}>{children}</View>;
  }

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      style={({ pressed }) => [estilos.card, pressed && estilos.presionada, style]}>
      {children}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: colores.superficie,
    borderRadius: radio.lg,
    borderWidth: 1,
    borderColor: colores.borde,
    padding: espaciado.lg,
  },
  presionada: {
    opacity: 0.7,
  },
});
