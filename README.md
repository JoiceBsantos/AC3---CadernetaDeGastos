# 💸 Caderneta de Gastos — AC3

![React Native](https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Expo](https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)

Aplicativo mobile de controle de gastos pessoais desenvolvido em **React Native + Expo + TypeScript**, criado como atividade avaliativa (AC3) da disciplina de **Mobile Development** — 5º Semestre.

---

## 📋 Sobre a Atividade

A atividade proposta simulou um pedido real de um cliente:

> *"Oi! Tô precisando de um app bem simples pro celular. Quero conseguir anotar meus gastos do dia — só o nome do gasto e o valor — e ver a lista com tudo que já gastei. Ah, e se eu errar alguma coisa, o app tem que me avisar antes de salvar. E quero poder apagar um gasto se precisar. Pode fazer isso pra mim?"* — Carlos, cliente 🤙

### ✅ Requisitos Obrigatórios Entregues

| Requisito | Status |
|---|---|
| 📋 Formulário com descrição e valor | ✅ |
| ⚠️ Validação com mensagem de erro visível na tela (sem Alert) | ✅ |
| 📱 FlatList exibindo os gastos corretamente | ✅ |
| ➕ Total acumulado atualizado dinamicamente | ✅ |
| 🗑️ Exclusão de itens com atualização do estado | ✅ |
| 🔁 Navegação entre as duas telas funcionando | ✅ |

---

## 🚀 Melhorias Implementadas

### 🗂️ Categorias de Gastos
Cada gasto pode ser classificado em uma categoria com ícone:
- 🍔 Alimentação
- 🚗 Transporte
- 💊 Saúde
- 🎮 Lazer
- 📚 Educação
- 🏠 Moradia
- 💸 Outros

### 📊 Gráficos
- **Gráfico de pizza** na tela principal mostrando os gastos por categoria do mês
- **Gráfico de barras** no Dashboard comparando os gastos dos últimos 6 meses

### 📅 Filtro por Mês
- Pills horizontais para navegar entre os meses
- Total e gráfico atualizados automaticamente ao trocar o mês

### 🎯 Orçamento Mensal
- Definir um limite de gastos para o mês
- Barra de progresso colorida (verde → laranja → vermelho)
- Alerta visual quando o orçamento é estourado
- 🔔 Notificação automática ao atingir 80% e 100% do limite

### 📈 Dashboard
- Total geral de todos os gastos
- Maior gasto individual em destaque
- Categoria que mais consome
- Gráfico de barras por mês
- Ranking de gastos por categoria com barras de progresso

### ✏️ Edição de Gastos
- Toque em qualquer item da lista para editar
- Mantém a data original do gasto

### 💾 Persistência de Dados
- Dados salvos com **AsyncStorage**
- Gastos e orçamento não se perdem ao fechar o app

### 📤 Exportar CSV
- Exporta todos os gastos do mês em formato CSV
- Compatível com Excel e Google Sheets

### 🎬 Onboarding
- Tela de boas-vindas na primeira vez que o app abre
- Apresenta as funcionalidades principais

### 🌙 Tema Escuro
- Detecta automaticamente o tema do sistema operacional
- Suporte completo a modo claro e escuro

### 🎨 Design
- Tema roxo moderno e consistente
- Animações suaves nos itens da lista
- Interface responsiva

---

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|---|---|
| [React Native](https://reactnative.dev/) | Framework mobile |
| [Expo SDK 56](https://expo.dev/) | Plataforma de desenvolvimento |
| [TypeScript](https://www.typescriptlang.org/) | Tipagem estática |
| [React Navigation](https://reactnavigation.org/) | Navegação Stack + Bottom Tabs |
| [React Native Chart Kit](https://github.com/indiespirit/react-native-chart-kit) | Gráficos |
| [AsyncStorage](https://react-native-async-storage.github.io/async-storage/) | Persistência de dados |
| [Expo Notifications](https://docs.expo.dev/versions/latest/sdk/notifications/) | Notificações push |
| [Expo Sharing](https://docs.expo.dev/versions/latest/sdk/sharing/) | Exportar CSV |
| [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/) | Animações |

---

## 📁 Estrutura do Projeto

## 📁 Estrutura do Projeto

```
CadernetaDeGastos/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx        # Tela principal com lista e total
│   │   ├── AddScreen.tsx         # Formulário de adicionar/editar gasto
│   │   ├── DashboardScreen.tsx   # Dashboard com gráficos e resumo
│   │   └── OnboardingScreen.tsx  # Tela de boas-vindas
│   ├── components/
│   │   ├── GraficoCategoria.tsx  # Gráfico de pizza por categoria
│   │   └── AnimatedItem.tsx      # Item animado da lista
│   ├── context/
│   │   └── GastosContext.tsx     # Contexto global (Context API)
│   ├── hooks/
│   │   └── useTheme.ts           # Hook de tema claro/escuro
│   ├── utils/
│   │   ├── exportar.ts           # Exportar gastos em CSV
│   │   └── notificacoes.ts       # Gerenciar notificações
│   └── types/
│       └── index.ts              # Tipos e interfaces TypeScript
├── App.tsx                       # Navegação principal
├── app.json                      # Configuração do Expo
├── babel.config.js               # Configuração do Babel
└── tsconfig.json                 # Configuração do TypeScript
```
---

## ▶️ Como Executar

### Pré-requisitos
- [Node.js](https://nodejs.org/) versão 18 ou superior
- [Git](https://git-scm.com/)
- [Expo Go](https://expo.dev/go) no celular (opcional)

### Passo a Passo

**1. Clone o repositório:**

git clone https://github.com/JoiceBsantos/AC3---CadernetaDeGastos.git
cd AC3---CadernetaDeGastos

**2. Instale as dependências:**
npm install
**3. Inicie o projeto:**
npx expo start

**4. Abra o app:**
- Pressione **`w`** para abrir no navegador
- Escaneie o QR code com o **Expo Go** no celular
- Pressione **`a`** para abrir no emulador Android
- Pressione **`i`** para abrir no simulador iOS

---

## 📦 Instalação das Dependências
Navegação
npm install @react-navigation/native @react-navigation/native-stack @react-navigation/bottom-tabs
Dependências nativas do Expo
npx expo install react-native-screens react-native-safe-area-context
Gráficos
npm install react-native-chart-kit react-native-svg
Persistência de dados
npx expo install @react-native-async-storage/async-storage
Notificações, compartilhamento e fontes
npx expo install expo-notifications expo-sharing expo-font

---

## 📱 Funcionalidades do App

### Tela 1 — Lista de Gastos (Home)
- Exibe todos os gastos do mês selecionado
- Total acumulado no topo atualizado em tempo real
- Gráfico de pizza com distribuição por categoria
- Filtro por mês com navegação horizontal
- Orçamento mensal com barra de progresso
- Botão para adicionar novo gasto
- Toque no item para editar

### Tela 2 — Formulário
- Campo de descrição (texto)
- Campo de valor (somente números)
- Seletor de categoria com ícones
- Validação com mensagem de erro na tela (sem Alert)
- Salvar adiciona à lista e volta automaticamente

### Tela 3 — Dashboard
- Resumo geral de todos os gastos
- Maior gasto individual
- Categoria que mais consome
- Gráfico de barras comparando os últimos 6 meses
- Ranking por categoria com barras de progresso

---

## 👩‍💻 Autora

**Joice Santos**
Curso de Desenvolvimento de Software — 5º Semestre
Disciplina: Mobile Development

