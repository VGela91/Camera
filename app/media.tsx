//importa do expo-router:
//Link: cria links de navegação
//Stack: manipula opções da tela - não estamos utilizando diretamente
//useLocalSeachParams: pega prâmetros passados pela rota(ex: ?media=...&type=...)
//useRouter: permite navegação programatica (ex: voltar, avançar, etc.)
import{Link, Stack, useLocalSearchParams, useRouter} from "expo-router";

import{Alert, Image, StyleSheet} from "react-native"

import{ThemedText} from "@/components/ThemedText";
import{ThemedView} from "@/components/ThemedView";

import ObscuraButton from "@/components/ObscuraButton";

import { saveToLibraryAsync } from "expo-media-library";

export default function MediaScreen(){

    const {media, type} = useLocalSearchParams();
    const router = userouter();

    console.log(media, type);

    return(
        <ThemedView style= {styles.container}>
            {
            type === "photo"?(
                <image
                    source={{url:`file://${media}`}}
                    style={{width: "100%", height: "80%", resizeMode: "contain"}}
                    />
            ):null
                //<Video source={{url: media}} style={{width:"100%", height: "100%"}}/>
            }
            <ObscuraButton
                title="Salvar na galeria"
                containerStyle= {{alignSelf: "center"}}
                onPress={async () =>{
                    saveToLibraryAsync(media as string);

                    Alert.alert("Salvo na geleria!");
                    router.back();
                }}
            />
            <Link href="/"style={styles.link}>
                <ThemedText type="link">Deletar e voltar a tela inicial.</ThemedText>
            </Link>
        </ThemedView>
    );
}
//StyleSheet
Const styles=StyleSheet.create({
    container: {
        flex:1,
        padding:20,
    },
    link:{
        marginTop:15,
        paddingVertical:15,
        alignSelf:"center"
    },
});