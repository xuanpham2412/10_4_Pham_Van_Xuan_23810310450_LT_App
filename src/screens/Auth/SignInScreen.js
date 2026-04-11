import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Modal,
  FlatList,
} from "react-native";

// 1. Tạo danh sách các đầu số quốc gia (Bạn có thể thêm bớt tùy ý)
const countries = [
  { id: "1", flag: "🇧🇩", code: "+880", name: "Bangladesh" },
  { id: "2", flag: "🇻🇳", code: "+84", name: "Vietnam" },
  { id: "3", flag: "🇺🇸", code: "+1", name: "United States" },
  { id: "4", flag: "🇬🇧", code: "+44", name: "United Kingdom" },
  { id: "5", flag: "🇯🇵", code: "+81", name: "Japan" },
  { id: "6", flag: "🇰🇷", code: "+82", name: "South Korea" },
];

export default function SignInScreen({ navigation }) {
  // 2. Khai báo state quản lý Modal và Đầu số đang chọn
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]); // Mặc định chọn nước đầu tiên trong mảng

  // Hàm xử lý khi người dùng chọn 1 quốc gia từ danh sách
  const handleSelectCountry = (country) => {
    setSelectedCountry(country);
    setModalVisible(false); // Chọn xong thì đóng Modal lại
  };

  return (
    <View style={styles.container}>
      <View style={styles.topSpace} />
      <Text style={styles.title}>Get your groceries{"\n"}with nectar</Text>

      {/* --- Khu vực chọn đầu số và nhập số --- */}
      <View style={styles.inputContainer}>
        {/* Nút 1: Bấm vào cờ để mở Modal chọn quốc gia */}
        <TouchableOpacity
          onPress={() => setModalVisible(true)}
          style={styles.countrySelector}
        >
          <Text style={styles.countryText}>
            {selectedCountry.flag} {selectedCountry.code}
          </Text>
        </TouchableOpacity>

        {/* Nút 2: Bấm vào khoảng trống để chuyển sang màn hình nhập số (NumberScreen) */}
        {/* Mẹo nhỏ: Bạn có thể truyền kèm selectedCountry sang trang NumberScreen để dùng tiếp */}
        <TouchableOpacity
          onPress={() =>
            navigation.navigate("Number", { countryCode: selectedCountry.code })
          }
          style={styles.numberArea}
        >
          <Text style={{ color: "#7C7C7C", fontSize: 18 }}>Nhập số...</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.orText}>Or connect with social media</Text>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: "#4A66AC" }]}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.btnText}>Continue with Google</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: "#0040e2" }]}
        onPress={() => navigation.navigate("Login")}
      >
        <Text style={styles.btnText}>Continue with Facebook</Text>
      </TouchableOpacity>

      {/* --- BẢNG CHỌN QUỐC GIA (BOTTOM SHEET MODAL) --- */}
      <Modal visible={modalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            {/* Header của Modal */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Select Country</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Danh sách quốc gia */}
            <FlatList
              data={countries}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={styles.countryItem}
                  onPress={() => handleSelectCountry(item)}
                >
                  <Text style={styles.countryItemText}>
                    {item.flag} {item.name} ({item.code})
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white", padding: 20 },
  topSpace: { flex: 0.5 },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#181725",
  },

  // Styles mới cho khu vực nhập liệu
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
    paddingBottom: 10,
    marginBottom: 40,
  },
  countrySelector: {
    marginRight: 15,
  },
  countryText: {
    fontSize: 18,
    color: "#181725",
  },
  numberArea: {
    flex: 1, // Chiếm hết phần không gian còn lại
  },

  orText: { textAlign: "center", color: "#828282", marginBottom: 30 },
  btn: {
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 15,
  },
  btnText: { color: "white", fontSize: 16, fontWeight: "bold" },

  // Styles cho Modal (Bảng trượt từ dưới lên)
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "flex-end",
  },
  modalContent: {
    backgroundColor: "white",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: "60%", // Giới hạn chiều cao của Modal
    padding: 20,
    paddingBottom: 40,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    paddingBottom: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#181725",
  },
  closeBtn: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#181725",
  },
  countryItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#F2F3F2",
  },
  countryItemText: {
    fontSize: 18,
    color: "#181725",
  },
});
