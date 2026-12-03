import { Host, Text } from "@expo/ui"; // native text for both android and ios (liquid glass)
import { Button } from "@expo/ui/jetpack-compose"; // exclusive button for android
// all components in @expo/ui needs a host

// set the props of Buttons
import { BtnProps } from "../component-vars";

// render the button
// function must have a destructured parameters
// do not use export default, export only on custom components
export const ColorButton = ({ label, color, textSize, onPress, style }: BtnProps) => {
    return (
        <Host matchContents style={style}>
            <Button onClick={onPress} colors={{containerColor: color, contentColor: "#FFF"}}>
                <Text textStyle={{fontSize: textSize}}>{label}</Text>
            </Button>
        </Host>
    )
}
