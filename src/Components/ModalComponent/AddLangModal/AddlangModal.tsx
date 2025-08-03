import React, { FC } from 'react';
import { View, TouchableOpacity } from 'react-native';
import color from '../../../Utils/Color';
import { StyleComponent } from '../../../Utils/Styles';
import { AddlangModalprops } from './AddlangModalprops';
import { useSelector, useDispatch } from 'react-redux';
import ArrowDown from 'react-native-vector-icons/AntDesign';
import FastImage from 'react-native-fast-image';
import Unitedkingdom from '../../../assets/SVG/united_kingdom.svg';
import Iran from '../../../assets/SVG/iran.svg';

const AddlangModal: FC<AddlangModalprops> = ({
  hide,
  selectlangchange,
  addingbtnchange,
  addlang,
  containerStyles
}) => {
  const disable = useSelector((state: any) => state.Load.disable);
  const { Styles } = StyleComponent()

  return (
    <View
      style={{
        backgroundColor: hide == false ? 'none' : color.white,
        height: hide == false ? 30 : 73,
        alignItems: 'center',
        position: 'absolute',
        bottom: hide == false ? 12 : 10,
        left: 25,
        borderRadius: 9,
        justifyContent: hide == false ? 'flex-end' : 'space-around',
        borderWidth: hide == false ? 0 : 1,
        borderColor: hide == false ? 'none' : color.border,
        marginLeft: '5%',
        zIndex: 10,
        ...containerStyles
      }}>
      {hide && (
        <TouchableOpacity onPress={() => addingbtnchange()}>
          {addlang == 'en' ? <Iran /> : <Unitedkingdom />}
        </TouchableOpacity>
      )}
      {hide && (
        <View
          style={{ width: '60%', height: 1, backgroundColor: color.border }}
        />
      )}
      <TouchableOpacity
        disabled={disable}
        onPress={() => selectlangchange()}
        style={[
          addlang == 'fa' ? Styles.rowtotal : Styles.rowSpaceReverse,
          {
            height: 25,
          },
        ]}>
        {!hide && (
          <ArrowDown
            name="caretdown"
            size={8}
            color={color.darkGray}
            style={{ marginHorizontal: 5 }}
          />
        )}
        {addlang == 'en' ? <Unitedkingdom /> : <Iran />}
      </TouchableOpacity>
    </View>
  );
};

export default AddlangModal;
