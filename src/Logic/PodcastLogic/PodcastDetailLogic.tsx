import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useNavigation } from '@react-navigation/native';
import { useBackHandler } from '../../Helpers/BackHandler/Backhandler';
import { useAudioHelper } from '../../Helpers/audio-helpers';
import { PodCastRenderProps } from '../../Components/RenderComponent/PodCastRender/PodCastRenderProps';
import Share from 'react-native-share';
import color from '../../Utils/Color'
import ShareIcon from 'react-native-vector-icons/Ionicons'
import { StyleComponent } from '../../Utils/Styles';


export const PodcastDetailLogic = (route: any) => {
  const { Styles, Height } = StyleComponent()
  const lang = useSelector((state: any) => state.Lang.Language);
  const navigation = useNavigation();
  const item = route?.route?.params?.podcastItem
  const [Color, setColor] = useState<string>('white');
  useEffect(() => {
    navigation.setOptions({
      pervious: (
        <ShareIcon name='ios-share-social' size={22} color={color.black} />
      ),
      badge: true,
      onClick: () => console.log('1'),
    });
  }, []);

  const player = useAudioHelper({
    listSounds: [
      {
        type: 'network',
        path: item.audio,
        // path: item.sond,

        name: 'Tropic - Anno Domini Beats',
      },
    ],
    timeRate: 15,
    isLogStatus: true,
  });

  useBackHandler(onBackPress);
  function onBackPress() {
    player.stop()
    navigation.goBack()
    return true;
  }
  const sharebtn = async () => {

    const shareoption = {
      message: item.business_name.S,
      url: `data:image/png;base64,`,
    };
    Share.open(shareoption)
      .then(res => {
        console.log(res);
      })
      .catch(err => {
        err && console.log(err);
      });
  };

  const sobmit = (item: PodCastRenderProps) => {

  }
  const faveorite = () => {

  }

  return {
    lang,
    item,
    player,
    sobmit,
    Styles,
    Color,
    Height,
    faveorite, sharebtn,
    // sharebtn
  };
};
