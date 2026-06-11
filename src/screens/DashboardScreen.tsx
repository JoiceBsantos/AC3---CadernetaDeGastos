// Tela de dashboard — mostra um resumo completo dos gastos
// Compara meses, mostra o maior gasto e a categoria que mais consome

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { BarChart } from 'react-native-chart-kit';
import { useGastos } from '../context/GastosContext';
import { CATEGORIA_COR, CATEGORIA_ICONE, Categoria } from '../types';
import { useTheme } from '../hooks/useTheme';

const larguraTela = Dimensions.get('window').width;

export default function DashboardScreen() {
  const { gastos } = useGastos();
  const { cores, temaEscuro } = useTheme();

  // Agrupo os gastos por mês para o gráfico de barras
  // Pego os últimos 6 meses com gastos
  const gastosPorMes = gastos.reduce((acc, g) => {
    const mes = g.data.substring(0, 7); // "2025-01"
    acc[mes] = (acc[mes] || 0) + g.valor;
    return acc;
  }, {} as Record<string, number>);

  // Ordeno e pego os últimos 6 meses
  const ultimos6Meses = Object.entries(gastosPorMes)
    .sort(([a], [b]) => a.localeCompare(b))
    .slice(-6);

  // Formato o mês para exibir abreviado: "Jan", "Fev"...
  const abreviarMes = (mesAno: string) => {
    const abrev = ['Jan','Fev','Mar','Abr','Mai','Jun','Jul','Ago','Set','Out','Nov','Dez'];
    const mes = parseInt(mesAno.split('-')[1]) - 1;
    return abrev[mes];
  };

  // Dados para o gráfico de barras
  const dadosGrafico = {
    labels: ultimos6Meses.map(([mes]) => abreviarMes(mes)),
    datasets: [{ data: ultimos6Meses.map(([, valor]) => valor) }],
  };

  // Encontro o maior gasto individual
  const maiorGasto = gastos.reduce((maior, g) =>
    g.valor > (maior?.valor || 0) ? g : maior
  , gastos[0]);

  // Agrupo por categoria para encontrar a que mais consome
  const porCategoria = gastos.reduce((acc, g) => {
    acc[g.categoria] = (acc[g.categoria] || 0) + g.valor;
    return acc;
  }, {} as Record<string, number>);

  const categoriaTop = Object.entries(porCategoria)
    .sort(([, a], [, b]) => b - a)[0];

  // Total geral de todos os gastos
  const totalGeral = gastos.reduce((acc, g) => acc + g.valor, 0);

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: cores.fundo }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={[styles.titulo, { color: cores.roxoEscuro }]}>
          📊 Dashboard
        </Text>

        {/* Cards de resumo */}
        <View style={styles.cardsRow}>
          <View style={[styles.card, { backgroundColor: cores.fundoCard }]}>
            <Text style={[styles.cardLabel, { color: cores.textoSecundario }]}>
              Total geral
            </Text>
            <Text style={[styles.cardValor, { color: cores.roxo }]}>
              R$ {totalGeral.toFixed(2)}
            </Text>
          </View>

          <View style={[styles.card, { backgroundColor: cores.fundoCard }]}>
            <Text style={[styles.cardLabel, { color: cores.textoSecundario }]}>
              Gastos registrados
            </Text>
            <Text style={[styles.cardValor, { color: cores.roxo }]}>
              {gastos.length}
            </Text>
          </View>
        </View>

        {/* Maior gasto */}
        {maiorGasto && (
          <View style={[styles.destaque, { backgroundColor: cores.fundoCard }]}>
            <Text style={[styles.destaqueLabel, { color: cores.textoSecundario }]}>
              💰 Maior gasto
            </Text>
            <Text style={[styles.destaqueDesc, { color: cores.texto }]}>
              {maiorGasto.descricao}
            </Text>
            <Text style={[styles.destaqueValor, { color: cores.roxo }]}>
              R$ {maiorGasto.valor.toFixed(2)}
            </Text>
          </View>
        )}

        {/* Categoria que mais consome */}
        {categoriaTop && (
          <View style={[styles.destaque, { backgroundColor: cores.fundoCard }]}>
            <Text style={[styles.destaqueLabel, { color: cores.textoSecundario }]}>
              🏆 Categoria top
            </Text>
            <Text style={[styles.destaqueDesc, { color: cores.texto }]}>
              {CATEGORIA_ICONE[categoriaTop[0] as Categoria]} {categoriaTop[0]}
            </Text>
            <Text style={[styles.destaqueValor, { color: cores.roxo }]}>
              R$ {categoriaTop[1].toFixed(2)}
            </Text>
          </View>
        )}

        {/* Gráfico de barras por mês */}
        {ultimos6Meses.length > 0 && (
          <View style={[styles.graficoBox, { backgroundColor: cores.fundoCard }]}>
            <Text style={[styles.graficoTitulo, { color: cores.texto }]}>
              Gastos por mês
            </Text>
            <BarChart
              data={dadosGrafico}
              width={larguraTela - 48}
              height={200}
              yAxisLabel="R$"
              yAxisSuffix=""
              chartConfig={{
                backgroundColor: cores.fundoCard,
                backgroundGradientFrom: cores.fundoCard,
                backgroundGradientTo: cores.fundoCard,
                decimalPlaces: 0,
                color: () => cores.roxo,
                labelColor: () => cores.textoSecundario,
              }}
              style={{ borderRadius: 12 }}
            />
          </View>
        )}

        {/* Lista de gastos por categoria */}
        <Text style={[styles.secaoTitulo, { color: cores.roxoEscuro }]}>
          Por categoria
        </Text>
        {Object.entries(porCategoria)
          .sort(([, a], [, b]) => b - a)
          .map(([cat, valor]) => (
            <View
              key={cat}
              style={[styles.categoriaItem, { backgroundColor: cores.fundoCard }]}
            >
              <Text style={styles.categoriaIcone}>
                {CATEGORIA_ICONE[cat as Categoria]}
              </Text>
              <Text style={[styles.categoriaName, { color: cores.texto }]}>
                {cat}
              </Text>
              <View style={styles.categoriaBarraFundo}>
                <View
                  style={[
                    styles.categoriaBarra,
                    {
                      width: `${(valor / totalGeral) * 100}%`,
                      backgroundColor: CATEGORIA_COR[cat as Categoria],
                    },
                  ]}
                />
              </View>
              <Text style={[styles.categoriaValor, { color: cores.roxo }]}>
                R$ {valor.toFixed(2)}
              </Text>
            </View>
          ))}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  titulo: { fontSize: 24, fontWeight: 'bold', margin: 16 },
  cardsRow: { flexDirection: 'row', paddingHorizontal: 16, gap: 12, marginBottom: 12 },
  card: {
    flex: 1,
    borderRadius: 14,
    padding: 16,
    elevation: 2,
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  cardLabel: { fontSize: 12, marginBottom: 4 },
  cardValor: { fontSize: 22, fontWeight: 'bold' },
  destaque: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    padding: 16,
    elevation: 2,
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  destaqueLabel: { fontSize: 12, marginBottom: 4 },
  destaqueDesc: { fontSize: 16, fontWeight: '500', marginBottom: 2 },
  destaqueValor: { fontSize: 20, fontWeight: 'bold' },
  graficoBox: {
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 14,
    padding: 16,
    elevation: 2,
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  graficoTitulo: { fontSize: 15, fontWeight: '600', marginBottom: 12 },
  secaoTitulo: { fontSize: 16, fontWeight: '600', margin: 16, marginBottom: 8 },
  categoriaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 12,
    padding: 12,
    gap: 10,
  },
  categoriaIcone: { fontSize: 22 },
  categoriaName: { fontSize: 14, width: 90 },
  categoriaBarraFundo: {
    flex: 1,
    height: 8,
    backgroundColor: '#E5E7EB',
    borderRadius: 4,
    overflow: 'hidden',
  },
  categoriaBarra: { height: 8, borderRadius: 4 },
  categoriaValor: { fontSize: 13, fontWeight: '600', width: 80, textAlign: 'right' },
});