import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  Image,
} from "react-native";

// Import các Context (Kho lưu trữ dữ liệu chung)
import { CartContext } from "../../context/CartContext";
import { LocationContext } from "../../context/LocationContext";

// --- DỮ LIỆU MẪU SẢN PHẨM ---
const exclusiveOffers = [
  {
    id: "1",
    name: "Organic Bananas",
    unit: "7pcs, Priceg",
    price: "$4.99",
    image: require("../../img/1.jpg"),
    description:
      "Bananas are highly nutritious and sweet. Great for a quick energy boost. Packed with potassium and vitamin B6.",
  },
  {
    id: "2",
    name: "Red Apple",
    unit: "1kg, Priceg",
    price: "$4.99",
    image: require("../../img/2.jpg"),
    description:
      "Apples Are Nutritious. Apples May Be Good For Weight Loss. Apples May Be Good For Your Heart. As Part Of A Healthful And Varied Diet.",
  },
  {
    id: "3",
    name: "Diet Coke",
    unit: "355ml, Price",
    price: "$1.99",
    image: require("../../img/3.jpg"),
    description:
      "Refreshing sugar-free soda. Best served chilled. A great beverage choice for a hot summer day.",
  },
];

const bestSellings = [
  {
    id: "4",
    name: "Bell Pepper Red",
    unit: "1kg, Priceg",
    price: "$4.99",
    image: require("../../img/4.jpg"),
    description:
      "Fresh red bell peppers, perfect for salads and stir-fries. Rich in vitamins and antioxidants.",
  },
  {
    id: "5",
    name: "Ginger",
    unit: "250gm, Priceg",
    price: "$2.99",
    image: require("../../img/5.jpg"),
    description:
      "Fresh ginger root, great for cooking and making tea. Known for its medicinal properties and unique flavor.",
  },
  {
    id: "6",
    name: "Beef Bone",
    unit: "1kg, Priceg",
    price: "$6.99",
    image: require("../../img/6.jpg"),
    description:
      "High-quality beef bones, ideal for making rich, flavorful broths and soups.",
  },
];

export default function HomeScreen({ navigation }) {
  // Lấy hàm thêm vào giỏ hàng từ CartContext
  const { addToCart } = useContext(CartContext);

  // Lấy dữ liệu vị trí đã nhập từ LocationContext
  const { userLocation } = useContext(LocationContext);

  // --- HÀM TẠO GIAO DIỆN CHO TỪNG SẢN PHẨM ---
  const renderProductCard = (item) => (
    <TouchableOpacity
      key={item.id}
      style={styles.productCard}
      // Bấm vào thẻ để xem chi tiết
      onPress={() => navigation.navigate("ProductDetail", { product: item })}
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

        {/* Nút Cộng (+) để thêm nhanh vào giỏ */}
        <TouchableOpacity style={styles.addBtn} onPress={() => addToCart(item)}>
          <Text style={styles.addBtnText}>+</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header - Chứa địa chỉ linh động */}
        <View style={styles.header}>
          <Text style={styles.logo}>🥕</Text>
          {/* Hiển thị vị trí lấy từ Context */}
          <Text style={styles.location}>📍 {userLocation}</Text>
        </View>

        {/* Khung tìm kiếm */}
        <View style={styles.searchContainer}>
          <TextInput style={styles.searchInput} placeholder="Search Store" />
        </View>

        {/* Banner */}
        <View style={styles.banner}>
          <Text style={{ fontWeight: "bold", fontSize: 20 }}>
            Fresh Vegetables
          </Text>
          <Text style={{ color: "#53B175" }}>Get Up To 40% OFF</Text>
        </View>

        {/* --- Mục: Exclusive Offer --- */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Exclusive Offer</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.horizontalList}
        >
          {exclusiveOffers.map((item) => renderProductCard(item))}
        </ScrollView>

        {/* --- Mục: Best Selling --- */}
        <View style={[styles.sectionHeader, { marginTop: 40 }]}>
          <Text style={styles.sectionTitle}>Best Selling</Text>
          <Text style={styles.seeAll}>See all</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={[styles.horizontalList, { marginBottom: 30 }]}
        >
          {bestSellings.map((item) => renderProductCard(item))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}

// --- CSS STYLES ---
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  header: {
    alignItems: "center",
    marginTop: 10,
    marginBottom: 20,
  },
  logo: {
    fontSize: 30,
  },
  location: {
    fontSize: 16,
    color: "#4C4F4D",
    fontWeight: "bold",
    marginTop: 5,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: "#F2F3F2",
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
  },
  banner: {
    marginHorizontal: 20,
    height: 115,
    backgroundColor: "#E5F3EA",
    borderRadius: 15,
    padding: 20,
    justifyContent: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginTop: 30,
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  seeAll: {
    color: "#53B175",
    fontSize: 16,
    alignSelf: "center",
    fontWeight: "bold",
  },
  horizontalList: {
    paddingLeft: 20,
  },
  productCard: {
    width: 170,
    padding: 15,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    marginRight: 15,
  },
  productImg: {
    width: "100%",
    height: 90,
    marginBottom: 15,
  },
  productName: {
    fontSize: 16,
    fontWeight: "bold",
  },
  productUnit: {
    color: "#7C7C7C",
    marginVertical: 5,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  price: {
    fontSize: 18,
    fontWeight: "bold",
  },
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
});
