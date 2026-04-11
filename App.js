import React, { useContext } from "react";
import { View, ActivityIndicator } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import AuthNavigator from "./src/navigation/AuthNavigator";
import MainNavigator from "./src/navigation/MainNavigator";
import { CartProvider } from "./src/context/CartContext";
import { LocationProvider } from "./src/context/LocationContext";
import { FavoriteProvider } from "./src/context/FavoriteContext";
// Import UserContext
import { UserProvider, UserContext } from "./src/context/UserContext";

const RootStack = createNativeStackNavigator();

// Tạo một component riêng để sử dụng được useContext
const RootNavigator = () => {
  const { userInfo, isLoading } = useContext(UserContext);

  // Hiển thị vòng xoay chờ trong lúc đọc AsyncStorage
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#53B175" />
      </View>
    );
  }

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {/* NẾU ĐÃ ĐĂNG NHẬP -> CHỈ HIỆN MÀN HÌNH CHÍNH */}
      {/* NẾU CHƯA ĐĂNG NHẬP -> CHỈ HIỆN MÀN HÌNH AUTH */}
      {userInfo ? (
        <RootStack.Screen name="MainApp" component={MainNavigator} />
      ) : (
        <RootStack.Screen name="Auth" component={AuthNavigator} />
      )}
    </RootStack.Navigator>
  );
};

export default function App() {
  return (
    <UserProvider>
      <LocationProvider>
        <CartProvider>
          <FavoriteProvider>
            <NavigationContainer>
              {/* Gọi RootNavigator ở đây */}
              <RootNavigator />
            </NavigationContainer>
          </FavoriteProvider>
        </CartProvider>
      </LocationProvider>
    </UserProvider>
  );
}
