import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import { ChevronLeft } from 'lucide-react-native';
import { apiCall } from '../api';
import { useAuthStore } from '../store';

export default function AdvantageDetail({ route, navigation }: any) {
  const { advantage } = route.params;
  const [loading, setLoading] = useState(false);
  const user = useAuthStore(s => s.user);
  const updateBalance = useAuthStore(s => s.updateBalance);

  const canAfford = (user?.flammesBalance || 0) >= advantage.costFlammes;

  const handleRedeem = async () => {
    if (!canAfford) return Alert.alert('Erreur', 'Pas assez de Flammes');
    
    Alert.alert(
      'Confirmation',
      `Voulez-vous vraiment utiliser ${advantage.costFlammes} Flammes pour cet avantage ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        { 
          text: 'Confirmer', 
          onPress: async () => {
            setLoading(true);
            try {
              const res = await apiCall('/redemptions', {
                method: 'POST',
                body: JSON.stringify({ advantageId: advantage.id })
              });
              updateBalance(-advantage.costFlammes);
              navigation.replace('Confirmation', { code: res.code, advantage });
            } catch (e: any) {
              Alert.alert('Erreur', e.message);
            } finally {
              setLoading(false);
            }
          }
        }
      ]
    );
  };

  return (
    <ScreenContainer style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ChevronLeft color="#FFF" size={24} />
      </TouchableOpacity>
      
      <View style={styles.content}>
        <View style={styles.imagePlaceholder} />
        
        <Text style={styles.title}>{advantage.title}</Text>
        <Text style={styles.cost}>{advantage.costFlammes} Flammes</Text>
        
        <Text style={styles.desc}>{advantage.description}</Text>
      </View>
      
      <View style={styles.footer}>
        <PillButton 
          title="UTILISER" 
          onPress={handleRedeem} 
          loading={loading}
          disabled={!canAfford}
        />
        {!canAfford && (
          <Text style={styles.errorText}>Il vous manque {advantage.costFlammes - (user?.flammesBalance || 0)} Flammes</Text>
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
  content: {
    flex: 1,
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 1,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  cost: {
    fontSize: 20,
    color: '#FF4400',
    fontWeight: 'bold',
    marginBottom: 24,
  },
  desc: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.7)',
    lineHeight: 24,
  },
  footer: {
    paddingBottom: 40,
  },
  errorText: {
    color: '#FF4444',
    textAlign: 'center',
    marginTop: 16,
    fontSize: 12,
  },
});
