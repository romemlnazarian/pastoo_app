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


const DiscoverIndex = () => {
  const [exit, setexit] = useState(false);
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
