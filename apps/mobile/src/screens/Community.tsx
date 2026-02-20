import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { ChevronLeft } from 'lucide-react-native';

export default function Community({ navigation }: any) {
  return (
    <ScreenContainer style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ChevronLeft color="#FFF" size={24} />
      </TouchableOpacity>
      
      <Text style={styles.title}>COMMUNAUTÉ</Text>
      
      <View style={styles.content}>
        <Text style={styles.comingSoon}>Bientôt disponible dans la V1.1</Text>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  backButton: {
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '300',
    letterSpacing: 2,
    marginBottom: 32,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  comingSoon: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 16,
    letterSpacing: 1,
  },
});
