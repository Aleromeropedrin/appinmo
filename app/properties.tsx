import { useRouter } from 'expo-router';
import { onValue, ref } from 'firebase/database';
import { useEffect, useState } from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import PropertyCard from '../src/components/PropertyCard';
import { database } from '../src/services/firebase';
import { getOfflineProperties } from '../src/utils/offlineStorage';

const exampleProperties = [
  { id: '001', title: 'Departamento 2 ambientes en Palermo', type: 'venta', category: 'apartamento', price: 450000, location: 'Palermo, CABA', latitude: -34.588, longitude: -58.407, zone: 'Zona Norte', createdAt: new Date().toISOString() },
  { id: '002', title: 'Casa de 3 dormitorios en Belgrano', type: 'alquiler', category: 'casa', price: 280000, location: 'Belgrano, CABA', latitude: -34.567, longitude: -58.445, zone: 'Zona Norte', createdAt: new Date().toISOString() },
];

export default function PropertyList() {
  const [properties, setProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const propertiesRef = ref(database, 'properties');

    const loadProperties = async () => {
      try {
        onValue(propertiesRef, async (snapshot) => {
          const firebaseData = snapshot.val();
          const firebaseList = firebaseData ? Object.values(firebaseData) : [];
          const offlineList = await getOfflineProperties();
          const allProps = [...offlineList, ...firebaseList];
          setProperties(allProps.length > 0 ? allProps : exampleProperties);
          setLoading(false);
        });
      } catch (error) {
        const offlineList = await getOfflineProperties();
        setProperties(offlineList.length > 0 ? offlineList : exampleProperties);
        setLoading(false);
      }
    };

    loadProperties();
  }, []);

  if (loading) {
    return (
      <View style={styles.center}>
        <Text>Cargando...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Propiedades</Text>
      <FlatList
        data={properties}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <PropertyCard
            property={item}
            onPress={() => {
              (global as any).tempSelectedProperty = item;
              router.push('/property-detail');
            }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f9f9f9' },
  title: { fontSize: 20, fontWeight: 'bold', marginBottom: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' }
});