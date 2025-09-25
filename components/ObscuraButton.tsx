//importa tipos para definir propriedades de componentes em React
import { Colors } from "@/constants/Colors";
import { Ionicons } from "@expo/vector-icons";
import { ComponentProps } from "react";
import {
    StyleProp,
    StyleSheet,
    Text,
    TouchableOpacity,
    ViewStyle,
} from "react-native";

interface ObscuraButtonProps {
    onPress:()=> void;
    title?: string;
    iconName?: ComponentProps<typeof Ionicons>["name"];
    containerStyle?:StyleProp<ViewStyle>;
    iconSize?: number;
}

export default function ObscuraButton({
    onPress,
    iconName,
    title,
    containerStyle,
    iconSize,
}: ObscuraButtonProps){
    return (
        <TouchableOpacity
            onPress={onPress}
            style={[
                style.container,
                {
                    backgroundColor: Colors.dark.background,
                    borderRadius:title?6:40,
                    alignSelf:"flex-star",
                },
                containerStyle,
            ]}
        >
            {iconName &&(
                <Ionicons name={IconName}size={iconSize ?? 28} color={"white"}/>
            )}
            {title ?(
                <Text
                    style={{
                        fontSize:14,
                        fontWeight: "600",
                        color:"white",
                    }}
                >
                        {title}
                    </Text>
            ): null}
        </TouchableOpacity>
    );
}

const style = StyleSheet.create({
    container: {
        padding: 7,
        borderRadius: 40,
        flexDirection: "row",
        alignItems:"center",
        gap:7,
    },
});