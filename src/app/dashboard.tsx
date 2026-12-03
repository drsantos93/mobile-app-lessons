import { ColorButton } from "@/components/button/ColorButton";
import { Link, router } from "expo-router";
import { Text, View, StyleSheet } from "react-native";


export default function Dashboard() {
  return (
    <View style={styles.container}>
      <Text>Edit src/app/index.tsx to edit this screen.</Text>
      {/* Link of expo-router */}
      <Link href="/page-2" style={{fontSize: 20, textDecorationLine: "underline", color: "#00f"}}>
        Go to Page 2
      </Link>
      <ColorButton
        label="Go to Tabbed Navigation Layout"
        onPress={()=> router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
