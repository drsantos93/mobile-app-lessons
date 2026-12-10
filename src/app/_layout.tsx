import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    // to change all page to make a uniform look, use the property of Stack screenOptions={}
    <Stack>
      {/* name in Stack.Screen are our app filenames */}
      {/* index.tsx file */}
      <Stack.Screen 
        name="dashboard" 
        options={{ 
          title: "Dashboard",
          // title text deco
          headerTitleStyle: {fontWeight: "bold", color: "#f00"},
          // title background deco
          headerStyle: {backgroundColor: "#ff0"}
        }}
      />
      <Stack.Screen name="sub-pages/sub-page-2" options={{headerShown: false}}/>
      <Stack.Screen name="(tabs)" options={{headerShown: false}}/>
    </Stack>
  );
}
