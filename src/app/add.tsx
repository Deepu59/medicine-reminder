import { router } from "expo-router";
import { useState } from "react";
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { addMedicine } from "@/store/medicines";
import { showMessage } from "@/utils/dialogs";

export default function AddMedicineScreen() {
  const [name, setName] = useState("");
  const [dose, setDose] = useState("");
  const [time, setTime] = useState("");

  function handleAdd() {
    if (!name.trim() || !dose.trim()) {
      showMessage("Missing details", "Enter the medicine name and dose.");
      return;
    }
    const times = [...new Set(time.split(',').map((value) => value.trim()))];
    if (times.some((value) => !/^([01]\d|2[0-3]):[0-5]\d$/.test(value))) {
      showMessage("Invalid time", "Enter one or more 24-hour times separated by commas, for example 08:00, 20:00.");
      return;
    }

    addMedicine(name.trim(), dose.trim(), times.sort());
    setName("");
    setDose("");
    setTime("");
    router.navigate("/");
  }

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={styles.content}
      >
        <Text style={styles.title}>Add Medicine</Text>

        <Text style={styles.label}>Medicine Name</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
          placeholder="Enter medicine name"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>Dose</Text>
        <TextInput
          style={styles.input}
          value={dose}
          onChangeText={setDose}
          placeholder="e.g. 1 tablet, 5 ml"
          placeholderTextColor="#9CA3AF"
        />

        <Text style={styles.label}>Times (24-hour format)</Text>
        <TextInput
          style={styles.input}
          value={time}
          onChangeText={setTime}
          placeholder="e.g. 08:00, 20:00"
          placeholderTextColor="#9CA3AF"
          keyboardType="numbers-and-punctuation"
          maxLength={64}
        />

        <Pressable style={styles.button} onPress={handleAdd}>
          <Text style={styles.buttonText}>Save</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#F4F6F8" },
  content: { padding: 16, paddingBottom: 100 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#111827",
  },
  label: { fontSize: 14, fontWeight: "600", marginBottom: 6, color: "#374151" },
  input: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#D1D5DB",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
    color: "#111827",
  },
  button: {
    backgroundColor: "#2563EB",
    borderRadius: 8,
    padding: 16,
    alignItems: "center",
  },
  buttonText: { color: "#FFFFFF", fontSize: 16, fontWeight: "bold" },
});
