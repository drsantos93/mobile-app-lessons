import { ColorButton } from "@/components/button/ColorButton";
import { Stack, router } from "expo-router";
import { useState } from "react";
import { Text, View } from "react-native";
import { RadioButton } from "react-native-paper";

export default function Page2() {
  const [selected, setSelected] = useState("");
  const [outputSelected, setOutputSelected] = useState("");
  return (
    <View style={{ flex: 1, alignItems: "center", marginTop: 20 }}>
      {/* if Stack.Screen is inside an App Page, exclude name prop */}
      <Stack.Screen
        options={{
          title: "Page Two",
          headerStyle: { backgroundColor: "#00f" },
          headerTitleStyle: { color: "#fff" },
          headerTintColor: "#fff",
        }}
      />
      <Text>Hello I'm Page two</Text>
      {/* Navigating pages using Buttons */}
      {/* Types of navigating (router from expo-router library):
                1. .navigate | .push = go to the next page while previous pages are stored inside the app's cache/history
                2. .replace = go to the next page but it unmounts the previous page (page is gone in app's cache/history)
            */}

      {/* Buttons changed in expo, NOW you have to design both for ios and android. Create a custom component for this. */}
      <ColorButton
        label="Go to subpage 1"
        style={{ marginTop: 20 }}
        color="#08f"
        textSize={20}
        onPress={() => router.navigate("/sub-pages/sub-page-1")}
      />
      <View style={{ width: "90%", marginTop: 20, alignItems: "center" }}>
        <Text style={{ fontSize: 20, fontWeight: "bold" }}>
          =======Radio buttons=======
        </Text>
        <RadioButton.Group onValueChange={setSelected} value={selected}>
            {Array.from({length: 5}, (_, index)=> (
                <RadioButton.Item 
                key={index}
                label={`Item ${index + 1}`} 
                value={`item${index + 1}`}
                position="leading" />
            ))}
        </RadioButton.Group>
        <ColorButton
            label="Get Selected"
            onPress={() => setOutputSelected(selected)}
        />
        <Text style={{fontSize:50, marginTop: 20}}>{outputSelected}</Text>
      </View>
    </View>
  );
}
