// this file is to just follow the IDE rules so no red lines produces in our actual page render
// optional, if you can tolerate the red lines

export declare function ColorButton( props: {
    label: string;
    color: string; // button background color
    textSize: number; // size of button text
    onPress: () => void; // press event of our button
    style: StyleProp<ViewStyle>
}): JSX.Element;