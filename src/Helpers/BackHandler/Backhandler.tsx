import React, { useEffect } from 'react'
import { BackHandler } from 'react-native'
import { useFocusEffect } from '@react-navigation/native'
export const useBackHandler = (handler: any): void => {
  // console.warn('backhandler')
  useFocusEffect(() => {
    const subscription = BackHandler.addEventListener('hardwareBackPress', handler);
    return () => subscription.remove();
  });

}