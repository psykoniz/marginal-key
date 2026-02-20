import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import TextInputField from '../components/TextInputField';
import OnboardingDots from '../components/OnboardingDots';
import { apiCall } from '../api';
import { useAuthStore } from '../store';
import { Theme } from '../theme';

export default function Register({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore(s => s.setAuth);

  const handleRegister = async () => {
    if (!email || !password || !displayName) return Alert.alert('Erreur', 'Veuillez remplir tous les champs');
    setLoading(true);
    try {
      const data = await apiCall('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, displayName })
      });
      await setAuth(data.token, data.user);
      navigation.replace('Hub');
    } catch (e: any) {
      Alert.alert('Erreur', e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>M'INSCRIRE</Text>

        <View style={styles.form}>
          <TextInputField
            placeholder="PSEUDO"
            value={displayName}
            onChangeText={setDisplayName}
          />
          <TextInputField
            placeholder="EMAIL"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <TextInputField
            placeholder="MOT DE PASSE"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />
        </View>
      </View>

      <View style={styles.footer}>
        <PillButton
          title="SUIVANT"
          onPress={handleRegister}
          loading={loading}
        />
        <TouchableOpacity onPress={() => navigation.navigate('Login')} style={styles.loginLink}>
          <Text style={styles.loginText}>DÉJÀ UN COMPTE ? SE CONNECTER</Text>
        </TouchableOpacity>
        <OnboardingDots total={3} current={2} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: Theme.spacing.lg,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    color: Theme.colors.text,
    fontWeight: '300',
    letterSpacing: 4,
    textAlign: 'center',
    marginBottom: Theme.spacing.xxl,
  },
  form: {
    width: '100%',
    gap: Theme.spacing.sm,
  },
  footer: {
    paddingBottom: Theme.spacing.xxl,
    gap: Theme.spacing.md,
  },
  loginLink: {
    marginTop: Theme.spacing.sm,
    alignItems: 'center',
  },
  loginText: {
    color: Theme.colors.text,
    fontSize: 10,
    opacity: 0.7,
    letterSpacing: 1,
  },
});
