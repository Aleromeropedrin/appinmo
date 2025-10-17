// src/components/PropertyCard.js
import { StyleSheet, Text, View } from 'react-native';

export default function PropertyCard({ property, onPress }) {
  const getCategoryColor = (category) => {
    switch (category) {
      case 'apartamento': return '#4CAF50';
      case 'casa': return '#2196F3';
      case 'monoambiente': return '#FF9800';
      case 'oficina': return '#9C27B0';
      case 'terreno': return '#607D8B';
      default: return '#666';
    }
  };

  return (
    <View style={styles.card} onTouchEnd={onPress}>
      <View style={[styles.badge, { backgroundColor: getCategoryColor(property.category) }]}>
        <Text style={styles.badgeText}>
          {property.category === 'apartamento' && 'Dept'}
          {property.category === 'casa' && 'Casa'}
          {property.category === 'monoambiente' && 'Mono'}
          {property.category === 'oficina' && 'Ofic'}
          {property.category === 'terreno' && 'Terreno'}
        </Text>
      </View>

      <Text style={styles.title} numberOfLines={1}>{property.title}</Text>
      <Text>{property.type === 'venta' ? 'Venta' : 'Alquiler'} • {property.location || 'Sin ubicación'}</Text>
      <Text style={styles.price}>${property.price?.toLocaleString() || 'N/A'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: '#666',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  price: {
    fontSize: 16,
    color: '#2e7d32',
    fontWeight: 'bold',
    marginTop: 4,
  },
});