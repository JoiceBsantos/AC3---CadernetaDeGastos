// Componente de item animado para a lista de gastos
// Uso o Animated nativo do React Native para animar a entrada dos itens

import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';

interface Props {
  children: React.ReactNode;
}

export default function AnimatedItem({ children }: Props) {
  // useRef mantém o valor entre renders sem causar re-renderização
  const opacidade = useRef(new Animated.Value(0)).current;
  const escala = useRef(new Animated.Value(0.9)).current;

  // Animação de entrada quando o componente aparece na tela
  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacidade, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.spring(escala, {
        toValue: 1,
        friction: 8,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={{
        opacity: opacidade,
        transform: [{ scale: escala }],
      }}
    >
      {children}
    </Animated.View>
  );
}