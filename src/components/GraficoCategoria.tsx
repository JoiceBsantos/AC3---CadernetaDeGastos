// Componente do gráfico de pizza
// Mostra quanto foi gasto em cada categoria no mês selecionado

import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { PieChart } from 'react-native-chart-kit';
import { useGastos } from '../context/GastosContext';
import { CATEGORIA_COR, Categoria } from '../types';

// Pego a largura da tela para o gráfico ocupar o espaço correto
const larguraTela = Dimensions.get('window').width;

export default function GraficoCategoria() {
  const { gastosFiltrados } = useGastos();

  // Agrupo os gastos por categoria somando os valores
  // reduce transforma a lista em um objeto { "Alimentação": 150, "Transporte": 80 }
  const porCategoria = gastosFiltrados.reduce((acc, gasto) => {
    acc[gasto.categoria] = (acc[gasto.categoria] || 0) + gasto.valor;
    return acc;
  }, {} as Record<string, number>);

  // Monto os dados no formato que o PieChart espera
  const dados = Object.entries(porCategoria).map(([categoria, valor]) => ({
    name: categoria,
    population: valor,
    color: CATEGORIA_COR[categoria as Categoria],
    legendFontColor: '#555',
    legendFontSize: 12,
  }));

  // Se não houver gastos no mês, mostro uma mensagem
  if (dados.length === 0) {
    return (
      <View style={styles.vazio}>
        <Text style={styles.vazioTxt}>Nenhum gasto neste mês ainda.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Gastos por categoria</Text>
      <PieChart
        data={dados}
        width={larguraTela - 32}
        height={200}
        chartConfig={{
          color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
        }}
        accessor="population"
        backgroundColor="transparent"
        paddingLeft="16"
        absolute={false} // mostra porcentagem em vez de valor absoluto
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 12,
    paddingVertical: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  titulo: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
    marginLeft: 16,
    marginBottom: 8,
  },
  vazio: { padding: 20, alignItems: 'center' },
  vazioTxt: { color: '#999', fontSize: 14 },
});