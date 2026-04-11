import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ImageBackground,
} from "react-native";

export default function OnboardingScreen({ navigation }) {
  return (
    // Gọi file ảnh nền ở đây (nhớ đổi tên file cho khớp với ảnh thực tế của bạn)
    <ImageBackground
      source={require("../../img/onboarding_bg.jpg")}
      style={styles.container}
      resizeMode="cover"
    >
      {/* Lớp overlay mờ màu đen để làm nổi bật chữ màu trắng */}
      <View style={styles.overlay}>
        <Text style={styles.iconMock}>🥕</Text>
        <Text style={styles.title}>Welcome{"\n"}to our store</Text>
        <Text style={styles.subtitle}>
          Get your groceries in as fast as one hour
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("SignIn")}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

// --- CSS STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    alignItems: "center",
    padding: 20,
    paddingBottom: 50,
    backgroundColor: "rgba(0,0,0,0.3)", // Tạo độ tối 30% đè lên ảnh
  },
  iconMock: { fontSize: 50, color: "white", marginBottom: 10 },
  title: {
    color: "white",
    fontSize: 40,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
  subtitle: { color: "rgba(255,255,255,0.8)", fontSize: 16, marginBottom: 40 },
  button: {
    backgroundColor: "#53B175",
    width: "100%",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },
  buttonText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
