// Utilitário para gerenciar notificações do app

import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

// Configuro como as notificações aparecem quando o app está aberto
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,  // campo obrigatório na versão atual
    shouldShowList: true,    // campo obrigatório na versão atual
  }),
});

// Peço permissão para enviar notificações ao usuário
export async function pedirPermissaoNotificacao(): Promise<boolean> {
  if (Platform.OS === 'android') return true;
  const { status } = await Notifications.requestPermissionsAsync();
  return status === 'granted';
}

// Agenda um lembrete diário para registrar gastos
export async function agendarLembreteDiario() {
  try {
    await Notifications.cancelAllScheduledNotificationsAsync();
    await Notifications.scheduleNotificationAsync({
      content: {
        title: '💸 Caderneta de Gastos',
        body: 'Não esqueça de registrar seus gastos de hoje!',
      },
      trigger: {
        hour: 20,
        minute: 0,
        repeats: true,
      } as any,
    });
    return true;
  } catch (erro) {
    console.log('Erro ao agendar notificação:', erro);
    return false;
  }
}

// Envia notificação quando o orçamento está próximo do limite
export async function notificarOrcamento(porcentagem: number) {
  try {
    if (porcentagem >= 80 && porcentagem < 100) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '⚠️ Atenção ao orçamento!',
          body: `Você já usou ${porcentagem.toFixed(0)}% do seu orçamento mensal.`,
        },
        trigger: null,
      });
    } else if (porcentagem >= 100) {
      await Notifications.scheduleNotificationAsync({
        content: {
          title: '🚨 Orçamento estourado!',
          body: 'Você ultrapassou o limite do seu orçamento mensal.',
        },
        trigger: null,
      });
    }
  } catch (erro) {
    console.log('Erro ao enviar notificação:', erro);
  }
}