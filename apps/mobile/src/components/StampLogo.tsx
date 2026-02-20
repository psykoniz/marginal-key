import React from 'react';
import { View, StyleSheet, ViewStyle, Image } from 'react-native';

interface Props {
  style?: ViewStyle;
}

export default function StampLogo({ style }: Props) {
  return (
    <View style={[styles.logo, style]}>
      <Image
        source={require('../../assets/logo-m.png')}
        style={styles.image}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 40,
    height: 40,
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 10,
  },
  image: {
    width: '100%',
    height: '100%',
  }
});
