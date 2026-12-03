import { ColorButton } from "@/components/button/ColorButton";
import { useState } from "react";
import { Text, TextInput, View } from "react-native";

export default function TabPage2(){
    const [message, setMessage] = useState("")
    const [output, setOutput] = useState<string>()
    const [charCount, setCharCount] = useState(0)

    const outputMsg = (msg: string) => {
        setOutput(msg)
    }
    return (
        <View style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
            <Text>Ako ay sinisipon, badtrip na klima nato</Text>
            <TextInput 
                placeholder="Input any message..."
                value={message}
                onChangeText={(value) => {
                    setMessage(value);
                    setCharCount(value.length)
                }}
                style={{fontSize: 12, borderRadius: 50, paddingHorizontal: 16, paddingVertical: 12, borderBlockColor: "#000", borderStyle: "solid", borderWidth: 1, width: '80%'}}
                multiline
                maxLength={500}
            />
            <Text>Number of characters: {charCount}/500</Text>
            <ColorButton
                label="Send message"
                onPress={()=> outputMsg(message)}
            />
            <Text style={{fontSize: 12}}>{output}</Text>
        </View>
    )
}