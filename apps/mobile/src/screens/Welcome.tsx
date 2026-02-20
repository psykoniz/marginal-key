import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import StampLogo from '../components/StampLogo';
import OnboardingDots from '../components/OnboardingDots';
import { Theme } from '../theme';

export default function Welcome({ navigation }: any) {
  return (
    <ScreenContainer style={styles.container}>
      <StampLogo />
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
    padding: Theme.spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    color: Theme.colors.text,
    fontWeight: '300',
    letterSpacing: 4,
  },
  footer: {
    paddingBottom: Theme.spacing.xxl,
    gap: Theme.spacing.xl,
  },
});
