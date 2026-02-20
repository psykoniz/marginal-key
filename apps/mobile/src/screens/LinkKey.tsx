import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import TextInputField from '../components/TextInputField';
import { ChevronLeft } from 'lucide-react-native';
import { apiCall } from '../api';

export default function LinkKey({ navigation }: any) {
  const [claimCode, setClaimCode] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLink = async () => {
    if (!claimCode) return Alert.alert('Erreur', 'Veuillez entrer le code');
    setLoading(true);
    try {
      const data = await apiCall('/keys/claim', {
        method: 'POST',
        body: JSON.stringify({ claimCode })
      });
      Alert.alert('Succès', 'Clé liée avec succès!');
      navigation.replace('Hub');
    } catch (e: any) {
      Alert.alert('Erreur', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ChevronLeft color="#FFF" size={24} />
      </TouchableOpacity>
      
      <View style={styles.content}>
        <Text style={styles.title}>LIER MA CLÉ</Text>
        
        <View style={styles.form}>
          <PillButton 
            title="SCANNER LA CLÉ" 
            onPress={() => navigation.navigate('NfcRead')} 
            style={styles.scanBtn}
          />
          
          <Text style={styles.orText}>OU</Text>

          <TextInputField 
            placeholder="Code dans la boîte" 
            value={claimCode} 
            onChangeText={setClaimCode} 
            autoCapitalize="characters"
          />
        </View>
      </View>
      
      <View style={styles.footer}>
        <PillButton 
          title="VALIDER" 
          onPress={handleLink} 
          loading={loading}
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
  backButton: {
    marginTop: 20,
    marginBottom: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '300',
    letterSpacing: 2,
    textAlign: 'center',
    marginBottom: 40,
  },
  form: {
    width: '100%',
    alignItems: 'center',
  },
  scanBtn: {
    backgroundColor: 'rgba(255,255,255,0.1)',
  },
  orText: {
    color: 'rgba(255,255,255,0.5)',
    marginVertical: 24,
    fontSize: 12,
    letterSpacing: 2,
  },
  footer: {
    paddingBottom: 40,
  },
});
