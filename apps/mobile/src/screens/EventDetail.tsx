import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import PillButton from '../components/PillButton';
import { ChevronLeft, MapPin, Calendar, Award } from 'lucide-react-native';

export default function EventDetail({ route, navigation }: any) {
  const { event } = route.params;
  const date = new Date(event.startsAt);

  return (
    <ScreenContainer style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ChevronLeft color="#FFF" size={24} />
      </TouchableOpacity>
      
      <View style={styles.content}>
        <View style={styles.imagePlaceholder}>
          <Text style={styles.placeholderText}>POSTER</Text>
        </View>
        
        <Text style={styles.title}>{event.title}</Text>
        
        <View style={styles.infoBox}>
          <View style={styles.infoRow}>
            <Calendar color="#FFF" size={20} />
            <Text style={styles.infoText}>
              {date.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </Text>
          </View>
          <View style={styles.infoRow}>
            <MapPin color="#FFF" size={20} />
            <Text style={styles.infoText}>{event.venue}, {event.city}</Text>
          </View>
          <View style={styles.infoRow}>
            <Award color="#FF4400" size={20} />
            <Text style={[styles.infoText, { color: '#FF4400', fontWeight: 'bold' }]}>
              {event.pointsAward} Flammes à gagner
            </Text>
          </View>
        </View>
      </View>
      
      <View style={styles.footer}>
        <PillButton 
          title="RÉSERVER" 
          onPress={() => {}} 
          style={styles.reserveBtn}
        />
        <TouchableOpacity style={styles.walletBtn}>
          <Text style={styles.walletText}>AJOUTER AU WALLET</Text>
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
  backButton: {
    marginTop: 20,
    marginBottom: 20,
  },
  content: {
    flex: 1,
  },
  imagePlaceholder: {
    width: '100%',
    aspectRatio: 4/5,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 16,
    marginBottom: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    color: 'rgba(255,255,255,0.2)',
    letterSpacing: 4,
  },
  title: {
    fontSize: 28,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginBottom: 24,
  },
  infoBox: {
    gap: 16,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  infoText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  footer: {
    paddingBottom: 40,
    gap: 16,
  },
  reserveBtn: {
    backgroundColor: '#FFFFFF',
  },
  walletBtn: {
    alignItems: 'center',
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.3)',
    borderRadius: 9999,
  },
  walletText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
});
