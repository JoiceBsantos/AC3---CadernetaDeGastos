// Utilitário para exportar os gastos em CSV

import * as Sharing from 'expo-sharing';
import { Gasto } from '../types';

// Formata a data ISO para o padrão brasileiro dd/mm/aaaa
function formatarData(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('pt-BR');
}

// Escapa campos do CSV para evitar problemas com vírgulas e aspas
function escaparCsv(valor: string): string {
  return `"${valor.replace(/"/g, '""').replace(/\r?\n/g, ' ')}"`;
}

// Gera e compartilha o arquivo CSV com os gastos do mês
export async function exportarCSV(gastos: Gasto[], mes: string): Promise<void> {
  try {
    // Monto o conteúdo do CSV
    const cabecalho = 'Data,Descrição,Categoria,Valor (R$)\n';

    const linhas = gastos
      .map(g =>
        `${escaparCsv(formatarData(g.data))},${escaparCsv(g.descricao)},${escaparCsv(g.categoria)},${g.valor.toFixed(2)}`
      )
      .join('\n');

    const total = gastos.reduce((acc, g) => acc + g.valor, 0);
    const rodape = `\nTotal,,,${total.toFixed(2)}`;

    const conteudo = cabecalho + linhas + rodape;

    // Verifico se o compartilhamento está disponível
    const disponivel = await Sharing.isAvailableAsync();

    if (disponivel) {
      // Converto o conteúdo para base64 e compartilho direto
      // sem precisar salvar arquivo no sistema
      const base64 = btoa(unescape(encodeURIComponent(conteudo)));
      const uri = `data:text/csv;base64,${base64}`;

      await Sharing.shareAsync(uri, {
        mimeType: 'text/csv',
        dialogTitle: `Gastos de ${mes}`,
        UTI: 'public.comma-separated-values-text',
      });
    } else {
      console.log('Compartilhamento não disponível neste dispositivo');
    }
  } catch (erro) {
    console.log('Erro ao exportar CSV:', erro);
  }
}