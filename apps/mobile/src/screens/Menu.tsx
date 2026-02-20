import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { useAuthStore } from '../store';
import { X } from 'lucide-react-native';

export default function Menu({ navigation }: any) {
  const logout = useAuthStore(s => s.logout);

  const handleLogout = () => {
    logout();
    navigation.replace('Welcome');
  };

  const menuItems = [
    { label: 'Accueil', route: 'Hub' },
    { label: 'Ma Clé', route: 'MyKey' },
    { label: 'Avantages', route: 'Advantages' },
    { label: 'Événements', route: 'Events' },
    { label: 'Historique', route: 'History' },
    { label: 'Communauté', route: 'Community' },
  ];

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeBtn}>
          <X color="#FFF" size={32} />
        </TouchableOpacity>
      </View>

      <View style={styles.menuList}>
        {menuItems.map((item, idx) => (
          <TouchableOpacity 
            key={idx} 
            style={styles.menuItem}
            onPress={() => navigation.navigate(item.route)}
          >
            <Text style={styles.menuText}>{item.label.toUpperCase()}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
        <Text style={styles.logoutText}>DÉCONNEXION</Text>
      </TouchableOpacity>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  header: {
    alignItems: 'flex-end',
    marginTop: 20,
  },
  closeBtn: {
    padding: 8,
  },
  menuList: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 32,
  },
  menuItem: {
    paddingVertical: 8,
  },
  menuText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '300',
    letterSpacing: 2,
  },
  logoutBtn: {
    alignItems: 'center',
    paddingBottom: 40,
  },
  logoutText: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    letterSpacing: 1,
  },
});
