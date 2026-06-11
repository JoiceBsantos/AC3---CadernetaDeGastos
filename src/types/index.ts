// Aqui defino os tipos que vou usar no app inteiro
// Isso ajuda o TypeScript a identificar erros antes de rodar

// Categorias disponíveis para os gastos
export type Categoria =
  | 'Alimentação'
  | 'Transporte'
  | 'Saúde'
  | 'Lazer'
  | 'Educação'
  | 'Moradia'
  | 'Outros';

// Lista de categorias para usar nos selects
export const CATEGORIAS: Categoria[] = [
  'Alimentação',
  'Transporte',
  'Saúde',
  'Lazer',
  'Educação',
  'Moradia',
  'Outros',
];

// Emoji para cada categoria — deixa a UI mais visual
export const CATEGORIA_ICONE: Record<Categoria, string> = {
  Alimentação: '🍔',
  Transporte: '🚗',
  Saúde: '💊',
  Lazer: '🎮',
  Educação: '📚',
  Moradia: '🏠',
  Outros: '💸',
};

// Cor para cada categoria — usado no gráfico de pizza
export const CATEGORIA_COR: Record<Categoria, string> = {
  Alimentação: '#FF6384',
  Transporte: '#36A2EB',
  Saúde: '#FF9F40',
  Lazer: '#9966FF',
  Educação: '#4BC0C0',
  Moradia: '#FFCD56',
  Outros: '#C9CBCF',
};

// Interface principal — cada gasto tem esses campos
export interface Gasto {
  id: string;
  descricao: string;
  valor: number;
  categoria: Categoria;
  data: string; // data no formato ISO: "2025-01-15T10:30:00.000Z"
}