import { Button } from "@expo/ui/swift-ui";
import { buttonStyle, tint } from "@expo/ui/swift-ui/modifiers";
import { Text, Host } from "@expo/ui";
import { BtnProps } from "../component-vars";
// do not use export default, export only on custom components
export const ColorButton = ({ label, color, textSize, onPress, style }: BtnProps) => {
    return (
        <Host matchContents style={style}>
            <Button onPress={onPress} modifiers={[buttonStyle('borderedProminent'), tint(color)]}>
                <Text textStyle={{fontSize: textSize}}>{label}</Text>
            </Button>
        </Host>
    )
};