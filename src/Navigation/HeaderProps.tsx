// title, previous, headerLeft, navigation,Addtext,onclick,headerRight
export interface headerprops {
  title?: string;

  pervious?: any;

  icon?: string,

  navigation?: any;

  scene?: any;

  Addtext?: string;

  badge?: boolean;

  textbadge?: string | number;

  arrowright?: boolean

  menu?: boolean

  headerLeft?: () => void;

  headerRight?: () => void;

  onClick?: () => void;

  onClicktwo?: () => void;

  costumeBack?: () => void;


}
