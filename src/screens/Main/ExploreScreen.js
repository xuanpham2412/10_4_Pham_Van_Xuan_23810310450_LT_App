import React, { useState, useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
} from "react-native";

// Import CartContext để có thể thêm hàng vào giỏ ngay từ kết quả tìm kiếm
import { CartContext } from "../../context/CartContext";

// 1. Dữ liệu các Danh mục (Màu nền, màu viền)
const categories = [
  {
    id: "1",
    name: "Fresh Fruits\n& Vegetable",
    bg: "#EEF7F1",
    border: "#53B175",
    image: require("../../img/1.jpg"),
  },
  {
    id: "2",
    name: "Cooking Oil\n& Ghee",
    bg: "#FEF6ED",
    border: "#F8A44C",
    image: require("../../img/2.jpg"),
  },
  {
    id: "3",
    name: "Meat & Fish",
    bg: "#FDE8E4",
    border: "#F7A593",
    image: require("../../img/3.jpg"),
  },
  {
    id: "4",
    name: "Bakery & Snacks",
    bg: "#F4EBF7",
    border: "#D3B0E0",
    image: require("../../img/4.jpg"),
  },
  {
    id: "5",
    name: "Dairy & Eggs",
    bg: "#FFF8E5",
    border: "#FDE598",
    image: require("../../img/5.jpg"),
  },
  {
    id: "6",
    name: "Beverages",
    bg: "#EDF7FC",
    border: "#B7DFF5",
    image: require("../../img/6.jpg"),
  },
];

// 2. Dữ liệu Tổng hợp các sản phẩm để tìm kiếm (Gộp từ màn hình Home)
const allProducts = [
  {
    id: "1",
    name: "Organic Bananas",
    unit: "7pcs, Priceg",
    price: "$4.99",
    image: require("../../img/1.jpg"),
    description: "Bananas are highly nutritious and sweet.",
  },
  {
    id: "2",
    name: "Red Apple",
    unit: "1kg, Priceg",
    price: "$4.99",
    image: require("../../img/2.jpg"),
    description: "Apples Are Nutritious.",
  },
  {
    id: "3",
    name: "Diet Coke",
    unit: "355ml, Price",
    price: "$1.99",
    image: require("../../img/3.jpg"),
    description: "Refreshing sugar-free soda.",
  },
  {
    id: "4",
    name: "Bell Pepper Red",
    unit: "1kg, Priceg",
    price: "$4.99",
    image: require("../../img/4.jpg"),
    description: "Fresh red bell peppers.",
  },
  {
    id: "5",
    name: "Ginger",
    unit: "250gm, Priceg",
    price: "$2.99",
    image: require("../../img/5.jpg"),
    description: "Fresh ginger root.",
  },
  {
    id: "6",
    name: "Beef Bone",
    unit: "1kg, Priceg",
    price: "$6.99",
    image: require("../../img/6.jpg"),
    description: "High-quality beef bones.",
  },
];

export default function ExploreScreen({ navigation }) {
  // Biến lưu trữ nội dung người dùng gõ
  const [searchText, setSearchText] = useState("");

  const { addToCart } = useContext(CartContext);

  // Hàm lọc sản phẩm: Kiểm tra xem tên sản phẩm có chứa đoạn chữ vừa gõ không (không phân biệt hoa/thường)
  const filteredProducts = allProducts.filter((product) =>
    product.name.toLowerCase().includes(searchText.toLowerCase()),
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Find Products</Text>

      {/* Khung tìm kiếm */}
      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍 Search Store"
          value={searchText}
          onChangeText={(text) => setSearchText(text)} // Cập nhật biến searchText liên tục khi gõ
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* NẾU CHƯA GÕ GÌ: HIỂN THỊ CÁC DANH MỤC */}
        {searchText === "" ? (
          <View style={styles.grid}>
            {categories.map((cat) => (
              <TouchableOpacity
                key={cat.id}
                style={[
                  styles.categoryBox,
                  { backgroundColor: cat.bg, borderColor: cat.border },
                ]}
                // THÊM SỰ KIỆN Ở ĐÂY
                onPress={() =>
                  navigation.navigate("Category", { categoryName: cat.name })
                }
              >
                <Image
                  source={cat.image}
                  style={styles.catImage}
                  resizeMode="contain"
                />
                <Text style={styles.catName}>{cat.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : (
          /* NẾU ĐÃ GÕ CHỮ: HIỂN THỊ KẾT QUẢ TÌM KIẾM SẢN PHẨM */
          <View style={styles.grid}>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={styles.productCard}
                  onPress={() =>
                    navigation.navigate("ProductDetail", { product: item })
                  }
                >
                  <Image
                    source={item.image}
                    style={styles.productImg}
                    resizeMode="contain"
                  />
                  <Text style={styles.productName}>{item.name}</Text>
                  <Text style={styles.productUnit}>{item.unit}</Text>
                  <View style={styles.priceRow}>
                    <Text style={styles.price}>{item.price}</Text>
                    <TouchableOpacity
                      style={styles.addBtn}
                      onPress={() => addToCart(item)}
                    >
                      <Text style={styles.addBtnText}>+</Text>
                    </TouchableOpacity>
                  </View>
                </TouchableOpacity>
              ))
            ) : (
              // Báo lỗi nếu gõ linh tinh không ra sản phẩm nào
              <Text style={styles.noResultText}>
                Không tìm thấy sản phẩm "{searchText}"
              </Text>
            )}
          </View>
        )}
      </ScrollView>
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

  searchContainer: { paddingHorizontal: 20, marginBottom: 20 },
  searchInput: {
    backgroundColor: "#F2F3F2",
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
  },

  // Lưới chia 2 cột dùng chung cho cả Danh mục và Sản phẩm tìm kiếm
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 15,
    justifyContent: "space-between",
    paddingBottom: 30,
  },

  // Style Thẻ Danh mục
  categoryBox: {
    width: "47%",
    height: 190,
    borderRadius: 18,
    borderWidth: 1.5,
    padding: 15,
    marginBottom: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  catImage: { width: 90, height: 70, marginBottom: 20 },
  catName: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
    color: "#181725",
    lineHeight: 22,
  },

  // Style Thẻ Sản phẩm (giống HomeScreen)
  productCard: {
    width: "47%",
    padding: 15,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    marginBottom: 15,
  },
  productImg: { width: "100%", height: 90, marginBottom: 15 },
  productName: { fontSize: 16, fontWeight: "bold" },
  productUnit: { color: "#7C7C7C", marginVertical: 5 },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  price: { fontSize: 18, fontWeight: "bold" },
  addBtn: {
    backgroundColor: "#53B175",
    width: 45,
    height: 45,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
  },
  addBtnText: {
    color: "white",
    fontSize: 24,
    fontWeight: "bold",
    marginTop: -2,
  },

  noResultText: {
    width: "100%",
    textAlign: "center",
    marginTop: 50,
    fontSize: 16,
    color: "#7C7C7C",
  },
});
