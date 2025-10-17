import React, { useState } from 'react';
import { View, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { getAuth, signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { useRouter } from 'expo-router';

const authInstance = getAuth();
const router = useRouter();

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(authInstance, email, password);
    } catch (error: any) {
      Alert.alert('Error', 'Credenciales inválidas');
    }
  };

  const handleSignUp = async () => {
    try {
      await createUserWithEmailAndPassword(authInstance, email, password);
      Alert.alert('Éxito', 'Usuario creado correctamente');
    } catch (error: any) {
      Alert.alert('Error', error.message || 'No se pudo registrar');
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        placeholder="Contraseña"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      <Button title="Ingresar" onPress={handleLogin} />
      <Button title="Crear cuenta" onPress={handleSignUp} color="#666" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 10, marginBottom: 12, borderRadius: 4 }
});