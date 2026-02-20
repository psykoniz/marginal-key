import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { ChevronLeft, MapPin, Calendar } from 'lucide-react-native';
import { apiCall } from '../api';

export default function Events({ navigation }: any) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    apiCall('/events').then(setEvents).catch(console.error);
  }, []);

  const renderItem = ({ item }: any) => {
    const date = new Date(item.startsAt);
    return (
      <TouchableOpacity 
        style={styles.card}
        onPress={() => navigation.navigate('EventDetail', { event: item })}
      >
        <View style={styles.dateBox}>
          <Text style={styles.dateMonth}>{date.toLocaleString('fr-FR', { month: 'short' }).toUpperCase()}</Text>
          <Text style={styles.dateDay}>{date.getDate()}</Text>
        </View>
        <View style={styles.cardContent}>
          <Text style={styles.cardTitle}>{item.title}</Text>
          <View style={styles.infoRow}>
            <MapPin color="rgba(255,255,255,0.5)" size={14} />
            <Text style={styles.infoText}>{item.city} - {item.venue}</Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <ScreenContainer style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ChevronLeft color="#FFF" size={24} />
      </TouchableOpacity>
      
      <Text style={styles.title}>ÉVÉNEMENTS</Text>
      
      <FlatList
        data={events}
        keyExtractor={(item: any) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
      />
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
  list: {
    paddingBottom: 40,
    gap: 16,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    flexDirection: 'row',
    overflow: 'hidden',
  },
  dateBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 16,
    alignItems: 'center',
    justifyContent: 'center',
    minWidth: 80,
  },
  dateMonth: {
    color: '#FF4400',
    fontSize: 12,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  dateDay: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  cardContent: {
    padding: 16,
    flex: 1,
    justifyContent: 'center',
  },
  cardTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
});
