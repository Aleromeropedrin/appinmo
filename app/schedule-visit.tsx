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
import { saveOfflineVisit } from '../src/utils/offlineStorage';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function ScheduleVisit() {
  const [clientName, setClientName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);

  const { propertyId } = useLocalSearchParams();
  const router = useRouter();

  const handleSubmit = async () => {
    if (!clientName.trim() || !date || !time) {
      Alert.alert('Error', 'Completá todos los campos obligatorios');
      return;
    }

    const [hour] = time.split(':').map(Number);
    if (hour < 9 || hour > 17) {
      Alert.alert('Horario no disponible', 'Solo se permiten visitas entre las 9:00 y las 17:00');
      return;
    }

    const visit = {
      id: Date.now().toString(),
      propertyId,
      clientName: clientName.trim(),
      phone: phone.trim() || 'No proporcionado',
      date,
      time,
      status: 'pendiente',
      scheduledAt: new Date().toISOString(),
    };

    try {
      setLoading(true);
      await push(ref(database, 'visits'), visit);
      Alert.alert('Éxito', 'Visita agendada correctamente');
      resetForm();
      router.back();
    } catch (error) {
      await saveOfflineVisit(visit);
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
    setClientName('');
    setPhone('');
    setDate('');
    setTime('');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.back} onPress={() => router.push('/home')}>← Inicio</Text>
        <Text style={styles.title}>Agendar Visita</Text>
      </View>

      <Text style={styles.label}>Nombre del cliente *</Text>
      <TextInput
        value={clientName}
        onChangeText={setClientName}
        style={styles.input}
        placeholder="Ej: María González"
      />

      <Text style={styles.label}>Teléfono (opcional)</Text>
      <TextInput
        value={phone}
        onChangeText={setPhone}
        style={styles.input}
        placeholder="Ej: 11-1234-5678"
        keyboardType="phone-pad"
      />

      <Text style={styles.label}>Fecha *</Text>
      <TextInput
        value={date}
        onChangeText={setDate}
        style={styles.input}
        placeholder="Ej: 2025-04-10"
        keyboardType="numbers-and-punctuation"
      />

      <Text style={styles.label}>Hora * (9:00 - 17:00)</Text>
      <TextInput
        value={time}
        onChangeText={setTime}
        style={[styles.input, !isValidTime(time) && time ? styles.invalid : null]}
        placeholder="Ej: 14:30"
        keyboardType="numbers-and-punctuation"
      />
      {time && !isValidTime(time) && (
        <Text style={styles.errorText}>Hora fuera de rango. Solo entre 9:00 y 17:00.</Text>
      )}

      <View style={styles.buttonContainer}>
        <Button
          title={loading ? 'Guardando...' : 'Agendar Visita'}
          onPress={handleSubmit}
          disabled={loading}
        />
      </View>
    </ScrollView>
  );
}

const isValidTime = (time: string) => {
  if (!time) return true;
  const parts = time.split(':');
  if (parts.length !== 2) return false;
  const hour = Number(parts[0]);
  return hour >= 9 && hour <= 17;
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9f9f9' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  back: { color: '#1976D2', fontSize: 16, marginRight: 10 },
  title: { fontSize: 20, fontWeight: 'bold', flex: 1 },
  label: { fontSize: 16, fontWeight: '600', marginTop: 12, marginBottom: 4 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 10,
    borderRadius: 4,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  invalid: {
    borderColor: 'red',
    backgroundColor: '#ffebee',
  },
  errorText: {
    color: 'red',
    fontSize: 14,
    marginBottom: 12,
  },
  buttonContainer: { marginVertical: 20 },
});