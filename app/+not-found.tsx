//importa link e stack do expo-router: essencial para comunicação da biblioteca
//Link: usado para navegar entre rotas
//Stack: permite definir configurações da tela atual nanavegação em pilha
import { Link, Stack } from 'expo-router';

//importa para criar estilos nativos
import { StyleSheet } from 'react-native';

//importa componentes customizados que aplicam tema
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

//componente principalde tela "not-found"
export default function NotFoundScreen() {
  return (
    <>
      <Stack.Screen options={{ title: 'Oops!' }} />
      <ThemedView style={styles.container}>
        <ThemedText type="title">Essa tela não existe.</ThemedText>
        <Link href="/" style={styles.link}>
          <ThemedText type="link">Volte para tela inicial!</ThemedText>
        </Link>
      </ThemedView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});
