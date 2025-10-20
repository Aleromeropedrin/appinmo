import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>APPINMO</Text>
      <Text style={styles.subtitle}>Gestión inmobiliaria profesional</Text>

      <View style={styles.menu}>
        {/* Ahora "Inicio" lleva a "Nosotros" */}
        <MenuItem label="Inicio" emoji="🏠" onPress={() => router.push('/about')} color="#4CAF50" />
        <MenuItem label="Propiedades" emoji="📋" onPress={() => router.push('/properties')} color="#2196F3" />
        <MenuItem label="Agregar Propiedad" emoji="➕" onPress={() => router.push('/add-property')} color="#FF9800" />
        <MenuItem label="Agendar Visita" emoji="📅" onPress={() => router.push('/schedule-visit')} color="#9C27B0" />
        <MenuItem label="Cerrar Sesión" emoji="🚪" onPress={() => router.push('/login')} color="#d32f2f" />
      </View>
    </View>
  );
}

type MenuItemProps = {
  label: string;
  emoji: string;
  onPress: () => void;
  color: string;
};

function MenuItem({ label, emoji, onPress, color }: MenuItemProps) {
  return (
    <TouchableOpacity style={[styles.menuItem, { borderColor: color }]} onPress={onPress}>
      <View style={[styles.emojiBox, { backgroundColor: `${color}20` }]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 24, fontWeight: 'bold', textAlign: 'center', marginVertical: 10 },
  subtitle: { fontSize: 16, color: '#666', textAlign: 'center', marginBottom: 30 },
  menu: { width: '100%', gap: 14 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 2,
    borderRadius: 8,
    padding: 14,
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  emojiBox: {
    width: 40,
    height: 40,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  emoji: { fontSize: 20 },
  menuLabel: { fontSize: 16, fontWeight: '600', color: '#333' },
});