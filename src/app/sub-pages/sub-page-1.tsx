import { ColorButton } from "@/components/button/ColorButton"
import { router, Stack } from "expo-router"
import { useState } from "react"
import { ScrollView, Text, View } from "react-native"
import {TextInput} from 'react-native-paper'

// use arrow functions for sub-pages
const SubPage1 = () =>{
    const [counter, setCounter] = useState(1)
    const [message, setMessage] = useState("")
    // const [msgToSend, setMsgToSend] = useState("")

    const sendData = () => {
        // setMsgToSend(message)
        // send data through a parameter
        // $_GET() 
        // /sub-page-2?msg=value&variable2=value
        // /sub-page-2?msg="{"ok": "false", "msg": "haiya"}"
        router.push({
            pathname: "/sub-pages/sub-page-2", 
            params:{msg: message}
        });
    }

    return (
        <ScrollView style={{flex: 1}} contentContainerStyle={{ alignItems: "center", marginTop: 20}}>
            {/* dynamic app header title */}
            <Stack.Screen options={{title: `Current count #: ${counter}`}} />
            <Text style={{fontSize: 30}}>
                Sub Page One
            </Text>
            <TextInput 
                label="Enter any message"
                multiline
                style={{width: '90%'}}
                value={message}
                // onChangeText={setMessage}
                onChangeText={(val) => {
                    setMessage(val)
                }}
                mode="outlined"
                outlineColor="#06f" // for mode="outlined"
                activeOutlineColor="#06f" // for mode="outlined"
                underlineColor="#f40" // for mode="flat"
                activeUnderlineColor="#f40" // for mode="flat"
            />

            {/* <Text>
                {msgToSend}
            </Text> */}
            <ColorButton
                label="Send message to sub-page 2"
                style={{marginTop: 20}}
                textSize={20}
                onPress={sendData}
                color="#00f"
            />
             <ColorButton
                label="+ 1 to title"
                style={{marginTop: 20, marginBottom: 70}}
                textSize={20}
                onPress={() => setCounter(counter + 1)}
                color="#f80"
            />
        </ScrollView>
    )
}

export default SubPage1