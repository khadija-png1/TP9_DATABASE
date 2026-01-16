import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet } from 'react-native';
import { initDB, getNotes, addNote, deleteNote } from './database';
export default function App() {
  const [notes, setNotes] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    (async () => {
      await initDB();
      const data = await getNotes();
      setNotes(data);
    })();
  }, []);

  const handleAdd = async () => {
    if (text.length > 0) {
      await addNote(text);
      const data = await getNotes();
      setNotes(data);
      setText('');
    }
  };

  const handleDelete = async (id) => {
    await deleteNote(id);
    const data = await getNotes();
    setNotes(data);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📒 Mes Notes</Text>
      <TextInput
        placeholder="Nouvelle note..."
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
      <Button title="Ajouter" onPress={handleAdd} style={styles.button} />

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <Text
            style={styles.noteItem}
            onPress={() => handleDelete(item.id)}
          >
            {item.text} ❌
          </Text>
        )}
      />
    </View>

  );
}


const styles = StyleSheet.create({
  container: { padding: 20, marginTop: 50, flex: 1, backgroundColor: '#f5f5f5' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 20, textAlign: 'center' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
    backgroundColor: '#fff'
  },
  button: { marginBottom: 20 },
  noteItem: {
    fontSize: 18,
    marginVertical: 5,
    padding: 10,
    backgroundColor: '#fff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd'
  }
});
