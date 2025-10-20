import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Button,
} from 'react-native';
import { useRouter } from 'expo-router';

export default function PropertyDetail() {
  const [property, setProperty] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const tempProp = (global as any).tempSelectedProperty;
    if (tempProp && tempProp.title) {
      setProperty(tempProp);
    }
    setLoading(false);
  }, []);

  if (loading) {
    return (
      <View style={styles.container}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  if (!property) {
    return (
      <View style={styles.container}>
        <Text>Propiedad no disponible</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.back} onPress={() => router.push('/home')}>← Inicio</Text>
        <Text style={styles.title}>{property.title}</Text>
      </View>

      <DetailRow label="Tipo" value={property.type === 'venta' ? 'Venta' : 'Alquiler'} />
      <DetailRow label="Categoría" value={capitalize(property.category)} />
      <DetailRow label="Precio" value={`$${property.price?.toLocaleString() || 'N/A'}`} />
      <DetailRow label="Dirección" value={property.location || 'Sin dirección'} />
      <DetailRow label="Zona" value={property.zone || 'No disponible'} />
      <DetailRow
        label="Coordenadas"
        value={`${property.latitude?.toFixed(6) || '-'}, ${property.longitude?.toFixed(6) || '-'}`}
      />
      <DetailRow
        label="Fecha"
        value={new Date(property.createdAt).toLocaleDateString()}
      />

      <View style={styles.buttonContainer}>
        <Button
          title="Agendar Visita"
          onPress={() => router.push(`/schedule-visit?propertyId=${property.id}`)}
        />
      </View>
    </ScrollView>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}:</Text>
      <Text style={styles.value}>{value}</Text>
    </View>
  );
}

const capitalize = (text: string) => {
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : 'N/A';
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9f9f9' },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  back: { color: '#1976D2', fontSize: 16, marginRight: 10 },
  title: { fontSize: 20, fontWeight: 'bold', flex: 1 },
  row: { flexDirection: 'row', marginBottom: 12 },
  label: { fontWeight: '600', width: 100, color: '#333' },
  value: { flex: 1, color: '#555' },
  buttonContainer: { marginVertical: 24 }
});