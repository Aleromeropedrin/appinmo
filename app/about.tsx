import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

export default function AboutScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>APPINMO</Text>
      <Text style={styles.subtitle}>Construyendo futuros y concretando sueños</Text>
      
      <View style={styles.content}>
        <Text style={styles.text}>
          Somos una empresa inmobiliaria dedicada a conectar personas con su hogar ideal. 
          Con experiencia en ventas, alquileres y gestión de propiedades, ofrecemos un servicio 
          profesional, confiable y personalizado para cada cliente.
        </Text>
        <Text style={styles.mission}>
          Nuestra misión es facilitar la compra, venta o alquiler de propiedades con transparencia, 
          eficiencia y compromiso.
        </Text>
      </View>

      <TouchableOpacity style={styles.button} onPress={() => router.push('/home')}>
        <Text style={styles.buttonText}>Volver al Inicio</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f8f9fa' },
  title: { fontSize: 28, fontWeight: 'bold', textAlign: 'center', marginVertical: 20, color: '#1976D2' },
  subtitle: { fontSize: 18, fontStyle: 'italic', textAlign: 'center', marginBottom: 30, color: '#555' },
  content: { flex: 1, justifyContent: 'center' },
  text: { fontSize: 16, lineHeight: 24, color: '#444', marginBottom: 16, textAlign: 'center' },
  mission: { fontSize: 16, fontStyle: 'italic', color: '#666', marginTop: 10, textAlign: 'center' },
  button: { backgroundColor: '#1976D2', padding: 15, borderRadius: 8, alignItems: 'center', marginVertical: 20 },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});