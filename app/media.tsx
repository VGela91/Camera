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
