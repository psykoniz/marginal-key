import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { useAuthStore } from '../store';
import { X } from 'lucide-react-native';
import { Theme } from '../theme';

export default function Menu({ navigation }: any) {
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigation.replace('Welcome');
  };

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MON COMPTE</Text>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
          <X color="#FFF" size={32} />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image
              source={{ uri: 'https://placeholder.com/avatar.png' }}
              style={styles.avatar}
            />
          </View>
          <Text style={styles.userName}>{user?.displayName?.toUpperCase() || 'ANONYME'}</Text>
          <Text style={styles.userRole}>Membre Marginal Key</Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>{user?.flammesBalance || 0}</Text>
            <Text style={styles.statLabel}>FLAMMES</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>2</Text>
            <Text style={styles.statLabel}>ÉVÉNEMENTS</Text>
          </View>
          <View style={styles.statItem}>
            <Text style={styles.statValue}>17</Text>
            <Text style={styles.statLabel}>CLASSEMENT</Text>
          </View>
        </View>

        <View style={styles.menuLinks}>
          <TouchableOpacity onPress={() => navigation.navigate('History')}>
            <Text style={styles.menuLink}>HISTORIQUE</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => navigation.navigate('MyKey')}>
            <Text style={styles.menuLink}>MA CLÉ</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleLogout}>
            <Text style={[styles.menuLink, { color: Theme.colors.accent }]}>DÉCONNEXION</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Theme.spacing.lg,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: Theme.spacing.xl,
  },
  headerTitle: {
    color: Theme.colors.text,
    fontSize: 18,
    fontWeight: '300',
    letterSpacing: 2,
  },
  closeBtn: {
    padding: 4,
  },
  content: {
    alignItems: 'center',
    paddingTop: Theme.spacing.xl,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: Theme.spacing.xxl,
  },
  avatarContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1A1A4A',
    marginBottom: Theme.spacing.md,
    overflow: 'hidden',
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  userName: {
    color: Theme.colors.text,
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 2,
  },
  userRole: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    borderTopWidth: 1,
    borderBottomWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    paddingVertical: Theme.spacing.lg,
    marginBottom: Theme.spacing.xxl,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    color: Theme.colors.text,
    fontSize: 18,
    fontWeight: 'bold',
  },
  statLabel: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 9,
    marginTop: 4,
  },
  menuLinks: {
    width: '100%',
    alignItems: 'center',
    gap: Theme.spacing.xl,
  },
  menuLink: {
    color: Theme.colors.text,
    fontSize: 16,
    letterSpacing: 2,
    fontWeight: '300',
  },
});
