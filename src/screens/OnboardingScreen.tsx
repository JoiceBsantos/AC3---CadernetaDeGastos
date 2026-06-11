// Tela de onboarding — aparece só na primeira vez que o app abre
// Apresenta as funcionalidades principais para o usuário novo

import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../App';
import { useTheme } from '../hooks/useTheme';

type Props = NativeStackScreenProps<RootStackParamList, 'Onboarding'>;

const { width } = Dimensions.get('window');

// Slides do onboarding — cada um apresenta uma funcionalidade
const slides = [
  {
    id: '1',
    emoji: '💸',
    titulo: 'Caderneta de Gastos',
    descricao: 'Anote seus gastos do dia a dia de forma simples e rápida.',
  },
  {
    id: '2',
    emoji: '📊',
    titulo: 'Visualize por categoria',
    descricao: 'Veja em qual categoria você mais gasta com gráficos coloridos.',
  },
  {
    id: '3',
    emoji: '📅',
    titulo: 'Filtre por mês',
    descricao: 'Acompanhe seus gastos mês a mês e compare os resultados.',
  },
  {
    id: '4',
    emoji: '🎯',
    titulo: 'Defina seu orçamento',
    descricao: 'Estabeleça um limite mensal e receba alertas quando estiver próximo.',
  },
];

export default function OnboardingScreen({ navigation }: Props) {
  const { cores } = useTheme();
  const [indiceAtual, setIndiceAtual] = useState(0);
  const flatListRef = useRef<FlatList>(null);

  // Marco no AsyncStorage que o onboarding já foi visto

  const concluir = async () => {
    await AsyncStorage.setItem('@onboarding_visto', 'true');
    navigation.replace('Main'); // era 'Home', agora é 'Main'
  };


  const proximoSlide = () => {
    if (indiceAtual < slides.length - 1) {
      flatListRef.current?.scrollToIndex({ index: indiceAtual + 1 });
      setIndiceAtual(indiceAtual + 1);
    } else {
      concluir();
    }
  };

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: cores.fundo }]}>
      <FlatList
        ref={flatListRef}
        data={slides}
        keyExtractor={item => item.id}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEnabled={false}
        renderItem={({ item }) => (
          <View style={[styles.slide, { width }]}>
            <Text style={styles.emoji}>{item.emoji}</Text>
            <Text style={[styles.titulo, { color: cores.texto }]}>
              {item.titulo}
            </Text>
            <Text style={[styles.descricao, { color: cores.textoSecundario }]}>
              {item.descricao}
            </Text>
          </View>
        )}
      />

      {/* Indicadores de progresso (bolinhas) */}
      <View style={styles.indicadores}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[
              styles.bolinha,
              {
                backgroundColor:
                  i === indiceAtual ? cores.roxo : cores.borda,
                width: i === indiceAtual ? 24 : 8,
              },
            ]}
          />
        ))}
      </View>

      {/* Botões de navegação */}
      <View style={styles.botoes}>
        <TouchableOpacity onPress={concluir}>
          <Text style={[styles.btnPular, { color: cores.textoSecundario }]}>
            Pular
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.btnProximo, { backgroundColor: cores.roxo }]}
          onPress={proximoSlide}
        >
          <Text style={styles.btnProximoTxt}>
            {indiceAtual === slides.length - 1 ? 'Começar 🚀' : 'Próximo →'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  slide: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emoji: { fontSize: 80, marginBottom: 32 },
  titulo: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginBottom: 16 },
  descricao: { fontSize: 16, textAlign: 'center', lineHeight: 24 },
  indicadores: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginBottom: 24,
  },
  bolinha: { height: 8, borderRadius: 4 },
  botoes: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  btnPular: { fontSize: 15 },
  btnProximo: {
    paddingHorizontal: 28,
    paddingVertical: 14,
    borderRadius: 12,
  },
  btnProximoTxt: { color: '#fff', fontSize: 15, fontWeight: 'bold' },
});