import Ionicons from '@expo/vector-icons/Ionicons';

import { ETIQUETAS_ESTADO, type Estado } from '@/domain/types';
import { colorPorEstado } from '@/theme/colores';

import { Badge } from '../ui/Badge';

const iconoPorEstado: Record<Estado, keyof typeof Ionicons.glyphMap> = {
  activa: 'checkmark-circle',
  pausada: 'pause-circle',
  error: 'alert-circle',
};

export function BadgeEstado({ estado }: { estado: Estado }) {
  const color = colorPorEstado[estado];
  return (
    <Badge
      etiqueta={ETIQUETAS_ESTADO[estado]}
      colorFondo={color.fondo}
      colorTexto={color.texto}
      icono={iconoPorEstado[estado]}
    />
  );
}
