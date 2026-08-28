import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from 'react-native';

import { Boton } from '@/components/ui/Boton';
import { CampoTexto } from '@/components/ui/CampoTexto';
import { Selector, type Opcion } from '@/components/ui/Selector';
import { useFormularioAlta } from '@/hooks/useFormularioAlta';
import { LIMITES } from '@/domain/validacion';
import {
  CATEGORIAS,
  ETIQUETAS_CATEGORIA,
  ETIQUETAS_FRECUENCIA,
  FRECUENCIAS,
  type Categoria,
  type Frecuencia,
} from '@/domain/types';
import { useBorrador } from '@/store/BorradorContext';
import { colores } from '@/theme/colores';
import { espaciado, radio } from '@/theme/espaciado';
import { tipografia } from '@/theme/tipografia';

const OPCIONES_CATEGORIA: Opcion<Categoria>[] = CATEGORIAS.map((valor) => ({
  valor,
  etiqueta: ETIQUETAS_CATEGORIA[valor],
}));

const OPCIONES_FRECUENCIA: Opcion<Frecuencia>[] = FRECUENCIAS.map((valor) => ({
  valor,
  etiqueta: ETIQUETAS_FRECUENCIA[valor],
}));

export default function NuevaScreen() {
  const router = useRouter();
  const { setSucio } = useBorrador();
  const {
    datos,
    esValido,
    tieneDatos,
    enviando,
    cambiar,
    marcarTocado,
    errorVisible,
    reiniciar,
    enviar,
  } = useFormularioAlta();

  useEffect(() => {
    setSucio(tieneDatos);
  }, [tieneDatos, setSucio]);

  useEffect(() => () => setSucio(false), [setSucio]);

  function alGuardar() {
    (['nombre', 'descripcion', 'categoria', 'frecuencia', 'responsable'] as const).forEach(
      marcarTocado
    );
    enviar((nombre) => {
      setSucio(false);
      Alert.alert('Automatización creada', `"${nombre}" ya aparece en el listado.`);
      router.push('/automatizaciones');
    });
  }

  function alCancelar() {
    if (!tieneDatos) {
      router.back();
      return;
    }
    Alert.alert('Descartar la automatización', 'Se van a perder los datos cargados.', [
      { text: 'Seguir editando', style: 'cancel' },
      {
        text: 'Descartar',
        style: 'destructive',
        onPress: () => {
          reiniciar();
          setSucio(false);
        },
      },
    ]);
  }

  return (
    <KeyboardAvoidingView
      style={estilos.pantalla}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={estilos.contenido} keyboardShouldPersistTaps="handled">
        <Text style={tipografia.secundario}>
          Registrá una automatización para monitorearla. Los campos con * son obligatorios.
        </Text>

        <CampoTexto
          etiqueta="Nombre"
          obligatorio
          valor={datos.nombre}
          onChange={(valor) => cambiar('nombre', valor)}
          onBlur={() => marcarTocado('nombre')}
          placeholder="Sincronizar inventario"
          maxCaracteres={LIMITES.nombreMax}
          error={errorVisible('nombre')}
          editable={!enviando}
        />

        <CampoTexto
          etiqueta="Descripción"
          valor={datos.descripcion}
          onChange={(valor) => cambiar('descripcion', valor)}
          onBlur={() => marcarTocado('descripcion')}
          placeholder="¿Qué hace esta automatización?"
          multilinea
          maxCaracteres={LIMITES.descripcionMax}
          error={errorVisible('descripcion')}
          editable={!enviando}
        />

        <Selector
          etiqueta="Categoría"
          obligatorio
          opciones={OPCIONES_CATEGORIA}
          seleccionado={datos.categoria}
          onSelect={(valor) => {
            cambiar('categoria', valor);
            marcarTocado('categoria');
          }}
          error={errorVisible('categoria')}
          deshabilitado={enviando}
        />

        <Selector
          etiqueta="Frecuencia"
          obligatorio
          opciones={OPCIONES_FRECUENCIA}
          seleccionado={datos.frecuencia}
          onSelect={(valor) => {
            cambiar('frecuencia', valor);
            marcarTocado('frecuencia');
          }}
          error={errorVisible('frecuencia')}
          deshabilitado={enviando}
        />

        <CampoTexto
          etiqueta="Responsable"
          obligatorio
          valor={datos.responsable}
          onChange={(valor) => cambiar('responsable', valor)}
          onBlur={() => marcarTocado('responsable')}
          placeholder="Nombre y apellido"
          maxCaracteres={LIMITES.responsableMax}
          error={errorVisible('responsable')}
          editable={!enviando}
        />

        <View style={estilos.switchFila}>
          <View style={estilos.switchTexto}>
            <Text style={tipografia.cuerpoFuerte}>Estado inicial</Text>
            <Text style={tipografia.secundario}>
              {datos.activa ? 'Se crea activa' : 'Se crea pausada'}
            </Text>
          </View>
          <Switch
            value={datos.activa}
            onValueChange={(valor) => cambiar('activa', valor)}
            disabled={enviando}
            accessibilityLabel="Estado inicial de la automatización"
            trackColor={{ true: colores.primario, false: colores.deshabilitado }}
          />
        </View>

        <View style={estilos.acciones}>
          <Boton
            etiqueta={enviando ? 'Guardando…' : 'Guardar'}
            onPress={alGuardar}
            deshabilitado={!esValido}
            cargando={enviando}
          />
          <Boton
            etiqueta="Cancelar"
            variante="secundario"
            onPress={alCancelar}
            deshabilitado={enviando}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const estilos = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: colores.fondo,
  },
  contenido: {
    padding: espaciado.lg,
    paddingBottom: espaciado.xxl,
    gap: espaciado.lg,
  },
  switchFila: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: espaciado.md,
    backgroundColor: colores.superficie,
    borderWidth: 1,
    borderColor: colores.borde,
    borderRadius: radio.md,
    padding: espaciado.md,
  },
  switchTexto: {
    flexShrink: 1,
    gap: 2,
  },
  acciones: {
    gap: espaciado.sm,
    marginTop: espaciado.sm,
  },
});
