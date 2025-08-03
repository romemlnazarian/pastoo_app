import { ViewStyle } from "react-native";

export interface TextInputProps {
    title?: string;
    defaultval?: string;
    placehold?: string;
    keyboard?: any;
    textContent?: any;
    line?: number;
    lineheight: boolean;
    maxlength?: number;
    show?: boolean;
    eye?: boolean;
    multi?: boolean | undefined;
    secureTextEntry?: boolean;
    containerStyle?: any;
    inputStyle?: any;
    icon?: any;
    leftIcon?: any;
    icontouch?: any;
    sobmitText?: any;
    titleStyle?: any;
    totalcontainer?: any;
    iconStyle?: any;
    edit?: boolean;
    focus?: boolean;
    multiline?: boolean;
    require?: boolean;
    dirStyle?: 'rtl' | 'ltr';
    value?: string;
}