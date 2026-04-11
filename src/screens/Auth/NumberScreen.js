import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function NumberScreen({ route, navigation }) {
  // 1. Nhận mã vùng từ trang SignIn truyền sang. Nếu không có thì mặc định là +84
  const countryCode = route.params?.countryCode || "+84";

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

      {/* --- KHU VỰC NHẬP SỐ --- */}
      <View style={styles.inputRow}>
        {/* Đầu số hiện cố định ở đầu dòng */}
        <Text style={styles.countryCode}>{countryCode}</Text>

        {/* Ô nhập số */}
        <TextInput
          style={styles.input}
          placeholder="Nhập số điện thoại..."
          keyboardType="phone-pad"
          autoFocus={true} // Tự động bật bàn phím
        />
      </View>

      {/* --- NÚT TIẾP TỤC --- */}
      {/* Đã gỡ bỏ position: 'absolute' và đưa lên ngay dưới ô nhập liệu */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate("Verification")}
        >
          <Text style={styles.fabText}>{">"}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", padding: 20, paddingTop: 50 },
  backBtn: { marginBottom: 30 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#181725",
  },
  label: { color: "#7C7C7C", fontSize: 16, marginBottom: 10 },

  // Style mới cho hàng nhập liệu
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
  },
  countryCode: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#181725",
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: "#181725",
  },

  // Style mới cho cụm nút bấm
  buttonContainer: {
    alignItems: "flex-end", // Căn nút sang góc phải
    marginTop: 30, // Cách ô nhập liệu 30px (Không lo bị bàn phím che)
  },
  fab: {
    backgroundColor: "#53B175",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  fabText: { color: "white", fontSize: 24, fontWeight: "bold", marginTop: -2 },
});
