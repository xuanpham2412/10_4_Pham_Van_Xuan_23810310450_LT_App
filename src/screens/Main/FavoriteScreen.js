import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Alert,
} from "react-native";

// Import Context
import { FavoriteContext } from "../../context/FavoriteContext";
import { CartContext } from "../../context/CartContext";

export default function FavoriteScreen({ navigation }) {
  // 1. Nhập thêm hàm toggleFavorite để dùng làm chức năng Xóa
  const { favoriteItems, toggleFavorite } = useContext(FavoriteContext);
  const { addToCart } = useContext(CartContext);

  const handleAddAllToCart = () => {
    if (favoriteItems.length === 0) return;

    favoriteItems.forEach((item) => {
      addToCart(item);
    });
    Alert.alert("Thành công", "Đã thêm tất cả vào giỏ hàng!");
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Favourite</Text>

      <ScrollView>
        {favoriteItems.length === 0 ? (
          <Text style={styles.emptyText}>Bạn chưa yêu thích sản phẩm nào!</Text>
        ) : (
          favoriteItems.map((item) => (
            <View key={item.id}>
              <View style={styles.favItem}>
                {/* Khu vực 1: Bấm vào Ảnh hoặc Tên để xem chi tiết */}
                <TouchableOpacity
                  style={styles.itemContent}
                  onPress={() =>
                    navigation.navigate("ProductDetail", { product: item })
                  }
                >
                  <Image
                    source={item.image}
                    style={styles.itemImg}
                    resizeMode="contain"
                  />
                  <View style={styles.itemInfo}>
                    <Text style={styles.itemName}>{item.name}</Text>
                    <Text style={styles.itemUnit}>{item.unit}</Text>
                  </View>
                </TouchableOpacity>

                {/* Khu vực 2: Giá tiền và Nút Xóa (✕) */}
                <View style={styles.priceRow}>
                  <Text style={styles.price}>{item.price}</Text>

                  {/* Gọi hàm toggleFavorite để xóa sản phẩm */}
                  <TouchableOpacity
                    onPress={() => toggleFavorite(item)}
                    style={styles.removeBtn}
                  >
                    <Text style={styles.removeIcon}>✕</Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={styles.divider} />
            </View>
          ))
        )}
      </ScrollView>

      {/* Nút Add All To Cart */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[
            styles.addAllBtn,
            { opacity: favoriteItems.length === 0 ? 0.5 : 1 },
          ]}
          onPress={handleAddAllToCart}
          disabled={favoriteItems.length === 0}
        >
          <Text style={styles.addAllText}>Add All To Cart</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// --- CSS STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#181725",
  },
  emptyText: {
    textAlign: "center",
    marginTop: 50,
    color: "#7C7C7C",
    fontSize: 16,
  },

  favItem: {
    flexDirection: "row",
    padding: 20,
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemContent: { flexDirection: "row", alignItems: "center", flex: 1 },
  itemImg: { width: 60, height: 60, marginRight: 20 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: "bold", color: "#181725" },
  itemUnit: { color: "#7C7C7C", marginVertical: 5 },

  priceRow: { flexDirection: "row", alignItems: "center" },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#181725",
    marginRight: 15,
  },
  removeBtn: { padding: 5 },
  removeIcon: { fontSize: 18, color: "#B3B3B3", fontWeight: "bold" },

  divider: { height: 1, backgroundColor: "#E2E2E2", marginHorizontal: 20 },

  bottomBar: { padding: 20 },
  addAllBtn: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },
  addAllText: { color: "white", fontSize: 18, fontWeight: "bold" },
});
