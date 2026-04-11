import React, { useContext } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from "react-native";
import { UserContext } from "../../context/UserContext";
import { LocationContext } from "../../context/LocationContext";

export default function MyDetailsScreen({ navigation }) {
  const { userInfo } = useContext(UserContext);
  const { userLocation } = useContext(LocationContext);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backBtn}>{"<"}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>My Details</Text>
        <View style={{ width: 20 }} />
      </View>

      <View style={styles.content}>
        <View style={styles.item}>
          <Text style={styles.label}>Tên hiển thị:</Text>
          <Text style={styles.value}>{userInfo.name}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{userInfo.email || "Chưa cập nhật"}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Số điện thoại:</Text>
          <Text style={styles.value}>{userInfo.phone}</Text>
        </View>
        <View style={styles.item}>
          <Text style={styles.label}>Địa chỉ giao hàng:</Text>
          <Text style={styles.value}>{userLocation || "Chưa cập nhật"}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "white" },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
  },
  backBtn: { fontSize: 24, fontWeight: "bold" },
  title: { fontSize: 20, fontWeight: "bold" },
  content: { padding: 20 },
  item: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
  },
  label: { fontSize: 14, color: "#7C7C7C", marginBottom: 5 },
  value: { fontSize: 18, color: "#181725", fontWeight: "500" },
});
