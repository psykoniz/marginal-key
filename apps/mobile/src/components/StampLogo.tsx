import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';

interface Props {
  style?: ViewStyle;
}

export default function StampLogo({ style }: Props) {
  return (
    <View style={[styles.logo, style, { backgroundColor: '#FFF', borderRadius: 14, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: '#000' }]}>
      <Text style={{ fontSize: 10, fontWeight: 'bold' }}>M</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  logo: {
    width: 28,
    height: 28,
    position: 'absolute',
    top: 40,
    right: 20,
    zIndex: 10,
  },
});
