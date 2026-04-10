import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AuthNavigator from "./src/navigation/AuthNavigator";
import MainNavigator from "./src/navigation/MainNavigator";
// 1. Nhập mạng wifi (CartProvider) vào App.js
import { CartProvider } from "./src/context/CartContext";

const RootStack = createNativeStackNavigator();

export default function App() {
  return (
    // 2. BẮT ĐẦU "BỌC": Mở thẻ CartProvider ở ngoài cùng
    <CartProvider>
      <NavigationContainer>
        <RootStack.Navigator screenOptions={{ headerShown: false }}>
          <RootStack.Screen name="Auth" component={AuthNavigator} />
          <RootStack.Screen name="MainApp" component={MainNavigator} />
        </RootStack.Navigator>
      </NavigationContainer>

      {/* 3. KẾT THÚC "BỌC": Đóng thẻ CartProvider lại */}
    </CartProvider>
  );
}
