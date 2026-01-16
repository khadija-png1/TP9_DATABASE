import React, { useEffect } from "react";
import { View, Text, Button, FlatList, StyleSheet, TouchableOpacity, Alert } from "react-native";

export default function TasksScreen({ taches, lireTaches, ajouterTache, onLogout }) {

  const handleDelete = (id) => {
    Alert.alert("Supprimer la tâche ?", "Voulez-vous vraiment supprimer cette tâche ?", [
      { text: "Annuler", style: "cancel" },
      { text: "Oui", onPress: async () => {
          // Suppression à implémenter avec Firestore
          Alert.alert("Tâche supprimée (simulé)"); 
          lireTaches(); // recharge la liste
        } 
      }
    ]);
  };

  useEffect(() => {
    lireTaches();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📂 Liste des tâches</Text>
      <Button title="Ajouter une tâche" onPress={ajouterTache} />
      <FlatList
        style={{ marginTop: 10 }}
        data={taches}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity onPress={() => handleDelete(item.id)} style={styles.task}>
            <Text style={{ fontSize: 18 }}>
              📌 {item.titre} - {item.fait ? "✅" : "❌"}
            </Text>
          </TouchableOpacity>
        )}
      />
      <Button title="Déconnexion" onPress={onLogout} color="red" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  task: { padding: 10, marginVertical: 5, backgroundColor: "#f0f0f0", borderRadius: 8 }
});
