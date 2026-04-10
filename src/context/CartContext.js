import React, { createContext, useState } from "react";

// Tạo Context
export const CartContext = createContext();

// Tạo Provider để bọc ứng dụng
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]); // Mảng chứa các sản phẩm trong giỏ

  // Hàm thêm sản phẩm vào giỏ
  const addToCart = (product) => {
    setCartItems((prevItems) => {
      // Kiểm tra xem sản phẩm đã có trong giỏ chưa
      const existingItem = prevItems.find((item) => item.id === product.id);
      if (existingItem) {
        // Nếu có rồi thì tăng số lượng
        return prevItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      // Nếu chưa có thì thêm mới với số lượng là 1
      return [...prevItems, { ...product, quantity: 1 }];
    });
  };

  // Hàm tăng số lượng
  const increaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      ),
    );
  };

  // Hàm giảm số lượng (nếu về 0 thì xóa luôn)
  const decreaseQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  // Hàm xóa hẳn sản phẩm khỏi giỏ
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };
  const clearCart = () => {
    setCartItems([]);
  };
  // Tính tổng tiền
  const getTotalPrice = () => {
    return cartItems
      .reduce((total, item) => {
        // Ép kiểu giá từ chuỗi "$4.99" thành số 4.99 để cộng toán học
        const priceNumber = parseFloat(item.price.replace("$", ""));
        return total + priceNumber * item.quantity;
      }, 0)
      .toFixed(2); // Giữ 2 số thập phân
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        getTotalPrice,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
