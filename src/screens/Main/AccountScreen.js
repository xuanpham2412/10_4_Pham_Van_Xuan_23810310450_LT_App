import React from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

// Mảng chứa danh sách các menu để code gọn gàng hơn
const menuItems = [
  { id: "1", title: "Orders", icon: "🛍️" },
  { id: "2", title: "My Details", icon: "🪪" },
  { id: "3", title: "Delivery Address", icon: "📍" },
  { id: "4", title: "Payment Methods", icon: "💳" },
  { id: "5", title: "Promo Code", icon: "🎫" },
  { id: "6", title: "Notifications", icon: "🔔" },
  { id: "7", title: "Help", icon: "❓" },
  { id: "8", title: "About", icon: "ℹ️" },
];

export default function AccountScreen({ navigation }) {
  // Hàm xử lý khi bấm nút Đăng xuất
  const handleLogout = () => {
    // navigation.reset giúp quay về màn hình Auth (Đăng nhập)
    // và xóa lịch sử trang, ngăn người dùng vuốt/back lại vào trang mua sắm
    navigation.reset({
      index: 0,
      routes: [{ name: "Auth" }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* --- Phần 1: Thông tin người dùng --- */}
        <View style={styles.profileSection}>
          {/* Tạm dùng một ảnh avatar ngẫu nhiên trên mạng, bạn có thể thay bằng require('../../img/avatar.jpeg') sau */}
          <Image
            source={{ uri: "https://randomuser.me/api/portraits/men/32.jpg" }}
            style={styles.avatar}
          />
          <View style={styles.infoBox}>
            <View style={styles.nameRow}>
              <Text style={styles.name}>Afsar Hossen</Text>
              <Text style={styles.editIcon}>✏️</Text>
            </View>
            <Text style={styles.email}>imshuvo97@gmail.com</Text>
          </View>
        </View>

        {/* --- Phần 2: Danh sách Menu --- */}
        <View style={styles.menuList}>
          {menuItems.map((item) => (
            <TouchableOpacity key={item.id} style={styles.menuItem}>
              <View style={styles.menuLeft}>
                <Text style={styles.menuIcon}>{item.icon}</Text>
                <Text style={styles.menuTitle}>{item.title}</Text>
              </View>
              <Text style={styles.arrowIcon}>{">"}</Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- Phần 3: Nút Log Out --- */}
        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={styles.logoutText}>Log Out</Text>
            {/* View trống để căn giữa chữ Log Out */}
            <View style={{ width: 24 }} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- CSS STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },

  // Profile
  profileSection: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    paddingTop: 40,
    paddingBottom: 30,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
  },
  avatar: { width: 65, height: 65, borderRadius: 32.5, marginRight: 20 },
  infoBox: { flex: 1 },
  nameRow: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  name: { fontSize: 20, fontWeight: "bold", marginRight: 10 },
  editIcon: { fontSize: 16, color: "#53B175" },
  email: { color: "#7C7C7C", fontSize: 16 },

  // Menu List
  menuList: { paddingHorizontal: 20 },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
  },
  menuLeft: { flexDirection: "row", alignItems: "center" },
  menuIcon: { fontSize: 22, marginRight: 20, width: 30, textAlign: "center" },
  menuTitle: { fontSize: 18, fontWeight: "600", color: "#181725" },
  arrowIcon: { fontSize: 20, color: "#181725", fontWeight: "bold" },

  // Logout Button
  logoutContainer: { padding: 20, marginTop: 20, paddingBottom: 40 },
  logoutBtn: {
    backgroundColor: "#F2F3F2",
    borderRadius: 15,
    padding: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  logoutIcon: { fontSize: 24, color: "#53B175" },
  logoutText: { fontSize: 18, fontWeight: "bold", color: "#53B175" },
});
