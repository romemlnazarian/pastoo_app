import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { MovieListRenderProps } from '../../Components/RenderComponent/MovieRender/MovieListRenderProps';
import Share from 'react-native-vector-icons/Ionicons'
import color from '../../Utils/Color'
import { Platform } from 'react-native'

export const MovieDetailLogic = (route: any) => {
  const lang = useSelector((state: any) => state.Lang.Language);
  const navigation = useNavigation();
  const detailitem = route?.route?.params.MovieDetail
  useEffect(() => {
    navigation.setOptions({
      pervious: <Share name='ios-share-social' size={22} color={color.darkGray} />,
      arrowright: true,
      title: false,
      onClick: () => sharebtn(),
    });

  }, []);
  const sobmit = (item: MovieListRenderProps) => {

  }
  const sharebtn = () => {

  }
  const play = (item: number) => {
    if (Platform.OS === 'android') {
      navigation.navigate('videoandroid', { uri: item })
    } else {
      navigation.navigate('videoios', { uri: item })

    }
  }
  return {
    lang,
    sobmit,
    detailitem,
    play,
  };
};
