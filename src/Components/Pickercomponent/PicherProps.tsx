import { ViewStyle } from 'react-native';

export interface PicherProps {
  Title?: string;

  name?: string;

  title?: string;

  list?: any[];

  value?: string;

  type?: string;

  onClose?: any;

  width: number | string;

  btnstyle?: ViewStyle;

  marginTop?: number;

  disable?: boolean
}
