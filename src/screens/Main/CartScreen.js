import React, { useContext, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  TouchableOpacity,
  Image,
  Modal,
} from "react-native";
import { CartContext } from "../../context/CartContext";

export default function CartScreen({ navigation }) {
  const {
    cartItems,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    getTotalPrice,
    clearCart,
  } = useContext(CartContext);

  // 1. Khai báo state để quản lý ẩn/hiện Modal
  const [isCheckoutVisible, setCheckoutVisible] = useState(false);
  const [isErrorVisible, setErrorVisible] = useState(false);

  // 2. Hàm xử lý khi ấn Place Order
  const handlePlaceOrder = () => {
    // Đóng popup checkout
    setCheckoutVisible(false);

    // Tạo tỷ lệ ngẫu nhiên: 80% thành công, 20% thất bại (để bạn test màn hình lỗi)
    const isSuccess = Math.random() > 0.2;

    if (isSuccess) {
      clearCart(); // Xóa giỏ hàng
      navigation.navigate("OrderAccepted"); // Chuyển sang màn hình thành công
    } else {
      setErrorVisible(true); // Mở Modal báo lỗi
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.headerTitle}>My Cart</Text>

      <ScrollView>
        {cartItems.length === 0 ? (
          <Text
            style={{
              textAlign: "center",
              marginTop: 50,
              color: "#7C7C7C",
              fontSize: 18,
            }}
          >
            Giỏ hàng của bạn đang trống!
          </Text>
        ) : (
          cartItems.map((item) => (
            <View key={item.id}>
              <View style={styles.cartItem}>
                <Image
                  source={item.image}
                  style={styles.itemImg}
                  resizeMode="contain"
                />
                <View style={styles.itemInfo}>
                  <View
                    style={{
                      flexDirection: "row",
                      justifyContent: "space-between",
                    }}
                  >
                    <Text style={styles.itemName}>{item.name}</Text>
                    <TouchableOpacity onPress={() => removeFromCart(item.id)}>
                      <Text style={styles.removeBtn}>✕</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.itemUnit}>{item.unit}</Text>

                  <View style={styles.qtyPriceRow}>
                    <View style={styles.qtyBox}>
                      <TouchableOpacity
                        onPress={() => decreaseQuantity(item.id)}
                      >
                        <Text style={styles.qtyBtn}>-</Text>
                      </TouchableOpacity>
                      <Text style={styles.qtyText}>{item.quantity}</Text>
                      <TouchableOpacity
                        onPress={() => increaseQuantity(item.id)}
                      >
                        <Text style={[styles.qtyBtn, { color: "#53B175" }]}>
                          +
                        </Text>
                      </TouchableOpacity>
                    </View>
                    <Text style={styles.price}>{item.price}</Text>
                  </View>
                </View>
              </View>
              <View style={styles.divider} />
            </View>
          ))
        )}
      </ScrollView>

      {/* Nút thanh toán (Mở Checkout Modal) */}
      {cartItems.length > 0 && (
        <View style={styles.bottomBar}>
          <TouchableOpacity
            style={styles.checkoutBtn}
            onPress={() => setCheckoutVisible(true)}
          >
            <Text style={styles.checkoutText}>Go to Checkout</Text>
            <View style={styles.totalBadge}>
              <Text style={{ color: "white", fontSize: 12 }}>
                ${getTotalPrice()}
              </Text>
            </View>
          </TouchableOpacity>
        </View>
      )}

      {/* ========================================= */}
      {/* MODAL 1: CHECKOUT (BOTTOM SHEET)          */}
      {/* ========================================= */}
      <Modal
        visible={isCheckoutVisible}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.bottomSheet}>
            {/* Header của Modal */}
            <View style={styles.sheetHeader}>
              <Text style={styles.sheetTitle}>Checkout</Text>
              <TouchableOpacity onPress={() => setCheckoutVisible(false)}>
                <Text style={styles.closeBtn}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Các hàng thông tin */}
            <View style={styles.checkoutRow}>
              <Text style={styles.checkoutLabel}>Delivery</Text>
              <View style={styles.checkoutRight}>
                <Text style={styles.checkoutValue}>Select Method</Text>
                <Text style={styles.arrowIcon}> {">"}</Text>
              </View>
            </View>

            <View style={styles.checkoutRow}>
              <Text style={styles.checkoutLabel}>Payment</Text>
              <View style={styles.checkoutRight}>
                <Text style={styles.checkoutValue}>💳</Text>
                <Text style={styles.arrowIcon}> {">"}</Text>
              </View>
            </View>

            <View style={styles.checkoutRow}>
              <Text style={styles.checkoutLabel}>Promo Code</Text>
              <View style={styles.checkoutRight}>
                <Text style={styles.checkoutValue}>Pick discount</Text>
                <Text style={styles.arrowIcon}> {">"}</Text>
              </View>
            </View>

            <View style={styles.checkoutRow}>
              <Text style={styles.checkoutLabel}>Total Cost</Text>
              <View style={styles.checkoutRight}>
                <Text
                  style={[
                    styles.checkoutValue,
                    { color: "#181725", fontWeight: "bold" },
                  ]}
                >
                  ${getTotalPrice()}
                </Text>
                <Text style={styles.arrowIcon}> {">"}</Text>
              </View>
            </View>

            {/* Điều khoản & Nút Đặt hàng */}
            <Text style={styles.termsText}>
              By placing an order you agree to our{"\n"}
              <Text style={{ color: "#181725", fontWeight: "bold" }}>
                Terms
              </Text>{" "}
              And{" "}
              <Text style={{ color: "#181725", fontWeight: "bold" }}>
                Conditions
              </Text>
            </Text>

            <TouchableOpacity
              style={styles.placeOrderBtn}
              onPress={handlePlaceOrder}
            >
              <Text style={styles.placeOrderText}>Place Order</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* ========================================= */}
      {/* MODAL 2: BÁO LỖI (CENTER DIALOG)          */}
      {/* ========================================= */}
      <Modal visible={isErrorVisible} animationType="fade" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.errorDialog}>
            <TouchableOpacity
              style={styles.errorCloseBtn}
              onPress={() => setErrorVisible(false)}
            >
              <Text style={styles.closeBtn}>✕</Text>
            </TouchableOpacity>

            <Text
              style={{ fontSize: 80, textAlign: "center", marginBottom: 20 }}
            >
              🛍️
            </Text>
            <Text style={styles.errorTitle}>Oops! Order Failed</Text>
            <Text style={styles.errorSubtitle}>
              Something went terribly wrong.
            </Text>

            <TouchableOpacity
              style={styles.placeOrderBtn}
              onPress={() => setErrorVisible(false)}
            >
              <Text style={styles.placeOrderText}>Please Try Again</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={{ marginTop: 15 }}
              onPress={() => {
                setErrorVisible(false);
                navigation.navigate("Shop");
              }}
            >
              <Text style={styles.backHomeText}>Back to home</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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
  },
  cartItem: { flexDirection: "row", padding: 20 },
  itemImg: { width: 70, height: 70, marginRight: 20 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 16, fontWeight: "bold" },
  removeBtn: { color: "#B3B3B3", fontSize: 16, padding: 5 },
  itemUnit: { color: "#7C7C7C", marginVertical: 5 },
  qtyPriceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
  },
  qtyBox: { flexDirection: "row", alignItems: "center" },
  qtyBtn: { fontSize: 24, paddingHorizontal: 15, color: "#B3B3B3" },
  qtyText: {
    fontSize: 16,
    borderWidth: 1,
    borderColor: "#E2E2E2",
    paddingHorizontal: 15,
    paddingVertical: 5,
    borderRadius: 10,
  },
  price: { fontSize: 18, fontWeight: "bold" },
  divider: { height: 1, backgroundColor: "#E2E2E2", marginHorizontal: 20 },
  bottomBar: { padding: 20 },
  checkoutBtn: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  checkoutText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    flex: 1,
    textAlign: "center",
  },
  totalBadge: {
    backgroundColor: "#489E67",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },

  // Styles cho Modal Overlay chung
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },

  // Styles cho Checkout Bottom Sheet
  bottomSheet: {
    backgroundColor: "#F2F3F2",
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
    paddingBottom: 40,
  },
  sheetHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
  },
  sheetTitle: { fontSize: 24, fontWeight: "bold", color: "#181725" },
  closeBtn: { fontSize: 20, color: "#181725", fontWeight: "bold" },
  checkoutRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E2E2E2",
  },
  checkoutLabel: { fontSize: 18, color: "#7C7C7C", fontWeight: "600" },
  checkoutRight: { flexDirection: "row", alignItems: "center" },
  checkoutValue: { fontSize: 16, color: "#181725" },
  arrowIcon: { fontSize: 18, color: "#181725", marginLeft: 15 },
  termsText: {
    color: "#7C7C7C",
    marginTop: 20,
    marginBottom: 20,
    lineHeight: 22,
  },
  placeOrderBtn: {
    backgroundColor: "#53B175",
    padding: 18,
    borderRadius: 15,
    alignItems: "center",
  },
  placeOrderText: { color: "white", fontSize: 18, fontWeight: "bold" },

  // Styles cho Error Dialog
  errorDialog: {
    backgroundColor: "white",
    margin: 20,
    borderRadius: 20,
    padding: 20,
    paddingBottom: 30,
    marginBottom: "auto",
    marginTop: "auto",
  },
  errorCloseBtn: { alignSelf: "flex-start", marginBottom: 10 },
  errorTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    color: "#181725",
    marginBottom: 10,
  },
  errorSubtitle: {
    fontSize: 16,
    textAlign: "center",
    color: "#7C7C7C",
    marginBottom: 30,
  },
  backHomeText: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "bold",
    color: "#181725",
  },
});
