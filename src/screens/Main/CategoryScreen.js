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
import { CartContext } from "../../context/CartContext";

// 1. DỮ LIỆU TỔNG HỢP: Thêm trường "category" cho từng sản phẩm
const allProducts = [
  // --- Fresh Fruits & Vegetable ---
  {
    id: "1",
    name: "Organic Bananas",
    category: "Fresh Fruits & Vegetable",
    unit: "7pcs, Priceg",
    price: "$4.99",
    image: require("../../img/1.jpg"),
    description: "Bananas are highly nutritious and sweet.",
  },
  {
    id: "2",
    name: "Red Apple",
    category: "Fresh Fruits & Vegetable",
    unit: "1kg, Priceg",
    price: "$4.99",
    image: require("../../img/2.jpg"),
    description: "Apples Are Nutritious.",
  },
  {
    id: "4",
    name: "Bell Pepper Red",
    category: "Fresh Fruits & Vegetable",
    unit: "1kg, Priceg",
    price: "$4.99",
    image: require("../../img/4.jpg"),
    description: "Fresh red bell peppers.",
  },
  {
    id: "5",
    name: "Ginger",
    category: "Fresh Fruits & Vegetable",
    unit: "250gm, Priceg",
    price: "$2.99",
    image: require("../../img/5.jpg"),
    description: "Fresh ginger root.",
  },

  // --- Beverages ---
  {
    id: "3",
    name: "Diet Coke",
    category: "Beverages",
    unit: "355ml, Price",
    price: "$1.99",
    image: require("../../img/3.jpg"),
    description: "Refreshing sugar-free soda.",
  },
  {
    id: "102",
    name: "Sprite Can",
    category: "Beverages",
    unit: "325ml, Price",
    price: "$1.50",
    image: require("../../img/3.jpg"),
    description: "Lemon-lime soda.",
  },
  {
    id: "105",
    name: "Coca Cola Can",
    category: "Beverages",
    unit: "325ml, Price",
    price: "$4.99",
    image: require("../../img/3.jpg"),
    description: "Classic Coca Cola.",
  },

  // --- Meat & Fish ---
  {
    id: "6",
    name: "Beef Bone",
    category: "Meat & Fish",
    unit: "1kg, Priceg",
    price: "$6.99",
    image: require("../../img/6.jpg"),
    description: "High-quality beef bones.",
  },

  // --- Cooking Oil & Ghee ---
  {
    id: "7",
    name: "Cooking Oil",
    category: "Cooking Oil & Ghee",
    unit: "1L, Price",
    price: "$8.99",
    image: require("../../img/2.jpg"),
    description: "Pure cooking oil.",
  },

  // (Bạn có thể tự copy & dán thêm sản phẩm cho các danh mục khác như Bakery & Snacks, Dairy & Eggs...)
];

export default function CategoryScreen({ route, navigation }) {
  // 2. Nhận tên danh mục từ trang Explore truyền sang (Mặc định là Beverages)
  const rawCategoryName = route.params?.categoryName || "Beverages";

  // 3. Làm sạch tên danh mục (xóa ký tự xuống dòng \n nếu có để khớp với data ở trên)
  const categoryName = rawCategoryName.replace("\n", " ");

  const { addToCart } = useContext(CartContext);

  // 4. LỌC DỮ LIỆU: Chỉ lấy những sản phẩm có category trùng với tên danh mục hiện tại
  const displayProducts = allProducts.filter(
    (item) => item.category === categoryName,
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.iconBtn}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{categoryName}</Text>
        <TouchableOpacity>
          <Text style={styles.iconBtn}>⚲</Text>
        </TouchableOpacity>
      </View>

      {/* Lưới sản phẩm */}
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.grid}>
          {/* Kiểm tra nếu có sản phẩm thì hiển thị, không thì báo trống */}
          {displayProducts.length > 0 ? (
            displayProducts.map((item) => (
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
            <Text style={styles.emptyText}>
              Chưa có sản phẩm nào trong danh mục này.
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- CSS STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
  },
  iconBtn: { fontSize: 24, fontWeight: "bold", color: "#181725" },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#181725",
    textAlign: "center",
    flex: 1,
  },

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 15,
    justifyContent: "space-between",
    paddingBottom: 20,
  },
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
  emptyText: {
    textAlign: "center",
    width: "100%",
    marginTop: 50,
    color: "#7C7C7C",
    fontSize: 16,
  },
});
