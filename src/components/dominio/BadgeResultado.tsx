import Ionicons from '@expo/vector-icons/Ionicons';

import { ETIQUETAS_RESULTADO, type ResultadoRun } from '@/domain/types';
import { colorPorResultado } from '@/theme/colores';

import { Badge } from '../ui/Badge';

const iconoPorResultado: Record<ResultadoRun, keyof typeof Ionicons.glyphMap> = {
  exito: 'checkmark',
  fallo: 'close',
  en_curso: 'time',
};

export function BadgeResultado({ resultado }: { resultado: ResultadoRun }) {
  const color = colorPorResultado[resultado];
  return (
    <Badge
      etiqueta={ETIQUETAS_RESULTADO[resultado]}
      colorFondo={color.fondo}
      colorTexto={color.texto}
      icono={iconoPorResultado[resultado]}
    />
  );
}
