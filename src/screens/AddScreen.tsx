// Tela de adicionar e editar gasto
// Reutilizo a mesma tela para os dois casos — verifico pelo parâmetro gastoEditar

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useGastos } from '../context/GastosContext';
import { CATEGORIAS, CATEGORIA_ICONE, Categoria } from '../types';

type Props = NativeStackScreenProps<RootStackParamList, 'AddGasto'>;

export default function AddScreen({ navigation, route }: Props) {
  const { adicionarGasto, editarGasto } = useGastos();

  // Verifico se vim da tela de edição
  const gastoEditar = route.params?.gastoEditar;
  const modoEdicao = !!gastoEditar;

  // Estados dos campos do formulário
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [categoria, setCategoria] = useState<Categoria>('Outros');
  const [erro, setErro] = useState('');

  // Se estou editando, preencho os campos com os dados existentes
  useEffect(() => {
    if (gastoEditar) {
      setDescricao(gastoEditar.descricao);
      setValor(gastoEditar.valor.toString());
      setCategoria(gastoEditar.categoria);
    }
  }, [gastoEditar]);

  const salvar = () => {
    // Validações antes de salvar
    if (!descricao.trim()) {
      setErro('A descrição não pode estar vazia.');
      return;
    }

    const valorNum = parseFloat(valor.replace(',', '.'));
    if (!valor || isNaN(valorNum) || valorNum <= 0) {
      setErro('Informe um valor maior que zero.');
      return;
    }

    if (modoEdicao && gastoEditar) {
      // Atualizo o gasto mantendo o id e a data original
      editarGasto({
        id: gastoEditar.id,
        descricao: descricao.trim(),
        valor: valorNum,
        categoria,
        data: gastoEditar.data,
      });
    } else {
      // Crio um novo gasto com data atual
      adicionarGasto({
        id: Date.now().toString(),
        descricao: descricao.trim(),
        valor: valorNum,
        categoria,
        data: new Date().toISOString(),
      });
    }

    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <ScrollView contentContainerStyle={styles.inner}>
          <Text style={styles.titulo}>
            {modoEdicao ? '✏️ Editar Gasto' : '💸 Novo Gasto'}
          </Text>

          {/* Campo de descrição */}
          <Text style={styles.label}>Descrição</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Almoço, Uber, Mercado..."
            value={descricao}
            onChangeText={txt => { setDescricao(txt); setErro(''); }}
            returnKeyType="next"
          />

          {/* Campo de valor — só aceita números, ponto e vírgula */}
          <Text style={styles.label}>Valor (R$)</Text>
          <TextInput
            style={styles.input}
            placeholder="0,00"
            value={valor}
            onChangeText={txt => {
              const apenasNumeros = txt.replace(/[^0-9.,]/g, '');
              setValor(apenasNumeros);
              setErro('');
            }}
            keyboardType="numeric"
            returnKeyType="done"
          />

          {/* Seletor de categoria */}
          <Text style={styles.label}>Categoria</Text>
          <View style={styles.categoriaGrid}>
            {CATEGORIAS.map(cat => (
              <TouchableOpacity
                key={cat}
                style={[
                  styles.categoriaBtn,
                  categoria === cat && styles.categoriaBtnSelecionado,
                ]}
                onPress={() => setCategoria(cat)}
              >
                <Text style={styles.categoriaIcone}>{CATEGORIA_ICONE[cat]}</Text>
                <Text
                  style={[
                    styles.categoriaTxt,
                    categoria === cat && styles.categoriaTxtSelecionado,
                  ]}
                >
                  {cat}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {/* Mensagem de erro visível na tela — sem Alert! */}
          {erro !== '' && (
            <View style={styles.erroBox}>
              <Text style={styles.erroTxt}>⚠️ {erro}</Text>
            </View>
          )}

          <TouchableOpacity style={styles.btnSalvar} onPress={salvar}>
            <Text style={styles.btnSalvarTxt}>
              {modoEdicao ? 'Salvar alterações' : 'Salvar'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.btnCancelar}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.btnCancelarTxt}>Cancelar</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const ROXO = '#7C3AED';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F3FF' },
  inner: { padding: 24 },
  titulo: { fontSize: 26, fontWeight: 'bold', color: '#333', marginBottom: 28 },
  label: { fontSize: 14, color: '#666', marginBottom: 6, marginTop: 16 },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  categoriaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginTop: 4,
  },
  categoriaBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  categoriaBtnSelecionado: {
    backgroundColor: ROXO,
    borderColor: ROXO,
  },
  categoriaIcone: { fontSize: 16 },
  categoriaTxt: { fontSize: 13, color: '#555' },
  categoriaTxtSelecionado: { color: '#fff' },
  erroBox: {
    backgroundColor: '#FFEBEE',
    borderRadius: 10,
    padding: 12,
    marginTop: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#F44336',
  },
  erroTxt: { color: '#C62828', fontSize: 14 },
  btnSalvar: {
    backgroundColor: ROXO,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 28,
  },
  btnSalvarTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  btnCancelar: {
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
    marginTop: 12,
  },
  btnCancelarTxt: { color: '#666', fontSize: 15 },
});