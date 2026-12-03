import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    // to change all page to make a uniform look, use the property of Stack screenOptions={}
    <Stack>
      {/* name in Stack.Screen are our app filenames */}
      {/* index.tsx file */}
      <Stack.Screen 
        name="index" 
        options={{ 
          title: "Home Page",
          // title text deco
          headerTitleStyle: {fontWeight: "bold", color: "#f00"},
          // title background deco
          headerStyle: {backgroundColor: "#ff0"}
        }}
      />
    </Stack>
  );
}
