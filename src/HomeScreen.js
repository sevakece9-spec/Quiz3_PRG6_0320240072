import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StyleSheet
} from 'react-native';

export default function HomeScreen({ navigation }) {
  const BASE_URL = 'http://10.1.12.186:8080/buildings/type';

  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const getBuildings = async () => {
    try {
      setLoading(true);
      const response = await fetch(BASE_URL);
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.log('GET BUILDINGS ERROR: ', error);
      Alert.alert('Error', 'Tidak bisa terhubung dengan server buildings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      getBuildings();
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>In The House Apps</Text>
      </View>

      <TouchableOpacity style={styles.addButton} onPress={() => navigation.navigate('Detail')}>
        <Text style={styles.addButtonText}>+ Add Data</Text>
      </TouchableOpacity>

      {loading ? (
        <ActivityIndicator size="large" color="#0000ff" />
      ) : (
        <FlatList
          data={data}
          keyExtractor={(item) => item.idBuilding?.toString() ?? String(item.id)}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={styles.emptyText}>Data Building kosong</Text>
          }
          renderItem={({ item, index }) => (
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.itemContainer}
              onPress={() => navigation.navigate('Detail', { building: item })}
            >
              <Text style={styles.itemIndex}>{index + 1}. {item.buildingName || item.name || 'Untitled'}</Text>
              <Text style={styles.itemSubtitle}>{item.location || 'Lokasi tidak tersedia'}</Text>
              <Text style={styles.priceText}>Rp {item.price ?? item.buildingPrice ?? '-'}</Text>
            </TouchableOpacity>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f1f7ff',
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  menuButton: {
    backgroundColor: '#0057d9',
    paddingHorizontal: 14,
    paddingVertical: 10,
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
  addButton: {
    backgroundColor: '#0077cc',
    paddingVertical: 14,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
  },
  addButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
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
    color: '#444',
    marginBottom: 6,
  },
  priceText: {
    color: '#0057d9',
    fontWeight: '700',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    marginTop: 24,
  },
});
