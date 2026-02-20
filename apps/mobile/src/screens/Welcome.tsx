import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import OnboardingDots from '../components/OnboardingDots';

export default function Welcome({ navigation }: any) {
  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>BIENVENUE</Text>
      </View>
      <View style={styles.footer}>
        <PillButton 
          title="COMMENCER" 
          onPress={() => navigation.navigate('Login')} 
        />
        <OnboardingDots total={3} current={0} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '300',
    letterSpacing: 2,
  },
  footer: {
    paddingBottom: 40,
  },
});
