// all custom components props are readied here

import { StyleProp, ViewStyle } from "react-native";

export type BtnProps = {
    label: string;
    color: string; // button background color
    textSize: number; // size of button text
    onPress: () => void; // press event of our button
    style: StyleProp<ViewStyle>
}