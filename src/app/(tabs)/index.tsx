import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { Image} from "expo-image"

export default function Index(){
    return (
        <View style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
            {/* <Image 
                source={require("@/assets/images/984.png")}
                contentFit="cover"
                style={StyleSheet.absoluteFill}
            /> */}
            <Text>Hello World!</Text>
            <Link href="/dashboard" style={{fontSize: 20, textDecorationLine: "underline", color: "#00f"}}>
                Go to Dashboard
            </Link>
            <Link href="https://www.youtube.com/watch?v=WAaXyhreMBU" style={{fontSize: 20, textDecorationLine: "underline", color: "#00f"}}>
                Youtube video
            </Link>
        </View>
    )
}