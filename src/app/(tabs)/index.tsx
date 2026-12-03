import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function Index(){
    return (
        <View style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
            <Text>Hello World!</Text>
            <Link href="/dashboard" style={{fontSize: 20, textDecorationLine: "underline", color: "#00f"}}>
                Go to Dashboard
            </Link>
        </View>
    )
}