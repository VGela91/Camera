import * as React from "react";
import {
    StyleSheet,
    Platform,
    View,
    SafeAreaView,
    StatusBar,
    TouchableHighlight,
    Linking,
    Text,
} from "react-native";
import {
    Camera,
    useCameraDevice,
    useCameraDevices,
    useCameraPermission,
} from "react-native-vision-camera";
import {Redirect, useRouter} from "expo-router";
import {ThemedText} from "@/components/ThemedText";
import ObscuroButton from "@/components/ObscuraButton";
import {FontAwesomes} from "@/expo/vector-icons";
import {BlurView} from "expo-blur";
import ExposureControls from "@/components/ExposureControls";

export default function HomeScreen(){
    const {hasPermission}=useCameraPermission();
    const microphonePermission = Camera.getMicrophonePermissionStatus();
    const redirectPermissions = !hasPermission || microPermission === "not-determined";
    
    const device = useCameraDevice("back");
    const router = useRouter();

    if (redirectPermissions) return <Redirect href={"/permissions"}/>;
    if (!device) return <></>;

    return <ThemedText>oi</ThemedText>
}