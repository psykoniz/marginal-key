import React from 'react';
import { View, StyleSheet, SafeAreaView, ViewStyle } from 'react-native';

interface Props {
  children: React.ReactNode;
  style?: ViewStyle;
  safeArea?: boolean;
}

export default function ScreenContainer({ children, style, safeArea = true }: Props) {
  const Container = safeArea ? SafeAreaView : View;
  return (
    <Container style={[styles.container, style]}>
      {children}
    </Container>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000033', // Deep blue from reference
  },
});
