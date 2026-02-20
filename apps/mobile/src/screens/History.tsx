import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';
import { ChevronLeft } from 'lucide-react-native';
import { apiCall } from '../api';

export default function History({ navigation }: any) {
  const [taps, setTaps] = useState([]);

  useEffect(() => {
    apiCall('/taps/me').then(setTaps).catch(console.error);
  }, []);

  const renderItem = ({ item }: any) => (
    <View style={styles.item}>
      <View>
        <Text style={styles.itemType}>{item.type.replace('_', ' ')}</Text>
        <Text style={styles.itemDate}>{new Date(item.createdAt).toLocaleDateString()}</Text>
      </View>
      <Text style={styles.itemPoints}>+{item.pointsAwarded} F</Text>
    </View>
  );

  return (
    <ScreenContainer style={styles.container}>
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <ChevronLeft color="#FFF" size={24} />
      </TouchableOpacity>
      
      <Text style={styles.title}>HISTORIQUE</Text>
      
      <FlatList
        data={taps}
        keyExtractor={(item: any) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<Text style={styles.empty}>Aucun tap récent.</Text>}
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
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  itemType: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  itemDate: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: 12,
    marginTop: 4,
  },
  itemPoints: {
    color: '#FF4400',
    fontSize: 16,
    fontWeight: 'bold',
  },
  empty: {
    color: 'rgba(255,255,255,0.5)',
    textAlign: 'center',
    marginTop: 40,
  },
});
