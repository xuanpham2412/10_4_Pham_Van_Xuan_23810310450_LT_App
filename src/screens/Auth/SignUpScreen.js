import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function SignUpScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🥕</Text>
      <Text style={styles.title}>Sign Up</Text>
      <Text style={styles.subtitle}>Enter your credentials to continue</Text>

      <Text style={styles.label}>Username</Text>
      <TextInput style={styles.input} placeholder="Username" />

      <Text style={[styles.label, { marginTop: 20 }]}>Email</Text>
      <TextInput style={styles.input} placeholder="Email" />

      <Text style={[styles.label, { marginTop: 20 }]}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry={true}
      />

      <Text style={styles.terms}>
        By continuing you agree to our{" "}
        <Text style={{ color: "#53B175" }}>Terms of Service</Text> and{" "}
        <Text style={{ color: "#53B175" }}>Privacy Policy</Text>.
      </Text>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Sign Up</Text>
      </TouchableOpacity>

      <View style={styles.loginRow}>
        <Text>Already have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.loginText}>Signup (Log in)</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", padding: 20, paddingTop: 80 },
  logo: { fontSize: 50, textAlign: "center", marginBottom: 40 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 10 },
  subtitle: { color: "#7C7C7C", marginBottom: 40 },
  label: { color: "#7C7C7C", fontSize: 16, marginBottom: 5 },
  input: {
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
  },
  terms: { marginTop: 20, color: "#7C7C7C", lineHeight: 22 },
  button: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: { color: "white", fontSize: 18, fontWeight: "bold" },
  loginRow: { flexDirection: "row", justifyContent: "center", marginTop: 25 },
  loginText: { color: "#53B175", fontWeight: "bold" },
});
