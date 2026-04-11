import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Alert,
} from "react-native";

// Import kho lưu trữ người dùng
import { UserContext } from "../../context/UserContext";

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Lấy hàm login từ Context (thay vì updateUserInfo như trước)
  const { login } = useContext(UserContext);

  const handleLogin = () => {
    if (!email) {
      Alert.alert("Thông báo", "Vui lòng nhập email của bạn để tiếp tục!");
      return;
    }

    // Gọi hàm login và truyền email vào.
    // KHÔNG CẦN navigation.navigate('MainApp') nữa!
    login(email);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>🥕</Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.title}>Loging</Text>
        <Text style={styles.subtitle}>Enter your emails and password</Text>

        {/* Ô nhập Email */}
        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập email của bạn..."
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        {/* Ô nhập Mật khẩu */}
        <Text style={[styles.label, { marginTop: 30 }]}>Password</Text>
        <TextInput
          style={styles.input}
          placeholder="Nhập mật khẩu..."
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <TouchableOpacity style={styles.forgotBtn}>
          <Text style={styles.forgotText}>Forgot Password?</Text>
        </TouchableOpacity>

        {/* Nút Đăng nhập */}
        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
          <Text style={styles.loginBtnText}>Log In</Text>
        </TouchableOpacity>

        <View style={styles.signupRow}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity>
            <Text style={styles.signupLink}>Signup</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// --- CSS STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: { alignItems: "center", marginTop: 50, marginBottom: 50 },
  logo: { fontSize: 50 },
  content: { paddingHorizontal: 20 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#181725",
    marginBottom: 10,
  },
  subtitle: { fontSize: 16, color: "#7C7C7C", marginBottom: 40 },
  label: { fontSize: 16, color: "#7C7C7C", marginBottom: 10 },
  input: {
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
    color: "#181725",
  },
  forgotBtn: { alignSelf: "flex-end", marginTop: 20, marginBottom: 30 },
  forgotText: { fontSize: 14, color: "#181725" },
  loginBtn: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 25,
  },
  loginBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
  signupRow: { flexDirection: "row", justifyContent: "center" },
  signupText: { fontSize: 14, color: "#181725" },
  signupLink: { fontSize: 14, color: "#53B175", fontWeight: "bold" },
});
