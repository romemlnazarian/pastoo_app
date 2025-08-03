import React, { FC } from 'react'
import color from '../../Utils/Color';
import { StyleComponent } from '../../Utils/Styles';
import { Dimensions, ActivityIndicator } from 'react-native'
import { useSelector } from 'react-redux';
const Height = Dimensions.get('screen').height;

interface obj {
   Color?: string,
   top?: number | string
}
const ActivityIndicatorScreen: FC<obj> = ({ Color, top }) => {
   console.log(" ActivityIndicator ");
   const { Styles } = StyleComponent()
   let loading = useSelector((state: any) => state.Load.loading);
   console.log("ActivityIndicator in line 16 loading >> ", loading);
   if(loading == undefined ){
      loading = false; 
   }
   return (
      loading &&
      <ActivityIndicator
         color={Color || color.white}
         size={'large'}
         style={[Styles.indicator, { marginTop: top || 20, }]}
      />
   )
}

export default ActivityIndicatorScreen
