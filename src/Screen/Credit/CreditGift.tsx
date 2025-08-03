import React from 'react';
import { View, TouchableOpacity, Text, ScrollView } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import CustombtnComponent from '../../Components/BtnComponent/CustombtnComponent';
import { CreditGiftLogic } from '../../Logic/CreditLogic/CreditGiftLogic';
import Divider from '../../Components/Divider/divider';
import InvireFrined from '../../assets/SVG/invitefriend.svg';
import InvireFrinedEnglish from '../../assets/SVG/InvireFrinedEnglish.svg';
import Copy from 'react-native-vector-icons/Ionicons';
import { Language } from '../../Utils/Language/i18n';

const CreditGift = () => {
  const { Direction, lang, onSobmit, copybtn, credit } = CreditGiftLogic();
  const { Styles } = StyleComponent()

  return (
    <ScrollView style={Styles.container}>
      <Divider lineColor="transparent" />
      <Text
        style={[
          Styles.halfwidth,
          Styles.alignself,
          Styles.h4,
          Styles.textalign,
        ]}>
        {Language.invite_points}
      </Text>
      <Divider lineColor="transparent" />
      <Divider lineColor="transparent" />
      {lang == 'fa' ? <InvireFrined /> : <InvireFrinedEnglish />}
      <Divider lineColor="transparent" />
      <Divider lineColor="transparent" marginTop={5} />
      <Text
        style={[
          Styles.halfwidth,
          Styles.alignself,
          Styles.h4,
          Styles.textalign,
          { color: color.purple },
        ]}>
        {Language.invitecode}
      </Text>

      <View
        style={[
          Styles.btnCard,
          Styles.margintop2,
          Styles.justycenter,
          { width: '50%', backgroundColor: color.purpleopacity },
        ]}>
        <TouchableOpacity
          onPress={() => copybtn()}
          style={[
            Direction == 'left' ? { right: 10 } : { left: 10 },
            { position: 'absolute' },
          ]}>
          <Copy name="copy-outline" size={20} color={color.purple} />
        </TouchableOpacity>

        <Text
          style={[
            Styles.h4,
            {
              color: color.purple,
            },
          ]}>
          {credit}
        </Text>
      </View>
      <Divider lineColor="transparent" />
      <Divider lineColor="transparent" />
      <CustombtnComponent
        titleStyle={{ fontSize: 16, color: color.white }}
        btnstyle={{ width: '90%' }}
        onClick={() => onSobmit()}
        title={Language.invitefriend}
        active={false}
      />
    </ScrollView>
  );
};

export default CreditGift;
