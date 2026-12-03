import { Text, View } from "react-native"

// use arrow functions for sub-pages
const SubPage1 = () =>{
    return (
        <View style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
            <Text style={{fontSize: 30}}>
                Sub Page One
            </Text>
        </View>
    )
}

export default SubPage1