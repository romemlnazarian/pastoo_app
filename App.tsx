import 'react-native-gesture-handler'
import React, {useEffect,useState} from 'react';
import {SafeAreaView, StatusBar, TextInput, Text,Linking, Alert} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {AppNavigator} from './src/Navigation/Navigation';
import Toast from 'react-native-toast-message';
import {toastConfig} from './src/Components/Toast/toast.config';
import {Provider} from 'react-redux';
import {persistStore} from 'redux-persist';
import {PersistGate} from 'redux-persist/integration/react';
import {store} from './src/Redux/store/Store';
import {enableScreens} from 'react-native-screens';
import {I18nManager, View} from 'react-native';
import RNRestart from 'react-native-restart';
import {StyleComponent} from './src/Utils/Styles';
import {LogBox} from 'react-native';
import {Language} from './src/Utils/Language/i18n';
import color from './src/Utils/Color';
// LogBox.ignoreLogs(['new NativeEventEmitter']); // Ignore log notification by message
LogBox.ignoreAllLogs(); //Ignore all log notifications





const App = () => {




  const {Styles} = StyleComponent()
  /******************  allowFontScaling  **********************/
  Text.defaultProps = Text.defaultProps || {};
  Text.defaultProps.allowFontScaling = false;
  TextInput.defaultProps = TextInput.defaultProps || {};
  TextInput.defaultProps.allowFontScaling = false;
  /******************  allowFontScaling  **********************/
  

  useEffect(() => {
    if (I18nManager.isRTL) {
      I18nManager.allowRTL(true);
    }
  }, []);
  let persiststore = persistStore(store);
  return (
    <SafeAreaView style={Styles.container}>
      <StatusBar backgroundColor={color.darkGray} barStyle='default'/>
      <Provider store={store}>
        <PersistGate loading={null} persistor={persiststore}>
            <AppNavigator />
          <Toast config={toastConfig} ref={ref => Toast.setRef(ref)} />
        </PersistGate>
      </Provider>
    </SafeAreaView>
  );
};

export default App;
