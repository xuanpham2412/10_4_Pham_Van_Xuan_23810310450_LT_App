import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function NumberScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={{ fontSize: 20 }}>{"<"}</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Enter your mobile number</Text>
      <Text style={styles.label}>Mobile Number</Text>
      <TextInput
        style={styles.input}
        placeholder="+880"
        keyboardType="phone-pad"
        autoFocus
      />

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate("Verification")}
      >
        <Text style={styles.fabText}>{">"}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", padding: 20, paddingTop: 50 },
  backBtn: { marginBottom: 30 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 30 },
  label: { color: "#7C7C7C", fontSize: 16, marginBottom: 10 },
  input: {
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
  },
  fab: {
    position: "absolute",
    bottom: 50,
    right: 20,
    backgroundColor: "#53B175",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  fabText: { color: "white", fontSize: 24, fontWeight: "bold" },
});
