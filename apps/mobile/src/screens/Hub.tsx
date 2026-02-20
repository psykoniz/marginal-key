import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import StampLogo from '../components/StampLogo';
import { useAuthStore } from '../store';
import { apiCall } from '../api';
import { Theme } from '../theme';

const { width } = Dimensions.get('window');

export default function Hub({ navigation }: any) {
  const user = useAuthStore(s => s.user);
  const [hasKey, setHasKey] = useState(false);

  useEffect(() => {
    apiCall('/keys/me').then(keys => {
      setHasKey(keys.length > 0);
    }).catch(console.error);
  }, []);

  return (
    <ScreenContainer style={styles.container} safeArea={false}>
      <StampLogo />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Image
            source={require('../../assets/logo-white.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.heroSection}>
          <Image
            source={{ uri: 'https://placeholder.com/character-nft.png' }}
            style={styles.heroImage}
            resizeMode="cover"
          />
        </View>

        <View style={styles.actions}>
          <PillButton
            title="LES COLLECTIONS"
            onPress={() => { }}
          />
          <PillButton
            title="MES AVANTAGES"
            onPress={() => navigation.navigate('Advantages')}
          />
          <PillButton
            title="MON PROFIL"
            onPress={() => navigation.navigate('Menu')}
          />

          {!hasKey && (
            <PillButton
              title="LIER MA CLÉ"
              onPress={() => navigation.navigate('LinkKey')}
              style={styles.highlightButton}
            />
          )}
        </View>

        <View style={styles.statsRow}>
          <TouchableOpacity
            style={styles.statItem}
            onPress={() => navigation.navigate('Balance')}
          >
            <Text style={styles.statValue}>{user?.flammesBalance || 0}</Text>
            <Text style={styles.statLabel}>FLAMMES</Text>
          </TouchableOpacity>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>ÉVÉNEMENTS</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>17</Text>
            <Text style={styles.statLabel}>CLASSEMENT</Text>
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
  scrollContent: {
    paddingBottom: Theme.spacing.xxl,
  },
  header: {
    alignItems: 'center',
    marginTop: 60,
    marginBottom: Theme.spacing.md,
  },
  logo: {
    width: 220,
    height: 88,
  },
  heroSection: {
    width: width,
    height: width * 1.1,
    backgroundColor: '#000033',
    marginBottom: Theme.spacing.xl,
    overflow: 'hidden',
  },
  heroImage: {
    flex: 1,
    width: '100%',
  },
  actions: {
    paddingHorizontal: Theme.spacing.lg,
    gap: Theme.spacing.md,
    marginBottom: Theme.spacing.xxl,
  },
  highlightButton: {
    backgroundColor: Theme.colors.accent,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.1)',
    paddingTop: Theme.spacing.lg,
    marginHorizontal: Theme.spacing.lg,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: Theme.colors.text,
    fontSize: 22,
    fontWeight: 'bold',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 9,
    marginTop: 4,
    letterSpacing: 1,
  },
});
