import { StyleSheet, Text, TextInput, View } from 'react-native';

import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';
import { tipografia } from '@/theme/tipografia';

interface Props {
  etiqueta: string;
  valor: string;
  onChange: (valor: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  error?: string;
  multilinea?: boolean;
  maxCaracteres?: number;
  obligatorio?: boolean;
  editable?: boolean;
}

export function CampoTexto({
  etiqueta,
  valor,
  onChange,
  onBlur,
  placeholder,
  error,
  multilinea = false,
  maxCaracteres,
  obligatorio = false,
  editable = true,
}: Props) {
  const hayError = error !== undefined;

  return (
    <View style={estilos.contenedor}>
      <View style={estilos.encabezado}>
        <Text style={tipografia.etiqueta}>
          {etiqueta}
          {obligatorio ? ' *' : ''}
        </Text>
        {maxCaracteres !== undefined && (
          <Text style={tipografia.secundario}>
            {valor.length}/{maxCaracteres}
          </Text>
        )}
      </View>

      <TextInput
        value={valor}
        onChangeText={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        placeholderTextColor={colores.textoSecundario}
        editable={editable}
        multiline={multilinea}
        maxLength={maxCaracteres}
        accessibilityLabel={etiqueta}
        style={[
          estilos.input,
          multilinea && estilos.multilinea,
          hayError && estilos.inputConError,
          !editable && estilos.inputInactivo,
        ]}
      />

      {hayError && (
        <Text style={estilos.error} accessibilityLiveRegion="polite">
          {error}
        </Text>
      )}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: espaciado.xs,
  },
  encabezado: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  input: {
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: radio.md,
    paddingHorizontal: espaciado.md,
    paddingVertical: espaciado.md,
    fontSize: 15,
    color: colores.texto,
  },
  multilinea: {
    minHeight: 88,
    textAlignVertical: 'top',
  },
  inputConError: {
    borderColor: colores.peligro,
  },
  inputInactivo: {
    backgroundColor: colores.fondo,
    color: colores.textoSecundario,
  },
  error: {
    fontSize: 12,
    color: colores.peligro,
  },
});
