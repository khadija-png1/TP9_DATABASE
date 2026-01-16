import React from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function RegisterScreen({ email, setEmail, password, setPassword, onRegister, goToLogin }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📝 Inscription</Text>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
      />
      <TextInput
        placeholder="Mot de passe"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
        style={styles.input}
      />
      <Button title="Créer un compte" onPress={onRegister} />
      <Button title="Retour vers login" onPress={goToLogin} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1, justifyContent: "center" },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20, textAlign: "center" },
  input: { borderWidth: 1, padding: 10, marginBottom: 10, borderRadius: 8 }
});
