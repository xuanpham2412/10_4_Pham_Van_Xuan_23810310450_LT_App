import React, { createContext, useState, useEffect } from "react";
import { saveData, loadData } from "../services/storageService";

export const FavoriteContext = createContext();

export const FavoriteProvider = ({ children }) => {
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const initFavs = async () => {
      const data = await loadData("favoriteData");
      if (data) setFavoriteItems(data);
      setIsLoaded(true);
    };
    initFavs();
  }, []);

  useEffect(() => {
    if (isLoaded) {
      saveData("favoriteData", favoriteItems);
    }
  }, [favoriteItems, isLoaded]);

  const toggleFavorite = (product) => {
    setFavoriteItems((prev) => {
      const exist = prev.find((item) => item.id === product.id);
      if (exist) return prev.filter((item) => item.id !== product.id);
      return [...prev, product];
    });
  };

  // 1. ĐÃ BỔ SUNG LẠI HÀM NÀY
  const clearFavorites = () => {
    setFavoriteItems([]);
  };

  return (
    // 2. ĐÃ XUẤT HÀM RA NGOÀI ĐỂ TRANG PROFILE CÓ THỂ GỌI
    <FavoriteContext.Provider
      value={{ favoriteItems, toggleFavorite, clearFavorites }}
    >
      {children}
    </FavoriteContext.Provider>
  );
};
