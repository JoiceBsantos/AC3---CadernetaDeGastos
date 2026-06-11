// Arquivo raiz — configuro toda a navegação do app
// Uso Stack Navigator para o onboarding e Tab Navigator para as telas principais

import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Text, useColorScheme } from 'react-native';

import HomeScreen from './src/screens/HomeScreen';
import AddScreen from './src/screens/AddScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import OnboardingScreen from './src/screens/OnboardingScreen';
import { GastosProvider } from './src/context/GastosContext';
import { Gasto } from './src/types';

export type RootStackParamList = {
  Onboarding: undefined;
  Main: undefined;
  AddGasto: { gastoEditar?: Gasto };
};

export type TabParamList = {
  Home: undefined;
  Dashboard: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

// Navegação por abas — Home e Dashboard
function TabNavigator() {
  const esquema = useColorScheme();
  const temaEscuro = esquema === 'dark';

  return (
    <Tab.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#7C3AED' },
        headerTintColor: '#fff',
        headerTitleStyle: { fontWeight: 'bold' },
        tabBarStyle: {
          backgroundColor: temaEscuro ? '#1E1535' : '#fff',
          borderTopColor: temaEscuro ? '#3D2F6E' : '#EDE9FE',
        },
        tabBarActiveTintColor: '#7C3AED',
        tabBarInactiveTintColor: temaEscuro ? '#7C6FAE' : '#999',
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          title: '💸 Caderneta de Gastos',
          tabBarLabel: 'Gastos',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>💸</Text>
          ),
        }}
      />
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          title: '📊 Dashboard',
          tabBarLabel: 'Dashboard',
          tabBarIcon: ({ color }) => (
            <Text style={{ fontSize: 20, color }}>📊</Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  // Verifico se o onboarding já foi visto
  const [onboardingVisto, setOnboardingVisto] = useState<boolean | null>(null);

  useEffect(() => {
    async function verificar() {
      const visto = await AsyncStorage.getItem('@onboarding_visto');
      setOnboardingVisto(visto === 'true');
    }
    verificar();
  }, []);

  // Enquanto verifica o AsyncStorage, não renderizo nada
  if (onboardingVisto === null) return null;

  return (
    <GastosProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName={onboardingVisto ? 'Main' : 'Onboarding'}
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Onboarding" component={OnboardingScreen} />
          <Stack.Screen name="Main" component={TabNavigator} />
          <Stack.Screen
            name="AddGasto"
            component={AddScreen}
            options={{
              headerShown: true,
              headerStyle: { backgroundColor: '#7C3AED' },
              headerTintColor: '#fff',
              title: 'Novo Gasto',
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </GastosProvider>
  );
}