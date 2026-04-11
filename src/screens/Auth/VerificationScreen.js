import React from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

export default function VerificationScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={{ fontSize: 20 }}>{"<"}</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Enter your 4-digit code</Text>
      <Text style={styles.label}>Code</Text>
      <TextInput
        style={styles.input}
        placeholder="- - - -"
        keyboardType="number-pad"
        maxLength={4}
        autoFocus={true} // Bật sẵn bàn phím giống trang nhập số
      />

      {/* --- CỤM NÚT BẤM (Đã gỡ bỏ position: absolute để không bị che) --- */}
      <View style={styles.bottomRow}>
        <TouchableOpacity>
          <Text style={styles.resendText}>Resend Code</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.fab}
          onPress={() => navigation.navigate("SelectLocation")}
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
  input: {
    fontSize: 18,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
    color: "#181725",
  },

  // Style mới cho hàng chứa 2 nút
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 30, // Cách ô nhập liệu 30px thay vì ghim xuống đáy
  },
  resendText: { color: "#53B175", fontSize: 16, fontWeight: "bold" },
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
