import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import { Flame } from 'lucide-react-native';

export default function TapSuccess({ route, navigation }: any) {
  const { points } = route.params || { points: 10 };

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.content}>
        <Flame color="#FF4400" size={80} style={styles.icon} />
        <Text style={styles.title}>TAP VALIDÉ</Text>
        <Text style={styles.points}>+{points} Flammes</Text>
        <Text style={styles.subtitle}>Scellé obtenu</Text>
      </View>
      
      <View style={styles.footer}>
        <PillButton 
          title="VOIR MA RÉCOMPENSE" 
          onPress={() => navigation.replace('Hub')} 
        />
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
  icon: {
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: '300',
    letterSpacing: 2,
    marginBottom: 16,
  },
  points: {
    fontSize: 48,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 16,
  },
  footer: {
    paddingBottom: 40,
  },
});
