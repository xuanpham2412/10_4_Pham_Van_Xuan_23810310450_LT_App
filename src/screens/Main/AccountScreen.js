import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

import { LocationContext } from "../../context/LocationContext";
import { UserContext } from "../../context/UserContext";
// 1. Import thêm 2 Context Giỏ hàng và Yêu thích
import { CartContext } from "../../context/CartContext";
import { FavoriteContext } from "../../context/FavoriteContext";

export default function AccountScreen({ navigation }) {
  const { userLocation } = useContext(LocationContext);
  const { userInfo, orderHistory, logout } = useContext(UserContext);

  // 2. Lấy hàm dọn dẹp từ 2 Context
  const { clearCart } = useContext(CartContext);
  const { clearFavorites } = useContext(FavoriteContext);

  const handleLogout = async () => {
    clearCart(); // Dọn giỏ hàng
    clearFavorites(); // Dọn danh sách tim
    await logout(); // Xóa User, dọn Lịch sử đơn và tự động văng ra ngoài
  };
  // Thêm onPress vào hàm tạo Menu

  const renderMenuItem = (icon, title, value = null, onPress = null) => (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <View style={styles.menuLeft}>
        <Text style={styles.menuIcon}>{icon}</Text>
        <Text style={styles.menuTitle}>{title}</Text>
      </View>
      <View style={styles.menuRight}>
        {value ? <Text style={styles.menuValue}>{value}</Text> : null}
        <Text style={styles.arrowIcon}>{">"}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <Image source={require("../../img/avt.jpg")} style={styles.avatar} />

          <View style={styles.infoBox}>
            {/* Dòng 1: Họ Tên */}
            <View style={styles.nameRow}>
              <Text style={styles.name}>Họ Tên: Phạm Văn Xuân</Text>
              <Text style={styles.editIcon}>✏️</Text>
            </View>

            {/* Dòng 2: Mã Sinh Viên (Thêm mới) */}
            <Text
              style={[
                styles.email,
                { color: "#181725", fontWeight: "600", marginBottom: 5 },
              ]}
            >
              MSV: 23810310450
            </Text>

            {/* Dòng 3: Email đăng nhập */}
            <Text style={styles.email}>
              {userInfo.email || "Chưa cập nhật Email"}
            </Text>
          </View>
        </View>

        <View style={styles.menuList}>
          {/* Gắn sự kiện chuyển trang cho Orders và My Details */}
          {renderMenuItem(
            "🛍️",
            "Orders",
            orderHistory.length > 0 ? `${orderHistory.length} Items` : null,
            () => navigation.navigate("Orders"),
          )}
          {renderMenuItem("🪪", "My Details", null, () =>
            navigation.navigate("MyDetails"),
          )}

          {renderMenuItem("📍", "Delivery Address", userLocation)}
          {renderMenuItem("💳", "Payment Methods")}
          {renderMenuItem("🎫", "Promo Code")}
          {renderMenuItem("🔔", "Notifications")}
          {renderMenuItem("❓", "Help")}
          {renderMenuItem("ℹ️", "About")}
        </View>

        <View style={styles.logoutContainer}>
          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutIcon}>🚪</Text>
            <Text style={styles.logoutText}>Log Out</Text>
            <View style={{ width: 24 }} />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// ... (Giữ nguyên phần styles = StyleSheet.create như file cũ)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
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
  name: { fontSize: 20, fontWeight: "bold", marginRight: 10, color: "#181725" },
  editIcon: { fontSize: 16, color: "#53B175" },
  email: { color: "#7C7C7C", fontSize: 16 },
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
  menuRight: { flexDirection: "row", alignItems: "center" },
  menuValue: { fontSize: 14, color: "#7C7C7C", marginRight: 10 },
  arrowIcon: { fontSize: 20, color: "#181725", fontWeight: "bold" },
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
