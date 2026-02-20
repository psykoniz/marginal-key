import React, { useEffect } from 'react';
import { View, StyleSheet, Image } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import StampLogo from '../components/StampLogo';

export default function Splash({ navigation }: any) {
  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.replace('Welcome');
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <ScreenContainer style={styles.container}>
      <StampLogo />
      <View style={styles.center}>
        <View style={[styles.logoA, { backgroundColor: '#FFF', borderRadius: 8, justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={{ color: '#000', fontWeight: 'bold' }}>MARGINAL</Text>
        </View>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoA: {
    width: 200,
    height: 100,
    tintColor: '#FFFFFF', // Assuming white logo on blue
  },
});
