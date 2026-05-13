import React, { useEffect, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

export default function DetailScreen({ route, navigation }) {
  const BASE_URL = 'http://10.1.12.186:8080/buildings';
  const selectedBuilding = route.params?.building;

  const [buildingName, setBuildingName] = useState('');
  const [buildingType, setBuildingType] = useState('');
  const [location, setLocation] = useState('');
  const [buildingArea, setBuildingArea] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    if (selectedBuilding) {
      setBuildingName(selectedBuilding.buildingName || '');
      setBuildingType(String(selectedBuilding.buildingType || ''));
      setLocation(selectedBuilding.location || '');
      setBuildingArea(String(selectedBuilding.buildingArea || ''));
      setPrice(String(selectedBuilding.price || selectedBuilding.buildingPrice || ''));
    } else {
      setBuildingName('');
      setBuildingType('');
      setLocation('');
      setBuildingArea('');
      setPrice('');
    }
  }, [selectedBuilding]);

  const handleSave = async () => {
    if (!buildingName || !buildingType || !location || !buildingArea || !price) {
      Alert.alert('Error', 'Semua field harus diisi');
      return;
    }

    const method = selectedBuilding ? 'PUT' : 'POST';
    const url = selectedBuilding ? `${BASE_URL}/${selectedBuilding.idBuilding}` : BASE_URL;

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          buildingName,
          buildingType: Number(buildingType),
          location,
          buildingArea,
          price: Number(price),
        }),
      });

      if (response.ok) {
        Alert.alert('Success', selectedBuilding ? 'Data berhasil diperbarui' : 'Data berhasil ditambahkan');
        navigation.goBack();
      } else {
        Alert.alert('Error', 'Gagal menyimpan data building');
      }
    } catch (error) {
      console.log('SAVE BUILDING ERROR: ', error);
      Alert.alert('Error', 'Tidak bisa terhubung dengan server');
    }
  };

  const handleDelete = async () => {
    if (!selectedBuilding) {
      return;
    }

    Alert.alert('Hapus Data', 'Yakin ingin menghapus data ini?', [
      { text: 'Batal', style: 'cancel' },
      {
        text: 'Hapus',
        style: 'destructive',
        onPress: async () => {
          try {
            const response = await fetch(`${BASE_URL}/${selectedBuilding.idBuilding}`, {
              method: 'DELETE',
            });
            if (response.ok) {
              Alert.alert('Success', 'Data berhasil dihapus');
              navigation.goBack();
            } else {
              Alert.alert('Error', 'Gagal menghapus data building');
            }
          } catch (error) {
            console.log('DELETE BUILDING ERROR: ', error);
            Alert.alert('Error', 'Tidak bisa terhubung dengan server');
          }
        },
      },
    ]);
  };

  return (
    <KeyboardAvoidingView style={styles.flex} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>←</Text>
          </TouchableOpacity>
          <Text style={styles.title}>In The House Apps</Text>
        </View>

        <Text style={styles.subtitle}>{selectedBuilding ? 'Edit Building' : 'Add Building'}</Text>

        <View style={styles.form}>
          <Text style={styles.label}>Building Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Building Name"
            value={buildingName}
            onChangeText={setBuildingName}
          />

          <Text style={styles.label}>Building Type</Text>
          <TextInput
            style={styles.input}
            placeholder="1 = Apart, 2 = House"
            value={buildingType}
            onChangeText={setBuildingType}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Location</Text>
          <TextInput
            style={styles.input}
            placeholder="Location"
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.label}>Building Area</Text>
          <TextInput
            style={styles.input}
            placeholder="Building Area"
            value={buildingArea}
            onChangeText={setBuildingArea}
            keyboardType="numeric"
          />

          <Text style={styles.label}>Price</Text>
          <TextInput
            style={styles.input}
            placeholder="Price"
            value={price}
            onChangeText={setPrice}
            keyboardType="numeric"
          />
        </View>

        {selectedBuilding && (
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete}>
            <Text style={styles.deleteButtonText}>Delete</Text>
          </TouchableOpacity>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  container: {
    padding: 20,
    backgroundColor: '#f7faff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  backButton: {
    marginRight: 16,
    padding: 10,
    backgroundColor: '#dbe6ff',
    borderRadius: 10,
  },
  backButtonText: {
    fontSize: 18,
    fontWeight: '700',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 20,
  },
  form: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#d0d7ff',
    borderRadius: 10,
    padding: 14,
    marginBottom: 16,
  },
  saveButton: {
    backgroundColor: '#0077cc',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
  deleteButton: {
    backgroundColor: '#d32f2f',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  deleteButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
  },
});
