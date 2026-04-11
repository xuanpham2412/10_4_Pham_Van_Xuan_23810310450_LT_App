import React from "react";
import { View, Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AccountScreen from "../screens/Main/AccountScreen";
import OrderAcceptedScreen from "../screens/Main/OrderAcceptedScreen";
import CategoryScreen from "../screens/Main/CategoryScreen";
import FavoriteScreen from "../screens/Main/FavoriteScreen";
import OrdersScreen from "../screens/Main/OrdersScreen";
import MyDetailsScreen from "../screens/Main/MyDetailsScreen";

// 1. Chỉ import các màn hình bạn ĐÃ TẠO file
import HomeScreen from "../screens/Main/HomeScreen";
import ExploreScreen from "../screens/Main/ExploreScreen";
import CartScreen from "../screens/Main/CartScreen";
import ProductDetailScreen from "../screens/Main/ProductDetailScreen";

// 2. Tạo một màn hình ảo (Dummy) cho các file chưa kịp tạo để tránh lỗi trắng màn hình
const DummyScreen = ({ route }) => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text style={{ fontSize: 20 }}>Màn hình {route.name} (Chưa tạo file)</Text>
  </View>
);

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 3. Tab Navigator ở dưới đáy
function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false, tabBarActiveTintColor: "#53B175" }}
    >
      <Tab.Screen
        name="Shop"
        component={HomeScreen}
        options={{ tabBarIcon: () => <Text>🏪</Text> }}
      />
      <Tab.Screen
        name="Explore"
        component={ExploreScreen}
        options={{ tabBarIcon: () => <Text>🔍</Text> }}
      />
      <Tab.Screen
        name="Cart"
        component={CartScreen}
        options={{ tabBarIcon: () => <Text>🛒</Text> }}
      />

      {/* Dùng màn hình ảo cho 2 tab chưa có file */}
      <Tab.Screen
        name="Favourite"
        component={FavoriteScreen}
        options={{ tabBarIcon: () => <Text>❤️</Text> }}
      />
      <Tab.Screen
        name="Account"
        component={AccountScreen}
        options={{ tabBarIcon: () => <Text>👤</Text> }}
      />
    </Tab.Navigator>
  );
}

// 4. Stack Navigator bọc bên ngoài
export default function MainNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Màn hình chính chứa các Tabs */}
      <Stack.Screen name="MainTabs" component={TabNavigator} />

      {/* Màn hình chi tiết sản phẩm đè lên trên khi click vào */}
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
      <Stack.Screen name="OrderAccepted" component={OrderAcceptedScreen} />
      <Stack.Screen name="Category" component={CategoryScreen} />
      <Stack.Screen name="Orders" component={OrdersScreen} />
      <Stack.Screen name="MyDetails" component={MyDetailsScreen} />
    </Stack.Navigator>
  );
}
