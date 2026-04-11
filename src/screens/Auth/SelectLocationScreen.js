import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
} from "react-native";
// 1. Import Context
import { LocationContext } from "../../context/LocationContext";

export default function SelectLocationScreen({ navigation }) {
  // Lấy hàm lưu vị trí từ Context
  const { setUserLocation } = useContext(LocationContext);

  // 2. Tạo state để gõ phím được
  const [zone, setZone] = useState("Banasree");
  const [area, setArea] = useState("");

  // 3. Hàm xử lý khi bấm Submit
  const handleSubmit = () => {
    // Ghép Zone và Area lại. Nếu có nhập Area thì thêm dấu phẩy.
    const fullLocation = area ? `${area}, ${zone}` : zone;

    // Lưu vào Context hệ thống
    setUserLocation(fullLocation);

    // Chuyển sang màn hình Login
    navigation.navigate("Login");
  };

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
      {/* Đã xóa editable={false} và thêm onChangeText */}
      <TextInput
        style={styles.input}
        value={zone}
        onChangeText={(text) => setZone(text)}
      />

      <Text style={[styles.label, { marginTop: 20 }]}>Your Area</Text>
      <TextInput
        style={styles.input}
        placeholder="Types of your area"
        value={area}
        onChangeText={(text) => setArea(text)}
      />

      {/* Gắn sự kiện handleSubmit vào nút Submit */}
      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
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
