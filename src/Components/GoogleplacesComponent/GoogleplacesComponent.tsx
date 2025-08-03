import React from 'react';
import { Platform } from 'react-native';
import { GooglePlacesAutocomplete } from 'react-native-google-places-autocomplete';
import color from '../../Utils/Color';
const GoogleplacesComponent = (props: any) => {
  return (
    <GooglePlacesAutocomplete
      GooglePlacesDetailsQuery={{ fields: "geometry" }}
      fetchDetails={true} // you need this to fetch the details object onPress
      placeholder={props.value == '' ? '' : props.value}
      listViewDisplayed="auto"
      minLength={2}
      query={{
        key: "AIzaSyCgTzMQrkCWVbyjvWnBW3hDyY_hXaiwlK8",
        language: "en", 
      }}
      styles={{
        container: {
          width: '93%',
          alignSelf: 'center',
          zIndex: 20
        },
        textInput: {
          backgroundColor: color.white,
          marginVertical: 5,
          paddingHorizontal: 10,
          height: Platform.OS == 'android' ? 43 : 42,
          borderRadius: 20,
          borderColor: color.border,
          borderWidth: 1,
          alignItems: 'center',
        },
      }}

      onPress={(data: any, details: any = null) => {
        props.adresslocation(data.description)
        props.location(JSON.stringify(details?.geometry?.location))
      }}
      // nearbyPlacesAPI= 'GooglePlacesSearch'
      // debounce={200}
      onFail={(error) => console.error(error)} />
  );
};

export default GoogleplacesComponent;