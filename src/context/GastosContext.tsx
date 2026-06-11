// Contexto global do app
// Gerencia todos os dados: gastos, orçamento, mês selecionado e orçamento por categoria

import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Gasto, Categoria } from '../types';

interface GastosContextData {
  gastos: Gasto[];
  orcamentoMensal: number;
  orcamentoPorCategoria: Record<string, number>;
  mesSelecionado: string;
  setMesSelecionado: (mes: string) => void;
  setOrcamentoMensal: (valor: number) => void;
  setOrcamentoCategoria: (categoria: Categoria, valor: number) => void;
  adicionarGasto: (gasto: Gasto) => void;
  editarGasto: (gasto: Gasto) => void;
  excluirGasto: (id: string) => void;
  gastosFiltrados: Gasto[];
  totalMes: number;
}

const GastosContext = createContext<GastosContextData>({} as GastosContextData);

export function GastosProvider({ children }: { children: React.ReactNode }) {
  const [gastos, setGastos] = useState<Gasto[]>([]);
  const [orcamentoMensal, setOrcamentoMensalState] = useState<number>(0);
  const [orcamentoPorCategoria, setOrcamentoPorCategoriaState] = useState<Record<string, number>>({});

  // Pego o mês atual no formato "2025-01"
  const hoje = new Date();
  const mesAtual = `${hoje.getFullYear()}-${String(hoje.getMonth() + 1).padStart(2, '0')}`;
  const [mesSelecionado, setMesSelecionado] = useState(mesAtual);

  // Carrego todos os dados salvos quando o app abre
  useEffect(() => {
    async function carregar() {
      try {
        const gastosStr = await AsyncStorage.getItem('@gastos');
        const orcamentoStr = await AsyncStorage.getItem('@orcamento');
        const orcCatStr = await AsyncStorage.getItem('@orcamento_categorias');

        if (gastosStr) setGastos(JSON.parse(gastosStr));
        if (orcamentoStr) setOrcamentoMensalState(parseFloat(orcamentoStr));
        if (orcCatStr) setOrcamentoPorCategoriaState(JSON.parse(orcCatStr));
      } catch (erro) {
        console.log('Erro ao carregar dados:', erro);
      }
    }
    carregar();
  }, []);

  // Persisto os gastos sempre que mudam
  useEffect(() => {
    AsyncStorage.setItem('@gastos', JSON.stringify(gastos));
  }, [gastos]);

  // Filtro gastos pelo mês selecionado
  const gastosFiltrados = gastos.filter(g =>
    g.data.startsWith(mesSelecionado)
  );

  const totalMes = gastosFiltrados.reduce((acc, g) => acc + g.valor, 0);

  const setOrcamentoMensal = async (valor: number) => {
    setOrcamentoMensalState(valor);
    await AsyncStorage.setItem('@orcamento', valor.toString());
  };

  // Salvo o orçamento de uma categoria específica
  const setOrcamentoCategoria = async (categoria: Categoria, valor: number) => {
    const novo = { ...orcamentoPorCategoria, [categoria]: valor };
    setOrcamentoPorCategoriaState(novo);
    await AsyncStorage.setItem('@orcamento_categorias', JSON.stringify(novo));
  };

  const adicionarGasto = (gasto: Gasto) => {
    setGastos(prev => [...prev, gasto]);
  };

  const editarGasto = (gastoEditado: Gasto) => {
    setGastos(prev =>
      prev.map(g => (g.id === gastoEditado.id ? gastoEditado : g))
    );
  };

  const excluirGasto = (id: string) => {
    setGastos(prev => prev.filter(g => g.id !== id));
  };

  return (
    <GastosContext.Provider
      value={{
        gastos,
        orcamentoMensal,
        orcamentoPorCategoria,
        mesSelecionado,
        setMesSelecionado,
        setOrcamentoMensal,
        setOrcamentoCategoria,
        adicionarGasto,
        editarGasto,
        excluirGasto,
        gastosFiltrados,
        totalMes,
      }}
    >
      {children}
    </GastosContext.Provider>
  );
}

export function useGastos() {
  return useContext(GastosContext);
}