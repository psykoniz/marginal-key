import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import TextInputField from '../components/TextInputField';
import OnboardingDots from '../components/OnboardingDots';
import { apiCall } from '../api';
import { useAuthStore } from '../store';
import { Theme } from '../theme';

export default function Login({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const setAuth = useAuthStore(s => s.setAuth);

  const handleLogin = async () => {
    if (!email || !password) return Alert.alert('Erreur', 'Veuillez remplir tous les champs');
    setLoading(true);
    try {
      const data = await apiCall('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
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
        <Text style={styles.title}>SE CONNECTER</Text>

        <View style={styles.form}>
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

          <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
            <Text style={styles.forgotText}>MOT DE PASSE OUBLIÉ ?</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.footer}>
        <PillButton
          title="SE CONNECTER"
          onPress={handleLogin}
          loading={loading}
        />
        <TouchableOpacity onPress={() => navigation.navigate('Register')} style={styles.registerLink}>
          <Text style={styles.registerText}>PAS ENCORE DE COMPTE ? M'INSCRIRE</Text>
        </TouchableOpacity>
        <OnboardingDots total={3} current={1} />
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
  forgotText: {
    color: 'rgba(255, 255, 255, 0.6)',
    fontSize: 10,
    textAlign: 'right',
    marginTop: Theme.spacing.xs,
    letterSpacing: 1,
  },
  footer: {
    paddingBottom: Theme.spacing.xxl,
    gap: Theme.spacing.md,
  },
  registerLink: {
    marginTop: Theme.spacing.sm,
    alignItems: 'center',
  },
  registerText: {
    color: Theme.colors.text,
    fontSize: 10,
    opacity: 0.7,
    letterSpacing: 1,
  },
});
