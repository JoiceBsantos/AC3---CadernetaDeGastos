// Hook personalizado para gerenciar o tema claro/escuro
// useColorScheme é um hook nativo do React Native que detecta
// automaticamente o tema do sistema operacional do usuário

import { useColorScheme } from 'react-native';

// Defino as cores para cada tema
const temas = {
  claro: {
    fundo: '#F5F3FF',
    fundoCard: '#FFFFFF',
    texto: '#1F1F1F',
    textoSecundario: '#666666',
    textoTerciario: '#999999',
    roxo: '#7C3AED',
    roxoClaro: '#EDE9FE',
    roxoEscuro: '#4C1D95',
    borda: '#DDD6FE',
    perigo: '#F44336',
    aviso: '#FF9800',
    sucesso: '#4CAF50',
    sombra: '#7C3AED',
  },
  escuro: {
    fundo: '#0F0A1E',
    fundoCard: '#1E1535',
    texto: '#F0EEFF',
    textoSecundario: '#B8AEDE',
    textoTerciario: '#7C6FAE',
    roxo: '#A78BFA',
    roxoClaro: '#2D1F5E',
    roxoEscuro: '#DDD6FE',
    borda: '#3D2F6E',
    perigo: '#EF5350',
    aviso: '#FFA726',
    sucesso: '#66BB6A',
    sombra: '#000000',
  },
};

// Exporto o hook — retorna as cores certas conforme o tema ativo
export function useTheme() {
  const esquema = useColorScheme();
  const temaAtivo = esquema === 'dark' ? 'escuro' : 'claro';
  return {
    cores: temas[temaAtivo],
    temaEscuro: temaAtivo === 'escuro',
  };
}