// Tela principal do app
// Mostra o total do mês, filtro de mês, gráfico e lista de gastos

import React, { useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  TextInput,
  Modal,
  ScrollView,
} from 'react-native';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { RootStackParamList, TabParamList } from '../../App';
import { useGastos } from '../context/GastosContext';
import { CATEGORIA_ICONE } from '../types';
import GraficoCategoria from '../components/GraficoCategoria';

// Tipo composto — HomeScreen está dentro do Tab que está dentro do Stack
type Props = CompositeScreenProps<
  BottomTabScreenProps<TabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: Props) {
  const {
    gastosFiltrados,
    totalMes,
    orcamentoMensal,
    setOrcamentoMensal,
    excluirGasto,
    mesSelecionado,
    setMesSelecionado,
    gastos,
  } = useGastos();

  // Estado para controlar o modal de orçamento
  const [modalOrcamento, setModalOrcamento] = useState(false);
  const [inputOrcamento, setInputOrcamento] = useState('');

  // Calculo a porcentagem do orçamento usada
  const porcentagemUsada = orcamentoMensal > 0
    ? (totalMes / orcamentoMensal) * 100
    : 0;

  // Defino a cor da barra de progresso conforme o quanto foi gasto
  const corBarra =
    porcentagemUsada >= 100 ? '#F44336' :
    porcentagemUsada >= 75  ? '#FF9800' : '#7C3AED';

  // Gero a lista de meses disponíveis a partir dos gastos existentes
  const mesesDisponiveis = [
    ...new Set(gastos.map(g => g.data.substring(0, 7)))
  ].sort().reverse();

  // Se não houver meses salvos, mostro o mês atual
  if (!mesesDisponiveis.includes(mesSelecionado)) {
    mesesDisponiveis.unshift(mesSelecionado);
  }

  // Formata "2025-01" para "Janeiro 2025"
  const formatarMes = (mesAno: string) => {
    const [ano, mes] = mesAno.split('-');
    const nomes = [
      'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
      'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro',
    ];
    return `${nomes[parseInt(mes) - 1]} ${ano}`;
  };

  // Formata a data ISO para exibir só o dia/mês/ano
  const formatarData = (iso: string) => {
    const d = new Date(iso);
    return d.toLocaleDateString('pt-BR');
  };

  const salvarOrcamento = () => {
    const valor = parseFloat(inputOrcamento.replace(',', '.'));
    if (!isNaN(valor) && valor > 0) {
      setOrcamentoMensal(valor);
    }
    setModalOrcamento(false);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Cabeçalho roxo com total e orçamento */}
        <View style={styles.header}>
          <Text style={styles.headerMes}>{formatarMes(mesSelecionado)}</Text>
          <Text style={styles.headerTotal}>R$ {totalMes.toFixed(2)}</Text>
          <Text style={styles.headerLabel}>Total gasto no mês</Text>

          {/* Barra de progresso do orçamento */}
          {orcamentoMensal > 0 && (
            <View style={styles.orcamentoBox}>
              <View style={styles.orcamentoInfo}>
                <Text style={styles.orcamentoTxt}>
                  Orçamento: R$ {orcamentoMensal.toFixed(2)}
                </Text>
                <Text style={styles.orcamentoTxt}>
                  {porcentagemUsada.toFixed(0)}%
                </Text>
              </View>
              <View style={styles.barraFundo}>
                <View
                  style={[
                    styles.barraProgresso,
                    {
                      width: `${Math.min(porcentagemUsada, 100)}%`,
                      backgroundColor: corBarra,
                    },
                  ]}
                />
              </View>
              {porcentagemUsada >= 100 && (
                <Text style={styles.alertaOrcamento}>
                  ⚠️ Orçamento estourado!
                </Text>
              )}
            </View>
          )}

          {/* Botão para definir orçamento */}
          <TouchableOpacity
            style={styles.btnOrcamento}
            onPress={() => {
              setInputOrcamento(orcamentoMensal > 0 ? orcamentoMensal.toString() : '');
              setModalOrcamento(true);
            }}
          >
            <Text style={styles.btnOrcamentoTxt}>
              {orcamentoMensal > 0 ? '✏️ Editar orçamento' : '+ Definir orçamento'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Filtro de mês — lista horizontal */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.filtroScroll}
          contentContainerStyle={styles.filtroContainer}
        >
          {mesesDisponiveis.map(mes => (
            <TouchableOpacity
              key={mes}
              style={[
                styles.filtroPilula,
                mesSelecionado === mes && styles.filtroPilulaSelecionada,
              ]}
              onPress={() => setMesSelecionado(mes)}
            >
              <Text
                style={[
                  styles.filtroPilulaTxt,
                  mesSelecionado === mes && styles.filtroPilulaTxtSelecionada,
                ]}
              >
                {formatarMes(mes)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>

        {/* Gráfico de pizza por categoria */}
        <GraficoCategoria />

        {/* Lista de gastos do mês */}
        <Text style={styles.secaoTitulo}>
          Gastos — {gastosFiltrados.length} {gastosFiltrados.length === 1 ? 'item' : 'itens'}
        </Text>

        {gastosFiltrados.length === 0 ? (
          <Text style={styles.vazio}>Nenhum gasto neste mês.</Text>
        ) : (
          // FlatList com scrollEnabled={false} para não conflitar com o ScrollView pai
          <FlatList
            data={[...gastosFiltrados].reverse()}
            keyExtractor={item => item.id}
            scrollEnabled={false}
            contentContainerStyle={styles.lista}
            renderItem={({ item }) => (
              <View style={styles.item}>
                <Text style={styles.itemIcone}>
                  {CATEGORIA_ICONE[item.categoria]}
                </Text>
                <TouchableOpacity
                  style={styles.itemInfo}
                  onPress={() => navigation.navigate('AddGasto', { gastoEditar: item })}
                >
                  <Text style={styles.itemDesc}>{item.descricao}</Text>
                  <Text style={styles.itemMeta}>
                    {item.categoria} • {formatarData(item.data)}
                  </Text>
                </TouchableOpacity>
                <View style={styles.itemDireita}>
                  <Text style={styles.itemValor}>
                    R$ {item.valor.toFixed(2)}
                  </Text>
                  <TouchableOpacity onPress={() => excluirGasto(item.id)}>
                    <Text style={styles.btnExcluirTxt}>🗑️</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Botão flutuante para adicionar novo gasto */}
      <TouchableOpacity
        style={styles.btnAdicionar}
        onPress={() => navigation.navigate('AddGasto', {})}
      >
        <Text style={styles.btnAdicionarTxt}>+ Novo Gasto</Text>
      </TouchableOpacity>

      {/* Modal para definir orçamento mensal */}
      <Modal visible={modalOrcamento} transparent animationType="slide">
        <View style={styles.modalFundo}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitulo}>Orçamento mensal</Text>
            <Text style={styles.modalLabel}>Valor limite (R$)</Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Ex: 1500,00"
              value={inputOrcamento}
              onChangeText={txt =>
                setInputOrcamento(txt.replace(/[^0-9.,]/g, ''))
              }
              keyboardType="numeric"
              autoFocus
            />
            <TouchableOpacity style={styles.modalBtn} onPress={salvarOrcamento}>
              <Text style={styles.modalBtnTxt}>Salvar</Text>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => setModalOrcamento(false)}>
              <Text style={styles.modalCancelar}>Cancelar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const ROXO = '#7C3AED';

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F3FF' },
  header: {
    backgroundColor: ROXO,
    padding: 24,
    paddingTop: 32,
    alignItems: 'center',
  },
  headerMes: { color: '#C4B5FD', fontSize: 14, marginBottom: 4 },
  headerTotal: { color: '#fff', fontSize: 40, fontWeight: 'bold' },
  headerLabel: { color: '#C4B5FD', fontSize: 13, marginTop: 2 },
  orcamentoBox: { width: '100%', marginTop: 16 },
  orcamentoInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  orcamentoTxt: { color: '#E9D5FF', fontSize: 13 },
  barraFundo: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 4,
    overflow: 'hidden',
  },
  barraProgresso: { height: 8, borderRadius: 4 },
  alertaOrcamento: {
    color: '#FCA5A5',
    fontSize: 13,
    marginTop: 6,
    textAlign: 'center',
  },
  btnOrcamento: {
    marginTop: 14,
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  btnOrcamentoTxt: { color: '#fff', fontSize: 13 },
  filtroScroll: { marginTop: 12 },
  filtroContainer: { paddingHorizontal: 16, gap: 8 },
  filtroPilula: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#DDD6FE',
  },
  filtroPilulaSelecionada: { backgroundColor: ROXO, borderColor: ROXO },
  filtroPilulaTxt: { color: '#7C3AED', fontSize: 13 },
  filtroPilulaTxtSelecionada: { color: '#fff' },
  secaoTitulo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#4C1D95',
    marginHorizontal: 16,
    marginTop: 20,
    marginBottom: 8,
  },
  lista: { paddingHorizontal: 16 },
  vazio: {
    textAlign: 'center',
    color: '#999',
    marginTop: 32,
    fontSize: 15,
  },
  item: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 14,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#7C3AED',
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  itemIcone: { fontSize: 28, marginRight: 12 },
  itemInfo: { flex: 1 },
  itemDesc: { fontSize: 15, fontWeight: '500', color: '#333' },
  itemMeta: { fontSize: 12, color: '#999', marginTop: 2 },
  itemDireita: { alignItems: 'flex-end', gap: 4 },
  itemValor: { fontSize: 15, fontWeight: 'bold', color: ROXO },
  btnExcluirTxt: { fontSize: 18 },
  btnAdicionar: {
    position: 'absolute',
    bottom: 24,
    left: 24,
    right: 24,
    backgroundColor: ROXO,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    elevation: 4,
  },
  btnAdicionarTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalBox: {
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 28,
  },
  modalTitulo: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },
  modalLabel: { fontSize: 14, color: '#666', marginBottom: 8 },
  modalInput: {
    borderWidth: 1,
    borderColor: '#DDD6FE',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
  },
  modalBtn: {
    backgroundColor: ROXO,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  modalBtnTxt: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  modalCancelar: {
    textAlign: 'center',
    color: '#999',
    marginTop: 14,
    fontSize: 15,
  },
});