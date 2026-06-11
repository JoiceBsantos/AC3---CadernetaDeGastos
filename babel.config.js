// Configuração do Babel para o projeto Expo
// O Babel é o compilador que transforma o código TypeScript/JSX
// em JavaScript que o React Native consegue executar

module.exports = function (api) {
  // cache(true) melhora a performance — evita recompilar tudo toda vez
  api.cache(true);
  return {
    // preset padrão do Expo — já inclui suporte a TypeScript e JSX
    presets: ['babel-preset-expo'],
  };
};