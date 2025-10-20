import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { ref, push } from 'firebase/database';
import { database } from '../src/services/firebase';
import { saveOfflineProperty } from '../src/utils/offlineStorage';
import { useRouter } from 'expo-router';

const getRandomCoords = () => {
  const lat = -34.88 + Math.random() * 0.05;
  const lng = -58.43 + Math.random() * 0.03;
  return { lat, lng };
};

const getZone = (lat: number): string => {
  if (lat > -34.87) return 'Zona Norte';
  if (lat > -34.885) return 'Centro';
  return 'Zona Sur';
};

export default function AddProperty() {
  const [title, setTitle] = useState('');
  const [type, setType] = useState('venta');
  const [category, setCategory] = useState('apartamento');
  const [price, setPrice] = useState('');
  const [location, setLocation] = useState('');
  const [loading, setLoading] = useState(false);
  const [zone, setZone] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);

  const router = useRouter();

  const handleGenerateLocation = () => {
    if (!location.trim()) {
      Alert.alert('Error', 'Primero ingresá una ubicación');
      return;
    }
    const newCoords = getRandomCoords();
    const newZone = getZone(newCoords.lat);
    setCoords(newCoords);
    setZone(newZone);
  };

  const handleSubmit = async () => {
    if (!title.trim() || !price || !location.trim() || !zone) {
      Alert.alert('Error', 'Completá todos los campos y genera la georeferencia');
      return;
    }

    if (isNaN(parseFloat(price))) {
      Alert.alert('Error', 'El precio debe ser un número válido');
      return;
    }

    const newProperty = {
      id: Date.now().toString(),
      title: title.trim(),
      type,
      category,
      price: parseFloat(price),
      location: location.trim(),
      latitude: coords?.lat || 0,
      longitude: coords?.lng || 0,
      zone,
      createdAt: new Date().toISOString(),
    };

    try {
      setLoading(true);
      await push(ref(database, 'properties'), newProperty);
      Alert.alert('Éxito', 'Propiedad agregada correctamente');
      resetForm();
      router.back();
    } catch (error) {
      await saveOfflineProperty(newProperty);
      Alert.alert(
        'Guardado local',
        'No hay conexión. Se sincronizará al recuperar red.'
      );
      resetForm();
      router.back();
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setTitle('');
    setPrice('');
    setLocation('');
    setType('venta');
    setCategory('apartamento');
    setZone(null);
    setCoords(null);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Agregar Propiedad</Text>
        <Text style={styles.back} onPress={() => router.push('/home')}>← Inicio</Text>
      </View>

      <Text style={styles.label}>Título *</Text>
      <TextInput
        value={title}
        onChangeText={setTitle}
        style={styles.input}
        placeholder="Ej: Departamento 2 ambientes"
      />

      <Text style={styles.label}>Tipo</Text>
      <View style={styles.buttonGroup}>
        <Button
          title="Venta"
          onPress={() => setType('venta')}
          color={type === 'venta' ? '#007AFF' : '#888'}
        />
        <Button
          title="Alquiler"
          onPress={() => setType('alquiler')}
          color={type === 'alquiler' ? '#007AFF' : '#888'}
        />
      </View>

      <Text style={styles.label}>Categoría</Text>
      <View style={styles.categoryButtons}>
        {['apartamento', 'casa', 'monoambiente', 'oficina', 'terreno'].map((cat) => (
          <Button
            key={cat}
            title={cat.charAt(0).toUpperCase() + cat.slice(1)}
            onPress={() => setCategory(cat)}
            color={category === cat ? '#007AFF' : '#888'}
          />
        ))}
      </View>

      <Text style={styles.label}>Precio ($) *</Text>
      <TextInput
        value={price}
        onChangeText={setPrice}
        style={styles.input}
        keyboardType="numeric"
        placeholder="150000"
      />

      <Text style={styles.label}>Ubicación *</Text>
      <TextInput
        value={location}
        onChangeText={setLocation}
        style={styles.input}
        placeholder="Ej: Capital Federal, Av. Siempre Viva 123"
      />

      <Button title="Generar Georeferencia" onPress={handleGenerateLocation} />

      {zone && (
        <View style={styles.zoneBox}>
          <Text style={styles.zoneTitle}>📍 Georeferencia Asignada</Text>
          <Text style={styles.zoneText}><Text style={{ fontWeight: '600' }}>Zona:</Text> {zone}</Text>
          <Text style={styles.coordsText}><Text style={{ fontWeight: '600' }}>Coordenadas:</Text> {coords?.lat.toFixed(6)}, {coords?.lng.toFixed(6)}</Text>
        </View>
      )}

      <View style={styles.buttonContainer}>
        <Button
          title={loading ? 'Guardando...' : 'Agregar Propiedad'}
          onPress={handleSubmit}
          disabled={loading || !zone}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9f9f9' },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  title: { fontSize: 20, fontWeight: 'bold' },
  back: { color: '#1976D2', fontSize: 16 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 4,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  categoryButtons: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
  },
  buttonContainer: { marginVertical: 20 },
  zoneBox: {
    marginTop: 20,
    padding: 16,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#bbdefb',
  },
  zoneTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1565c0',
    marginBottom: 8,
  },
  zoneText: {
    fontSize: 15,
    color: '#1976d2',
    marginBottom: 4,
  },
  coordsText: {
    fontSize: 14,
    color: '#1976d2',
  },
});