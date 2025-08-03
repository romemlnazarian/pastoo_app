import React, { FC, useMemo } from 'react';
import { View, Text, TouchableOpacity, } from 'react-native';
import { StyleComponent } from '../../../Utils/Styles';
import color from '../../../Utils/Color';
import LinearGradient from 'react-native-linear-gradient';
import Check from 'react-native-vector-icons/AntDesign';
import { favoritesRenderProps } from '../../../PropsType/PropsType';
import { MaterialIndicator } from 'react-native-indicators';
import FastImage from 'react-native-fast-image'

const FavoritePageRender: FC<favoritesRenderProps> = ({ item, onClick, dataid, lang, }) => {
  const { Styles } = StyleComponent()
  return useMemo(() => {
    return (
      <TouchableOpacity
        onPress={() => onClick(item)}
        activeOpacity={0.9}
        style={Styles.favorite}>
        {item.image_thumb !== '' ? (
          <FastImage
            source={{ uri: item.image_thumb }}
            resizeMode={FastImage.resizeMode.stretch}
            style={[Styles.image, { position: 'absolute' }]}
          />
        ) : (
          <MaterialIndicator
            color={color.red}
            size={20}
            style={[Styles.indicator, Styles.margintop]}
          />
        )}
        
        {dataid.includes(item.id) && (
          <View
            style={[
              Styles.circleCheck,
              Styles.marginleft,
              Styles.margintop,
              Styles.justycenter,
            ]}>
            <Check name="check" color={color.white} size={16} />
          </View>
        )
        }
        <LinearGradient
          angle={270}
          colors={[
            'rgba(0,0,0,0)',
            'rgba(0,0,0,0.3)',
            'rgba(0,0,0,0.5)',
            'rgba(0,0,0,0.6)',
          ]}
          style={Styles.favgradiant}>
          <Text
            style={[
              Styles.h4,
              Styles.margintop2,
              lang == 'fa' ? Styles.paddingright : Styles.paddingleft,
              lang == 'fa' ? Styles.textright : Styles.textleft,
              { color: color.white },
            ]}>
            {item.label}
          </Text>
        </LinearGradient>
      </TouchableOpacity>
    );

  }, [item, dataid, onClick])
};

export default FavoritePageRender;
