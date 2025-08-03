import Toast from 'react-native-toast-message';

export const ToastFunction = (title: string, text: string, type: string) => {
  return (
    Toast.show({
      text1: title,
      text2: text,
      type: type,
    })
  )
}

