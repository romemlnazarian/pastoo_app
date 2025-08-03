import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';
import { connect } from 'react-redux';
import LodingModal from '../Components/LodingModal/LodingModal';
import { useRedux } from '../Redux/useRedux/useRedux';
// import constStyles from "./src/tools/constStyle";
/* -------------------------------------------------------------------------- */
/*                          set component for wrapped                         */
/* -------------------------------------------------------------------------- */

export const container = (WrappedComponent: any) => {
  const hocComponent = ({ ...props }) => {
    const { loadingForLink } = useRedux()
    console.warn({ loadingForLink });

    return (
      <View style={{ flex: 1, backgroundColor: 'transparent' }}>
        <WrappedComponent {...props} />
        {
          loadingForLink &&
          <LodingModal visible={loadingForLink} />
        }
      </View>
    );
  };
  return hocComponent;
};

export default (WrapperComponent: any) =>
  connect(null, null)(container(WrapperComponent));
