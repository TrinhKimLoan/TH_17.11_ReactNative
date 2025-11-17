// todo.tsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, TouchableOpacity, StyleSheet } from "react-native";

export default function TodoApp() {
  const [text, setText] = useState("");
  const [list, setList] = useState<string[]>([]);
  const [error, setError] = useState("");

  const addTodo = () => {
    if (!text.trim()) {
      setError("Không được để trống!");
      return;
    }
    setError("");
    setList([...list, text]);
    setText("");
  };

  const removeTodo = (index: number) => {
    const newList = list.filter((_, i) => i !== index);
    setList(newList);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>To-Do App</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập công việc..."
        value={text}
        onChangeText={setText}
      />

      <Button title="Thêm việc" onPress={addTodo} />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={{ marginTop: 20 }}>
        {list.map((item, index) => (
          <TouchableOpacity key={index} onPress={() => removeTodo(index)}>
            <Text style={styles.item}>• {item}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 60 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    padding: 10,
    borderRadius: 6,
    marginBottom: 10,
  },
  error: { marginTop: 10, color: "red" },
  item: {
    padding: 10,
    backgroundColor: "#eee",
    borderRadius: 6,
    marginBottom: 8,
  },
});
