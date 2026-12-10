import { ScrollView, Text, View } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { router, useLocalSearchParams } from "expo-router"
import { ColorButton } from "@/components/button/ColorButton"

// use arrow functions for sub-pages
// to get the passed data use useLocalSearchParams of expo-router
const SubPage2 = () =>{
    // need the <datatype | objectDatatype> because TypeScript
    const { msg } = useLocalSearchParams<{msg: string}>()
    return (
        // Place Scrollview inside SafeAreaView
        // In turn, all your parent View is SafeAreaView in future projects
        <SafeAreaView 
            style={{flex: 1, alignItems: "center", paddingHorizontal: 50}}
            edges={['top','bottom', 'right', 'left']} // 'top' | 'bottom' | 'right' | 'left'
        >   

            <ScrollView style={{flex: 1}} contentContainerStyle={{alignItems: 'center'}}>

                <Text style={{fontSize: 16}}>
                    {msg}
                </Text>
            </ScrollView>
            
            <ColorButton
                label="Go back"
                textSize={20}
                onPress={() => router.back()}
            />
        </SafeAreaView>
    )
}

export default SubPage2