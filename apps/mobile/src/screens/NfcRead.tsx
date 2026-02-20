import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, Platform } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import { apiCall } from '../api';
import { useAuthStore } from '../store';

let NfcManager: any = null;
let NfcTech: any = null;
let nfcNativeAvailable = false;
if (Platform.OS !== 'web') {
  try {
    const nfc = require('react-native-nfc-manager');
    NfcManager = nfc.default;
    NfcTech = nfc.NfcTech;
    nfcNativeAvailable = true;
  } catch {
    nfcNativeAvailable = false;
  }
}

export default function NfcRead({ navigation }: any) {
  const [scanning, setScanning] = useState(true);
  const updateBalance = useAuthStore(s => s.updateBalance);

  useEffect(() => {
    startNfc();
    return () => {
      if (NfcManager) {
        NfcManager.cancelTechnologyRequest().catch(() => 0);
      }
    };
  }, []);

  const startNfc = async () => {
    if (Platform.OS === 'web' || !nfcNativeAvailable || !NfcManager || !NfcTech) {
      if (Platform.OS !== 'web') {
        Alert.alert(
          'Info',
          "Le scan NFC reel n'est pas disponible dans Expo Go. Utilisez Simuler Tap ou un development build."
        );
      }
      setScanning(false);
      return;
    }
    try {
      const supported = await NfcManager.isSupported();
      if (!supported) {
        Alert.alert('Erreur', 'NFC non supporté sur cet appareil. Utilisez le mode simulation.');
        setScanning(false);
        return;
      }

      await NfcManager.requestTechnology(NfcTech.Ndef);
      const tag = await NfcManager.getTag();
      
      if (tag) {
        handleTap('KEY-001'); 
      }
    } catch (ex) {
      console.warn(ex);
      setScanning(false);
    } finally {
      NfcManager.cancelTechnologyRequest();
    }
  };

  const handleTap = async (keyPublicId: string) => {
    try {
      const res = await apiCall('/tap', {
        method: 'POST',
        body: JSON.stringify({ keyPublicId })
      });
      updateBalance(res.pointsAwarded);
      navigation.replace('TapSuccess', { points: res.pointsAwarded });
    } catch (e: any) {
      Alert.alert('Erreur', e.message);
      navigation.goBack();
    }
  };

  const simulateTap = () => {
    handleTap('KEY-001');
  };

  return (
    <ScreenContainer style={styles.container}>
      <View style={styles.content}>
        <View style={styles.pulseCircle}>
          <Text style={styles.title}>LECTURE...</Text>
        </View>
        <Text style={styles.subtitle}>Approchez votre clé du téléphone</Text>
      </View>
      
      <View style={styles.footer}>
        <PillButton 
          title="ANNULER" 
          onPress={() => navigation.goBack()} 
          style={styles.cancelBtn}
        />
        <TouchableOpacity onPress={simulateTap} style={styles.simBtn}>
          <Text style={styles.simText}>Simuler Tap (Web/Emulator/Expo Go)</Text>
        </TouchableOpacity>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pulseCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(255,255,255,0.05)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  title: {
    fontSize: 20,
    color: '#FFFFFF',
    fontWeight: '300',
    letterSpacing: 2,
  },
  subtitle: {
    color: 'rgba(255,255,255,0.5)',
    marginTop: 40,
    fontSize: 14,
  },
  footer: {
    paddingBottom: 40,
  },
  cancelBtn: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
  },
  simBtn: {
    marginTop: 20,
    alignItems: 'center',
    padding: 10,
  },
  simText: {
    color: 'rgba(255,255,255,0.4)',
    fontSize: 12,
  },
});
