import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function OrderAcceptedScreen({ navigation }) {
  // Hàm xử lý quay về trang chủ
  const handleBackToHome = () => {
    // Dùng reset để đưa ứng dụng về đúng màn hình MainTabs (chứa trang Home/Shop)
    // và xóa toàn bộ lịch sử các trang trước đó trong luồng này.
    navigation.reset({
      index: 0,
      routes: [{ name: "MainTabs" }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Dùng emoji thay tạm cho ảnh minh họa */}
        <Text style={styles.iconMock}>🎉✅🎉</Text>

        <Text style={styles.title}>Your Order has been{"\n"}accepted</Text>
        <Text style={styles.subtitle}>
          Your items has been placed and is on{"\n"}it's way to being processed
        </Text>
      </View>

      <View style={styles.bottomSection}>
        <TouchableOpacity style={styles.trackBtn}>
          <Text style={styles.trackBtnText}>Track Order</Text>
        </TouchableOpacity>

        {/* CẬP NHẬT LẠI SỰ KIỆN ONPRESS TẠI ĐÂY */}
        <TouchableOpacity style={styles.homeBtn} onPress={handleBackToHome}>
          <Text style={styles.homeBtnText}>Back to home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  iconMock: { fontSize: 80, marginBottom: 40 },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#181725",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#7C7C7C",
    lineHeight: 22,
  },
  bottomSection: { padding: 20, paddingBottom: 40 },
  trackBtn: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
    marginBottom: 10,
  },
  trackBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
  homeBtn: { padding: 18, borderRadius: 15, alignItems: "center" },
  homeBtnText: { color: "#181725", fontSize: 18, fontWeight: "bold" },
});
