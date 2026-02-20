import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import StampLogo from '../components/StampLogo';
import { useAuthStore } from '../store';
import { apiCall } from '../api';

export default function Hub({ navigation }: any) {
  const user = useAuthStore(s => s.user);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    // Check if user has a key
    apiCall('/keys/me').then(keys => {
      setHasKey(keys.length > 0);
    }).catch(console.error);
  }, []);

  return (
    <ScreenContainer style={styles.container}>
      <StampLogo />
      
      <View style={styles.header}>
        <View style={[styles.logoA, { backgroundColor: '#FFF', borderRadius: 4, justifyContent: 'center', alignItems: 'center' }]}>
          <Text style={{ color: '#000', fontSize: 10, fontWeight: 'bold' }}>MARGINAL</Text>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.imageContainer}>
          {/* Placeholder for main image/collection */}
          <View style={styles.placeholderImage}>
            <Text style={styles.placeholderText}>COLLECTION IMAGE</Text>
          </View>
        </View>

        <View style={styles.actions}>
          <PillButton 
            title="LES COLLECTIONS" 
            onPress={() => {}} 
            style={styles.button}
          />
          <PillButton 
            title="MES AVANTAGES" 
            onPress={() => navigation.navigate('Advantages')} 
            style={styles.button}
          />
          <PillButton 
            title="MON PROFIL" 
            onPress={() => navigation.navigate('Menu')} 
            style={styles.button}
          />
          
          {!hasKey && (
            <PillButton 
              title="LIER MA CLÉ" 
              onPress={() => navigation.navigate('LinkKey')} 
              style={[styles.button, styles.highlightButton]}
            />
          )}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.flammesBalance || 0}</Text>
            <Text style={styles.statLabel}>Flammes</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>Événements</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>17</Text>
            <Text style={styles.statLabel}>Classement</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: 20,
  },
  logoA: {
    width: 120,
    height: 40,
    tintColor: '#FFFFFF',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 40,
  },
  imageContainer: {
    width: '100%',
    aspectRatio: 16/9,
    backgroundColor: '#1A1A4A',
    borderRadius: 12,
    marginBottom: 40,
    overflow: 'hidden',
  },
  placeholderImage: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: 'rgba(255,255,255,0.3)',
    letterSpacing: 2,
  },
  actions: {
    gap: 16,
    marginBottom: 40,
  },
  button: {
    width: '100%',
  },
  highlightButton: {
    backgroundColor: '#FF4400', // Example highlight color
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: 24,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    marginTop: 4,
    textTransform: 'uppercase',
  },
});
