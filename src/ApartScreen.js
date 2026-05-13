import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
 FlatList,
  TouchableOpacity,
  StyleSheet,
 ActivityIndicator,
  Alert
} from 'react-native';

export default function ApartScreen({ navigation }) {
    const BASE_URL = 'http://10.1.12.186:8080/buildings/type/1';
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const getApartments = async () => {
        try {
            setLoading(true);   
            const response = await fetch(BASE_URL);
            const result = await response.json();
            setData(result);
        }
        catch (error) {
            console.log('GET APARTMENTS ERROR: ', error);
            Alert.alert('Error', 'tidak bisa terhubung dengan server apartments');
        }
        finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const unsubscribe = navigation.addListener('focus', () => {
            getApartments();
        });
        return unsubscribe; 
    }, [navigation]);
return (
        <View style={styles.container}>
            <Text style={styles.title}>Apartment List</Text>
            {loading ? (        
                <ActivityIndicator size="large" color="#0000ff" />
            ) : (
                <FlatList
                    data={data}
                    keyExtractor={(item) => item.idBuilding.toString()}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={
                        <Text style={styles.emptyText}>
                        Data Apartment kosong
                        </Text>
                    }
                    renderItem={({ item, index }) => (
                        <TouchableOpacity       
                        activeOpacity={0.8}
                        style={styles.itemContainer}
                        onPress={() => navigation.navigate('Detail', { building: item })}
                        >
                            <Text style={styles.itemTitle}>{item.buildingName}</Text>
                            <Text style={styles.itemSubtitle}>{item.location}</Text>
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
    backgroundColor: '#eef4ff',
    padding: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 16,
  },
  itemContainer: {
    backgroundColor: '#fff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#d8e2ff',
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 6,
  },
  itemSubtitle: {
    color: '#555',
  },
  emptyText: {
    textAlign: 'center',
    color: '#666',
    marginTop: 20,
  },
});
