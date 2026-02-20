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
        <Image
          source={require('../../assets/logo-white.png')}
          style={styles.logoImage}
          resizeMode="contain"
        />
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
  logoImage: {
    width: 320,
    height: 160,
  },
});
