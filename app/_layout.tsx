//importação de tema claro/escuro e theme provider para os componentes do app
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
//hook do expo para carregar fontes personalizadas
import { useFonts } from 'expo-font';
//usado para navegação em pilhas(stack navigation)
import { Stack } from 'expo-router';
//biblioteca do expo para controlar a SplashScreen (tela de abertura)
//import { StatusBar } from 'expo-status-bar';
import * as SplashScreen from "expo-splash-screen";
//hook nativo do react para efeitos colaterais
import {useEffect} from 'react';
//importa a bibblioteca necessaria para criar animações
import 'react-native-reanimated';
//hook customizadopara detectar se o dispositivo esta em modo claro ou escuro
import { useColorScheme } from '@/hooks/useColorScheme';
//componente que habilita o uso de gestos(arastar, deslizar, etc)
import{GestureHandlerRootView} from "react-native-gesture-handler";
//impede que o splash screen desapareça automatiamente
//só sera escondida anualmente quando os recursos terminaremde carregar
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const colorScheme = useColorScheme();
  const [loaded] = useFonts({
    SpaceMono: require('../assets/fonts/SpaceMono-Regular.ttf'),
  });

//assim que as fontes carregarem esconde a splash screen
useEffect(()=>{
  if (loaded){
    SplashScreen.hideAsync();
  }
},[loaded]);
//enquanto as fontes não carregarem, não renderiza nada(retorna null)
  if (!loaded) {
    // Async font loading only occurs in development.
    return null;
  }

  return (
    //componente raiz que garante suporte a gestos
    <GestureHandlerRootView>
      {/*aplica otema do app - aqui esta fixo no tema escuro*/}
      {/*Poderia ser condicional: value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}*/}
    <ThemeProvider value={DarkTheme}>
      <Stack>
        <Stack.Screen name="(index)" options={{ headerShown: false }} />
        <Stack.Screen name="permissions"
        options={{presentation: "modal", headerShown:true}} 
        />
        <Stack.Screen
          name="media"
          options={{presentation:"modal", headerShown: false}}
          />
          <Stack.Screen name="+not-found" options={{presentation: "modal"}}/>
      </Stack>
    </ThemeProvider>
  </GestureHandlerRootView>
  );
}
