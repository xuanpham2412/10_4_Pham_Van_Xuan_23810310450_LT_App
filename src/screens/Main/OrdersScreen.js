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
import { UserContext } from "../../context/UserContext";

export default function OrdersScreen({ navigation }) {
  const { orderHistory } = useContext(UserContext);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Lịch sử đơn hàng</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 30 }}>
        {orderHistory.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={{ fontSize: 50 }}>📦</Text>
            <Text style={styles.emptyText}>Bạn chưa có đơn hàng nào.</Text>
          </View>
        ) : (
          orderHistory.map((order) => (
            <View key={order.id} style={styles.orderCard}>
              <View style={styles.orderHeader}>
                <Text style={styles.orderId}>
                  Mã đơn: #{order.id.slice(-6)}
                </Text>
                <Text style={styles.orderDate}>{order.date}</Text>
              </View>

              <View style={styles.divider} />

              {/* Hiển thị danh sách ảnh sản phẩm thu nhỏ */}
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                style={styles.itemScroll}
              >
                {order.items.map((item, idx) => (
                  <View key={idx} style={styles.itemWrapper}>
                    <Image source={item.image} style={styles.itemImg} />
                    <Text style={styles.itemQty}>x{item.quantity}</Text>
                  </View>
                ))}
              </ScrollView>

              <View style={styles.orderFooter}>
                <Text style={styles.itemCount}>
                  {order.items.length} sản phẩm
                </Text>
                <Text style={styles.totalLabel}>
                  Tổng tiền:{" "}
                  <Text style={styles.totalPrice}>${order.total}</Text>
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F9FA" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    backgroundColor: "white",
  },
  backBtn: { fontSize: 24, fontWeight: "bold", color: "#181725" },
  title: { fontSize: 20, fontWeight: "bold", color: "#181725" },

  emptyContainer: { alignItems: "center", marginTop: 100 },
  emptyText: { marginTop: 20, color: "#7C7C7C", fontSize: 16 },

  orderCard: {
    backgroundColor: "white",
    margin: 15,
    marginBottom: 5,
    borderRadius: 15,
    padding: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  orderHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  orderId: { fontWeight: "bold", color: "#181725" },
  orderDate: { color: "#7C7C7C", fontSize: 12 },
  divider: { height: 1, backgroundColor: "#F2F3F2", marginBottom: 15 },

  itemScroll: { flexDirection: "row", marginBottom: 15 },
  itemWrapper: { marginRight: 15, alignItems: "center" },
  itemImg: {
    width: 50,
    height: 50,
    borderRadius: 10,
    backgroundColor: "#F2F3F2",
  },
  itemQty: { fontSize: 10, color: "#7C7C7C", marginTop: 4 },

  orderFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#F2F3F2",
    paddingTop: 15,
  },
  itemCount: { color: "#7C7C7C" },
  totalLabel: { fontSize: 14, color: "#181725" },
  totalPrice: { fontWeight: "bold", color: "#53B175", fontSize: 16 },
});
