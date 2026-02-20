import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import TextInputField from '../components/TextInputField';
import { ChevronLeft } from 'lucide-react-native';

export default function ForgotPassword({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!email) return Alert.alert('Erreur', 'Veuillez entrer votre email');
    setLoading(true);
    try {
      // Mock API call
      await new Promise(r => setTimeout(r, 1000));
      Alert.alert('Succès', 'Un email de réinitialisation a été envoyé.');
      navigation.goBack();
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
        <Text style={styles.title}>MOT DE PASSE OUBLIÉ</Text>
        
        <View style={styles.form}>
          <TextInputField 
            placeholder="email" 
            value={email} 
            onChangeText={setEmail} 
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>
      </View>
      
      <View style={styles.footer}>
        <PillButton 
          title="ENVOYER" 
          onPress={handleSend} 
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
  },
  footer: {
    paddingBottom: 40,
  },
});
