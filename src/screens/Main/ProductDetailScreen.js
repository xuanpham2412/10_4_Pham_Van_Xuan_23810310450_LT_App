import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Image,
} from "react-native";
import { CartContext } from "../../context/CartContext";

export default function ProductDetailScreen({ route, navigation }) {
  // Lấy dữ liệu sản phẩm từ trang trước truyền sang
  const { product } = route.params || {};

  // Lấy hàm thêm vào giỏ hàng từ Context
  const { addToCart } = useContext(CartContext);

  // Nếu không có dữ liệu (lỗi hoặc truy cập trực tiếp), hiển thị thông báo
  if (!product) {
    return (
      <SafeAreaView
        style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
      >
        <Text style={{ fontSize: 18, color: "red" }}>
          Lỗi: Không tải được sản phẩm!
        </Text>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={{ marginTop: 20 }}
        >
          <Text style={{ color: "#53B175", fontSize: 16 }}>Quay lại</Text>
        </TouchableOpacity>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
        {/* Vùng chứa ảnh */}
        <View style={styles.imgContainer}>
          <View style={styles.header}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <Text style={styles.iconBtn}>{"<"}</Text>
            </TouchableOpacity>
            <TouchableOpacity>
              <Text style={styles.iconBtn}>📤</Text>
            </TouchableOpacity>
          </View>

          <Image
            source={product.image}
            style={styles.productImg}
            resizeMode="contain"
          />
        </View>

        {/* Vùng chứa thông tin */}
        <View style={styles.infoSection}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={styles.title}>{product.name}</Text>
            <Text style={styles.iconBtn}>🤍</Text>
          </View>

          <Text style={styles.unit}>{product.unit}</Text>

          <View style={styles.qtyPriceRow}>
            <View style={styles.qtyBox}>
              <Text style={styles.qtyBtn}>-</Text>
              <Text style={styles.qtyText}>1</Text>
              <Text style={[styles.qtyBtn, { color: "#53B175" }]}>+</Text>
            </View>
            <Text style={styles.price}>{product.price}</Text>
          </View>

          <View style={styles.accordion}>
            <Text style={styles.accTitle}>Product Detail</Text>
            <Text style={styles.accIcon}>v</Text>
          </View>

          <Text style={styles.desc}>{product.description}</Text>
        </View>
      </ScrollView>

      {/* Nút bấm ở dưới cùng */}
      <View style={styles.bottomBar}>
        {/* SỰ KIỆN THÊM VÀO GIỎ */}
        <TouchableOpacity
          style={styles.addBtn}
          onPress={() => addToCart(product)}
        >
          <Text style={styles.addBtnText}>Add To Basket</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --- CSS STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  imgContainer: {
    height: 350,
    backgroundColor: "#F2F3F2",
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    paddingBottom: 30,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 20,
    paddingTop: 10,
  },
  iconBtn: { fontSize: 24, fontWeight: "bold" },
  productImg: { flex: 1, width: "100%", alignSelf: "center" },
  infoSection: { padding: 20 },
  title: { fontSize: 24, fontWeight: "bold", flex: 1, marginRight: 10 },
  unit: { color: "#7C7C7C", fontSize: 16, marginTop: 5, marginBottom: 20 },
  qtyPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  qtyBox: { flexDirection: "row", alignItems: "center" },
  qtyBtn: { fontSize: 24, paddingHorizontal: 15, color: "#B3B3B3" },
  qtyText: {
    fontSize: 18,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 15,
  },
  price: { fontSize: 24, fontWeight: "bold" },
  accordion: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: "#E2E2E2",
  },
  accTitle: { fontSize: 16, fontWeight: "bold" },
  accIcon: { fontSize: 16 },
  desc: { color: "#7C7C7C", lineHeight: 22, marginBottom: 20 },
  bottomBar: { padding: 20, backgroundColor: "white" },
  addBtn: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },
  addBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
