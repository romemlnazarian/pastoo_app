import React from 'react';
import { Text } from 'react-native';
import { StyleComponent } from '../../Utils/Styles';
import color from '../../Utils/Color';
import LinearGradient from 'react-native-linear-gradient';
import WrappedComponent from '../../HOC/Container';
import { SplashLogic } from '../../Logic/AuthLogic/SplashLogic';

const Splash = () => {
  const { Styles } = StyleComponent();
  SplashLogic()

  return (
    <LinearGradient
      colors={[color.blue, color.purple]}
      style={[Styles.container, Styles.justycenter]}>
      <Text style={[Styles.h1, Styles.marginbottom, { color: color.white }]}>
        Pastoo App
      </Text>
    </LinearGradient>
  );
};

export default WrappedComponent(Splash);
