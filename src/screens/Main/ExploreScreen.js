import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
} from "react-native";

export default function ExploreScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>Find Products</Text>
      <View style={styles.searchContainer}>
        <TextInput style={styles.searchInput} placeholder="Search Store" />
      </View>

      <ScrollView contentContainerStyle={styles.grid}>
        {/* Box Danh mục 1 */}
        <TouchableOpacity
          style={[
            styles.categoryBox,
            { backgroundColor: "#EEF7F1", borderColor: "#53B175" },
          ]}
          onPress={() => navigation.navigate("Category")} // Trỏ tới màn hình Beverages
        >
          <Text style={styles.catName}>Fresh Fruits{"\n"}& Vegetable</Text>
        </TouchableOpacity>

        {/* Box Danh mục 2 */}
        <TouchableOpacity
          style={[
            styles.categoryBox,
            { backgroundColor: "#FEF6ED", borderColor: "#F8A44C" },
          ]}
        >
          <Text style={styles.catName}>Cooking Oil{"\n"}& Ghee</Text>
        </TouchableOpacity>

        {/* Thêm các box khác tương tự... */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  headerTitle: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
  },
  searchContainer: { paddingHorizontal: 20, marginBottom: 20 },
  searchInput: {
    backgroundColor: "#F2F3F2",
    borderRadius: 15,
    padding: 15,
    fontSize: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    paddingHorizontal: 15,
    justifyContent: "space-between",
  },
  categoryBox: {
    width: "47%",
    height: 190,
    borderRadius: 18,
    borderWidth: 1,
    padding: 15,
    marginBottom: 15,
    justifyContent: "flex-end",
    alignItems: "center",
  },
  catName: {
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
    marginTop: 10,
  },
});
