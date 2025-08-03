import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  BackHandler,
  ImageBackground,
} from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import LogoutModal from '../../Components/LogoutModal/LogoutModal'

const DiscoverIndex = () => {
  const [exit, setexit] = useState(false);
  const { Styles } = StyleComponent()
  const Noexitapp = () => {
    setexit(false);
  };
  return (
    <View>
      <Text>discover</Text>
      {/* <LogoutModal
        visible={exit}
        onLogout={() => exitapp()}
        onHide={() => Noexitapp()}
      /> */}

    </View>
  );
};

export default DiscoverIndex;
