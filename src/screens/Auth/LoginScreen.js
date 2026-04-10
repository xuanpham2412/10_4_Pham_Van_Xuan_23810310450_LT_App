import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function LoginScreen({ navigation }) {
  // 1. Khởi tạo state để lưu trữ giá trị nhập vào
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Hàm xử lý khi bấm nút Log In
  const handleLogin = () => {
    // Chuyển hướng sang luồng ứng dụng chính (MainApp)
    navigation.navigate("MainApp");
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>🥕</Text>
      <Text style={styles.title}>Loging</Text>
      <Text style={styles.subtitle}>Enter your emails and password</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={(text) => setEmail(text)} // 2. Cập nhật state khi gõ phím
      />

      <Text style={[styles.label, { marginTop: 20 }]}>Password</Text>
      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry={true}
        value={password}
        onChangeText={(text) => setPassword(text)} // 2. Cập nhật state khi gõ phím
      />

      <TouchableOpacity>
        <Text style={styles.forgot}>Forgot Password?</Text>
      </TouchableOpacity>

      {/* 3. Gọi hàm handleLogin khi bấm nút */}
      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Log In</Text>
      </TouchableOpacity>

      <View style={styles.signupRow}>
        <Text>Don't have an account? </Text>
        <TouchableOpacity onPress={() => navigation.navigate("SignUp")}>
          <Text style={styles.signupText}>Signup</Text>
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
  label: { color: "#7C7C7C", fontSize: 16, marginBottom: 10 },
  input: {
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
  },
  forgot: { textAlign: "right", marginTop: 15, color: "#181725" },
  button: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginTop: 30,
  },
  buttonText: { color: "white", fontSize: 18, fontWeight: "bold" },
  signupRow: { flexDirection: "row", justifyContent: "center", marginTop: 25 },
  signupText: { color: "#53B175", fontWeight: "bold" },
});
