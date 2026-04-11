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
// Import FavoriteContext
import { FavoriteContext } from "../../context/FavoriteContext";

export default function ProductDetailScreen({ route, navigation }) {
  const { product } = route.params || {};
  const { addToCart } = useContext(CartContext);

  // Lấy dữ liệu từ FavoriteContext
  const { favoriteItems, toggleFavorite } = useContext(FavoriteContext);

  if (!product) return null;

  // Kiểm tra xem sản phẩm hiện tại đã được thả tim chưa
  const isFavorite = favoriteItems.some((item) => item.id === product.id);

  const handleFavoritePress = () => {
    toggleFavorite(product);
    // Chỉ đường chi tiết: Vào MainTabs -> Chọn màn hình Favourite
    navigation.navigate("MainTabs", { screen: "Favourite" });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView>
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

        <View style={styles.infoSection}>
          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text style={styles.title}>{product.name}</Text>

            {/* Nút thả tim */}
            <TouchableOpacity onPress={handleFavoritePress}>
              <Text
                style={[
                  styles.iconBtn,
                  { color: isFavorite ? "red" : "black" },
                ]}
              >
                {isFavorite ? "❤️" : "🤍"}
              </Text>
            </TouchableOpacity>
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

          {/* 1. Accordion: Chi tiết sản phẩm */}
          <View style={styles.accordion}>
            <Text style={styles.accTitle}>Product Detail</Text>
            <Text style={styles.accArrow}>v</Text>
          </View>
          <Text style={styles.desc}>{product.description}</Text>

          {/* 2. Accordion: Dinh dưỡng (Nutritions) */}
          <View style={styles.accordion}>
            <Text style={styles.accTitle}>Nutritions</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>100gr</Text>
              </View>
              <Text style={styles.accArrow}>{">"}</Text>
            </View>
          </View>

          {/* 3. Accordion: Đánh giá (Review) */}
          <View style={[styles.accordion, { borderBottomWidth: 0 }]}>
            <Text style={styles.accTitle}>Review</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <Text style={styles.stars}>⭐⭐⭐⭐⭐</Text>
              <Text style={styles.accArrow}>{">"}</Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={styles.bottomBar}>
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
  title: {
    fontSize: 24,
    fontWeight: "bold",
    flex: 1,
    marginRight: 10,
    color: "#181725",
  },
  unit: { color: "#7C7C7C", fontSize: 16, marginTop: 5, marginBottom: 20 },
  qtyPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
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
  price: { fontSize: 24, fontWeight: "bold", color: "#181725" },

  // Style cho các Accordion
  accordion: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 15,
    borderTopWidth: 1,
    borderColor: "#E2E2E2",
  },
  accTitle: { fontSize: 16, fontWeight: "bold", color: "#181725" },
  accArrow: { fontSize: 18, fontWeight: "bold", color: "#181725" },
  desc: { color: "#7C7C7C", lineHeight: 22, marginBottom: 15 },

  // Style cho tag 100gr
  badge: {
    backgroundColor: "#EBEBEB",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 5,
    marginRight: 15,
  },
  badgeText: { color: "#7C7C7C", fontSize: 12, fontWeight: "bold" },

  // Style cho đánh giá sao
  stars: { fontSize: 14, marginRight: 15, color: "#F3603F" },

  bottomBar: { padding: 20, backgroundColor: "white" },
  addBtn: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },
  addBtnText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
