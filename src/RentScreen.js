import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Alert,
  StyleSheet,
} from 'react-native';

export default function RentScreen({ navigation }) {
  const [selectedType, setSelectedType] = useState(1);
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getRentData = async () => {
    const url = `http://10.1.12.186:8080/buildings/type/${selectedType}`;

    try {
      setLoading(true);
      const response = await fetch(url);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log('GET RENT DATA ERROR: ', error);
      Alert.alert('Error', 'Tidak bisa terhubung dengan server rent');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getRentData();
  }, [selectedType]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getRentData();
    });
    return unsubscribe;
  }, [navigation, selectedType]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>In The House Apps</Text>
      </View>

      <Text style={styles.sectionTitle}>Rent</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" style={styles.loader} />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.idBuilding?.toString() ?? String(item.id)}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={<Text style={styles.emptyText}>Data {selectedType === 1 ? 'Apartment' : 'House'} kosong</Text>}
          renderItem={({ item, index }) => (
            <TouchableOpacity
              style={styles.itemContainer}
              onPress={() => navigation.navigate('Detail', { building: item })}
            >
              <Text style={styles.itemIndex}>{index + 1}. {item.buildingName || item.name || 'Untitled'}</Text>
              <Text style={styles.itemSubtitle}>{item.location || 'Lokasi tidak tersedia'}</Text>
            </TouchableOpacity>
          )}
        />
      )}

      <View style={styles.filterRow}>
        <TouchableOpacity
          style={[styles.filterButton, selectedType === 1 && styles.filterButtonActive]}
          onPress={() => setSelectedType(1)}
        >
          <Text style={[styles.filterText, selectedType === 1 && styles.filterTextActive]}>Apart</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.filterButton, selectedType === 2 && styles.filterButtonActive]}
          onPress={() => setSelectedType(2)}
        >
          <Text style={[styles.filterText, selectedType === 2 && styles.filterTextActive]}>House</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#eef4ff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  menuButton: {
    backgroundColor: '#0057d9',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    marginRight: 14,
  },
  menuButtonText: {
    color: '#fff',
    fontWeight: '700',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 14,
  },
  filterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  filterButton: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    marginHorizontal: 6,
    borderWidth: 1,
    borderColor: '#cfdcff',
  },
  filterButtonActive: {
    backgroundColor: '#0057d9',
    borderColor: '#0044a8',
  },
  filterText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '700',
  },
  filterTextActive: {
    color: '#fff',
  },
  loader: {
    marginTop: 30,
  },
  itemContainer: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d8e2ff',
  },
  itemIndex: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  itemSubtitle: {
    color: '#555',
  },
  emptyText: {
    marginTop: 20,
    textAlign: 'center',
    color: '#666',
  },
});
