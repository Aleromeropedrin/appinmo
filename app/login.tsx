import { useRouter } from 'expo-router';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword } from 'firebase/auth';
import { useState } from 'react';
import { Alert, Button, StyleSheet, TextInput, View } from 'react-native';

const authInstance = getAuth();
const router = useRouter();

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Manejar inicio de sesión
  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor, completá ambos campos');
      return;
    }

    try {
      await signInWithEmailAndPassword(authInstance, email, password);
      // Si tiene éxito, redirige al home
      router.replace('/home');
    } catch (error: any) {
      let message = 'Error al iniciar sesión';
      if (error.code === 'auth/user-not-found') {
        message = 'No existe una cuenta con ese email';
      } else if (error.code === 'auth/wrong-password') {
        message = 'Contraseña incorrecta';
      } else if (error.code === 'auth/invalid-credential') {
        message = 'Credenciales inválidas';
      }
      Alert.alert('Error', message);
    }
  };

  // Manejar creación de cuenta
  const handleSignUp = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Por favor, completá ambos campos');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'La contraseña debe tener al menos 6 caracteres');
      return;
    }

    try {
      await createUserWithEmailAndPassword(authInstance, email, password);
      Alert.alert(
        'Cuenta creada',
        'Tu cuenta fue creada exitosamente. Ya podés iniciar sesión.',
        [{ text: 'OK', onPress: () => {} }]
      );
    } catch (error: any) {
      let message = 'No se pudo crear la cuenta';
      if (error.code === 'auth/email-already-in-use') {
        message = 'Ya existe una cuenta con ese email';
      } else if (error.code === 'auth/invalid-email') {
        message = 'El email no es válido';
      } else if (error.code === 'auth/operation-not-allowed') {
        message = 'Registro deshabilitado';
      }
      Alert.alert('Error', message);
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