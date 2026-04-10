import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function SignInScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.topSpace} />
      <Text style={styles.title}>Get your groceries{"\n"}with nectar</Text>

      <TouchableOpacity onPress={() => navigation.navigate("Number")}>
        <Text style={styles.inputMock}>🇧🇩 +880</Text>
      </TouchableOpacity>

      <Text style={styles.orText}>Or connect with social media</Text>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: "#4A66AC" }]}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.btnText}>
          Continue with Google (Tạm trỏ tới Login)
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", padding: 20 },
  topSpace: { flex: 0.5 },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 30 },
  inputMock: {
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
    marginBottom: 40,
  },
  orText: { textAlign: "center", color: "#828282", marginBottom: 30 },
  btn: {
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 15,
  },
  btnText: { color: "white", fontSize: 16, fontWeight: "bold" },
});
