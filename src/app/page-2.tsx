import { ColorButton } from "@/components/button/ColorButton";
import { Stack, router } from "expo-router";
import { Text, View } from "react-native";

export default function Page2() {
    return (
        <View style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
            {/* if Stack.Screen is inside an App Page, exclude name prop */}
            <Stack.Screen options={{ title: "Page Two", headerStyle:{ backgroundColor: "#00f" }, headerTitleStyle: {color: "#fff"}, headerTintColor: "#fff" }}/>
            <Text>Hello I'm Page two</Text>
            {/* Navigating pages using Buttons */}
            {/* Types of navigating (router from expo-router library):
                1. .navigate | .push = go to the next page while previous pages are stored inside the app's cache/history
                2. .replace = go to the next page but it unmounts the previous page (page is gone in app's cache/history)
            */}

            {/* Buttons changed in expo, NOW you have to design both for ios and android. Create a custom component for this. */}
            <ColorButton 
            label="Go to subpage 1" 
            style={{marginTop: 20}} 
            color="#08f"
            textSize={20}
            onPress={() => router.navigate("/sub-pages/sub-page-1")}
            />
        </View>
    )
}