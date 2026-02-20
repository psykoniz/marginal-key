import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import { CheckCircle } from 'lucide-react-native';

export default function Confirmation({ route, navigation }: any) {
  const { code, advantage } = route.params;

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.content}>
        <CheckCircle color="#00FF00" size={80} style={styles.icon} />
        <Text style={styles.title}>CONFIRMATION</Text>
        <Text style={styles.subtitle}>Avantage utilisé avec succès</Text>
        
        <View style={styles.codeBox}>
          <Text style={styles.codeLabel}>VOTRE CODE</Text>
          <Text style={styles.code}>{code}</Text>
        </View>
        
        <Text style={styles.desc}>Présentez ce code lors de votre achat ou à l'événement.</Text>
      </View>
      
      <View style={styles.footer}>
        <PillButton 
          title="OK" 
          onPress={() => navigation.navigate('Hub')} 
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
  subtitle: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 16,
    marginBottom: 40,
  },
  codeBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
    width: '100%',
    marginBottom: 24,
  },
  codeLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    letterSpacing: 2,
    marginBottom: 8,
  },
  code: {
    color: '#FFFFFF',
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 4,
  },
  desc: {
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
    fontSize: 14,
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  footer: {
    paddingBottom: 40,
  },
});
