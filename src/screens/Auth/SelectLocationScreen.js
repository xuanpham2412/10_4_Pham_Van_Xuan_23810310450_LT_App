import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";

export default function SelectLocationScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={{ fontSize: 20 }}>{"<"}</Text>
      </TouchableOpacity>

      <View style={styles.centerBox}>
        <Text style={styles.icon}>📍</Text>
        <Text style={styles.title}>Select Your Location</Text>
        <Text style={styles.subtitle}>
          Switch on your location to stay in tune with what's happening in your
          area
        </Text>
      </View>

      <Text style={styles.label}>Your Zone</Text>
      <TextInput style={styles.input} value="Banasree" editable={false} />

      <Text style={[styles.label, { marginTop: 20 }]}>Your Area</Text>
      <TextInput style={styles.input} placeholder="Types of your area" />

      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.buttonText}>Submit</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", padding: 20, paddingTop: 50 },
  backBtn: { marginBottom: 20 },
  centerBox: { alignItems: "center", marginBottom: 40 },
  icon: { fontSize: 80, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  subtitle: { textAlign: "center", color: "#7C7C7C" },
  label: { color: "#7C7C7C", fontSize: 16, marginBottom: 5 },
  input: {
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
    color: "black",
  },
  button: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 40,
  },
  buttonText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
