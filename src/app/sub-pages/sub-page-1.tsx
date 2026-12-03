import { ColorButton } from "@/components/button/ColorButton"
import { router, Stack } from "expo-router"
import { useState } from "react"
import { Text, View } from "react-native"

// use arrow functions for sub-pages
const SubPage1 = () =>{
    const [counter, setCounter] = useState(1)
    return (
        <View style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
            {/* dynamic app header title */}
            <Stack.Screen options={{title: `Current count #: ${counter}`}} />
            <Text style={{fontSize: 30}}>
                Sub Page One
            </Text>
            <ColorButton
                label="Go to subpage 2"
                style={{marginTop: 20}}
                textSize={20}
                onPress={() => router.replace("/sub-pages/sub-page-2")}
                color="#00f"
            />
             <ColorButton
                label="+ 1 to title"
                style={{marginTop: 20}}
                textSize={20}
                onPress={() => setCounter(counter + 1)}
                color="#f80"
            />
        </View>
    )
}

export default SubPage1