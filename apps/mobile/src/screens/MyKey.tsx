import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { ChevronLeft, Key } from 'lucide-react-native';
import { apiCall } from '../api';

export default function MyKey({ navigation }: any) {
  const [keys, setKeys] = useState<any[]>([]);

  useEffect(() => {
    apiCall('/keys/me').then(setKeys).catch(console.error);
  }, []);

  return (
    <ScreenContainer style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ChevronLeft color="#FFF" size={24} />
      </TouchableOpacity>
      
      <Text style={styles.title}>MA CLÉ</Text>
      
      <View style={styles.content}>
        {keys.length > 0 ? (
          keys.map(key => (
            <View key={key.id} style={styles.keyCard}>
              <Key color="#FFF" size={48} style={styles.icon} />
              <Text style={styles.keyId}>{key.keyPublicId}</Text>
              <Text style={styles.status}>Liée le {new Date(key.claimedAt).toLocaleDateString()}</Text>
            </View>
          ))
        ) : (
          <Text style={styles.empty}>Aucune clé liée.</Text>
        )}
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
    alignItems: 'center',
    paddingTop: 40,
  },
  keyCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    padding: 32,
    borderRadius: 16,
    alignItems: 'center',
    width: '100%',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
  },
  icon: {
    marginBottom: 24,
  },
  keyId: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 8,
  },
  status: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 14,
  },
  empty: {
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
  },
});
