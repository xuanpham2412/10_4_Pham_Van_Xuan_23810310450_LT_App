import React, { createContext, useState, useEffect } from "react";
import { saveData, loadData, removeData } from "../services/storageService";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null);
  const [orderHistory, setOrderHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initUser = async () => {
      const user = await loadData("userData");
      const orders = await loadData("orderData");
      if (user) setUserInfo(user);
      if (orders) setOrderHistory(orders);
      setIsLoading(false);
    };
    initUser();
  }, []);

  const login = async (email) => {
    const user = { name: "Người dùng", email: email, phone: "+84 123 456 789" };
    await saveData("userData", user);
    setUserInfo(user);
  };

  const logout = async () => {
    // 1. Xóa khỏi bộ nhớ máy
    await removeData("userData");
    await removeData("orderData");

    // 2. Xóa khỏi giao diện hiện tại
    setOrderHistory([]);
    setUserInfo(null);
  };
  const createNewOrder = async (items, total) => {
    const newOrder = {
      id: new Date().getTime().toString(),
      date: new Date().toLocaleString("vi-VN"),
      total: total,
      items: items,
    };
    const updatedHistory = [newOrder, ...orderHistory];
    setOrderHistory(updatedHistory);
    await saveData("orderData", updatedHistory);
  };

  return (
    <UserContext.Provider
      value={{
        userInfo,
        isLoading,
        login,
        logout,
        orderHistory,
        createNewOrder,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
